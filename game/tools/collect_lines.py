# 1~3일차에서 누가 어떤 말을 하는지 전부 모은다 → voice/lines.json
import json,random,sys,os
from playwright.sync_api import sync_playwright
STEP=r"""([sk])=>{const ok=Math.random()<sk,c=G&&G.c;
 if($('.tiles')){const n=G&&G.ev;if(!n)return;const B=[...document.querySelectorAll('.tiles button')],nm=B.map((b,i)=>b);const k=Object.keys(n).find(k=>n[k]>0);if(!k)return;const want=ok?B.filter(b=>!b.disabled&&!b.classList.contains('took')):B;const T=window.__tags;const b=ok?want.find(b=>b.dataset.tag===k):B[Math.random()*B.length|0];b&&b.click();return}
 if($('.coins')){if(!G||!G.coin)return;const B=[...document.querySelectorAll('.coins button')];B.forEach(b=>b.classList.contains('on')&&b.click());let r=ok?G.coin:G.coin+50;for(const b of B){const v=+b.textContent;if(v<=r){b.click();r-=v}}$('#cg').click();return}
 if($('#nx')){$('#nx').click();return}
 const op=[...document.querySelectorAll('.op')];if(op.length){op[Math.random()*op.length|0].click();return}
 if($('.faces')){const k=ok?'tanaka':'yamada';const b=$('.faces [data-k='+k+']');b&&b.click();return}
 if($('#crate')){if(!DAY||!DAY.job)return;const q=DAY.job,rows=document.querySelectorAll('.srow'),mv=(k,r)=>{const e=$('.sg[data-k='+k+']');if(e){e.click();rows[r].click()}},pos=k=>[...rows].findIndex(r=>r.querySelector('.sg[data-k='+k+']'));if(q.swap){const[a,b]=q.swap,x=pos(a),y=pos(b);mv(a,y);mv(b,x)}else mv(q.k,ok?q.r:(q.r+1)%3);return}
 if($('.slip2')){if(!c||c.done||G.busy||c.talking||!c.heard||$('#give').disabled)return;if(Math.random()<.35){const f=['city','day','time','seal'][Math.random()*4|0];$('.q[data-f='+f+']').click();return}
  if(c.sl===undefined)c.sl=ok?0:1+(Math.random()*3|0);const put=(f,v)=>{if((c.set[f]??null)===(v??null))return;const s=f==='city'?'.pin[data-v="'+v+'"]':'.chips[data-f='+f+'] [data-v="'+(v??c.set[f])+'"]';const e=$(s);e&&e.click()};
  for(const f of['city','day','time','seal'])put(f,c.want[f]);if(c.sl>c.err){const f=['city','day','time'][Math.random()*3|0];if(f==='city')put('city',Object.keys(CITY).find(k=>k!==c.want.city));else if(f==='day')put('day',c.want.day===6?7:6);else put('time',c.want.time==='a'?'b':'a')}$('#give').click();return}
 if($('.cards')){if(!c||c.done||G.busy||!c.s)return;c.s.forEach((s,a)=>{const b=Math.random()*s.length|0;const e=$('.pc[data-a="'+a+'"][data-b="'+b+'"]');if(e&&!e.classList.contains('on'))e.click()});$('#give').click();return}
 if(G&&G.line&&c&&!c.done&&!G.busy&&$('#give')&&!$('#give').disabled){for(let i=0;i<c.goods.length;i++)if(!c.scan.includes(i)){document.querySelectorAll('.good')[i].click();return}
  if(G.aim){document.querySelectorAll('.good')[c.goods.indexOf(c.want.heat)>=0&&ok?c.goods.indexOf(c.want.heat):0].click();return}if(G.heat)return;if((c.want.heat&&ok&&!c.hot.includes(c.want.heat))||(!ok&&!c.hot.length&&Math.random()<.4)){const t=$('.tool[data-k=heat]');if(t){t.click();return}}
  if(ok)for(const k in c.give)if(c.give[k]<c.want[k]){$('.tool[data-k='+k+']').click();return}if(!ok&&Math.random()<.5){const k=Object.keys(c.give)[Math.random()*5|0];const t=$('.tool[data-k='+k+']');t&&t.click();return}$('#give').click();return}}"""
said={}
def add(w,ja): said.setdefault(w,{}).setdefault(ja,0); said[w][ja]+=1
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    for run in range(int(sys.argv[1])):
        for day in (1,2,3):
            pg=b.new_page(viewport={'width':390,'height':800});pg.on('pageerror',lambda e:print('ERR',str(e)[:200]));pg.expose_function('__rec',lambda w,j:add(w,j))
            pg.goto('file://'+os.path.abspath('dist.html'),wait_until='domcontentloaded');pg.wait_for_selector('.seg',timeout=40000);pg.clock.install();pg.evaluate("""([d,r])=>{window.__said=(w,j)=>{__rec(w,j)};Actor.still=true;try{VOICE={}}catch(e){};store.set('rush-plays',r%3?3:0);if(r%2)store.set('baito2-day1',{done:1});store.set('baito2-card',r%3);store.set('baito2-note',[]);runDay(d);0}""",[day,run])
            sk=random.choice([.15,.5,.85,1]);n=0
            while n<9000:
                n+=1;pg.clock.run_for(350)
                if pg.evaluate("!!window.__day"):break
                pg.evaluate(STEP,[sk])
            print(run,day,sk,n,'끝' if n<9000 else '못 끝남',{k:len(v) for k,v in said.items()},flush=True);pg.close()
    # 무작위로 다 안 나올 수 있는 것: 데이터에서 직접 모은다
    pg=b.new_page();pg.goto('file://'+os.path.abspath('dist.html'),wait_until='domcontentloaded');pg.wait_for_selector('.seg',timeout=40000)
    for w,j in pg.evaluate(r"""()=>{const o=[],A=(w,j)=>o.push([w,j]);
      EVAL.forEach(e=>A('tencho',e[1]));DAYS[2].ev.forEach(e=>A('rin',e[1]));DAYS[3].ev.forEach(e=>A('tencho',e[1]));
      for(const id in WHO){if(!WHO[id].order)continue;const goods=new Set,ask=new Set;for(let i=0;i<4000;i++){const h=WHO.yamada.habit({});for(const v of[0,1,2]){const q=WHO[id].order(i%4,{},h,v);q.lines.forEach(l=>A(id,l.ja));if(q.later)A(id,q.later.line.ja);if(q.reveal)q.reveal.forEach(l=>A(id,l.ja));q.goods.forEach(g=>g!==q.want.heat&&goods.add(g));for(const k of['chop','spoon','straw','oshi','bag'])if(q.want[k])ask.add(k);if(q.want.heat)ask.add('heat')}}
        A(id,WHO[id].thx[0]);if(id!=='x')A(id,leaveL(id).ja);goods.forEach(g=>oops(id,'hot',g)&&A(id,oops(id,'hot',g)[0]));if(ask.has('heat'))A(id,oops(id,'cold')[0]);for(const k of['chop','spoon','straw','oshi','bag']){if(ask.has(k))A(id,oops(id,k,'few')[0]);A(id,oops(id,k,'many')[0])}}
      A('tanaka','お弁当{べんとう}、温{あたた}めてください。');for(const n of[1,2])A('miyamoto',`お箸{はし}を${N.chop[n]}お願{ねが}いします。`);A('miyamoto','お弁当{べんとう}、温{あたた}めていただけますか？');
      STORY.forEach(s=>A('yamada',s[0]));RULES.forEach(r=>A('tencho',r.ja));A('tencho','今日{きょう}もよろしくね。');A('tencho','お客{きゃく}さんの言葉{ことば}を、よく聞{き}いてね。');RANK.forEach(r=>A(r[1],r[2]));
      for(const id in ORDERS)ORDERS[id].forEach(({o})=>{o.lines.forEach(l=>A(id,l.ja));Object.values(o.alt).forEach(l=>A(id,l.ja))});for(const id in ORDERS)A(id,'……え？そっちに送{おく}っちゃったの？');Object.values(ASK).forEach(a=>A('me',a[0]));A('me','こちらでよろしいですか？');
      for(const k in DECK){const [w,g,n]=DECK[k];A('me',priceJa(sumOf(g,n)));for(const t in n){A('me',THING[t][0]+VERB[THING[t][2]][0]);const y=n[t]?YES[w]:t==='bento'&&w==='miyamoto'?['お弁当{べんとう}は、そのままで結構{けっこう}です。']:NO[w];A(w,y[0])}const h=HEY[w];A(w,g.length>1&&w!=='miyamoto'?h[2]:h[0]);A(w,PAY[w][0]);A(w,'ん……？')}for(const k in TELL){A('me',(TELL[k].lead?TELL[k].lead[0]:'')+TELL[k].s.map(r=>r.find(x=>x[2])[0]).join(''));for(const w of['emma','leo'])A(k==='line'?'emma':'leo',TELL[k].ok[0])}
      for(const id in BOOK){A(id,BOOK[id].say[0])}
      SHELF.forEach(([P,R3])=>{});return o}"""): add(w,j)
    b.close()
# 게임에서 못 들은 조합(엠마/레오가 만나지 않는 주제)은 뺀다
os.makedirs('voice',exist_ok=True);json.dump({w:sorted(v) for w,v in said.items()},open('voice/lines_raw.json','w'),ensure_ascii=False,indent=0)
f=lambda s:__import__('re').sub(r'\{[^}]*\}','',s)
for w,v in said.items(): print(w,len(v),sum(len(f(x)) for x in v))
