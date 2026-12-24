# 원래 그림의 속눈썹을 떼어 내 옮겨서 눈을 감거나(blink) 웃거나(smile) 가늘게(soft) 크게(open) 뜨게 한다. 좌표는 원본 px, 그림은 곱해 둔 색 float32
import numpy as np,cv2
from numpy.polynomial import polynomial as Po
Z=3
def fit(X,y,deg):
    m=~np.isnan(y);u=(X-X.mean())/(np.ptp(X)/2)
    for _ in range(5):
        c=Po.polyfit(u[m],y[m],deg);r=y-Po.polyval(u,c);s=max(.7,np.nanstd(r[m]));m=m&(np.abs(r)<1.8*s)
    return Po.polyval(u,c)
class Eye:
    def __init__(s,im,sk,box,poly,out,wide=1):
        s.wide=wide
        a,b,c,d=[float(v) for v in box];s.box=box;s.sk=np.array(sk[::-1],np.float32);s.out=out;s.poly=np.array(poly,float);s.W=c-a;s.H=d-b;s.cy=(b+d)/2;s.cx=(a+c)/2
        s.x0,s.x1,s.y0,s.y1=int(a)-26,int(c)+27,int(b)-34,int(d)+30
        w=np.array([.114,.587,.299],np.float32);P=im[s.y0:s.y1,s.x0:s.x1,:3];s.P=cv2.resize(P,None,fx=Z,fy=Z,interpolation=cv2.INTER_CUBIC);s.L=s.P@w;s.sl=float(s.sk@w)
        h,W=s.L.shape;s.xs=(np.arange(W)+.5)/Z+s.x0;s.ys=(np.arange(h)+.5)/Z+s.y0
        s.mask=np.zeros((h,W),np.uint8);cv2.fillPoly(s.mask,[((s.poly-[s.x0,s.y0])*Z).astype(np.int32)],255)
        in_=s.mask>0;ink=s.L[in_&(s.L<np.percentile(s.L[in_],12))];s.il=float(np.median(ink));sel=in_&(np.abs(s.L-s.il)<12);s.ink=np.median(s.P[sel],0)
        s.dark=s.L<s.il+(s.sl-s.il)*.45
        X=np.arange(int(a+s.W*.03),int(c-s.W*.03));t=[];th=[]
        for x in X:
            j=int((x-s.x0)*Z);k=np.nonzero(s.dark[:,j]&in_[:,j])[0]
            if len(k)<2:t.append(np.nan);th.append(np.nan);continue
            r=next((r for r in np.split(k,np.nonzero(np.diff(k)>1)[0]+1) if len(r)>=1.8*Z),None)
            if r is None:t.append(np.nan);th.append(np.nan);continue
            t.append(s.ys[r[0]]);th.append(len(r)/Z)
        t,th=np.array(t),np.array(th);med=np.nanpercentile(th,30);th[th>1.7*med]=np.nan;s.X=X;s.t=fit(X,t,4);T=np.clip(fit(X,th,2),med*.6,med*1.5);s.T=T;s.med=med
    def top(s,x):return np.interp(x,s.X,s.t)
    def matte(s):   # 위 속눈썹(가닥 포함)만 남긴 먹선
        yt=s.top(s.xs);T=np.interp(s.xs,s.X,s.T);Y=s.ys[:,None];lo=s.il+(s.sl-s.il)*.18;hi=s.il+(s.sl-s.il)*.80
        a=np.clip((hi-s.L)/(hi-lo),0,1);a*=np.clip((yt+T-Y)*1.6+.5,0,1);m=cv2.dilate(s.mask,np.ones((2*Z+1,2*Z+1))) if s.wide else s.mask;a*=(m>0);a=cv2.GaussianBlur(a.astype(np.float32),(0,0),.75*Z);return np.clip((a-.5)*1.9+.5,0,1)
    def shift(s,a,du):   # 칸마다 위아래로 옮긴다
        h,W=a.shape;MX,MY=np.meshgrid(np.arange(W,dtype=np.float32),np.arange(h,dtype=np.float32));return cv2.remap(a.astype(np.float32),MX,MY-(du*Z).astype(np.float32),cv2.INTER_LINEAR)
    def erased(s):
        f=cv2.GaussianBlur(cv2.dilate(s.mask,np.ones((Z,Z))),(0,0),1.1*Z)[...,None]/255.;return s.P*(1-f)+s.sk*f
    def stroke(s,o,p0,p1,p2,w,col,al,tip=.25):   # 양 끝이 가는 선
        q=np.zeros(s.L.shape,np.uint8);t=np.linspace(0,1,90)[:,None];C=(1-t)**2*np.array(p0)+2*t*(1-t)*np.array(p1)+t*t*np.array(p2)
        for (x,y),k in zip(C,t[:,0]):cv2.circle(q,(int((x-s.x0)*Z*8),int((y-s.y0)*Z*8)),int(w*Z*4*(tip+(1-tip)*np.sin(np.pi*k)**.7)),255,-1,cv2.LINE_AA,3)
        q=q[...,None]/255.*al;return o*(1-q)+np.array(col,np.float32)*q
    def u(s):return np.clip((s.xs-s.X[0])/(s.X[-1]-s.X[0]),0,1)
    def put(s,im,o):
        h,W=s.y1-s.y0,s.x1-s.x0;im=im.copy();o=cv2.resize(o,(W,h),interpolation=cv2.INTER_AREA);f=np.zeros((h,W),np.float32);f[3:-3,3:-3]=1;f=cv2.GaussianBlur(f,(0,0),1.5)[...,None];p=im[s.y0:s.y1,s.x0:s.x1,:3];im[s.y0:s.y1,s.x0:s.x1,:3]=p*(1-f)+o*f;return im
    def inked(s,o,a):a=a[...,None];return o*(1-a)+s.ink*a
    def arch(s,rise,drop):   # 원래 속눈썹의 휨을 rise 로 바꾸고, 양 끝을 drop 높이에 둔다
        u=s.u();e0,e1=s.t[0],s.t[-1];ch=e0+(e1-e0)*u;arc=ch-s.top(s.xs);r=max(1.,arc.max());tilt=(e1-e0)*(u-.5)*.55;return s.cy+drop+tilt-arc*(rise/r)-s.top(s.xs)
    def smile(s,im,line=1):
        rise=np.clip(max(s.t[0],s.t[-1])-s.t.min(),.19*s.W,.27*s.W);du=s.arch(rise,.12*s.W);o=s.erased();sh=s.sk*.80+s.ink*.05
        if line:o=s.stroke(o,(s.cx-s.W*.24,s.cy+s.W*.24),(s.cx,s.cy+s.W*.30),(s.cx+s.W*.24,s.cy+s.W*.24),1.5,sh,.75)
        return s.put(im,s.inked(o,s.shift(s.matte(),du)))
    def blink(s,im):
        u=s.u();u2=u if s.out<0 else 1-u;cur=s.cy+s.H*(.06+.10*u2)+4*u*(1-u)*min(s.H*.34,s.W*.17);return s.put(im,s.inked(s.erased(),s.shift(s.matte(),cur-s.top(s.xs))))
    def droop(s,im,di,do):   # 윗꺼풀만 내린다. 안쪽(di)과 바깥쪽(do)을 다르게: 노려봄, 슬픔
        u=s.u();q=u if s.out>0 else 1-u;return s.soft(im,0,s.H*(di*(1-q)+do*q)*np.sin(np.pi*np.clip(u*.9+.05,0,1))**.5)
    def soft(s,im,k=1,lid=None):   # 눈웃음: 눈을 뜬 채 아랫꺼풀이 올라오고 윗꺼풀이 조금 내려온다
        u=s.u();yt=s.top(s.xs);T=np.interp(s.xs,s.X,s.T);du=s.H*.07*k*np.sin(np.pi*u) if lid is None else lid;low=s.box[3]-1-s.H*.27*k*np.sin(np.pi*u)**.8;Y=s.ys[:,None];a=np.clip((Y-(yt+du+T*.5))*1.5+.5,0,1)*np.clip((low-Y)*1.5+.5,0,1)*(cv2.GaussianBlur(s.mask,(0,0),Z*.6)/255.);o=s.erased();o=o*(1-a[...,None])+s.P*a[...,None]
        if k==0:a2=np.clip((Y-(yt+du+T*.5))*1.5+.5,0,1);f=cv2.GaussianBlur(s.mask,(0,0),Z*.6)/255.;up=(1-a2)*f;o=s.P*(1-up[...,None])+s.sk*up[...,None];return s.put(im,s.inked(o,s.shift(s.matte(),du)))
        m=(u>.16)&(u<.86);i=np.nonzero(m)[0];q=np.zeros(s.L.shape,np.uint8)
        for j in i:cv2.circle(q,(j*8,int((low[j]-s.y0)*Z*8)),int(Z*4*(.35+.75*np.sin(np.pi*(u[j]-.16)/.7))),255,-1,cv2.LINE_AA,3)
        q=q[...,None]/255.*.75;o=o*(1-q)+(s.ink*.7+s.sk*.3)*q
        return s.put(im,s.inked(o,s.shift(s.matte(),du)))
    def open(s,im,k=1):   # 놀란 눈: 위아래로 커진다
        u=s.u();h,W=s.L.shape;MX,_=np.meshgrid(np.arange(W,dtype=np.float32),np.arange(h));f=np.sin(np.pi*np.clip(u*1.0,0,1))**.6;yt=s.top(s.xs);T=np.interp(s.xs,s.X,s.T);yb=np.full(W,s.box[3]);U=s.H*.15*k*f+2*k*f;D=s.H*.09*k*f;Y=np.repeat(s.ys[:,None],W,1);S=Y.copy();p=20.
        nt=yt-U;nb=yb+D;A=Y<nt;S=np.where(A&(Y>yt-p),yt-p+(Y-yt+p)*(p/np.maximum(p-U,4)),S);B=(Y>=nt)&(Y<=nt+T);S=np.where(B,Y+U,S);C=(Y>nt+T)&(Y<nb);S=np.where(C,yt+T+(Y-nt-T)*((yb-yt-T)/np.maximum(nb-nt-T,1)),S);E=(Y>=nb)&(Y<yb+p);S=np.where(E,yb+(Y-nb)*(p/np.maximum(p-D,4)),S)
        return s.put(im,cv2.remap(s.P,MX,((S-s.y0)*Z-.5).astype(np.float32),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE))
