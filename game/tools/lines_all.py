# 1~5일차의 모든 대사를 장면 순서대로 모은다(갈림길까지). → voice/lines_all.json  [{day,scene,who,ja,ko,kind,key,ok}]
import json,glob,os
from playwright.sync_api import sync_playwright
C={os.path.basename(f)[:-5]:set(json.load(open(f))) for f in glob.glob('voice/clips/*.json')}
JS=r"""async()=>{const out=[],seen={};let D=0,S='';const A=(w,ja,ko,kind,x)=>{if(!ja)return;const k=D+'|'+S+'|'+w+'|'+vkey(ja);if(seen[k])return;seen[k]=1;out.push({day:D,scene:S,who:w,ja,ko:ko||'',kind:kind||'',key:vkey(ja),...(x||{})})};
 const R0=n=>Math.floor(Math.random()*n);home=()=>{};hush=()=>{};speak=async()=>true;SE=new Proxy({},{get:()=>()=>{}});wait=raw=async()=>{};fit=()=>{};show=async()=>{};gone=async()=>{};recall=async()=>{};sketch=async()=>'';pop=()=>{};alive=()=>{};
 const base=stageHTML('#fff',0)+'<div class="pan" id="pan"></div>';scene=(ck,l)=>{app.innerHTML=base};big=()=>()=>{};
 say=async(d,id,ja,ko,m,o={})=>{if(o&&o.cap)A('cap',o.cap,'','설명');A(id,ja,ko,'')};
 tell=async(d,q,os)=>{os.forEach(o=>A('me',o.ja,o.ko,'고르기: '+q));return R0(os.length)};
 choose=async(d,q,os)=>{os.forEach(o=>{A('me',o.ja,o.ko,'고르기: '+q.replace(/<[^>]+>/g,''),{r:o.r,e:o.e});if(o.re)A(o.re[0],o.re[1],o.re[2],'→ 위 선택의 대답')});return os[R0(os.length)]};
 listen=async(d,id,ls,o={})=>{ls.forEach(l=>A(id,l[0],l[1],'맞장구 놀이',{best:l[2].map(k=>AIZ[k][0]),okay:l[3].map(k=>AIZ[k][0])}));Object.values(AIZ).forEach(a=>A('me',a[0],a[1],'맞장구'));Object.values(id==='tanaka'?OFFT:OFF).forEach(a=>A(id,a[0],a[1],'어색한 맞장구에 대한 대답'));A(id,SAME[id==='tanaka'?1:0][0],SAME[id==='tanaka'?1:0][1],'같은 맞장구만 할 때');(o.secret||[]).forEach(l=>A(id,l[0],l[1],'마음을 열었을 때'));if(!o.tut)A(id,...(id==='tanaka'?['……すみません、長{なが}くなりました。','…죄송해요, 이야기가 길어졌네요.']:['……まあ、いいや。また今度{こんど}な。','…뭐, 됐어. 다음에 얘기하지.']),'마음을 못 열었을 때');return R0(2)};
 duo=async(d,seat,ls)=>ls.forEach(l=>{if(l[4])A('cap',l[4],'','설명');A(l[0],l[1],l[2],'')});
 solo=async(d,id,ls,q,os)=>{ls.forEach(l=>A(id,l[0],l[1],''));os.forEach(o=>{A('me',o.ja,o.ko,'고르기: '+q);A(id,o.re[0],o.re[1],'→ 위 선택의 대답')})};
 special=async(d,id,b)=>b();pickOut=async(d,id,t,rs)=>{rs.forEach(r=>{A(id,r.ja,r.ko,'듣고 고르기');if(r.ok)A('me',r.ok[0],r.ok[1],'내 대답');if(r.re)A(id,r.re[0],r.re[1],'')});return 0};
 lineUI=(d,id)=>{const f=async(ja,ko,me)=>A(me?'me':id,ja,ko,'LINE');f.id=id;return f};reply=async(d,put,os)=>{os.forEach(o=>{A('me',o[0],o[1],'LINE 답장');A(put.id,o[2],o[3],'LINE')});return os[0]};lineEnd=async()=>{};
 parcel=async(d,o)=>{(o.list||[]).forEach(c=>{c.lines.forEach(l=>A(c.id,(l.o||l).ja,(l.o||l).ko,'택배'));Object.values(c.alt).forEach(l=>A(c.id,l.ja,l.ko,'택배 다시 묻기 대답'))});if(o.thx)A(o.list[0].id,o.thx[0],o.thx[1],'');if(!o.list)for(const id in ORDERS)ORDERS[id].forEach(({o})=>{o.lines.forEach(l=>A(id,l.ja,l.ko,'택배'));Object.values(o.alt).forEach(l=>A(id,l.ja,l.ko,'택배 다시 묻기 대답'))});if(!o.list){Object.values(ASK).forEach(a=>A('me',a[0],a[1],'되묻기'));A('me','こちらでよろしいですか？','이대로 맞으신가요?','확인')}return{n:5+R0(6),perf:R0(6),pts:9,sum:R0(9),lost:R0(2),asks:1}};
 start=(r,l)=>{(l||[]).forEach(c=>c.lines.forEach(x=>A(c.id,x.ja,x.ko,'주문')));if(!l)for(const id in WHO){if(!WHO[id].order)continue;for(let i=0;i<1500;i++){const h=WHO.yamada.habit({});for(const v of[0,1,2]){const q=WHO[id].order(i%4,{},h,v),X={goods:(q.goods||[]).map(g=>GOOD[g][1]).join(', ')};q.lines.forEach(x=>A(id,x.ja,x.ko,'주문'));if(q.later)A(id,q.later.line.ja,q.later.line.ko,'주문을 바꿀 때');if(q.reveal)q.reveal.forEach(x=>A(id,x.ja,x.ko,'주문'));if(q.bye)A(id,q.bye.ja,q.bye.ko,'인사')}}
   if(id!=='x')A(id,WHO[id].thx[0],WHO[id].thx[1],'고마워')}const d=DAY;setTimeout(()=>d.onRush&&d.onRush({n:9,perf:R0(10),near:0,pts:9,maxc:3}),0)};
 talkShift=async(d,o)=>{for(const k of o.list){if(TELL[k]){const T=TELL[k];A(T.who,T.hey[0],T.hey[1],'');A('me',T.s.map(r=>r.find(x=>x[2])[0]).join(''),T.s.map(r=>r.find(x=>x[2])[1]).join(' '),'만들 말: '+T.q);A(T.who,T.ok[0],T.ok[1],'');continue}}
  if(!o.list.some(k=>TELL[k]))for(const k of o.list[0]==='t1'?['t1','t2']:Object.keys(DECK).filter(k=>!/^t/.test(k))){const [w,g,n]=DECK[k],h=HEY[w],m=g.length>1&&w!=='miyamoto'?h.slice(2):h,X='상품: '+g.map(x=>GOOD[x][1]).join(', ');A(w,m[0],m[1],X);for(const t in n){A('me',THING[t][0]+VERB[THING[t][2]][0],THING[t][1]+', '+VERB[THING[t][2]][1],'만들 말. '+X);const y=n[t]?YES[w]:t==='bento'&&w==='miyamoto'?['お弁当{べんとう}は、そのままで結構{けっこう}です。','도시락은 그대로 주셔도 돼요.']:NO[w];A(w,y[0],y[1],'')}A('me',priceJa(sumOf(g)),sumOf(g)+'엔입니다.','합계 말하기. '+X);A(w,PAY[w][0],PAY[w][1],'');A(w,'ん……？','응…?','말이 틀렸을 때')}
  if(o.list[0]==='t1'){A('emma','アイス、あたためない！だいじょうぶ！','아이스크림, 안 데워요! 괜찮아요!','아이스크림을 데울지 물었을 때');A('emma','また、あとで……。','나중에 다시 올게요…','너무 늦었을 때');A('leo','また、あとで……。','나중에 다시 올게요…','너무 늦었을 때');A('miyamoto','また、あとで……。','나중에 다시 올게요…','너무 늦었을 때');A('me','ありがとうございます！','감사합니다!','')}
  return{n:o.list.length,perf:R0(o.list.length+1),pts:9,sum:R0(2)*o.list.length}};
 if(typeof orderPad==='function'){orderPad=async()=>{ORDER5.forEach(o=>A('rin',o[1],o[2],'주문 숫자 듣기'));return{first:R0(2)?1:10,miss:0}};
 report=async()=>{REP.forEach(c=>{A('me',c.ja,c.ko,'보고 순서 맞히기 (정답)');A('tencho',c.re[0],c.re[1],'')});REPX.forEach(c=>{A('me',c.ja,c.ko,'보고 (오답)');A('tencho',c.re[0],c.re[1],'')});A('tencho','ん？ ごめん、もう一度{いちど}、最初{さいしょ}から。','응? 미안, 처음부터 다시 말해 줘.','순서가 틀렸을 때')};
 torch=async()=>VOX.forEach(v=>A(v[0],v[1],v[2],'어둠 속 부탁'));iceSale=async()=>{for(const id in ICE5){const o=ICE5[id];A(id,o[0],o[1],'아이스 '+o[2]+'개');A(id,o[3],o[4],'다시 말할 때');if(o[5])A(id,o[5][0],o[5][1],'받고 나서');else A(id,'助{たす}かりました！','덕분에 살았어요!','받고 나서')}CALL5.forEach(c=>A('rin',c[0],c[1],'손님 부르기'));return{n:9,perf:9,sum:9,left:R0(2)?13:40,over:R0(2)}}}
 const iv=setInterval(()=>{const b=document.querySelector('#nx')||document.querySelector('.faces [data-k=tanaka]')||document.querySelector('.op');if(b&&b.onclick)b.onclick({target:b})},3);
 const keys=['baito2-why','baito2-card','baito2-sato','baito2-leo','baito2-yamada4','baito2-title','baito2-suspect','baito2-stay','baito2-near','baito2-rin'];
 for(D of[1,2,3,4,5]){const T=DAYS[D];if(!T)continue;for(let q=0;q<T.sc.length;q++){if(D===1&&q===1)continue;S=T.sc[q][0];for(let n=0;n<46;n++){keys.forEach(k=>store.set(k,R0(3)));const d=DAY={n:D,i:q,got:R0(101),max:100,x:{cnt:4+R0(5),lost:R0(2),ice:R0(2)?'me':'rin',ai:{n:9,ok:9},sold:87},miss:[],mids:null,rush:{n:9,perf:5,pts:9}};G={story:1};app.innerHTML=base;try{await Promise.race([T.sc[q][1](d),new Promise(r=>setTimeout(()=>r('late'),1500))])}catch(e){if(!window.__e)window.__e=[];if(window.__e.length<9)window.__e.push(S+': '+String(e).slice(0,160))}}}
  if(MID[D]){S='손님들의 이야기 (놀이 중간)';for(const m of MID[D]())for(let n=0;n<24;n++){DAY={n:D,x:{},miss:[],got:0,max:0};G={story:1};app.innerHTML=base;try{await Promise.race([m.run(DAY),new Promise(r=>setTimeout(r,900))])}catch(e){(window.__e=window.__e||[]).push('MID '+String(e).slice(0,160))}}}
  S='평가';T.ev.forEach(v=>A(D===1||D===3||D===5?'tencho':D===4?'nakai':'rin',v[1],v[2],''))}
 clearInterval(iv);return{out,err:window.__e||[]}}"""
import re;h=open('dist.html').read();h=re.sub(r'(^|\n|>|;)const (?=[\w$\[{]+)',r'\1var ',h);h=re.sub(r',(wait|raw)=',r',\1=',h);open('/tmp/lines.html','w').write(h)   # 함수를 바꿔 끼울 수 있게
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page();pg.goto('file:///tmp/lines.html',wait_until='domcontentloaded');pg.wait_for_selector('.seg',timeout=60000);pg.wait_for_timeout(500);r=pg.evaluate(JS);b.close()
o=r['out'];print('오류',r['err'][:6])
for x in o:x['ok']=x['who']=='cap' or x['key'] in C.get(x['who'],())
json.dump(o,open('voice/lines_all.json','w'),ensure_ascii=False,indent=0)
from collections import Counter
print('대사',len(o),Counter(x['day'] for x in o));m={}
for x in o:
    if not x['ok']:m.setdefault((x['who'],x['key']),x)
print('녹음 없는 말',len(m),Counter(w for w,_ in m))
json.dump(list(m.values()),open('voice/need.json','w'),ensure_ascii=False,indent=0)
