# 모든 대사가 "그 사람" 목소리로 녹음돼 있는지 본다. 다른 사람 녹음이나 기기 음성이 대신 나오면 여기 걸린다
import json,glob,os,re
from playwright.sync_api import sync_playwright
C={os.path.basename(f)[:-5]:set(json.load(open(f))) for f in glob.glob('voice/clips/*.json')}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page();pg.goto('file://'+os.path.abspath('dist.html'),wait_until='domcontentloaded');pg.wait_for_selector('.seg',timeout=60000)
    L=pg.evaluate(r"""()=>{const o=[],seen={},A=(w,j,g)=>{if(!j)return;const k=w+'|'+vkey(j);if(!seen[k]){seen[k]=1;o.push([w,j,vkey(j),g])}};
      for(const id in WHO){if(!WHO[id].order)continue;for(let i=0;i<6000;i++){const h=WHO.yamada.habit({});for(const v of[0,1,2]){const q=WHO[id].order(i%4,{},h,v);q.lines.forEach(l=>A(id,l.ja,'주문'));if(q.later)A(id,q.later.line.ja,'주문 바꿈');if(q.reveal)q.reveal.forEach(l=>A(id,l.ja,'주문 밝힘'));if(q.bye)A(id,q.bye.ja,'인사')}}
        // 그 손님이 정말 부탁하는 물건만 '모자라요'가 나올 수 있다
        const ask=new Set,buy=new Set;for(let i=0;i<6000;i++){const h=WHO.yamada.habit({});for(const v of[0,1,2]){const q=WHO[id].order(i%4,{},h,v);for(const w of[q.want,Object.assign({},q.want,q.later&&q.later.set)]){for(const k of['chop','spoon','straw','oshi','bag'])if(w[k])ask.add(k);if(w.heat)ask.add('heat')}q.goods.forEach(g=>g!==q.want.heat&&buy.add(g))}}
        A(id,WHO[id].thx[0],'고마워');A(id,leaveL(id).ja,'떠남');if(ask.has('heat'))A(id,oops(id,'cold')[0],'안 데움');for(const g of buy)try{const o=oops(id,'hot',g);if(o)A(id,o[0],'잘못 데움 '+g)}catch(e){}
        for(const k of['chop','spoon','straw','oshi','bag']){if(ask.has(k))A(id,oops(id,k,'few')[0],'모자람 '+k);A(id,oops(id,k,'many')[0],'너무 많음 '+k)}}
      for(const id in ORDERS)ORDERS[id].forEach(({o})=>{o.lines.forEach(l=>A(id,l.ja,'택배'));Object.values(o.alt).forEach(l=>A(id,l.ja,'택배 다시'));if(o.thx)A(id,o.thx[0],'택배 고마워')});
      A('yamada','えっ、忘{わす}れた？','다시 묻기');A('me','お待{ま}たせいたしました！','건네기');A('me','もう一度{いちど}お願{ねが}いします','다시 듣기');A('me','いらっしゃいませ！','맞이');
      const W=typeof who==='function'?Object.keys(ORDERS):[];W.forEach(id=>{A(id,(who(id).thx||['ありがとう！'])[0],'택배 고마워');A(id,'……え？そっちに送{おく}っちゃったの？','택배 실수')});
      Object.values(ASK).forEach(a=>{A('me',a[0],'묻기');});
      for(const k in DECK){const [w,g,n]=DECK[k];A('me',priceJa(sumOf(g,n)),'합계');for(const t in n){A('me',THING[t][0]+VERB[THING[t][2]][0],'말하기');const y=n[t]?YES[w]:t==='bento'&&w==='miyamoto'?['お弁当{べんとう}は、そのままで結構{けっこう}です。']:NO[w];A(w,y[0],'대답')}const h=HEY[w];A(w,g.length>2&&w!=='miyamoto'?h[2]:h[0],'첫마디');A(w,PAY[w][0],'계산');A(w,'ん……？','갸웃')}for(const k in TELL){A('me',(TELL[k].lead?TELL[k].lead[0]:'')+TELL[k].s.map(r=>r.find(x=>x[2])[0]).join(''),'알리기');for(const w of['emma','leo'])A(k==='line'?'emma':'leo',TELL[k].ok[0],'알림 대답')}
      return o}""");b.close()
from collections import defaultdict
D=defaultdict(list)
for w,j,k,g in L:
    if k not in C.get(w,()):D[w].append((g,j,[x for x in C if k in C[x]]))
print('살펴본 대사',len(L))
for w in D:
    print('==',w,len(D[w]))
    for q in D[w]:print('  ',q)
