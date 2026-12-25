# 사람처럼 하루를 끝까지 해 보는 자동 시험. 예: python3 tools/autoplay.py 2 easy .7 390 760 시험1 light r
import sys,random,os
os.makedirs("shots",exist_ok=True)
from playwright.sync_api import sync_playwright
day,mode,skill,w,h,tag,theme=int(sys.argv[1]),sys.argv[2],float(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5]),sys.argv[6],sys.argv[7]
opt=sys.argv[8] if len(sys.argv)>8 else ''
EVT=" if($('.tiles')){const n=G&&G.ev;if(!n)return;const B=[...document.querySelectorAll('.tiles button')],nm=B.map((b,i)=>b);const k=Object.keys(n).find(k=>n[k]>0);if(!k)return;const want=ok?B.filter(b=>!b.disabled&&!b.classList.contains('took')):B;const T=window.__tags;const b=ok?want.find(b=>b.dataset.tag===k):B[Math.random()*B.length|0];b&&b.click();return}\n if($('.coins')){if(!G||!G.coin)return;const B=[...document.querySelectorAll('.coins button')];B.forEach(b=>b.classList.contains('on')&&b.click());let r=ok?G.coin:G.coin+50;for(const b of B){const v=+b.textContent;if(v<=r){b.click();r-=v}}$('#cg').click();return}\n"
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_context(viewport={'width':w,'height':h},device_scale_factor=1.5,color_scheme=theme).new_page();er=[];pg.on('console',lambda m:m.text[:5] in('WRONG','NONE ') and print(m.text));pg.on('pageerror',lambda e:er.append(str(e)[:200]))
    pg.goto(sys.argv[9] if len(sys.argv)>9 else 'file://'+os.path.abspath('dist.html'),wait_until='domcontentloaded');pg.wait_for_selector('.seg',timeout=30000);pg.wait_for_timeout(300)
    pg.evaluate("""window.__keys={};window.__miss={};window.__hit=0;window.__said=(w,ja)=>{if(!VOICE)return;const k=vkey(ja);if(w&&!(VOICE[w]&&VOICE[w][k]))console.log('WRONG '+w+' '+ja);if(!w&&!Object.values(VOICE).some(v=>v[k]))console.log('NONE '+ja);window.__keys[k]=1;const o=(w&&VOICE[w]&&VOICE[w][k])||Object.values(VOICE).map(v=>v[k]).find(Boolean),L=o?o.len/1000:ja.replace(/\\{[^}]*\\}/g,'').length*.16;const T=window.__tm=window.__tm||{};const g=G&&G.line||document.querySelector('.slip2')||document.querySelector('.cards')||document.querySelector('.tray5')?'play':'story';T[g]=(T[g]||0)+L;T[g+'N']=(T[g+'N']||0)+1;if(Object.values(VOICE).some(v=>v[k]))window.__hit++;else window.__miss[w+'|'+ja]=1};store.set('rush-plays',%s);"""%('0' if 'n' in opt else '1')+"""store.set('baito2-day1',{done:1,easy:4});store.set('baito2-day2',{done:1});store.set('baito2-day3',{done:1});store.set('baito2-raise1',30);store.set('baito2-note',[{ja:'お弁当{べんとう}、温{あたた}めてください。',ko:'도시락 데워 주세요.',c:2,t:1},{ja:'袋{ふくろ}は大丈夫{だいじょうぶ}です。',ko:'봉투는 괜찮아요. (필요 없어요)',c:1,t:2}]);home()""")
    if 'c' in opt: pg.evaluate("store.set('baito2-card',%d)"%int(opt[opt.index('c')+1]))
    k=[0]
    def snap(n): k[0]+=1;pg.screenshot(path=f'shots/{tag}_{k[0]:02d}_{n}.png')
    snap('home');pg.click(f'[data-m={mode}]');pg.evaluate(f"{{runDay({day});0}}")
    ov=0;tall=0;tl=0;t=0;last='';early=0;paused=0;snapn=0;stuck=0;prev=''
    import time;t0=time.time()
    while t<9000:
        t+=1;pg.wait_for_timeout(100)
        if 'r' in opt and random.random()<.03 and pg.query_selector('#pz'): # RND
            pg.evaluate("$('#pz').click()");pg.wait_for_timeout(random.choice([50,300,900]));pg.evaluate("$('#rs')&&$('#rs').click()")
        if pg.evaluate('!!window.__day'):break
        st=pg.evaluate("""()=>({sc:DAY&&DAY.i,par:!!$('.slip2'),spk:!!$('.cards'),grp:!!$('.crowd'),rush:!!(G&&G.line),nx:!!$('#nx'),az:!!$('.aiz'),op:document.querySelectorAll('.op').length,face:!!$('.faces'),crate:!!$('#crate'),duo:!!$('.duo'),bub:($('#bub')||{}).textContent||'',ov:document.documentElement.scrollWidth-innerWidth,h:document.documentElement.scrollHeight-innerHeight})""")
        if pg.evaluate("!document.querySelector('.imm')&&!!document.querySelector('.tapl')"): print('LAYOUT');er.append('layout')
        ov=max(ov,st['ov']);tall=max(tall,st['h'])
        if st['h']>8 and st['sc'] is not None and not tl: tl=1;snap('tall');print('TALL',st)
        sig=str(st)
        stuck=stuck+1 if sig==prev else 0;prev=sig
        if stuck>400: print('STUCK',st);snap('stuck');break
        key=(st['sc'],st['bub'][:14] if st['duo'] or (not st['par'] and not st['rush']) else '',st['op']>0,st['par'],st['spk'],st['grp'])
        if key!=last and not (not st['duo'] and (st['spk'] or st['par']) and snapn>=10) and (st['nx'] or st['op'] or st['par'] or st['spk'] or st['grp'] or st['rush']): last=key;pg.wait_for_timeout(500);snap(f"s{st['sc']}")
        if pg.query_selector('.tiles') or pg.query_selector('.coins'):
            if random.random()<.25: snap('evt')
            pg.evaluate("([ok])=>{"+EVT+"}",[random.random()<skill]);pg.wait_for_timeout(250);continue
        if st['par']:
            if 'p' in opt and not paused and pg.evaluate('G.n>=2'):
                paused=1;pg.click('#pz');pg.wait_for_timeout(150);a=pg.evaluate('[G.t,G.c.pat,G.n]');pg.wait_for_timeout(2500);print('frozen',a==pg.evaluate('[G.t,G.c.pat,G.n]'));pg.click('#rs')
            r=pg.evaluate("""([slip])=>{const c=G.c;if(!c||c.done||G.busy)return 0;const b=$('#give');if(!b.disabled&&c.talking)return 'early';if(c.talking||!c.heard)return 0;
              if(c.mask&&!c.asked){$('.q[data-f='+c.mask+']').click();return 'ask'}
              if(c.sl===undefined)c.sl=slip;if(c.sl>0&&!c.sd){c.sd=1;const w=['city'][0],o=Object.keys(CITY).find(k=>k!==c.want.city);$('.pin[data-v='+o+']').click();for(const f of['day','time','seal'])if(c.want[f]!=null&&c.set[f]!==c.want[f])$('.chips[data-f='+f+'] [data-v="'+c.want[f]+'"]').click();b.click();return 'wrong'}
              if(c.sl===2&&c.err<3){b.click();return 'again'}
              if(c.set.city!==c.want.city){$('.pin[data-v='+c.want.city+']').click();return 1}for(const f of['day','time','seal'])if((c.set[f]??null)!==(c.want[f]??null)){$('.chips[data-f='+f+'] [data-v="'+(c.want[f]??c.set[f])+'"]').click();return 1}b.click();return 'ok'}""",[0 if random.random()<skill else random.choice([1,1,2])])
            if r=='early': early+=1
            if r in('ask','wrong') and snapn<6: snapn+=1;pg.wait_for_timeout(1500);snap(r)
            if r=='ok' and snapn<8: snapn+=1;pg.wait_for_timeout(1100);snap('sent')
            continue
        if pg.query_selector('.keys'):
            r=pg.evaluate("""([g])=>{const n=G&&G.pad&&G.pad();if(!n)return 0;const v=String(g?n:n+1);for(const c of v)$('.keys [data-k="'+c+'"]').click();$('.keys .ok5').click();return 1}""",[random.random()<skill]);pg.wait_for_timeout(700)
            if snapn<16: snapn+=1;snap('pad')
            continue
        if pg.query_selector('.tor'):
            r=pg.evaluate("""([g])=>{if(!G)return 0;if(G.whose){const B=[...document.querySelectorAll('.faces button:not([disabled])')],b=g?B.find(b=>b.dataset.k===G.whose):B[0];b&&b.click();return 'who'}const n=G.find;if(!n)return 0;let k=Object.keys(n).find(k=>n[k]>0);if(!k)return 0;if(!g)k='mikan';const b=$('.ti[data-k='+k+']'),q=b.getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/2;$('#tor').dispatchEvent(new PointerEvent('pointermove',{pointerType:'mouse',clientX:x,clientY:y,bubbles:true}));b.click();return 'find'}""",[random.random()<skill]);pg.wait_for_timeout(350)
            if r and snapn<22: snapn+=1;snap('tor_'+str(r))
            continue
        if pg.query_selector('.add5'):
            r=pg.evaluate("""([g])=>{const c=G&&G.c;if(!c||c.done||G.busy)return 0;let n=ICE5[c.id][2]+(g?0:1);$('#cl').click();while(n>=10){$('.add5 [data-n="10"]').click();n-=10}while(n>=5){$('.add5 [data-n="5"]').click();n-=5}while(n>0){$('.add5 [data-n="1"]').click();n--}window.__k5=1;return 1}""",[random.random()<skill]);pg.wait_for_timeout(200)
            if r and snapn<30: snapn+=1;snap('ice')
            if r: pg.wait_for_timeout(900);pg.evaluate("$('#give')&&!$('#give').disabled&&$('#give').click()")
            continue
        if st['spk'] or pg.query_selector('.act3'):
            r=pg.evaluate("""([good])=>{const c=G&&G.c;if(!c||c.done||G.busy)return 0;if(c.wait!=null){const y=good?c.wait:1-c.wait;document.querySelector('.act3 .op[data-y="'+y+'"]')?.click();return 'act'}if(!c.s||!$('#give'))return 0;
              c.s.forEach((s,a)=>{let b;const asks=!c.tell&&c.step!=='sum',k=asks?c.need.find(k=>!c.said.includes(k)):0;const ok=(x)=>asks?(a?x[2]===THING[k][2]:x[2]===k):x[2]===1;b=s.findIndex(x=>good?ok(x):!ok(x));if(b<0)b=0;const e=$('.pc[data-a="'+a+'"][data-b="'+b+'"]');if(!e.classList.contains('on'))e.click()});if(Math.random()<.15&&!$('#ges').disabled)$('#ges').click();$('#give').click();return 1}""",[random.random()<skill])
            pg.wait_for_timeout(250)
            if r and snapn<16: snapn+=1;snap('spk')
            continue
        if st['rush']:
            if pg.query_selector('#nx'): pg.evaluate("$('#nx')&&$('#nx').click()");continue
            pg.evaluate("""()=>{const c=G&&G.c;if(!c||c.done||G.busy||!$('#give')||$('#give').disabled)return;for(let i=0;i<c.goods.length;i++)if(!c.scan.includes(i)&&!c.out.includes(i)){document.querySelectorAll('.good')[i].click();return}
              if(c.job==='split'){const i=c.goods.indexOf(c.want.sep);if(!c.sp[i]){$('#bags [data-i="'+i+'"]').click();return}}if(c.want.drop){const i=c.goods.indexOf(c.want.drop);if(!c.out.includes(i)){document.querySelectorAll('.good')[i].click();return}}if(G.aim){document.querySelectorAll('.good')[c.goods.indexOf(c.want.heat)].click();return}if(G.heat)return;if(c.want.heat&&!c.hot.includes(c.want.heat)){$('.tool[data-k=heat]').click();return}
              for(const k in c.give)if(c.give[k]<c.want[k]){$('.tool[data-k='+k+']').click();return}$('#give').click()}""");continue
        if pg.query_selector('.aiz button:not([disabled])'):
            if random.random()<.06: pg.wait_for_timeout(7500);continue
            pg.wait_for_timeout(random.choice([200,900,2600]));pg.evaluate("([g])=>{const a=G&&G.ai;if(!a)return;const o=['hee','ee','sore','taihen','yokatta'].filter(k=>!a.best.includes(k)&&!a.ok.includes(k));$('.aiz [data-k='+(g?a.best[0]:o[0])+']').click()}",[random.random()<skill]);pg.wait_for_timeout(500);snap('aiz');continue
        if st['op']:
            ops=globals().get('ops',0)+1
            snapn<40 and (snap('op'))
            i=random.randrange(st['op']);pg.evaluate(f"document.querySelectorAll('.op')[{i}]?.click()");pg.wait_for_timeout(300);continue
        if st['face']:
            q='tanaka' if random.random()<skill else 'yamada';pg.evaluate(f"$('.faces [data-k={q}]')?.click()");pg.wait_for_timeout(300);continue
        if st['crate']:
            # 시험용: 화면의 한국어 지시를 읽지 않고 내부 정답 대신, 말풍선 글자로 푼다
            r=pg.evaluate("""()=>{const t=DAY.job.ko.replace(/\\s/g,''),K=Object.keys(GOOD).filter(k=>['tea','bread','milk','beer','cancoffee'].includes(k)),pos=k=>[...document.querySelectorAll('.srow')].findIndex(r=>r.querySelector('.sg[data-k='+k+']')),nm=k=>GOOD[k][1];
              const has=K.filter(k=>t.includes(nm(k))).sort((a,b)=>t.indexOf(nm(a))-t.indexOf(nm(b)));if(!has.length)return 'none';const rows=document.querySelectorAll('.srow'),mv=(k,r)=>{const e=document.querySelector('.sg[data-k='+k+']');e.click();rows[r].click()};
              if(t.includes('반대')){const a=pos(has[0]),b=pos(has[1]);mv(has[0],b);mv(has[1],a);return 'swap'}
              const r=t.includes('윗단')?0:t.includes('가운데')?1:t.includes('아랫단')?2:t.includes('옆')?pos(has[1]):-1;if(r<0)return 'x';mv(has[0],r);return has[0]+r}""");pg.wait_for_timeout(700);continue
        if st['nx']: pg.evaluate("$('#nx')?.click()");pg.wait_for_timeout(120)
    pg.wait_for_timeout(500);pg.screenshot(path=f'shots/{tag}_end.png',full_page=True);print('초',round(time.time()-t0),end=' ');print(day,mode,pg.evaluate('window.__day'),'cnt',pg.evaluate("$('.slip dl')?.innerText.replace(/\\n/g,' ')"),'early',early,'ov',ov,'scroll',tall,'err',er[:4])
    pg.evaluate("$('#hm')?.click()");pg.wait_for_timeout(300);snap('lounge')
    json_keys=pg.evaluate('Object.keys(window.__keys||{})');open(f'/tmp/keys_{tag}.txt','w').write('\n'.join(json_keys))
    print('TIME',pg.evaluate('window.__tm'));print('HIT',pg.evaluate('window.__hit'),'MISS',list(pg.evaluate('window.__miss||{}').keys()))
