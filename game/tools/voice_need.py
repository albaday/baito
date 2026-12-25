# voice/need.json(녹음 없는 말) → 짧은 묶음 대본. voice/script.json 뒤에 번호를 이어 붙이고 /tmp/rec.json 에 읽을 글을 쓴다
import json,re,sys
src=open('tools/voice_script.py').read();ns={};i=src.index('RISK=');j=src.index("ORDER='nakai");exec('import re\n'+src[i:j],ns);RISK=ns['RISK']
NUMK=re.compile(r'[一二三四五六七八九十百]');EXTRA={'娘','息子','役','木','今','外','声','頃','夢','冬','後','主人公','温','上','下','数','脱帽','次','床','暗','店','子','印','分','鉢植','何','横','逆'}
def tts(x):
    x=re.sub(r'([一-龥々〇ヶ]+)\{([^}]*)\}',lambda m:m[2] if m[1] in RISK or m[1] in EXTRA or NUMK.search(m[1]) else m[1],x)
    return ns['tts'](x)
N=json.load(open('voice/need.json'));S=json.load(open('voice/script.json'))
G5=[['唐揚{からあ}げ'],['カップ麺{めん}']]
goods=['カップ麺{めん}','みかん','アイス','パン','お弁当{べんとう}','唐揚{からあ}げ','お茶{ちゃ}','牛乳{ぎゅうにゅう}','コーヒー','缶{かん}コーヒー','ビール']
MOOD={'me':'[cheerful] [energetic]','rin':'','tencho':'','nakai':'','yamada':'[deep voice] [relaxed]','tanaka':'','suzuki':'','emma':'[cheerful]','leo':'[strong American accent]','miyamoto':'[friendly]','sato':'','kimura':'','mori':'[low voice] [firm]'}
def mood(x):
    s=x['scene'];w=x['who']
    if w=='rin' and s=='촛불 하나':return '[soft] [shy]'
    if w=='rin' and (x['kind']=='손님 부르기' or 'いかがですか' in x['ja']):return '[calling out loudly] [joyful]'
    if w=='rin' and x['ja'].startswith(('……ごめん','……私','……うん。隠')):return '[quiet] [sad]'
    return MOOD[w]
no=max(o['no'] for o in S)+1;out=[];by={}
HAVE={(o['who'],j) for o in S for l in o['lines'] for j in l['ja']}
for x in N:
    if (x['who'],x['ja']) in HAVE:continue
    if x['scene']=='상품 진열' and x['kind'].startswith(('듣고','다른')):continue   # 견본으로만 나오는 말
    by.setdefault((x['who'],mood(x)),[]).append(x['ja'])
by.pop(('rin',' '),None)
for (w,m),L in by.items():
    k=-(-len(L)//11);n=-(-len(L)//k)
    for q in range(0,len(L),n):
        p=L[q:q+n];T=[tts(l) for l in p];txt='\n[pause]\n'.join((m.strip()+' ' if i%4==0 and m.strip() else '')+t for i,t in enumerate(T))
        S.append({'who':w,'part':q//n+1,'of':k,'no':no,'lines':[{'tts':t,'ja':[l]} for t,l in zip(T,p)],'text':'|'.join(T)});out.append({'no':no,'who':w,'n':len(p),'text':txt});no+=1
json.dump(out,open('/tmp/rec.json','w'),ensure_ascii=False,indent=1)
if '-w' in sys.argv:json.dump(S,open('voice/script.json','w'),ensure_ascii=False,indent=0)
for o in out:print(o['no'],o['who'],o['n'],o['text'].replace('\n[pause]\n',' / '))
print('글자',sum(len(o['text']) for o in out),'묶음',len(out))
