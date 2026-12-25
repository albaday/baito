# 녹음 파일 하나를 대사별로 잘라 voice/clips/<누구>.json 에 넣는다.  python3 tools/voice_cut.py <mp3> <대본 번호>
import json,sys,re,subprocess,base64,os,numpy as np
f,no=sys.argv[1],int(sys.argv[2]);S=json.load(open('voice/script.json'));o=next(x for x in S if x['no']==no);L=o['lines'];SR=24000
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True,check=True).stdout,'<i2').astype(np.float32)/32768
r=np.sqrt(np.convolve(x**2,np.ones(480)/480,'same')[::240]+1e-12);db=20*np.log10(r);top=np.percentile(db,95);on=db>top-34
seg=[];i=0
while i<len(on):
    if on[i]:
        j=i
        while j<len(on) and on[j]:j+=1
        if j-i>3:seg.append([i/100,j/100])
        i=j
    else:i+=1
kana=lambda t:len(re.sub(r'[ゃゅょ。、！？…〜「」\s]','',re.sub(r'[一-龥々〇ヶ]+\{([^}]*)\}',r'\1',t)))
K=[max(2,kana((l['ja'] or [l['tts']])[0])) for l in L]   # ja 가 빈 줄은 쓰지 않는 녹음;N=len(L);M=len(seg)
rate=sum(b-a for a,b in seg)/sum(K)                    # 한 글자에 걸리는 시간
# 어디서 자를지: 쉼이 길수록 좋고, 길이가 글자 수와 맞을수록 좋다
GP=sorted((seg[i][0]-seg[i-1][1] for i in range(1,M)),reverse=True);TH=min(1.1,GP[min(N-2,len(GP)-1)]) if N>1 and GP else 1.1;W=8/max(.45,TH)*.9   # 이 녹음에서 대사 사이로 볼 쉼 길이
INF=1e9;C=[[INF]*(M+1) for _ in range(N+1)];B=[[0]*(M+1) for _ in range(N+1)];C[0][0]=0
for n in range(1,N+1):
    for e in range(n,M+1):
        for s in range(n-1,e):
            if C[n-1][s]>=INF:continue
            d=sum(b-a for a,b in seg[s:e]);w=K[n-1]*rate
            c=C[n-1][s]+2*abs(np.log((d+.15)/(w+.15)))+(0 if s==0 else max(0,TH-(seg[s][0]-seg[s-1][1]))*W*1.6)
            if s+1<e:c+=sum(max(0,seg[q][0]-seg[q-1][1]-TH*.9)*W*1.6 for q in range(s+1,e))
            if c<C[n][e]:C[n][e]=c;B[n][e]=s
cut=[];e=M
for n in range(N,0,-1):s=B[n][e];cut.append((s,e));e=s
cut.reverse()
# 자동으로 안 맞는 녹음은 대사가 시작되는 시각을 직접 적는다
AT={112:[0,4.6,9.0,13.1,17.3,22.6,25.95,29.1,32.4]}
if no in AT:
    T=AT[no]+[1e9];assert len(AT[no])==N
    cut=[(min(i for i,g in enumerate(seg) if g[0]>=T[n]),max(i for i,g in enumerate(seg) if g[0]<T[n+1])+1) for n in range(N)]
lu=float([l.split()[2] for l in subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','loudnorm=print_format=summary','-f','null','-'],capture_output=True,text=True).stderr.splitlines() if 'Input Integrated' in l][0]);gain=10**((-18-lu)/20)
P=f'voice/clips/{o["who"]}.json';os.makedirs('voice/clips',exist_ok=True);out=json.load(open(P)) if os.path.exists(P) else {}
vk=lambda t:re.sub(r'[\s\u3000「」♪]','',re.sub(r'([一-龥々〇ヶ]+)\{[^}]*\}',r'\1',t))
prev=0;warn=0
for q,((s,e),l) in enumerate(zip(cut,L)):
    a,b=seg[s][0],seg[e-1][1];g0=a-(seg[s-1][1] if s else 0);g1=(seg[e][0] if e<M else len(x)/SR)-b
    a0,b0=max(0,a-min(.06,g0/2)),min(len(x)/SR,b+min(.16,g1/2));y=(x[int(a0*SR):int(b0*SR)]*gain).copy();y=np.tanh(y/.9)*.9 if abs(y).max()>.9 else y
    # 대사마다 크기를 고르게: 큰 말은 줄이고 작은 말은 키운다. 점장은 조금 더 조용하게
    m=len(y)//480;v=10*np.log10((y[:m*480].reshape(m,480)**2).mean(1)+1e-9);v=10*np.log10((10**(v[v>v.max()-25]/10)).mean());y*=10**(np.clip(.8*({'tencho':-21}.get(o['who'],-18)-v),-9,7)/20)
    y=np.tanh(y/.9)*.9 if abs(y).max()>.9 else y
    n=int(.012*SR);y[:n]*=np.linspace(0,1,n);n=int(.05*SR);y[-n:]*=np.linspace(1,0,n)
    mp=subprocess.run(['ffmpeg','-v','error','-f','s16le','-ar',str(SR),'-ac','1','-i','-','-b:a','48k','-map_metadata','-1','-f','mp3','-'],input=(y*32767).clip(-32768,32767).astype('<i2').tobytes(),capture_output=True,check=True).stdout
    h=SR//50;e2=np.array([np.sqrt((y[max(0,i-180):i+h+180]**2).mean()) for i in range(0,len(y)-h,h)]);d2=20*np.log10(e2+1e-6);t=np.percentile(d2,95);env=''.join(np.base_repr(int(round(v*35)),36).lower() for v in np.clip((d2-(t-26))/26,0,1))
    ratio=(b-a)/(K[q]*rate);bad=ratio>2 or ratio<.45 or (s and g0<TH*.97);warn+=bool(bad)
    print(f'{q+1:2} {a:6.2f}~{b:6.2f} 앞쉼 {g0:.2f} 길이비 {ratio:.2f}{" ← 확인" if bad else ""} {l["tts"]}')
    for ja in l['ja']:out[vk(ja)]={'src':'data:audio/mpeg;base64,'+base64.b64encode(mp).decode(),'len':round(len(y)/SR*1000),'env':env}
json.dump(out,open(P,'w'),ensure_ascii=False);print('확인할 줄',warn,'파일',os.path.getsize(P)//1024,'KB')
