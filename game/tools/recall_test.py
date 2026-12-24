# 복습 장면: 놓칠 수 있는 모든 말이 그 말을 한 사람의 얼굴과 목소리로 나오는지 본다 (목소리 묶음을 함께 띄운 서버 주소를 넣는다)
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page(viewport={'width':390,'height':844});er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
    pg.goto(sys.argv[1],wait_until='domcontentloaded');pg.wait_for_selector('.punch',timeout=60000);pg.evaluate("Promise.all(VG.filter(g=>VP.ix[g]).map(vpack))")
    r=pg.evaluate(r"""()=>{const o=[],s={},A=(j,w)=>{const k=w+vkey(j);if(s[k])return;s[k]=1;const t=teller(j,w);if(t!==w)o.push([w,j,t])};
      for(const id in WHO){if(!WHO[id].order)continue;for(let i=0;i<3000;i++){const h=WHO.yamada.habit({});for(const v of[0,1,2]){const q=WHO[id].order(i%4,{},h,v);q.lines.forEach(l=>A(l.ja,id));if(q.reveal)q.reveal.forEach(l=>A(l.ja,id))}}}
      for(const id in ORDERS)ORDERS[id].forEach(({o})=>o.lines.forEach(l=>A(l.ja,id)));return[Object.keys(s).length,o]}""");print('놓칠 수 있는 말',r[0],'얼굴과 목소리가 다른 말',r[1][:8])
    for n,(ja,ko,w) in enumerate((('いつもの！','늘 먹던 거!','yamada'),('お弁当{べんとう}、温{あたた}めていただけますか？','도시락 데워 주시겠어요?','miyamoto'),('袋{ふくろ}は、有料{ゆうりょう}です。いりますか？','봉투는 유료예요. 필요하세요?','rin'))):
        pg.evaluate("([ja,ko,w])=>{window.__log=[];window.__said=(w,j)=>__log.push([w,j]);store.set('baito2-day1',{done:1});store.set('baito2-note',[{ja,ko,c:2,t:1,w}]);runDay(2);0}",[ja,ko,w])
        for _ in range(160):
            pg.wait_for_timeout(250)
            if pg.evaluate("/그때|했어야/.test(($('.who')||{}).textContent||'')"):break
            pg.evaluate("$('#nx')&&$('#nx').click()")
        pg.wait_for_timeout(900);pg.screenshot(path=f'/tmp/rc{n}.png');print(ja,'→ 화면',pg.evaluate("[Actor.id,$('.who').textContent]"),'재생',pg.evaluate("[__log[__log.length-1],AU.paused,AU.currentTime>0]"))
        pg.evaluate("hush();home()");pg.wait_for_timeout(400)
    print(er)
