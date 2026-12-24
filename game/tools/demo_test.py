# 체험판 시험: 처음 온 사람이 1일차부터 시작하고, 3일차 뒤에 끝나는지
import sys,os
from playwright.sync_api import sync_playwright
url=sys.argv[1];os.makedirs('shots',exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_context(viewport={'width':390,'height':800},device_scale_factor=2).new_page();pg.on('pageerror',lambda e:print('ERR',str(e)[:300]));pg.on('response',lambda r:print('없는 파일',r.url) if r.status>=400 and url[:20] in r.url and 'favicon' not in r.url else None)
    pg.goto(url,wait_until='domcontentloaded');pg.wait_for_selector('.seg',timeout=40000)
    q="[...document.querySelectorAll('.dcard')].map(b=>b.dataset.n+(b.disabled?'잠김':'열림')).join(' ')+' / '+(document.querySelector('.shift')?.innerText||'').replace(/\\n+/g,' · ')"
    print('처음:',pg.evaluate(q));pg.screenshot(path='shots/d0.png')
    for n in (1,2,3): pg.evaluate(f"store.set('baito2-day{n}',{{done:1,easy:4}});home()");print(n,'일차 끝:',pg.evaluate(q))
    pg.screenshot(path='shots/d3.png',full_page=True);pg.evaluate("{store.set('baito2-save',{n:4,i:2,got:1,max:2,x:{},miss:[],mode:'easy'});home()}");print('4일차 저장이 남아 있을 때:',pg.evaluate("!!$('#ct')"));pg.evaluate("{runDay(4);0}");pg.wait_for_timeout(600);print('4일차 강제로 열기:',pg.evaluate("DAY?'열림':'막힘'"))
    pg.evaluate("{DAY={n:3,i:0,got:15,max:20,miss:[],x:{},rows:()=>[['말하기 점수','630점']]};payday(DAY);0}");pg.wait_for_timeout(500);pg.screenshot(path='shots/pay3.png',full_page=True);print('명세서 단추:',pg.evaluate("[...document.querySelectorAll('.cta')].map(b=>b.innerText).join(',')"))
    pg.click('#hm');pg.click('#pb');pg.wait_for_timeout(300);pg.click('[data-k=nakai]');pg.wait_for_timeout(1500);pg.screenshot(path='shots/book.png');print('수첩 OK')
