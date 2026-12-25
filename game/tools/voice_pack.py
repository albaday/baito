# voice/clips/*.json → voice/pack/<묶음>.mp3 + <묶음>.json + index.json
# 묶음은 처음 필요한 때로 나눈다: 1a(1일차 러시 전) 1b(1일차 나머지, 수첩) 2 3 4 5. 게임은 앞 묶음부터 차례로 받는다
import json,glob,os,re,base64,hashlib,shutil,sys
from playwright.sync_api import sync_playwright
N=lambda s:re.sub(r'[\s\u3000「」♪]','',re.sub(r'\{[ぁ-ゖァ-ヶー]+\}','',s));R=lambda f:open(f'site/{f}.js').read()
def cut(s,*m):
    p=[0]+[s.index(x) for x in m]+[len(s)];return [s[a:b] for a,b in zip(p,p[1:])]
da,db=cut(R('day'),'async function s4(d)');ea,et,ex=cut(R('events'),'async function truck(d)','async function expiry(d)')
s1,s2,s3=cut(R('story'),'\n 2:()=>[','\n 3:()=>[')
SRC=[('1a',N(da)),('1b',N(db+R('days')+s1+R('orders')+R('rush')+R('book')+ea)),('2',N(R('day2')+et+s2)),('3',N(R('day3')+s3)),('4',N(R('day4')+ex)),('5',N(R('day5')))]
# 그때그때 만들어지는 말(손님 주문, 택배, 조립한 문장)은 게임을 열어 직접 뽑는다
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page();pg.goto('file://'+os.path.abspath('dist.html'),wait_until='domcontentloaded');pg.wait_for_selector('.seg',timeout=40000)
    DYN=pg.evaluate(r"""()=>{const g={'1b':[],'2':[],'3':[],'5':[]};let c;const A=j=>g[c].push(j);c='1b';
      for(const id in WHO){if(!WHO[id].order)continue;for(let i=0;i<4000;i++){const h=WHO.yamada.habit({});for(const v of[0,1,2]){const q=WHO[id].order(i%4,{},h,v);q.lines.forEach(l=>A(l.ja));if(q.later)A(q.later.line.ja);if(q.reveal)q.reveal.forEach(l=>A(l.ja));q.goods.forEach(x=>{const o=x!==q.want.heat&&oops(id,'hot',x);o&&A(o[0])})}}
        A(WHO[id].thx[0]);A(leaveL(id).ja);A(oops(id,'cold')[0]);for(const k of['chop','spoon','straw','oshi','bag'])for(const m of['few','many'])A(oops(id,k,m)[0])}
      c='2';for(const id in ORDERS)ORDERS[id].forEach(({o})=>{o.lines.forEach(l=>A(l.ja));Object.values(o.alt).forEach(l=>A(l.ja))});Object.values(ASK).forEach(a=>A(a[0]));
      c='3';for(const k in DECK){const [w,g,n]=DECK[k];A(priceJa(sumOf(g,n)));for(const t in n)for(const v of['heat','give','use'])if(okVerb(t,v))A(THING[t][0]+VERB[v][0])}for(const w in YES){A(YES[w][0]);A(NO[w][0])}for(const k in TELL){c=/^(calm|step)$/.test(k)?'5':'3';A((TELL[k].lead?TELL[k].lead[0]:'')+TELL[k].s.map(r=>r.find(x=>x[2])[0]).join(''))}
      for(const k in g)g[k]=[...new Set(g[k])];return g}""");b.close()
DYN={k:{N(x) for x in v} for k,v in DYN.items()}
FIT=[('1a',r'の段に。$|の隣に。$|逆だった！$|^それは.+だよ！$'),('1b',r'円、取ってくださる？$'),('2',r'^(\d+個|.{1,2}つ|十)です。$'),('3',r'^それは、.+です！$'),('4',r'^最初のせりふは……')]   # 숫자나 물건 이름을 끼워 만드는 말
def where(k):
    for g,r in FIT:
        if re.search(r,k):return g
    for g,s in SRC:
        if k in s or k in DYN.get(g,()):return g
shutil.rmtree('voice/pack',ignore_errors=True);os.makedirs('voice/pack');G={g:[b'',{},{}] for g,_ in SRC};lost=[]
for f in sorted(glob.glob('voice/clips/*.json')):
    w=os.path.basename(f)[:-5]
    for k,c in json.load(open(f)).items():
        g=where(k)
        if not g:lost.append((w,k));continue   # 이제 쓰지 않는 말
        P=G[g];m=base64.b64decode(c['src'].split(',')[1]);h=hashlib.md5(m).digest()
        if h not in P[1]:P[1][h]=len(P[0]);P[0]+=m
        P[2].setdefault(w,{})[k]=[P[1][h],len(m),c['len'],c['env']]
I={}
for g,(b,_,C) in G.items():
    if not b:continue
    j=json.dumps(C,ensure_ascii=False,separators=(',',':'));n=f'd{g}-{hashlib.md5(b+j.encode()).hexdigest()[:6]}';open(f'voice/pack/{n}.mp3','wb').write(b);open(f'voice/pack/{n}.json','w').write(j);I[g]={'f':n,'size':len(b)};print(g,sum(len(v) for v in C.values()),'줄',len(b)//1024,'KB, 목록',len(j.encode())//1024,'KB')
json.dump(I,open('voice/pack/index.json','w'));print('이제 안 써서 뺀 것',len(lost),lost)
