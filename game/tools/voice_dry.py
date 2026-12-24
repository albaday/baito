# 녹음의 방 울림과 배경 잡음을 줄인다.  python3 tools/voice_dry.py <in.wav> <out.wav> [세기 0~1]
import sys,numpy as np
from scipy.io import wavfile
from scipy.signal import stft,istft
from scipy.ndimage import uniform_filter1d
from nara_wpe.wpe import wpe
a,b=sys.argv[1:3];K=float(sys.argv[3]) if len(sys.argv)>3 else 1
sr,x=wavfile.read(a);x=x.astype(np.float64)/32768;N,H=768,192
F,T,X=stft(x,sr,nperseg=N,noverlap=N-H)
# 1) 선형 예측으로 늦은 울림을 뺀다 (말소리는 그대로 두는 방식)
Y=np.empty_like(X);L=int(12*sr/H)
for s in range(0,X.shape[1],L):
    s0=max(0,s-60);seg=X[:,s0:s+L]
    w=wpe(seg[:,None,:],taps=12,delay=3,iterations=3,psd_context=1)[:,0,:] if seg.shape[1]>60 else seg
    Y[:,s:s+L]=w[:,s-s0:]
P0,P=abs(X)**2,abs(Y)**2
# 2) 남은 꼬리: 30ms 전 에너지가 지수로 줄어든 만큼을 울림으로 보고 살짝 누른다
dt=H/sr;t60=.30;dl=4;dec=10**(-6*dt/t60);R=np.zeros_like(P)
for t in range(dl,P.shape[1]):R[:,t]=dec*R[:,t-1]+(1-dec)*P0[:,t-dl]
R*=10**(-6*dl*dt/t60)*K
# 3) 배경 잡음: 조용한 구간의 평균
q=P.sum(0);n=P[:,q<=np.percentile(q,8)].mean(1,keepdims=True)*1.5
G=np.sqrt(np.clip(1-(R+n)/(uniform_filter1d(P,3,axis=0)+1e-12),0,1));G=np.maximum(uniform_filter1d(uniform_filter1d(G,3,axis=0),3,axis=1),.13)
_,y=istft(Y*G,sr,nperseg=N,noverlap=N-H);y=y[:len(x)];y=np.pad(y,(0,len(x)-len(y)))
wavfile.write(b,sr,(np.clip(y,-1,1)*32767).astype(np.int16))
