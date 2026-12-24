# 유난히 날카로운 녹음의 음색을 비슷한 인물들 평균에 맞춘다.  python3 tools/voice_tone.py miyamoto rin,suzuki,emma .75
import json,base64,subprocess,numpy as np,librosa,sys,warnings;warnings.filterwarnings('ignore')
SR=24000;w,ref,amt=sys.argv[1],sys.argv[2].split(','),float(sys.argv[3])
ff=lambda a,i:subprocess.run(['ffmpeg','-nostdin','-v','error']+a if i is None else ['ffmpeg','-v','error']+a,input=i,capture_output=True,check=True).stdout
dec=lambda c:np.frombuffer(ff(['-i','-','-ac','1','-ar',str(SR),'-f','s16le','-'],base64.b64decode(c['src'].split(',')[1])),'<i2').astype(np.float32)/32768
fr=np.fft.rfftfreq(1024,1/SR);C3=100*2**(np.arange(0,20.4)/3)
def spec(Y):
    P=np.concatenate([np.abs(librosa.stft(y,n_fft=1024,hop_length=256))**2 for y in Y],1);e=P.sum(0);P=P[:,e>np.percentile(e,40)].mean(1);b=np.array([10*np.log10(P[(fr>=c/1.19)&(fr<c*1.19)].mean()+1e-12) for c in C3]);return b-b[(C3>250)&(C3<1500)].mean()
L=lambda x:json.load(open(f'voice/clips/{x}.json'));C=L(w);Y={k:dec(c) for k,c in C.items()}
T=np.mean([spec([dec(c) for c in list(L(r).values())[:60]]) for r in ref],0);S=spec(Y.values());g=np.clip((T-S)*amt,-9,3);g=np.convolve(np.pad(g,1,'edge'),[.25,.5,.25],'valid');g[C3<160]=np.minimum(g[C3<160],0)
G=10**(np.interp(np.log(np.maximum(fr,20)),np.log(C3),g)/20)[:,None]
for k,y in Y.items():
    z=librosa.istft(librosa.stft(y,n_fft=1024,hop_length=256)*G,hop_length=256,length=len(y));z*=np.sqrt((y**2).mean()/((z**2).mean()+1e-12));m=abs(z).max();z=np.tanh(z/.9)*.9 if m>.9 else z
    C[k]['src']='data:audio/mpeg;base64,'+base64.b64encode(ff(['-f','s16le','-ar',str(SR),'-ac','1','-i','-','-b:a','56k','-map_metadata','-1','-f','mp3','-'],(z*32767).clip(-32768,32767).astype('<i2').tobytes())).decode()
json.dump(C,open(f'voice/clips/{w}.json','w'),ensure_ascii=False)
f=lambda a:dict(zip(C3.round().astype(int).tolist()[2::3],a.round(1).tolist()[2::3]));print('전 차이',f(S-T));print('후 차이',f(spec([dec(c) for c in C.values()])-T))
