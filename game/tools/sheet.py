# 표정 모음 한 장(가로 3칸 × 세로 2칸: 활짝 놀람 걱정 / 슬픔 화남 눈감음)을 평소 그림에 맞춰 얼굴별로 나눈다
import cv2,numpy as np
NM=['happy','shock','worry','sad','angry','blink']
def flat(im,bg=255):a=im[...,3:].astype(np.float32)/255;return im[...,:3].astype(np.float32)*a+bg*(1-a)
gray=lambda im:cv2.cvtColor(flat(im).clip(0,255).astype(np.uint8),cv2.COLOR_BGR2GRAY)
def split(f,base,face):   # base: 평소 그림 RGBA, face: 얼굴 상자(원본 px)
    s=cv2.imread(f,cv2.IMREAD_UNCHANGED);s=s if s.shape[2]==4 else cv2.cvtColor(s,cv2.COLOR_BGR2BGRA);H,W=s.shape[:2];x0,y0,x1,y1=face;B=gray(base);sf=cv2.SIFT_create(6000);f0,d0=sf.detectAndCompute(B[:y1+140],None);out={}
    for k,n in enumerate(NM):
        a,b=int(k%3*W/3),int(k//3*H/2);c=s[b:b+H//2,a:a+W//3].copy();num,lb,st,_=cv2.connectedComponentsWithStats((c[...,3]>70).astype(np.uint8));j=1+st[1:,4].argmax();c[...,3][cv2.dilate((lb==j).astype(np.uint8),np.ones((5,5)))==0]=0
        C=gray(c);f1,d1=sf.detectAndCompute(C,None);m=[p for p,q in cv2.BFMatcher().knnMatch(d1,d0,k=2) if p.distance<.78*q.distance];M,inl=cv2.estimateAffinePartial2D(np.float32([f1[p.queryIdx].pt for p in m]),np.float32([f0[p.trainIdx].pt for p in m]),ransacReprojThreshold=4,maxIters=5000)
        # 다듬기: 눈썹, 눈, 입을 뺀 얼굴 둘레와 머리카락으로 맞춘다
        mk=np.zeros_like(B);mk[max(0,y0-120):y1+60,x0-60:x1+60]=255;mk[y0+8:y1-34,x0+26:x1-26]=0;Mi=cv2.invertAffineTransform(M).astype(np.float32)
        try:cc,Mi=cv2.findTransformECC(cv2.GaussianBlur(B,(0,0),1.5),cv2.GaussianBlur(C,(0,0),1.2),Mi,cv2.MOTION_AFFINE,(3,400,1e-6),mk,5)
        except cv2.error:cc=0
        c=c.astype(np.float32);c[...,:3]*=c[...,3:]/255;o=cv2.warpAffine(c,Mi,(base.shape[1],base.shape[0]),flags=cv2.INTER_CUBIC|cv2.WARP_INVERSE_MAP);o[...,3:]=o[...,3:].clip(0,255);print(n,'짝',int(inl.sum()),'맞춤',round(float(cc),4),'배율',round(1/float(np.hypot(Mi[0,0],Mi[1,0])),3))
        # 색 맞추기: 먹선, 볼 피부, 흰색 세 점을 평소 그림과 같게 잇는다 (흰자와 이빨에 색이 물들지 않게)
        ck=(slice(y0+int((y1-y0)*.44),y0+int((y1-y0)*.60)),slice(x0+int((x1-x0)*.30),x0+int((x1-x0)*.70)));z=cv2.erode(((base[...,3]>250)&(o[...,3]>250)).astype(np.uint8),np.ones((5,5)))>0;z&=mk>0
        for ch in range(3):
            a0,a1=np.percentile(o[...,ch][z],2),np.median(o[ck][...,ch]);b0,b1=np.percentile(base[...,ch][z],2),np.median(base[ck][...,ch]);o[...,ch]=np.interp(o[...,ch],[0,a0+1e-3,a1,255.01],[0,b0,b1,255])
        print('   피부 차이',[round(float(np.median(o[ck][...,c])-np.median(base[ck][...,c])),1) for c in range(3)],'머리',[round(float(np.median(o[...,c][z&(base[...,:3].astype(int).sum(2)<np.median(base[ck].astype(int)[...,:3].sum(2))*.8)])-np.median(base[...,c][z&(base[...,:3].astype(int).sum(2)<np.median(base[ck].astype(int)[...,:3].sum(2))*.8)])),1) for c in range(3)])
        out[n]=o
    return out

def lips(im,sk,zone):   # 표정 그림에서 입을 찾는다 → (둘러싼 상자, 입꼬리와 가운데)
    x0,y0,x1,y1=zone;d=np.abs(im[y0:y1,x0:x1,:3]-np.array(sk[::-1],np.float32)).sum(2);m=(d>70).astype(np.uint8);n,lb,st,_=cv2.connectedComponentsWithStats(cv2.dilate(m,np.ones((1,7))));W_,H_=x1-x0,y1-y0;sc=[st[i,2]*(st[i,0]>1 and st[i,1]>1 and st[i,0]+st[i,2]<W_-1 and st[i,1]+st[i,3]<H_-1 and abs(st[i,0]+st[i,2]/2-W_/2)<W_*.16) for i in range(1,n)];k=1+int(np.argmax(sc));keep=(lb==k)&(m>0);Y,X=np.nonzero(keep);xs=np.unique(X);top=lambda x:Y[X==x].min();mid=lambda a:float(np.median(Y[a]))
    l=mid(X<=xs[0]+3);r=mid(X>=xs[-1]-3);c=(xs[0]+xs[-1])/2;cy=float(np.median(Y[np.abs(X-c)<(xs[-1]-xs[0])*.12]));return [x0+int(xs[0]),y0+int(Y.min()),x0+int(xs[-1]),y0+int(Y.max())],[x0+float(xs[0]),y0+l,x0+float(xs[-1]),y0+r,y0+cy]
