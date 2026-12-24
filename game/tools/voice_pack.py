# voice/clips/*.json → voice/pack/<누구>.mp3 + index.json (게임이 인물별로 나눠 받는다)
import json,glob,os,base64,hashlib,shutil
shutil.rmtree('voice/pack',ignore_errors=True);os.makedirs('voice/pack');I={}
for f in sorted(glob.glob('voice/clips/*.json')):
    w=os.path.basename(f)[:-5];D=json.load(open(f));b=b'';at={};C={}
    for k,c in D.items():
        m=base64.b64decode(c['src'].split(',')[1]);h=hashlib.md5(m).digest()
        if h not in at:at[h]=len(b);b+=m
        C[k]=[at[h],len(m),c['len'],c['env']]
    n=f'{w}-{hashlib.md5(b).hexdigest()[:6]}.mp3';open('voice/pack/'+n,'wb').write(b);I[w]={'f':n,'size':len(b),'c':C};print(w,len(C),len(b)//1024,'KB')
json.dump(I,open('voice/pack/index.json','w'),ensure_ascii=False,separators=(',',':'));print('합계',sum(x['size'] for x in I.values())//1024,'KB, 목록',os.path.getsize('voice/pack/index.json')//1024,'KB')
