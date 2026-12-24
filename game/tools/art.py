# 새 그림(1254px, 투명 배경)을 게임 부품으로 자른다.  python3 tools/art.py <폴더> <id>
# 폴더: normal.png [happy.png worry.png angry.png] spec.json. 없는 표정은 평소 얼굴로 채운다
import sys,json,os,numpy as np,cv2
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from eyes import Eye
D,ID=sys.argv[1:3];S=json.load(open(D+'/spec.json'));cx,cy,cs=S['crop'];K=627/cs;OUT=round(cs)   # crop: 왼쪽 위 x,y,한 변(원본 px)
def load(f):
    im=cv2.imread(f,cv2.IMREAD_UNCHANGED);im=im if im.shape[2]==4 else cv2.cvtColor(im,cv2.COLOR_BGR2BGRA)
    n,lb,st,_=cv2.connectedComponentsWithStats((im[...,3]>70).astype(np.uint8));k=1+st[1:,4].argmax();im[...,3][cv2.dilate((lb==k).astype(np.uint8),np.ones((9,9)))==0]=0;a=im[...,3:]/255.;im=im.astype(np.float32);im[...,:3]*=a;return im            # 곱해 둔 색으로 다뤄야 가장자리가 깨끗하다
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
base=crop(N);save(ID,base,88)
src={'normal':base}
def over(o):   # 안경테처럼 눈 위에 얹힌 것은 원래 그림을 다시 덮는다
    for x0,y0,x1,y1 in S.get('keep',[]):
        a,b,c,d=[round(v) for v in(x0-cx,y0-cy,x1-cx,y1-cy)];o[b:d,a:c]=base[b:d,a:c]
    return o
bgr=lambda h:np.array([int(h[i:i+2],16) for i in(5,3,1)],np.float32)
def noMouth(im,box):   # 입을 지운 피부 조각
    b=im.copy();x,y,w,h=[v/K for v in box];p=4;x0,y0,x1,y1=int(x)+p,int(y)+p,int(x+w)-p,int(y+h)-p
    u=b[...,:3].clip(0,255).astype(np.uint8);m=np.zeros(u.shape[:2],np.uint8);m[y0:y1,x0:x1]=255;q=cv2.inpaint(u[y0-20:y1+20,x0-20:x1+20],m[y0-20:y1+20,x0-20:x1+20],9,cv2.INPAINT_TELEA);b[y0-20:y1+20,x0-20:x1+20,:3]=cv2.GaussianBlur(q,(0,0),1.2)*(m[y0-20:y1+20,x0-20:x1+20,None]>0)+b[y0-20:y1+20,x0-20:x1+20,:3]*(m[y0-20:y1+20,x0-20:x1+20,None]==0);return b
skin=lambda im,box:part(noMouth(im,box),box,S.get('sf',4))
PEN={'w':2,'open':.36,'ink':'#38200f','low':'#8d4d3c','inn':'#74302d','tng':'#e08d84','lip':5.4,'lipc':'#f6b69d','hi':1,**S.get('pen',{})}
def mouth(im,L,o):   # puppet.js 의 mouth()와 같은 입을 그림에 직접 그린다
    b=noMouth(im,S['skin']['normal']);Z=6;H0,W0=b.shape[:2];x0,y0,x1,y1,sag=L;W=x1-x0;H=W*PEN['open']*o;up=sag-H*(.02 if sag<0 else .13);dn=sag+H*.92;th=PEN['lip']*(1-.22*o);s=Z/K;t=np.linspace(0,1,80)
    bx,by=int(x0/K)-14,int(y0/K)-16;bw,bh=int(W/K)+28,int(46/K);X=lambda u:((x0+W*u)/K-bx)*Z;Yq=lambda u,d:((y0+(y1-y0)*u+4*u*(1-u)*d)/K-by)*Z;Yf=lambda u,d:((y0+(y1-y0)*u+np.maximum(0,4*u*(1-u))**.62*d)/K-by)*Z
    C=cv2.resize(b[by:by+bh,bx:bx+bw,:3],(bw*Z,bh*Z),interpolation=cv2.INTER_CUBIC);P=lambda *a:[np.stack([np.concatenate([q[0] for q in a]),np.concatenate([q[1] for q in a])],1).round().astype(np.int32)]
    if PEN.get('sh'):
        sw,sy,st,sc=PEN['sh'];c=(x0+x1)/2;yy=y0+(y1-y0)/2+sy+max(0,dn-sag)*.8;px=lambda x:(x/K-bx)*Z;py=lambda y:(y/K-by)*Z;q=2*t-1;e=(1-q*q);cv2.fillPoly(C,P((px(c+sw*q),py(yy-.15*e)),(px(c+sw*q[::-1]),py(yy+st*e[::-1]))),bgr(sc).tolist())
    if PEN.get('ul'):
        uu=.06+.88*t;h=PEN['ul']*np.maximum(0,4*t*(1-t))**.6*(1-.3*np.exp(-((t-.5)/.09)**2));cv2.fillPoly(C,P((X(uu),Yq(uu,up)),(X(uu[::-1]),(Yq(uu,up)-h*s)[::-1])),bgr(PEN['ulc']).tolist())
    u=.11+.78*t;v=(u-.11)/.78
    if PEN['lipc']:cv2.fillPoly(C,P((X(u),Yf(u,dn-.4)),(X(u[::-1]),(Yf(u,dn-.4)+th*4*v*(1-v)*s)[::-1])),bgr(PEN['lipc']).tolist())
    if H>.6:
        M=np.zeros(C.shape[:2],np.uint8);cv2.fillPoly(M,P((X(t),Yq(t,up)),(X(t[::-1]),Yf(t[::-1],dn))),255);I=C.copy();I[:]=bgr(PEN['inn']);cv2.ellipse(I,(int(X(.5)),int(Yq(.5,0)+(dn+H*.06)*s)),(int(W*.33*s),int(H*.55*s)),0,0,360,bgr(PEN['tng']).tolist(),-1)
        if o>.7:I[(np.arange(I.shape[0])[:,None]<np.interp(np.arange(I.shape[1]),X(t),Yq(t,up))+H*.2*s)]=(236,243,250)
        C=np.where(M[...,None]>0,I,C);cv2.polylines(C,P((X(t),Yf(t,dn))),False,bgr(PEN['low']).tolist(),max(1,int(PEN['w']*.62*s)))
    g=.055*PEN.get('gap',1)*max(0,1-H/2.5)
    for a,e in((0,.5-g),(.5+g,1)):
        for q in np.linspace(a,e,160):cv2.circle(C,(int(X(q)),int(Yq(q,up))),max(1,int(PEN['w']*(.27+.25*abs(2*q-1)**1.4)*s)),bgr(PEN['ink']).tolist(),-1)
    b[by:by+bh,bx:bx+bw,:3]=cv2.resize(C,(bw,bh),interpolation=cv2.INTER_AREA);return b
def brows(im,inn,out):   # 눈썹의 안쪽 끝과 바깥 끝을 위아래로 당긴다 (+는 아래, 원본 px)
    H,W=im.shape[:2];X,Y=np.meshgrid(np.arange(W,dtype=np.float32),np.arange(H,dtype=np.float32));D=np.zeros((H,W),np.float32)
    for (ix,iy),(ox,oy) in S['brows']:
        ix,iy,ox,oy=ix-cx,iy-cy,ox-cx,oy-cy;u=np.clip((X-ix)/(ox-ix),-.35,1.35);cyy=iy+(oy-iy)*u-3;fx=np.clip(1-np.maximum(0,np.maximum(-u,u-1))/.35,0,1);D+=(inn+(out-inn)*u.clip(0,1))*np.exp(-((Y-cyy)/13)**2/2)*fx
    if 'browlim' in S:D*=np.clip((S['browlim']-cy-Y)/6,0,1)
    return cv2.remap(im,X,Y-D,cv2.INTER_CUBIC)
# 표정: happy worry angry shock sad 를 평소 그림에서 만든다. 폴더에 같은 이름의 그림이 있으면 그것을 쓴다
EY=[]
for e,o in zip(S['lids'],(-1,1)):
    q=np.array(e['poly'],float)-[round(cx),round(cy)];EY.append(Eye(base,S['skinc'],[q[:,0].min()+2,q[:,1].min()+3,q[:,0].max()-2,q[:,1].max()-3],q,o,'keep' not in S))
def eyes(im,f,*a):
    for e in EY:im=getattr(e,f)(im,*a)
    return over(im)
L=S['lip'];x0,y0,x1,y1,sag=L['normal'];c=(x0+x1)/2;w=(x1-x0)*.27;ym=(y0+y1)/2;L['shock']=[round(v,1) for v in(c-w,ym+.5,c+w,ym+.5,1.2)];L['sad']=[round(v,1) for v in(x0+4,y0+2.6,x1-4,y1+2.6,-2.4)]
op=PEN['open'];box=S['skin']['normal'];bot=max(L['happy'][1],L['happy'][3])+L['happy'][4]+(L['happy'][2]-L['happy'][0])*op*.95+PEN['lip']+9
S['skin']['normal']=box;clean=noMouth(base,box);big=[box[0]-3,box[1],box[2]+6,max(box[3],round(bot-box[1]))]
def ooh(im,L):   # 놀라서 동그랗게 벌어진 입
    b=noMouth(im,box);Q=6;w=(x1-x0)/K;c=((x0+x1)/2/K,ym/K+w*.17);rx,ry=w*.235,w*.27;X0,Y0=int(c[0]-w*.6),int(c[1]-w*.55);n=int(w*1.2);C=cv2.resize(b[Y0:Y0+n,X0:X0+n,:3],None,fx=Q,fy=Q,interpolation=cv2.INTER_CUBIC);t=np.linspace(0,2*np.pi,160);pt=lambda k,dy=0:np.stack([(c[0]-X0+rx*k*np.sign(np.cos(t))*np.abs(np.cos(t))**.9)*Q,(c[1]-Y0+dy+ry*k*np.sin(t)*np.where(np.sin(t)<0,.86,1.05))*Q],1).round().astype(np.int32)
    if PEN['lipc']:cv2.fillPoly(C,[pt(1.0,PEN['lip']*.45)],bgr(PEN['lipc']).tolist())
    if PEN.get('sh'):sw,sy,st,sc=PEN['sh'];cv2.ellipse(C,(int((c[0]-X0)*Q),int((c[1]-Y0+ry*1.05+7)*Q)),(int(sw/K*.7*Q),int(st*Q)),0,0,180,bgr(sc).tolist(),-1,cv2.LINE_AA)
    M=np.zeros(C.shape[:2],np.uint8);cv2.fillPoly(M,[pt(1)],255);I=C.copy();I[:]=bgr(PEN['inn']);cv2.ellipse(I,(int((c[0]-X0)*Q),int((c[1]-Y0+ry*1.12)*Q)),(int(rx*.8*Q),int(ry*.62*Q)),0,0,360,bgr(PEN['tng']).tolist(),-1);C=np.where(M[...,None]>0,I,C);p=pt(1)
    for k in range(160):
        u=(1-np.sin(t[k]))/2;cv2.circle(C,tuple(int(v) for v in p[k]),max(1,int(Q*(.55+.75*u**2))),bgr(PEN['ink']).tolist() if u>.35 else bgr(PEN['low']).tolist(),-1,cv2.LINE_AA)
    b[Y0:Y0+n,X0:X0+n,:3]=cv2.resize(C,(n,n),interpolation=cv2.INTER_AREA);return b
SHEET=D+'/sheet.png';SPR={}
if os.path.exists(SHEET):   # ChatGPT 가 그린 표정 모음이 있으면 그것을 쓴다
    from sheet import split,lips
    fb=[int(v) for v in(cx+S['face'][0]/K,cy+S['face'][1]/K,cx+(S['face'][0]+S['face'][2])/K,cy+(S['face'][1]+S['face'][3])/K)];R=split(SHEET,cv2.imread(D+'/normal.png',cv2.IMREAD_UNCHANGED),fb)
    if S.get('iris'):   # 눈동자 색을 평소 그림과 같게 (gray: 채도를 뺀다)
        x0_,y0_,x1_,y1_=int(cx+S['eye'][0]/K),int(cy+S['eye'][1]/K)-6,int(cx+(S['eye'][0]+S['eye'][2])/K),int(cy+(S['eye'][1]+S['eye'][3])/K)
        for m in R:
            e=R[m][y0_:y1_,x0_:x1_,:3];b_,g_,r_=e[...,0],e[...,1],e[...,2];lum=e@np.array([.114,.587,.299],np.float32);w_=np.clip((b_-r_-4)/14,0,1) if S['iris']=='blue' else np.clip((r_-b_-25)/40,0,1)*np.clip((150-lum)/25,0,1)
            if S['iris']!='blue':
                M_=np.zeros(w_.shape,np.float32)
                for q in S['lids']:
                    c_=np.array(q['poly']).mean(0);cv2.circle(M_,(int(c_[0]-x0_),int(c_[1]-y0_)),20,1,-1)
                w_*=cv2.GaussianBlur(M_,(0,0),1.5)
            t_=np.stack([lum*.95+3,lum*.97+2,lum],-1) if S['iris']=='blue' else np.stack([lum*.80+4,lum*.84+4,lum*.93+6],-1);e[...]=e*(1-w_[...,None])+t_*w_[...,None]
    # 표정 그림의 피부색을 자리마다 평소 그림에 맞춘다 (그림마다 볼, 턱의 색이 조금씩 달라서 입 둘레에 네모가 비쳤다)
    nb=cv2.imread(D+'/normal.png',cv2.IMREAD_UNCHANGED).astype(np.float32);sk0=np.median(nb[int(fb[1]+(fb[3]-fb[1])*.5):int(fb[1]+(fb[3]-fb[1])*.62),int(fb[0]+(fb[2]-fb[0])*.35):int(fb[0]+(fb[2]-fb[0])*.65),:3].reshape(-1,3),0)
    near=lambda q:(np.abs(q[...,:3].astype(np.float32)-sk0).max(2)<26)&(q[...,3]>250)
    for m in R:
        q=R[m].astype(np.float32);w_=cv2.erode((near(nb)&near(q)).astype(np.uint8),np.ones((3,3))).astype(np.float32);d_=(nb[...,:3]-q[...,:3])*w_[...,None];B_=lambda x,s_:cv2.GaussianBlur(x,(0,0),s_);W1,W2=B_(w_,9),B_(w_,34);lo=(B_(d_,9)+.15*B_(d_,34))/(W1+.15*W2+1e-3)[...,None]
        on=cv2.GaussianBlur((np.abs(q[...,:3]-sk0).max(2)<44).astype(np.float32),(0,0),1.2)[...,None];q[...,:3]=np.clip(q[...,:3]+np.clip(lo,-16,16)*on,0,255);R[m]=q.astype(R[m].dtype)
    # 얼굴 윤곽, 귀, 옆머리는 평소 그림을 그대로 둔다 (표정 그림의 턱선이 조금 달라 두 겹으로 보였다). 눈썹 높이에서는 앞머리까지, 그 아래는 얼굴 안쪽만 바꾼다
    e0,e1,e2,e3=[int(cx+S['eye'][0]/K),int(cy+S['eye'][1]/K),int(cx+(S['eye'][0]+S['eye'][2])/K),int(cy+(S['eye'][1]+S['eye'][3])/K)];H_,W_=nb.shape[:2]
    sk_=(near(nb)|((np.abs(nb[...,:3]-sk0).max(2)<70)&(nb[...,3]>250))).astype(np.uint8);sk_[:e1]=0;sk_=cv2.morphologyEx(sk_,cv2.MORPH_OPEN,np.ones((3,3)));lb=cv2.connectedComponents(sk_)[1];ny,nx=int(fb[1]+(fb[3]-fb[1])*.56),(e0+e2)//2-14
    face_=(lb==lb[ny,nx]).astype(np.uint8);C_,_=cv2.findContours(face_,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);cv2.drawContours(face_,C_,-1,1,-1);hull=cv2.convexHull(max(C_,key=cv2.contourArea));hm=np.zeros((H_,W_),np.uint8);cv2.fillConvexPoly(hm,hull,1)
    yy_,xx_=np.mgrid[0:H_,0:W_];wide=((xx_>e0-16)&(xx_<e2+16)).astype(np.uint8);inn=np.where(yy_<e3+2,wide,hm*wide).astype(np.uint8);dist_=cv2.distanceTransform(inn,cv2.DIST_L2,5);wm=np.clip((dist_-np.where(yy_<e3-6,1,9))/7,0,1).astype(np.float32);wm=cv2.GaussianBlur(wm,(0,0),1.5)[...,None]
    for m in R:q=R[m].astype(np.float32);R[m]=(nb*(1-wm)+q*wm).astype(R[m].dtype)
    g=lambda x,y:((x-cx)*K,(y-cy)*K);bx=S['skin']['normal'];zone=[int(cx+bx[0]/K)-26,int(cy+bx[1]/K)+S.get('mz',0),int(cx+(bx[0]+bx[2])/K)+26,int(cy+(bx[1]+bx[3])/K)+S.get('mb',26)];ext=[1e9,1e9,0,0]
    for m in('happy','shock','worry','sad','angry'):
        im=crop(R[m]);src[m]=im;save(f'{ID}-{m}',part(im,S['face'],10),90);Z4=[zone[0]-24,zone[1]-6,zone[2]+24,zone[3]+22] if m=='happy' else zone;B4,Q4=lips(R[m],S['skinc'],Z4);ext=[min(ext[0],B4[0]),min(ext[1],B4[1]),max(ext[2],B4[2]),max(ext[3],B4[3])]
        a0,b0=g(Q4[0]+1.5,Q4[1]);a1,b1=g(Q4[2]-1.5,Q4[3]);L[m]=[round(v,1) for v in(a0,b0,a1,b1,(Q4[4]-(Q4[1]+Q4[3])/2)*K)]
        if m in('happy','shock') and (B4[3]-B4[1])*K>7:q0=g(B4[0]-5,B4[1]-5);q1=g(B4[2]+5,B4[3]+6);SPR[m]=[round(v,1) for v in(*q0,q1[0]-q0[0],q1[1]-q0[1],g(0,min(Q4[1],Q4[3]))[1] if m=='happy' else (q0[1]+q1[1])/2)]
        print(m,'입',B4,L[m])
    q0=g(ext[0]-17,ext[1]-17);q1=g(ext[2]+17,ext[3]+17);big=[round(min(big[0],q0[0])),round(min(big[1],q0[1])),0,0];big[2]=round(max(box[0]+box[2]+3,q1[0]))-big[0];big[3]=round(max(box[1]+box[3],q1[1]))-big[1]
    bl=part(crop(R['blink']),S['eye'],6);save(f'{ID}-blink',bl,90)
else:
    AUTO={'happy':lambda:mouth(brows(eyes(base,'soft',S.get('soft',1.0)),-3,-2),L['happy'],1),'worry':lambda:mouth(brows(eyes(base,'droop',.0,.16),-8,5),L['worry'],.3),'angry':lambda:mouth(brows(eyes(base,'droop',.26,.04),9,-3),L['angry'],0),
     'shock':lambda:ooh(brows(eyes(base,'open',1),*S.get('shb',(-12,-8))),L['shock']),'sad':lambda:mouth(brows(eyes(base,'droop',.04,.30),-10,6),L['sad'],0)}
    for m,f in AUTO.items():
        g=f'{D}/{m}.png';src[m]=crop(aligned(g)) if os.path.exists(g) else f();save(f'{ID}-{m}',part(src[m],S['face'],10),86)
    save(f'{ID}-blink',part(eyes(base,'blink'),S['eye'],6),88)
save(f'{ID}-skin',part(clean,big,S.get('sf',9)),94)
S['skin']={k:big for k in('normal','happy','angry','worry','shock','sad')}
import re
t=open('site/actor.js').read();i=t.index('const GEO=')+10;j=t.index('\n',i);G=json.loads(t[i:j].rstrip(';'));G[ID]={'w':627,**{k:S[k] for k in('face','eye','skin','lip')},'pen':PEN,**({'spr':SPR} if SPR else {})}; # pen: 선 굵기, 색, 벌림
open('site/actor.js','w').write(t[:i]+json.dumps(G)+';'+t[j:])
