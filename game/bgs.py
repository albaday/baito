# 가로 가게 그림 → 시간대별 배경. 유리문 밖의 빛을 바꾸고, 세로로 잘라 살짝 흐리게
import cv2,numpy as np
from PIL import Image
S=np.asarray(Image.open('art/store.webp').convert('RGB')).astype(np.float32)/255;H,W=S.shape[:2];rng=np.random.default_rng(4)
def poly(ps):
    m=np.zeros((H,W),np.float32)
    for p in ps:cv2.fillPoly(m,[np.array(p,np.int32)],1.)
    return cv2.GaussianBlur(m,(0,0),1.5)
glass=poly([[(650,258),(703,256),(703,300),(650,303)],[(716,250),(842,238),(842,284),(716,294)],[(857,234),(922,230),(922,277),(857,281)],[(650,322),(704,320),(704,522),(650,520)],[(712,322),(770,320),(770,528),(712,525)],[(780,320),(845,316),(845,372),(812,376),(812,535),(780,530)],[(857,306),(922,303),(922,352),(857,358)],[(1040,188),(1112,155),(1112,222),(1040,242)],[(1132,138),(1200,102),(1200,195),(1132,212)],[(1040,262),(1112,245),(1112,310),(1040,316)],[(1132,238),(1200,222),(1200,300),(1132,306)]])
fridge=poly([[(292,322),(604,322),(604,508),(376,508),(376,370),(292,370)]])
lights=(S.min(2)>.955).astype(np.float32);lights[250:]=0
def bloom(x,m,s,k):return x+cv2.GaussianBlur(x*m[...,None],(0,0),s)*k
def out(top,bot,spots,seed):
    y=np.linspace(0,1,H)[:,None,None];a=np.array(top)[None,None];b=np.array(bot)[None,None];t=np.clip((y-.12)/.46,0,1);g=np.repeat(a*(1-t)+b*t,W,1).astype(np.float32);r=np.random.default_rng(seed)
    for _ in range(spots):
        x=int(r.choice([r.integers(650,925),r.integers(1035,1200)]));yy=int(r.integers(300,500) if x<930 else r.integers(200,310));c=np.array([(1,.74,.36),(1,.46,.3),(.7,.85,1),(1,.86,.55)][r.integers(4)],np.float32);l=np.zeros((H,W),np.float32);cv2.circle(l,(x,yy),int(r.integers(5,13)),float(r.uniform(.35,.9)),-1,cv2.LINE_AA);g+=cv2.GaussianBlur(l,(0,0),2.2)[...,None]*c
    return g
def grade(mul,gam,tint,sat,g,gk,fr,li,floor=None):
    x=S**gam*mul*np.array(tint,np.float32);l=x.mean(2,keepdims=True);x=l+(x-l)*sat
    detail=.72+.45*S.mean(2,keepdims=True);m=glass[...,None]*gk;x=x*(1-m)+g*detail*m
    x=x*(1+fridge[...,None]*fr*np.array((.72,1,1.12)));x=bloom(x,fridge,26,.32*fr);x=bloom(x,lights,18,li);x=bloom(x,glass,30,.28)
    # 바닥에 문밖의 빛
    f=np.zeros((H,W),np.float32);cv2.fillPoly(f,[np.array([(655,540),(815,545),(700,900),(330,900)])],1.);x+=cv2.GaussianBlur(f,(0,0),34)[...,None]*np.array(floor or (0,0,0),np.float32)
    return np.clip(x,0,1.3)
def soft(x):return np.clip(1-np.exp(-x*1.55)*1.0,0,1)*1.12
V={'dusk':grade(.92,1.22,(1.06,.95,.82),1.16,out((.62,.42,.62),(1.25,.72,.36),5,1),.9,.12,.5,(.26,.13,.02)),
   'eve':grade(.70,1.3,(1.02,.94,.88),1.2,out((.03,.05,.14),(.13,.12,.24),34,7),.95,.42,.75,(.03,.05,.12)),
   'night':grade(.47,1.32,(.84,.93,1.14),1.1,out((.01,.02,.07),(.05,.07,.16),30,9),.96,1.15,.9,(.0,.03,.09))}
for n,x in V.items():
    x=np.clip(x,0,1);im=(x*255).astype(np.uint8)
    if n!='dusk' or 1:
        Image.fromarray(im).resize((1000,750),Image.LANCZOS).save(f'site/stage/store-{n}.webp',quality=80,method=6)
    y0,y1,x0=118,1080,408;w=int((y1-y0)*.49);p=cv2.copyMakeBorder(x,0,max(0,y1-H),0,0,cv2.BORDER_REFLECT)[y0:y1,x0:x0+w]
    p=cv2.resize(p,(760,int(760/.49)),interpolation=cv2.INTER_CUBIC);p=cv2.GaussianBlur(p,(0,0),3.2)
    p+=rng.normal(0,.008,p.shape[:2])[...,None];Image.fromarray((np.clip(p,0,1)*255).astype(np.uint8)).save(f'site/stage/bg-{n}.webp',quality=76,method=6)
