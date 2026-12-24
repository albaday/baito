# 주인공 목소리를 또렷하고 힘 있게: 대사마다 밝기를 고르게 맞추고, 작아지는 말끝을 끌어올린다.  python3 tools/voice_power.py me -14
import json,base64,subprocess,numpy as np,librosa,sys,warnings;warnings.filterwarnings('ignore')
SR=24000;w,target=sys.argv[1],float(sys.argv[2]);P=f'voice/clips/{w}.json';C=json.load(open(P));fr=np.fft.rfftfreq(1024,1/SR)
ff=lambda a,i:subprocess.run(['ffmpeg','-v','error']+a,input=i,capture_output=True,check=True).stdout
dec=lambda c:np.frombuffer(ff(['-i','-','-ac','1','-ar',str(SR),'-f','s16le','-'],base64.b64decode(c['src'].split(',')[1])),'<i2').astype(np.float32)/32768
def bright(y):Q=np.abs(librosa.stft(y,n_fft=1024,hop_length=256))**2;return 10*np.log10(Q[(fr>=2000)&(fr<5000)].mean()/Q[(fr>=200)&(fr<1000)].mean())
B0,B1=[],[]
for k,c in C.items():
    y=dec(c);b=bright(y);g=float(np.clip((target-b)*.7,0,7));B0.append(b)
    X=librosa.stft(y,n_fft=1024,hop_length=256);sh=g/(1+np.exp(-(np.log2(np.maximum(fr,30)/1700))*3.2))-np.where(fr>7000,g*.35,0)-3*np.exp(-(np.log2(np.maximum(fr,30)/330)/.6)**2)*(g/7);z=librosa.istft(X*(10**(sh/20))[:,None],hop_length=256,length=len(y))
    e=np.sqrt(np.convolve(z**2,np.ones(360)/360,'same')+1e-9);d=20*np.log10(e);pk=np.percentile(d,95);gain=np.where(d>pk-26,np.clip((pk-7-d)*.38,-2,6.5),0);gain=np.convolve(gain,np.hanning(1440)/np.hanning(1440).sum(),'same');z=z*10**(gain/20)
    m=len(z)//480;v=10*np.log10((z[:m*480].reshape(m,480)**2).mean(1)+1e-9);z*=10**((-16.5-10*np.log10((10**(v[v>v.max()-25]/10)).mean()))/20);z=np.tanh(z/.92)*.92;n=int(.01*SR);z[:n]*=np.linspace(0,1,n);z[-2*n:]*=np.linspace(1,0,2*n);B1.append(bright(z))
    h=SR//50;e2=np.array([np.sqrt((z[max(0,i-180):i+h+180]**2).mean()) for i in range(0,len(z)-h,h)]);d2=20*np.log10(e2+1e-6);t=np.percentile(d2,95);c['env']=''.join(np.base_repr(int(round(x*35)),36).lower() for x in np.clip((d2-(t-26))/26,0,1))
    c['src']='data:audio/mpeg;base64,'+base64.b64encode(ff(['-f','s16le','-ar',str(SR),'-ac','1','-i','-','-b:a','64k','-map_metadata','-1','-f','mp3','-'],(z*32767).clip(-32768,32767).astype('<i2').tobytes())).decode();c['len']=round(len(z)/SR*1000)
json.dump(C,open(P,'w'),ensure_ascii=False);print('밝기 전',np.percentile(B0,[10,50,90]).round(1),'후',np.percentile(B1,[10,50,90]).round(1))
