# 새 그림(1254px, 투명 배경)을 게임 부품으로 자른다.  python3 tools/art.py <폴더> <id>
# 폴더: normal.png [happy.png worry.png angry.png] spec.json. 없는 표정은 평소 얼굴로 채운다
import sys,json,os,numpy as np,cv2
D,ID=sys.argv[1:3];S=json.load(open(D+'/spec.json'));cx,cy,cs=S['crop'];K=627/cs;OUT=round(cs)   # crop: 왼쪽 위 x,y,한 변(원본 px)
def load(f):
    im=cv2.imread(f,cv2.IMREAD_UNCHANGED);im=im if im.shape[2]==4 else cv2.cvtColor(im,cv2.COLOR_BGR2BGRA)
    a=im[...,3:]/255.;im=im.astype(np.float32);im[...,:3]*=a;return im            # 곱해 둔 색으로 다뤄야 가장자리가 깨끗하다
def crop(im):
    H,W=im.shape[:2];o=np.zeros((OUT,OUT,4),np.float32);x0,y0=round(cx),round(cy);xs,ys=max(0,x0),max(0,y0);xe,ye=min(W,x0+OUT),min(H,y0+OUT);o[ys-y0:ye-y0,xs-x0:xe-x0]=im[ys:ye,xs:xe];return o
def save(n,im,q=92):
    a=im[...,3:].clip(1e-3)/255.;o=im.copy();o[...,:3]=o[...,:3]/a;o=o.clip(0,255).astype(np.uint8);cv2.imwrite(f'site/char/{n}.webp',o,[cv2.IMWRITE_WEBP_QUALITY,q])
def part(im,box,feather=0,mask=None):
    x,y,w,h=box;M=np.float32([[1/K,0,x/K],[0,1/K,y/K]]);W,H=round(w/K),round(h/K);A=np.float32([[1,0,x/K],[0,1,y/K]])
    o=cv2.warpAffine(im,A,(W,H),flags=cv2.INTER_LINEAR|cv2.WARP_INVERSE_MAP);m=np.ones((H,W),np.float32)
    if feather:
        f=feather/K;X=np.minimum(np.arange(W),W-1-np.arange(W))/f;Y=np.minimum(np.arange(H),H-1-np.arange(H))/f;m=np.clip(np.minimum.outer(Y,X) if 0 else np.minimum(X[None],Y[:,None]),0,1);m=m*m*(3-2*m)
    return o*m[...,None]
N=load(D+'/normal.png');ref=cv2.cvtColor(N[...,:3].astype(np.uint8),cv2.COLOR_BGR2GRAY)
def aligned(f):   # 표정 그림을 평소 그림에 맞춘다 (머리카락·옷 기준, 얼굴 안쪽은 빼고)
    im=load(f);im=cv2.resize(im,(N.shape[1],N.shape[0]),interpolation=cv2.INTER_AREA) if im.shape!=N.shape else im;g=cv2.cvtColor(im[...,:3].astype(np.uint8),cv2.COLOR_BGR2GRAY)
    m=np.zeros_like(ref);x,y,w,h=S['face'];m[int(max(0,cy+(y-90)/K)):int(cy+(y+h+120)/K),int(cx+(x-90)/K):int(cx+(x+w+90)/K)]=255;m[int(cy+(y+25)/K):int(cy+(y+h-6)/K),int(cx+(x+14)/K):int(cx+(x+w-14)/K)]=0
    M=np.eye(2,3,dtype=np.float32);c,M=cv2.findTransformECC(ref,g,M,cv2.MOTION_AFFINE,(3,300,1e-6),m,5);print(os.path.basename(f),'맞춤',round(c,4),M.round(3).tolist());return cv2.warpAffine(im,M,(N.shape[1],N.shape[0]),flags=cv2.INTER_CUBIC|cv2.WARP_INVERSE_MAP)
base=crop(N);save(ID,base)
src={'normal':base}
for m in('happy','worry','angry'):
    f=f'{D}/{m}.png';src[m]=crop(aligned(f)) if os.path.exists(f) else (src['worry'] if m=='angry' and 'worry' in src and S.get('angry')=='worry' else base)
def lids(im,key='line'):   # 뜬 눈을 피부색으로 덮고 감은 눈꺼풀 선을 같은 필체로 그린다 (spec 의 lids: 원본 px)
    Z=4;H,W=im.shape[:2];f=lambda P:np.array([((x-cx)*Z,(y-cy)*Z) for x,y in P],np.float32);sk=np.array(S['skinc'][::-1],np.float32);ink=np.array([0x18,0x26,0x42],np.float32);o=im.copy()
    fill=np.zeros((H*Z,W*Z),np.uint8);pen=fill.copy()
    for e in S['lids']:
        cv2.fillPoly(fill,[f(e['poly']).astype(np.int32)],255);p0,p1,p2=f(e[key]);T=np.linspace(0,1,60)
        q=np.array([(1-u)**2*p0+2*u*(1-u)*p1+u*u*p2 for u in T])
        for u,(X,Y) in zip(T,q):cv2.circle(pen,(int(X),int(Y)),int(Z*(2.7*(1-u)**.8+1.0)),255,-1)
        d=np.sign(p0[0]-p2[0])
        for u,ln,dy in(((.03,7,-1.5),(.12,8,3.5),(.24,6.5,5.5)) if key=='line' else ((.02,7,3),(.09,8,-.5),(.2,6.5,-4))):   # 바깥쪽 속눈썹 세 가닥
            X,Y=q[int(u*59)];tip=np.array([X+d*ln*Z*.8,Y+dy*Z]);n=np.array([-(tip-[X,Y])[1],(tip-[X,Y])[0]]);n=n/np.linalg.norm(n)*Z*1.3;cv2.fillPoly(pen,[np.array([[X,Y]+n,tip,[X,Y]-n]).astype(np.int32)],255)
    fill=cv2.resize(cv2.GaussianBlur(fill,(0,0),2.5),(W,H),interpolation=cv2.INTER_AREA)[...,None]/255.;pen=cv2.resize(pen,(W,H),interpolation=cv2.INTER_AREA)[...,None]/255.
    o[...,:3]=o[...,:3]*(1-fill)+sk*fill;o[...,:3]=o[...,:3]*(1-pen)+ink*pen;return o
def noMouth(im,box):   # 입을 지운 피부 조각
    b=im.copy();x,y,w,h=[v/K for v in box];p=4;x0,y0,x1,y1=int(x)+p,int(y)+p,int(x+w)-p,int(y+h)-p
    u=b[...,:3].clip(0,255).astype(np.uint8);m=np.zeros(u.shape[:2],np.uint8);m[y0:y1,x0:x1]=255;q=cv2.inpaint(u[y0-20:y1+20,x0-20:x1+20],m[y0-20:y1+20,x0-20:x1+20],9,cv2.INPAINT_TELEA);b[y0-20:y1+20,x0-20:x1+20,:3]=cv2.GaussianBlur(q,(0,0),1.2)*(m[y0-20:y1+20,x0-20:x1+20,None]>0)+b[y0-20:y1+20,x0-20:x1+20,:3]*(m[y0-20:y1+20,x0-20:x1+20,None]==0);return b
skin=lambda im,box:part(noMouth(im,box),box,4)
PEN={'w':2,'open':.36,'ink':'#38200f','low':'#8d4d3c','inn':'#8a3d38','tng':'#dc857a','lip':5.4,'lipc':'#f6b69d','hi':1,**S.get('pen',{})};bgr=lambda h:np.array([int(h[i:i+2],16) for i in(5,3,1)],np.float32)
def mouth(im,L,o):   # puppet.js 의 mouth()와 같은 입을 그림에 직접 그린다
    b=noMouth(im,S['skin']['normal']);Z=6;H0,W0=b.shape[:2];x0,y0,x1,y1,sag=L;W=x1-x0;H=W*PEN['open']*o;up=sag-H*.13;dn=sag+H*.92;th=PEN['lip']*(1-.22*o);s=Z/K;t=np.linspace(0,1,80)
    bx,by=int(x0/K)-14,int(y0/K)-14;bw,bh=int(W/K)+28,int(40/K);X=lambda u:((x0+W*u)/K-bx)*Z;Yq=lambda u,d:((y0+(y1-y0)*u+4*u*(1-u)*d)/K-by)*Z;Yf=lambda u,d:((y0+(y1-y0)*u+np.maximum(0,4*u*(1-u))**.62*d)/K-by)*Z
    C=cv2.resize(b[by:by+bh,bx:bx+bw,:3],(bw*Z,bh*Z),interpolation=cv2.INTER_CUBIC);P=lambda *a:[np.stack([np.concatenate([q[0] for q in a]),np.concatenate([q[1] for q in a])],1).round().astype(np.int32)]
    u=.11+.78*t;v=(u-.11)/.78;cv2.fillPoly(C,P((X(u),Yf(u,dn-.4)),(X(u[::-1]),(Yf(u,dn-.4)+th*4*v*(1-v)*s)[::-1])),bgr(PEN['lipc']).tolist())
    if H>.6:
        M=np.zeros(C.shape[:2],np.uint8);cv2.fillPoly(M,P((X(t),Yq(t,up)),(X(t[::-1]),Yf(t[::-1],dn))),255);I=C.copy();I[:]=bgr(PEN['inn']);cv2.ellipse(I,(int(X(.5)),int(Yq(.5,0)+(dn+H*.1)*s)),(int(W*.3*s),int(H*.42*s)),0,0,360,bgr(PEN['tng']).tolist(),-1)
        if o>.7:I[(np.arange(I.shape[0])[:,None]<np.interp(np.arange(I.shape[1]),X(t),Yq(t,up))+H*.2*s)]=(236,243,250)
        C=np.where(M[...,None]>0,I,C);cv2.polylines(C,P((X(t),Yf(t,dn))),False,bgr(PEN['low']).tolist(),max(1,int(PEN['w']*.62*s)))
    g=.055*max(0,1-H/2.5)
    for a,e in((0,.5-g),(.5+g,1)):
        for q in np.linspace(a,e,160):cv2.circle(C,(int(X(q)),int(Yq(q,up))),max(1,int(PEN['w']*(.27+.25*abs(2*q-1)**1.4)*s)),bgr(PEN['ink']).tolist(),-1)
    b[by:by+bh,bx:bx+bw,:3]=cv2.resize(C,(bw,bh),interpolation=cv2.INTER_AREA);return b
def brows(im,inn,out):   # 눈썹의 안쪽 끝과 바깥 끝을 위아래로 당긴다 (+는 아래, 원본 px)
    H,W=im.shape[:2];X,Y=np.meshgrid(np.arange(W,dtype=np.float32),np.arange(H,dtype=np.float32));D=np.zeros((H,W),np.float32)
    for (ix,iy),(ox,oy) in S['brows']:
        ix,iy,ox,oy=ix-cx,iy-cy,ox-cx,oy-cy;u=np.clip((X-ix)/(ox-ix),-.35,1.35);cyy=iy+(oy-iy)*u-3;fx=np.clip(1-np.maximum(0,np.maximum(-u,u-1))/.35,0,1);D+=(inn+(out-inn)*u.clip(0,1))*np.exp(-((Y-cyy)/13)**2/2)*fx
    return cv2.remap(im,X,Y-D,cv2.INTER_CUBIC)
auto=[m for m in('happy','worry','angry') if src[m] is base and 'brows' in S]
for m in auto:src[m]={'happy':lambda:mouth(brows(lids(base,'smile'),-3,-2),S['lip']['happy'],1),'worry':lambda:mouth(brows(base,-6,4),S['lip']['worry'],.3),'angry':lambda:mouth(brows(base,7,-3),S['lip']['angry'],0)}[m]()
if auto:print('자동 표정',auto)
for m in('happy','worry','angry'):save(f'{ID}-{m}',part(src[m],S['face'],10))
for m in('normal','happy','angry','worry'):save(f'{ID}-skin-{m}',skin(src[m],S['skin'][m]),95)
# 눈 깜빡임: 웃는 그림의 감은 눈이 있으면 그것을, 없으면 눈을 뜬 그대로
save(f'{ID}-blink',part(lids(base) if 'lids' in S else src['happy'],S['eye'],6))
g=json.dumps({k:S[k] for k in('face','eye','skin','lip')});print('GEO',g)
import re
t=open('site/actor.js').read();i=t.index('const GEO=')+10;j=t.index('\n',i);G=json.loads(t[i:j].rstrip(';'));G[ID]={'w':627,**{k:S[k] for k in('face','eye','skin','lip')},'pen':PEN}; # pen: 선 굵기, 색, 벌림
open('site/actor.js','w').write(t[:i]+json.dumps(G)+';'+t[j:])
