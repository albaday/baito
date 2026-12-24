# 평소 얼굴과 표정 그림 사이에서 눈썹, 눈이 어디로 움직이는지 찾는다 → 중간 표정을 진짜로 움직여 만든다
import cv2,numpy as np,json
from scipy.optimize import minimize
Q=1.5
gray=lambda x:cv2.cvtColor(x[...,:3].clip(0,255).astype(np.uint8),cv2.COLOR_BGR2GRAY).astype(np.float32)
def load(g,i,m,root='site/char'):
    a,b,w,h=g['face'];b0=cv2.imread(f'{root}/{i}.webp',-1);sc=b0.shape[1]/g['w'];W,H=round(w*Q),round(h*Q)
    A=cv2.warpAffine(b0,np.float32([[Q/sc,0,-a*Q],[0,Q/sc,-b*Q]]),(W,H),flags=cv2.INTER_AREA).astype(np.float32)
    if A.shape[2]==4:A[...,:3]*=(A[...,3:]>40)
    if not m:return A
    o=cv2.resize(cv2.imread(f'{root}/{i}-{m}.webp',-1),(W,H),interpolation=cv2.INTER_AREA).astype(np.float32);al=o[...,3:]/255;r=A.copy();r[...,:3]=o[...,:3]*al+A[...,:3]*(1-al);return r
def brow(Da,Db,x0,x1,y0,y1,inner):
    """왼쪽/오른쪽 눈썹 하나: dy=a+bu+cu², dx=d+eu 로 A의 눈썹을 B의 눈썹 자리로 옮긴다 (u: 눈썹 가운데 0, 끝 ±1)"""
    P=Da[y0:y1,x0:x1];ys,xs=np.nonzero(P>.25)
    if len(xs)<40:return None
    w=P[ys,xs];cx=np.average(xs,weights=w)+x0;sx=max(12,2*np.sqrt(np.average((xs+x0-cx)**2,weights=w)));X=xs+x0;Y=ys+y0;u=(X-cx)/sx
    best=None
    for sg in (9,4.5,2.2,1.2):
        B=cv2.GaussianBlur(Db,(0,0),sg);B=B/(np.sqrt((B[y0:y1,x0:x1]**2).mean())+1e-6)
        def cost(p):
            a,b,c,d,e=p;xx=(X+d+e*u).astype(np.float32);yy=(Y+a+b*u+c*u*u).astype(np.float32);v=cv2.remap(B,xx[None],yy[None],cv2.INTER_LINEAR)[0]
            return -(v*w).sum()/w.sum()+.0004*(d*d+e*e*2)+.0002*(c*c*2+a*a*.2+b*b*.2)+.02*max(0,abs(a)-17)**2
        st=[(a,b,0,0,0) for a in range(-24,25,6) for b in (-14,-7,0,7,14)] if best is None else [best]
        R=[(cost(s),s) for s in st];R.sort(key=lambda r:r[0]);out=None
        for _,s in R[:6]:
            r=minimize(cost,s,method='Nelder-Mead',options={'maxiter':600,'xatol':.05,'fatol':1e-5,'initial_simplex':np.vstack([s]+[np.array(s,float)+np.eye(5)[k]*(4,4,3,3,2)[k] for k in range(5)])})
            if out is None or r.fun<out.fun:out=r
        best=tuple(out.x)
    return best,cx,sx,float(np.average(Y,weights=w)),(xs+x0,ys+y0)
def flows(g,A,B):
    """앞(A→B)과 뒤(B→A) 움직임. A(p)는 B(p+f)와 같다"""
    a,b,w,h=g['face'];ex,ey,ew,eh=[v*Q for v in g['eye']];ex-=a*Q;ey-=b*Q;H,W=A.shape[:2];cut=int(ey+eh*.2);mid=int(ex+ew/2)
    ga,gb=gray(A),gray(B);skin=np.median(ga[int(H*.45):int(H*.6),int(W*.4):int(W*.6)])
    df=cv2.GaussianBlur((np.abs(A[...,:3]-B[...,:3]).max(2)>14).astype(np.float32),(0,0),1.2)>.25;df=cv2.dilate(df.astype(np.uint8),np.ones((3,3)))>0
    y0=max(0,int(cut-46*Q*.8));sides=((max(0,int(ex-12)),mid),(mid,min(W,int(ex+ew+12))));info=[];yb=int(ey+eh*.62)
    def eye(q):                                             # 속눈썹과 눈동자 덩어리(눈썹 빼고)
        E=np.zeros((H,W),np.uint8);lo=np.percentile(q[int(ey+eh*.1):int(ey+eh),int(ex+8):int(ex+ew-8)],3);d=(q<lo+.42*(skin-lo)).astype(np.uint8)
        for x0,x1 in sides:
            c=(x0+x1)//2;z=d.copy();z[:int(ey+eh*.02)-14]=0;z[int(ey+eh*1.05):]=0;z[:,:x0+4]=0;z[:,x1-4:]=0
            z=cv2.morphologyEx(z,cv2.MORPH_OPEN,np.ones((2,2)));n,lab,st,ce=cv2.connectedComponentsWithStats(z)
            for k in range(1,n):
                if st[k,1]+st[k,3]>ey+eh*.42 and st[k,4]>12:E[lab==k]=1
        # 덩어리 맨 위 선 아래는 모두 눈으로 본다. 너무 높이 올라가면(눈썹이 붙은 것) 자른다
        T=np.full(W,H,np.float32)
        for x in range(W):
            y=np.nonzero(E[:,x])[0]
            if len(y):T[x]=max(y[0],ey+eh*.06)
        T=cv2.erode(T[None],np.ones((1,7)))[0];return (np.mgrid[0:H,0:W][0]>=T[None]-2)
    Ea,Eb=eye(ga),eye(gb);yy0=np.mgrid[0:H,0:W][0]
    dk=lambda q,E:np.clip((skin-q)/skin*1.8-.12,0,1)*df*(~E)*(yy0<ey+eh*.42)*(yy0>=y0)
    Da,Db=dk(ga,Ea),dk(gb,Eb);cut=int(ey+eh*.42)
    # 머리카락, 안경테, 모자처럼 두 그림에서 똑같은 선은 제자리에 둔다
    ed=np.hypot(cv2.Sobel(ga,cv2.CV_32F,1,0),cv2.Sobel(ga,cv2.CV_32F,0,1));ds=cv2.GaussianBlur(np.abs(ga-gb),(0,0),1.5)
    stay=cv2.morphologyEx(((ed>45)&(ds<12)).astype(np.uint8),cv2.MORPH_CLOSE,np.ones((3,3)));n_,l_,s_,_=cv2.connectedComponentsWithStats(stay,connectivity=8)
    for k in range(1,n_):
        if s_[k,4]<40:stay[l_==k]=0
    stay=1-np.clip(cv2.GaussianBlur(cv2.dilate(stay,np.ones((3,3))).astype(np.float32),(0,0),2)*1.3,0,1)
    def field(D1,D2,E1):
        DB=np.full((H,W),99,np.float32);F=np.zeros((H,W,2),np.float32);Wt=np.zeros((H,W),np.float32);yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
        for x0,x1 in sides:
            r=brow(D1,D2,x0,x1,y0,cut,mid)
            if not r:continue
            (p,q,c,d,e),cx,sx,cy,(px,py)=r;info.append([round(v,1) for v in (p,q,c,d,e)])
            u=np.clip((xx-cx)/sx,-1.3,1.3);m=np.zeros((H,W),np.uint8);m[py,px]=1;m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((7,7)))
            n,lab,st,_=cv2.connectedComponentsWithStats(m)
            for k in range(1,n):
                if st[k,4]<25:m[lab==k]=0
            dist=cv2.distanceTransform(1-m,cv2.DIST_L2,5);DB=np.minimum(DB,dist);U=np.clip((np.array([-1,-.5,0,.5,1])),-1,1);mv=max(np.hypot(d+e*k,p+q*k+c*k*k) for k in U);s=np.exp(-(np.maximum(0,dist-mv-2)/10)**2)
            F[...,0]+=s*(d+e*u);F[...,1]+=s*(p+q*u+c*u*u);Wt+=s
        EU=(Ea|Eb);dE=cv2.distanceTransform((~EU).astype(np.uint8),cv2.DIST_L2,5);ek=np.clip(1.7*dE/(dE+DB+1.5),0,1);k=np.maximum(1,Wt)[...,None];return F/k*ek[...,None],np.clip(Wt,0,1)*ek
    def one(I,J,D1,D2,E1):
        F,Wt=field(D1,D2,E1);d=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM);d.setFinestScale(1);d.setVariationalRefinementAlpha(40);d.setVariationalRefinementIterations(10);d.setGradientDescentIterations(40)
        # 눈썹을 먼저 옮겨 놓고 남은 차이만 찾는다
        o=d.calc(I.clip(0,255).astype(np.uint8),J.clip(0,255).astype(np.uint8),None)
        f=o*(1-Wt[...,None])+F*1;top=((1-cv2.GaussianBlur((Ea|Eb).astype(np.float32),(0,0),2.5))*np.clip((cut+4-np.arange(H))/10,0,1)[:,None])[...,None];f=f*(1-top)+F*top   # 눈썹 자리에서는 눈썹 움직임만
        sp=g['skin']['happy'];mx,my=(sp[0]+sp[2]/2-a)*Q,(sp[1]-b)*Q;low=np.clip((my+2-np.arange(H))/12,0,1)[:,None,None];f=f*low   # 입은 따로 그린다
        xs_=np.arange(W);side=np.clip(np.minimum(xs_-(ex-14),(ex+ew+14)-xs_)/12,0,1)[None,:,None];edge=np.clip((np.arange(H)-3)/16,0,1)[:,None,None];return cv2.GaussianBlur((f*side*edge*stay[...,None]).astype(np.float32),(0,0),2)
    return one(ga,gb,Da,Db,Ea),one(gb,ga,Db,Da,Eb),info
def warp(I,f):
    h,w=f.shape[:2];y,x=np.mgrid[0:h,0:w].astype(np.float32);return cv2.remap(I,x+f[...,0],y+f[...,1],cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
def morph(A,B,f,bk,t):u=np.clip((t-.36)/.18,0,1);return warp(A,bk*t)*(1-u)+warp(B,f*(1-t))*u
STEP,MOODS=4,('happy','worry','angry','shock','sad')
def pack(i,g,root='site/char'):
    """움직임 지도 한 장: 표정 다섯 개를 세로로, 왼쪽은 평소→표정, 오른쪽은 표정→평소. 빨강 가로, 초록 세로 (0.2칸 단위)"""
    R=[]
    for m in MOODS:
        A,B=load(g,i,'',root),load(g,i,m,root);f,bk,_=flows(g,A,B);H,W=A.shape[:2];s=(round(W/STEP),round(H/STEP))
        R.append(np.hstack([cv2.resize(q,s,interpolation=cv2.INTER_AREA) for q in (f,bk)]))
    F=np.vstack(R);o=np.zeros((*F.shape[:2],3),np.uint8);o[...,2]=np.clip(np.round(F[...,0]*5)+128,0,255);o[...,1]=np.clip(np.round(F[...,1]*5)+128,0,255)
    from PIL import Image
    Image.fromarray(o[...,::-1]).save(f'{root}/{i}-flow.webp',lossless=True,quality=100,method=6)
if __name__=='__main__':
    import subprocess,os,sys
    G=json.loads(subprocess.run(['node','-e',"const s=require('fs').readFileSync('site/actor.js','utf8');console.log(JSON.stringify(eval('('+s.match(/GEO=(\\{[\\s\\S]*?\\})[;,]\\s*\\n/)[1]+')')))"],capture_output=True,text=True,check=True).stdout)
    for i in sys.argv[1:] or G:pack(i,G[i]);print(i,os.path.getsize(f'site/char/{i}-flow.webp'))
