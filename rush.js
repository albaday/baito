// 저녁 러시: 손님 말을 알아듣고 직접 챙겨 주는 3분
const $=(s,r=document)=>r.querySelector(s),app=$('#app');
// 근무 기록과 이야기의 선택은 난이도마다 따로 저장한다(열쇠 뒤에 @난이도). 수첩, 노트, 설정은 함께 쓴다
const SLOT=/^baito2-(save|day\d|raise\d|why|card|sato|leo|photo|near|stay|ice|rin|open|title|suspect|yamada4)$/,LV=['easy','basic','real'];
const store={key:(k,m)=>SLOT.test(k)?k+'@'+(m||mode):k,get(k,d,m){try{const v=localStorage.getItem(store.key(k,m));return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v,m){try{localStorage.setItem(store.key(k,m),JSON.stringify(v))}catch(e){}},
 // 지금 난이도에 없으면 다른 난이도의 기록이라도 찾는다
 any(k,d){for(const m of[mode,...LV]){const v=store.get(k,null,m);if(v!=null)return v}return d}};
const furi=s=>s.replace(/([\u3400-\u9fff々]+)\{([^}]+)\}/g,'<ruby>$1<rt>$2</rt></ruby>'),plain=s=>s.replace(/\{[^}]+\}/g,''),kana=s=>s.replace(/[\u3400-\u9fff々]+\{([^}]+)\}/g,'$1');
let PAUSED=false;const raw=ms=>new Promise(r=>setTimeout(r,ms));
const wait=async ms=>{let t=ms;while(t>0||PAUSED){const d=PAUSED?80:Math.min(t,80);await raw(d);if(!PAUSED)t-=d}}; // 일시정지 동안에는 시간이 흐르지 않는다
let LEN=150,HEAT=2.8,MODES={easy:['입문','한국어 뜻이 함께 나와요. 손님이 기다려 줘요.'],basic:['기본','일본어만 보여요. 손님이 조금씩 지쳐요.'],real:['실전','자막 없이 소리로만 들어요. 손님이 급해요.']};
const PAT={easy:0,basic:46,real:34};
let DAY=null,G0=null,mode='basic',G=null,noVoice=false;
// 난이도를 나누기 전의 기록을 하던 난이도로 옮긴다
(()=>{try{const L=Object.keys(localStorage).filter(k=>SLOT.test(k));if(!L.length)return;const g=(k,d=null)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},sv=g('baito2-save'),N=[1,2,3,4,5,6,7],last=LV.includes(sv&&sv.mode)?sv.mode:g('rush-mode','easy');
 for(const m of LV){let top=Math.max(0,...N.filter(n=>g('baito2-day'+n,{})[m]!=null));if(!top&&m===last)top=Math.max(0,...N.filter(n=>g('baito2-day'+n,{}).done));if(!top&&m!==last)continue;
  for(const n of N)if(n<=top){const v=g('baito2-day'+n,{})[m];store.set('baito2-day'+n,v==null?{done:1}:{done:1,[m]:v},m);store.set('baito2-raise'+n,g('baito2-raise'+n,0),m)}
  for(const k of L)if(!/save|day\d|raise\d/.test(k))store.set(k,g(k),m)}
 if(sv)store.set('baito2-save',sv,last);L.forEach(k=>localStorage.removeItem(k))}catch(e){}})();
mode=store.get('rush-mode','easy');if(!LV.includes(mode))mode='easy';

/* ── 소리 ── */
let ac;
function tone(f,t=0,d=.09,v=.06,type='sine'){try{ac=ac||new (window.AudioContext||webkitAudioContext)();if(ac.state==='suspended')ac.resume();const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+t;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g).connect(ac.destination);o.start(n);o.stop(n+d)}catch(e){}}
const SE={scan(){tone(1960,0,.08,.05,'square')},put(){tone(520,0,.06,.07,'triangle')},off(){tone(300,0,.07,.07,'triangle')},ding(){tone(1318,0,.5,.09);tone(1318,.22,.6,.07)},ok(){[784,988,1318].forEach((f,i)=>tone(f,i*.07,.22,.07))},bad(){tone(196,0,.22,.1,'triangle');tone(155,.16,.34,.1,'triangle')},door(){[659,523,587,392].forEach((f,i)=>tone(f,i*.16,.3,.06))}};
let voices=[];const loadV=()=>{try{voices=speechSynthesis.getVoices().filter(v=>/^ja/i.test(v.lang))}catch(e){}};loadV();try{speechSynthesis.onvoiceschanged=loadV}catch(e){}
let tok=0;
// 녹음한 목소리: VOICE[누가][말] = {src, len(ms), env(크기)}. 없는 말은 기기 음성으로 읽는다
let VOICE=null;const AU=new Audio();AU.preload='auto';
// 아이폰은 화면을 누르는 순간에 한 번 재생해 둬야 그 뒤로 소리가 난다
const HUSH='data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQgAAACAgICAgICAgA==';
addEventListener('pointerup',function un(){if(!VOICE||!AU.paused)return;removeEventListener('pointerup',un,true);AU.src=HUSH;const p=AU.play();if(p)p.catch(()=>{})},true);
const vkey=t=>plain(t).replace(/[\s\u3000「」♪]/g,'');
function clipOf(ja,o){const k=vkey(ja),w=o.who||(o.lip&&Actor.id)||'';if(window.__said)window.__said(w,ja);if(!VOICE)return null;if(VOICE[w]&&VOICE[w][k])return VOICE[w][k];if(w)return null;const x=teller(ja);return x?VOICE[x][k]:null}
// 이 말을 녹음한 사람. 손님 말이면 그 손님, 내가 할 말이면 me
const teller=(ja,like)=>{if(!VOICE)return like||'';const k=vkey(ja);if(like&&VOICE[like]&&VOICE[like][k])return like;return['yamada','tanaka','suzuki','sato','miyamoto','emma','kimura','leo','mori','nakai','rin','tencho','me'].find(x=>VOICE[x]&&VOICE[x][k])||''};
const mute=()=>!voices.length&&!VOICE;
// 말하다가 끊기면(일시정지, 다음으로 넘기기, 다른 앱으로 나가기) 기다리던 쪽에 '못 끝냈다'고 알려 준다. 멈춰 있는 동안은 알리지 않는다
const PEND=new Set();
function hush(){tok++;BGM.talk(0);for(const f of[...PEND])f();if(!AM.paused&&PAUSED)AM.pause();try{speechSynthesis.cancel()}catch(e){}try{AU.onended=AU.onplaying=null;AU.pause()}catch(e){}if(Actor.el)Actor.hush()}
function speak(ja,o={}){const me=tok,t=plain(ja).replace(/……/g,'、'),est=Math.max(650,kana(ja).length*135/(o.rate||1));return new Promise(res=>{BGM.talk(1);let d=0,op=0;const fin=()=>{if(d)return;d=1;PEND.delete(fin);if(me===tok)BGM.talk(0);if(me===tok){if(Actor.el&&o.lip)Actor.hush();return res(true)}const w=()=>PAUSED||document.hidden?setTimeout(w,80):res(false);w()};PEND.add(fin);const open=()=>{if(!op&&!d&&me===tok&&o.lip&&G){op=1;emote(ja,est);Actor.talk(kana(ja),o.rate||1)}};
 const device=()=>{try{if(VOICE||!voices.length)throw 0;const u=new SpeechSynthesisUtterance(t);u.lang='ja-JP';u.voice=voices[0];u.rate=o.rate||1;u.pitch=o.pitch||1;u.onstart=open;u.onend=fin;u.onerror=fin;speechSynthesis.speak(u);setTimeout(open,600);let q=0;const iv=setInterval(()=>{if(d)return clearInterval(iv);let on=1;try{on=speechSynthesis.speaking||speechSynthesis.pending}catch(e){}q=on?0:q+1;if(q>3&&op)fin()},150);setTimeout(fin,est*2+2200)}catch(e){open();setTimeout(fin,est)}};
 const play=c=>{
 AU.muted=false;AU.src=c.src;AU.onended=fin;AU.onplaying=()=>{AU.onplaying=null;if(me!==tok)return;if(o.lip&&G)emote(ja,c.len);if(o.lip&&G)Actor.voice({env:c.env,len:c.len,seq:[[0,c.len/1000,kana(ja)]]},AU);if(o.cut){setTimeout(()=>{if(me===tok)AU.muted=true},c.len*o.cut[0]);setTimeout(()=>{AU.muted=false},c.len*o.cut[1])}};
 const p=AU.play();if(p)p.catch(()=>{if(me===tok&&!d)setTimeout(()=>{if(me!==tok||d)return;const q=AU.play();if(q)q.catch(()=>{if(me===tok&&!d)device()})},120)});setTimeout(()=>{if(me===tok)fin()},c.len+2500)};
 const c=clipOf(ja,o);if(c)return play(c);const l=vlate();if(!l)return device();l.then(()=>{if(me!==tok)return fin();const c=clipOf(ja,o);c?play(c):device()})})}

const AM=new Audio();function mine(ja,rate=1){const c=VOICE&&VOICE.me&&VOICE.me[vkey(ja)];if(!c)return Promise.resolve();return new Promise(res=>{const r=()=>{BGM.talk(0);res()};BGM.talk(1);AM.src=c.src;AM.playbackRate=rate;AM.onended=()=>r();const p=AM.play();if(p)p.catch(()=>r());setTimeout(r,c.len/rate+400)})}
/* ── 글자: 난이도마다 다르게 ── */
const jp=s=>mode==='real'?plain(s):furi(s);                       // 실전은 후리가나도 없음
const word=k=>`${jp(TOOL[k][0])}${mode==='easy'?`<small>${TOOL[k][1]}</small>`:''}`;
const two=(j,k)=>`${jp(j)}${mode==='easy'?`<small>${k}</small>`:''}`;
const S='stroke="#17302b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"';
const ICON={heat:`<rect x="3" y="7" width="38" height="26" rx="4" fill="#e8edeb" ${S}/><rect x="8" y="12" width="21" height="16" rx="2" fill="#ffb74a" ${S}/><circle cx="35" cy="15" r="2" fill="#17302b"/><circle cx="35" cy="22" r="2" fill="#17302b"/>`,
 chop:`<path d="M13 4 L20 36 M31 4 L24 36" stroke="#17302b" stroke-width="7.4" stroke-linecap="round"/><path d="M13 4 L20 36 M31 4 L24 36" stroke="#e0a868" stroke-width="3.4" stroke-linecap="round"/>`,
 spoon:`<path d="M22 18 V35" stroke="#17302b" stroke-width="7.4" stroke-linecap="round"/><ellipse cx="22" cy="11" rx="8" ry="9" fill="#fff" ${S}/><path d="M22 17 V35" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
 straw:`<path d="M13 5 L24 9 L20 36" fill="none" stroke="#17302b" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 5 L24 9 L20 36" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 5 L24 9 L20 36" fill="none" stroke="#e2574c" stroke-width="3.6" stroke-dasharray="4 5"/>`,
 oshi:`<rect x="4" y="12" width="36" height="17" rx="4" fill="#fff" ${S}/><path d="M12 12 V29 M32 12 V29" ${S} stroke-dasharray="2 4"/><path d="M18 20.500 H26" stroke="#3f8fc4" stroke-width="4" stroke-linecap="round"/>`,
 bag:`<path d="M9 14 H35 L38 37 H6 Z" fill="#fff" ${S}/><path d="M15 18 V9 a7 7 0 0 1 14 0 V18" fill="none" ${S}/><path d="M8.500 25 H35.500" stroke="#0f7c6e" stroke-width="4"/>`};
Object.assign(ICON,{
 dai:`<path d="M6 17 V25 A16 9.500 0 0 0 38 25 V17" fill="#e2b878" ${S}/><ellipse cx="22" cy="16.500" rx="16" ry="9.500" fill="#f8e7c4" ${S}/><ellipse cx="22" cy="16.500" rx="9" ry="5" fill="none" stroke="#dcb678" stroke-width="1.800"/>`,
 tama:`<ellipse cx="22" cy="20.500" rx="15.500" ry="13" fill="#cf9455" ${S}/><path d="M12.500 16 Q16 10.500 22 10.500" fill="none" stroke="#f3d3a4" stroke-width="3" stroke-linecap="round"/>`,
 kon:`<path d="M22 5 L39 33 H5 Z" fill="#a7a39c" stroke-linejoin="round" ${S}/><g fill="#5f5b56"><circle cx="17" cy="24" r="1.400"/><circle cx="24" cy="18" r="1.400"/><circle cx="28" cy="27" r="1.400"/><circle cx="21" cy="29" r="1.300"/><circle cx="21" cy="13" r="1.200"/></g>`,
 chiku:`<path d="M9 13 H33 A5 8 0 0 1 33 29 H9 Z" fill="#f3dfb8" ${S}/><path d="M16 13 Q19 21 16 29 H28 Q31 21 28 13 Z" fill="#b8763a"/><ellipse cx="9.500" cy="21" rx="5" ry="8" fill="#f8ead0" ${S}/><ellipse cx="9.500" cy="21" rx="2" ry="3.600" fill="#7d4f26"/>`,
 kara:`<path d="M9 7 H35 V33 H9 Z" fill="#f6c93f" ${S}/><path d="M9 12 H35" stroke="#17302b" stroke-width="1.600" stroke-dasharray="2 2.500"/><path d="M15 24 q3.500 -6 7 0 t7 0" fill="none" stroke="#b8791a" stroke-width="3" stroke-linecap="round"/>`});
const icon=k=>`<svg viewBox="0 0 44 40" aria-hidden="true">${ICON[k]}</svg>`;
const STEAM='<svg class="steam" viewBox="0 0 34 26" aria-hidden="true"><path d="M7 24 q-5 -6 0 -11 t0 -10"/><path d="M17 24 q-5 -6 0 -11 t0 -10"/><path d="M27 24 q-5 -6 0 -11 t0 -10"/></svg>';
const CK='<svg viewBox="0 0 14 12"><path d="M2 6.500 L5.500 10 L12 2" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const PLAY='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 2 L18 10 L5 18 Z" fill="currentColor"/></svg>';
const img=(f,x,y,w,h)=>`<image href="${f}.webp" x="${x}" y="${y}" width="${w}"${h?` height="${h}" preserveAspectRatio="xMidYMid slice"`:''}/>`;
const person=(id,x,y,w,m)=>{if(!Puppet.ok)return`<image href="char/${id}.webp" x="${x}" y="${y}" width="${w}"/>`;const s=w/GEO[id].w;return`<image href="${Puppet.still(id,m)}" x="${x-30*s}" y="${y-33*s}" width="${720*s}" height="${660*s}"/>`};
const facePic=id=>{const [x,y,w,h]=GEO[id].face,z=w*1.75;return `<svg viewBox="${x+w/2-z/2} ${y+h/2-z*.56} ${z} ${z}" aria-hidden="true"><image href="char/${id}.webp" width="${GEO[id].w}" height="627"/></svg>`};

/* ── 점장님의 오늘 지시 (두 번째 판부터) ── */
async function brief(){await ready(1,3);const n=store.get('rush-plays',0);noVoice=mute();const rule=n?pick([...RULES,null]):null;
 const ja=rule?rule.ja:n?'今日{きょう}もよろしくね。':'お客{きゃく}さんの言葉{ことば}を、よく聞{き}いてね。',ko=rule?rule.ko:n?'오늘도 잘 부탁해.':'손님 말을 잘 들어 봐.';
 app.innerHTML=`<div class="sec" style="padding-top:28px"><h2 style="margin-top:0">${rule?'점장님의 오늘 지시':'근무 시작 전'}</h2><div class="boss">${facePic('tencho')}<div>${two(ja,ko)}</div></div>
 ${mode==='real'&&noVoice?'<p>이 기기에는 일본어 음성이 없어서, 실전에서도 일본어 자막을 보여 드려요.</p>':''}
 <button class="cta" id="go">19시, 러시 시작</button><button class="sub" id="bk">처음 화면으로</button></div>`;
 speak(ja,{pitch:.8,rate:1,who:'tencho'});$('#go').onclick=()=>{hush();start(rule)};$('#bk').onclick=()=>home();scrollTo(0,0)}

/* ── 손님 순서 ── */
function dayOne(){const kept=DAY&&DAY.rs?store.get('rush-yamada',null):null;if(!kept)store.set('rush-yamada',null);const x={},h=G0=kept?kept.h:WHO.yamada.habit(x),any=(f,ok)=>{for(;;){const o=f();if(ok(o))return o}};
 const L1=[['tanaka',()=>WHO.tanaka.order(0,x)],['miyamoto',()=>any(()=>WHO.miyamoto.order(1,x),o=>o.want.straw)],['yamada',()=>WHO.yamada.order(1,x,h,0)],['emma',()=>WHO.emma.order(1,x)],['sato',()=>ALT.sato()],['suzuki',()=>ALT.suzuki()],['yamada',()=>WHO.yamada.order(1,x,h,1)],['miyamoto',()=>ALT.miyamoto()],['tanaka',()=>WHO.tanaka.order(3,x)]];let i=0;
 const f=()=>{if(i>=L1.length)return null;const [id,mk]=L1[i],o=mk();o.id=id;o.goods=[...o.goods];o.pat=1;o.no=i++;return o};f.len=L1.length;return f}
function maker(rule,first){if(DAY&&DAY.n===1)store.set('rush-yamada',null);const x={[rule&&rule.id]:1},yam0=store.get('rush-yamada',null),h=yam0?{...yam0.h,known:1}:WHO.yamada.habit(x);if(!yam0)G0=h;let i=0,visit=0,bag=[],prev=[];const yam=first?(yam0?[3]:[3,7]):yam0?[1+R(4)]:[1,4+R(2)],intro=first?['tanaka','kimura','miyamoto','','suzuki','emma']:[],D1=DAY&&DAY.n===1;if(D1&&first)intro.splice(1,2,'miyamoto','sato');
 return()=>{let w,lv;if(yam.includes(i))w='yamada';else{if(intro[i])w=intro[i];else{const all=()=>['suzuki','sato','miyamoto','emma','kimura','tanaka'].filter(k=>!(D1&&k==='kimura')).sort(()=>Math.random()-.5),far=k=>!(k==='kimura'&&prev.includes('suzuki')||k==='suzuki'&&prev.includes('kimura')),ok=()=>bag.findIndex(k=>!prev.includes(k)&&far(k));if(ok()<0)bag=[...bag,...all().filter(k=>!bag.includes(k))];w=bag.splice(ok(),1)[0]}}
  lv=!i&&first?0:i<(first?6:4)?1:i<(first?10:8)?2:3;i++;prev=[prev[prev.length-1],w];const o=i>4&&ALT[w]&&R(2)?ALT[w](1):D1&&first&&i===2?(n=>({goods:['bento','tea'],lines:[L('お弁当{べんとう}、温{あたた}めていただけますか？','도시락 데워 주시겠어요?','heat'),L(`お箸{はし}を${N.chop[n]}お願{ねが}いします。`,`젓가락 ${CNT('chop',n)} 부탁드려요.`,'chop')],want:W({heat:'bento',chop:n})}))(1+R(2)):WHO[w].order(lv,x,h,w==='yamada'?visit++:0);o.id=w;o.goods=[...o.goods];if(rule&&rule.id==='oshi')o.want.oshi=1;o.pat=1;o.no=i-1;return o}}

/* ── 화면 틀 (이야기 장면도 같이 쓴다) ── */
const hudHTML=(ck,pct,label,right)=>`<div class="hud"><button class="pz" id="pz" aria-label="일시정지"><svg viewBox="0 0 20 20"><path d="M6 3 V17 M14 3 V17" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg></button><div class="clock" id="ck">${ck}</div><div><div class="day"><i id="dy" style="width:${pct}%"></i></div><small id="cb">${label}</small></div><div class="rt">${right}</div></div>`;
const tall=()=>mode==='easy',vbox=()=>tall()?'0 -46 400 332':'0 0 400 286';
// 시간대: 노을(dusk) 저녁(eve) 한밤(night). 배경 그림과 빛이 함께 바뀐다
const lightOf=t=>({'#1b2a5a':'eve','#101c44':'night','#0b1540':'night','eve':'eve'})[t]||'dusk';
const stageHTML=(tint,op,k=lightOf(tint))=>`<div class="stage${tall()?' tall':''} lt-${k}" id="st" data-t="${k}"><svg viewBox="${vbox()}" preserveAspectRatio="xMidYMax slice">${tall()?img('stage/store-'+k,-30,-46,460,353):img('stage/store-'+k,0,0,400,307)}<g id="wait"></g></svg><div id="cust">${Puppet.ok?'':'<svg viewBox="0 0 400 286"><g transform="translate(0 66)"><g id="cg"></g></g></svg>'}</div><svg class="ctr" viewBox="${vbox()}" preserveAspectRatio="xMidYMax slice">${img('stage/counter',0,196,400)}</svg><div id="wps"></div><div id="goods"></div><div class="pat" id="pat" hidden><i></i></div><div id="bub"></div></div>`;
function bindPause(){const b=$('#pz');if(b)b.onclick=pause}
function pause(){if(PAUSED)return;PAUSED=true;if(G)G.pause=true;hush();BGM.hold(true);const d=document.createElement('div');d.className='sheet';d.id='sheet';
 d.innerHTML=`<div role="dialog" aria-label="일시정지"><h2>잠깐 쉬는 중</h2><p>${DAY?'나가도 이 장면부터 이어서 할 수 있어요.':'지금 나가면 이번 판 점수는 사라져요.'}</p><button class="cta" id="rs">계속하기</button><button class="sub" id="ex">나가기</button><button class="sub snd2" id="sn"></button></div>`;
 document.body.append(d);$('#rs').onclick=resume;const sn=()=>$('#sn').innerHTML=SPK(BGM.on)+(BGM.on?'음악 끄기':'음악 켜기');sn();$('#sn').onclick=()=>{BGM.toggle();BGM.hold(true);sn()};$('#ex').onclick=()=>{unpause();quit()};$('#rs').focus({preventScroll:true})}
function unpause(){PAUSED=false;BGM.hold(false);if(G)G.pause=false;const d=$('#sheet');if(d)d.remove()}
function resume(){unpause();retalk()}
function retalk(){if(G&&G.retalk)return G.retalk();if(G&&G.c&&G.c.talking&&!G.c.done){G.c.said=[];talk(G.c.lines,true)}}
function quit(){evBye();hush();if(G)clearInterval(G.iv);G=null;DAY=null;home()}

/* ── 근무 ── */
// 1일차 러시는 손님 한 명이 끝날 때마다 적어 둔다. 새로고침되거나 나갔다 와도 그다음 손님부터 이어진다
function keep(g){if(!g.seq||g.solo||!DAY)return;const sv=store.get('baito2-save',null);if(!sv||sv.n!==DAY.n||sv.i!==DAY.i)return;sv.rs=DAY.rs={n:g.n,pts:g.pts,combo:g.combo,maxc:g.maxc,perf:g.perf,near:g.near||0,left:g.left||0,missed:g.missed,shot:g.shot,story:g.story||null,mids:(DAY.mids||[]).length};store.set('baito2-save',sv)}
function start(rule,solo){BGM.play(solo?'story':'rush');LEN=DAY?115:150; // 하루 안에서는 짧게: 같은 손님이 세 번 넘게 오지 않도록
 const first=!solo&&(!store.get('rush-plays',0)||!!DAY&&DAY.n===1),next=DAY&&DAY.n===1&&!solo?dayOne():maker(rule,first),rs=next.len&&DAY.rs||null;
 if(rs){for(let i=0;i<rs.n;i++)next();if(DAY.mids)DAY.mids=DAY.mids.slice(DAY.mids.length-rs.mids)}
 G={seq:next.len||0,t:0,pts:0,combo:0,maxc:0,n:0,perf:0,missed:[],shot:null,rule,first,next,solo:!!solo,line:solo||[next(),next(),next()].filter(Boolean),c:null,busy:true,over:false,heat:null};
 if(rs){const {mids,...o}=rs;Object.assign(G,o);G.t=LEN*Math.min(.98,rs.n/G.seq)}
 app.innerHTML=hudHTML(solo?'21:00':'19:00',solo?80:40,solo?'마지막 손님':'저녁 러시','<div class="pts" id="pt">'+G.pts.toLocaleString()+'</div><small>점수</small>')+stageHTML('eve')+'<div class="pan" id="pan"></div>';bindPause();
 panel();clearInterval(G.iv);let last=performance.now();const g=G;
 g.iv=setInterval(()=>{if(G!==g)return clearInterval(g.iv);const n=performance.now(),dt=Math.min(.25,(n-last)/1000);last=n;tick(dt)},100);
 scrollTo(0,0);if(!rs)return enter();interlude(g,()=>{panel();drawLine()}).then(ok=>{if(ok&&G===g)g.line.length?enter():end()})}

// 첫 러시: 손님 순서대로 도구가 열린다
const OPEN=[['chop'],['heat'],['straw','bag'],['oshi'],['spoon']],NEWTIP=['','이제 데우기도 할 수 있어요. 부탁받으면 눌러요.','빨대와 봉투가 생겼어요. 부탁받을 때만 챙겨요.','물수건이 생겼어요. 부탁받을 때만 챙겨요.','숟가락까지 다 모였어요. 부탁받을 때만 챙겨요.'];
// 1일차 순서에 맞춘 것
const OPEN1=[['chop'],['straw','bag'],['heat','oshi'],['spoon']],NEWTIP1=['','빨대와 봉투가 생겼어요. 부탁받을 때만 챙겨요.','이제 데우기도 할 수 있어요. 부탁받으면 눌러요.','숟가락까지 다 모였어요. 끝까지 들어 봐요.'];
const newTip=no=>(G.seq?NEWTIP1:NEWTIP)[no];
const opened=k=>!G.first||!G.c||POT.includes(k)||(G.seq?OPEN1:OPEN).slice(0,G.c.no+1).some(a=>a.includes(k));
function locks(){$('#pan').querySelectorAll('.tool').forEach(b=>{const k=b.dataset.k,o=opened(k);b.classList.toggle('lk',!o);b.disabled=!o;b.classList.toggle('new',!!(G.first&&G.c&&!G.c.done&&G.c.no&&((G.seq?OPEN1:OPEN)[G.c.no]||[]).includes(k)))})}
const left=c=>c.goods.map((k,i)=>i).filter(i=>!c.scan.includes(i)&&!c.out.includes(i)); // 아직 안 찍은 상품
const ACTS=()=>`<div class="acts"><button id="again">${two('もう一度{いちど}お願{ねが}いします','다시 말해 주세요')}</button><button class="go" id="give">${two('お待{ま}たせいたしました！','다 챙겼으면 건네기')}</button></div>`;
const acts=()=>{$('#again').onclick=again;$('#give').onclick=give};
function bags(){const c=G.c,e=$('#bags');if(!e||!c)return;const b=q=>c.goods.map((k,i)=>c.scan.includes(i)&&!!c.sp[i]===!!q?`<button data-i="${i}" aria-label="${GOOD[k][1]} 다른 봉투로 옮기기"><img src="${SRC('stage/'+k)}" alt=""></button>`:'').join('');
 e.innerHTML=[0,1].map(q=>`<div><b>${q?two('別{べつ}の袋{ふくろ}','다른 봉투'):two('袋{ふくろ}','봉투')}</b><span>${b(q)}</span></div>`).join('');e.querySelectorAll('button').forEach(x=>x.onclick=()=>{if(c.done||G.busy)return;c.sp[x.dataset.i]=!c.sp[x.dataset.i];SE.put();bags();coach()})}
function panel(){const job=G.c&&G.c.job||'';$('#pan').dataset.job=job;
 if(job==='split'){$('#pan').innerHTML=`<div class="say"><span id="tip"></span></div><div class="bags" id="bags"></div>${ACTS()}`;acts();return bags()}
 if(job==='oden'){$('#pan').innerHTML=`<div class="say"><span id="tip"></span></div><div class="tray" id="tray"></div><div class="tools pot">${POT.map(k=>`<button class="tool" data-k="${k}" aria-label="${plain(TOOL[k][0])}">${icon(k)}<span>${word(k)}</span></button>`).join('')}</div>${ACTS()}`;$('#pan').querySelectorAll('.tool').forEach(b=>b.onclick=()=>tool(b.dataset.k,b));acts();return tray()}
 $('#pan').innerHTML=`<div class="say"><span id="tip"></span>${G.rule&&mode!=='real'?`<em class="jp">${mode==='easy'?G.rule.short[1]:furi(G.rule.short[0])}</em>`:''}</div><div class="tray" id="tray"></div>
 <div class="tools">${Object.keys(TOOL).filter(k=>!POT.includes(k)).map(k=>`<button class="tool" data-k="${k}" aria-label="${plain(TOOL[k][0])}">${k==='heat'?'<div class="run"></div>':''}${icon(k)}<span>${word(k)}</span></button>`).join('')}</div>
 <div class="acts"><button id="again">${two('もう一度{いちど}お願{ねが}いします','다시 말해 주세요')}</button><button class="go" id="give">${two('お待{ま}たせいたしました！','다 챙겼으면 건네기')}</button></div>`;
 $('#pan').querySelectorAll('.tool').forEach(b=>b.onclick=()=>tool(b.dataset.k,b));$('#again').onclick=again;$('#give').onclick=give;tray();locks()}
// 손님 말이 남아 있으면(말을 바꿀 사토 포함) 건네기 버튼을 잠근다
const speaking=c=>!!c&&(c.talking||!c.heard||!!(c.later&&!c.changed));
function lockGive(){const b=$('#give');if(!b||!G||!G.c)return;const w=speaking(G.c)||G.busy;b.disabled=w;const k=w?'w':'g';if(b.dataset.k===k)return;b.dataset.k=k;b.innerHTML=w?'<span class="dots"><i></i><i></i><i></i></span><small>손님이 말하는 중</small>':two('お待{ま}たせいたしました！','다 챙겼으면 건네기')}
const tip=t=>{const e=$('#tip');if(e)e.textContent=t};
const bump=e=>{if(!e)return;e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump')};

function drawLine(){const [a,b]=G.line;$('#wait').innerHTML=(a?person(a.id,-14,116,140):'')+(b?person(b.id,274,116,140):'');
 $('#wps').innerHTML=mode==='easy'?'':(a?'<div class="wp" style="left:8%"><i></i></div>':'')+(b?'<div class="wp" style="left:79%"><i></i></div>':'')}

async function enter(){const g=G;G.busy=true;const c=G.c=G.line.shift();if(G.seq){const q=G.next();if(q)G.line.push(q)}else if(!G.solo&&G.t<LEN-14)G.line.push(G.next());
 Object.assign(c,{give:c.job==='oden'?{dai:0,tama:0,kon:0,chiku:0,kara:0}:{chop:0,spoon:0,straw:0,oshi:0,bag:0},out:[],sp:[],hot:[],scan:[],said:[],left:0,done:false});c.pat=Math.max(.55,c.pat);G.heat=null;G.aim=false;if(($('#pan').dataset.job||'')!==(c.job||''))panel();
 const el=$('#cust');el.classList.remove('gone');el.classList.add('in');Actor.show(Puppet.ok?el:$('#cg'),c.id,calmFace(c.id));drawLine();$('#bub').innerHTML='';$('#goods').innerHTML='';void el.getBoundingClientRect();await wait(40);el.classList.remove('in');await Promise.all([wait(300),G.n%3===0?mine('いらっしゃいませ！'):0]);if(G!==g)return;
 const xs=c.goods.length>2?[30,46,62]:c.goods.length>1?[36,56.5]:[43];$('#goods').innerHTML=c.goods.map((k,i)=>`<button class="good" data-i="${i}" aria-label="${GOOD[k][1]} 바코드 찍기" style="left:${xs[i]}%;width:${GOOD[k][2]/4}%;bottom:8.6%;animation-delay:${i*.08}s"><img src="stage/${k}.webp" alt="">${STEAM.replace('class="steam"','class="steam" hidden')}</button>`).join('');
 $('#goods').querySelectorAll('.good').forEach(b=>b.onclick=()=>item(+b.dataset.i,b));
 tray();locks();G.busy=false;coach();talk(c.lines,true)}

/* 손님이 말한다. 최근 두 마디만 말풍선에 남는다 */
async function talk(lines,orig){const c=G.c,g=G;hush();const me=tok;c.unsaid=lines.length;c.talking=true;
 for(const l of lines){if(tok!==me||G!==g||G.c!==c)return;c.unsaid--;bubble(l);if(!await speak(l.ja,{pitch:WHO[c.id].pitch,rate:WHO[c.id].rate,lip:1}))return;await wait(180)}
 c.talking=false;ear(false);if(!c.heard){c.heard=1;coach()}
 if(c.later&&!c.changed&&orig){await wait(850);if(tok!==me||G!==g||G.c!==c||c.done||c.changed)return;change()}lockGive()}
function change(){const c=G.c;c.changed=1;Object.assign(c.want,c.later.set);c.lines=[...c.lines,c.later.line];pop('あっ！','y');Actor.set('hmm');coach();c.said=[];talk([c.later.line]).then(()=>{if(G&&G.c===c&&!c.done)Actor.set(calmFace(c.id),true)})}
function bubble(l,react){const c=G.c;c.said.push(l);if(c.said.length>2)c.said.shift();const real=mode==='real'&&!noVoice&&!react&&!(c.ag>1);
 $('#bub').innerHTML=`<div class="bub${react?' react':''}">${real?`<div class="ear on">${'<i></i>'.repeat(9)}</div>`:(react?[l]:c.said).map(x=>`<p>${react?furi(x.ja):jp(x.ja)}${react||mode==='easy'||(mode==='basic'&&c.ag>1)?`<small>${x.ko}</small>`:''}</p>`).join('')}<div class="who">${WHO[c.id].n} · ${WHO[c.id].tag}</div></div>`}
const ear=on=>{const e=$('.ear');if(e)e.classList.toggle('on',on)};
function pop(t,k=''){const d=document.createElement('div');d.className='pop '+k;d.textContent=t;$('#st').querySelectorAll('.pop').forEach(x=>x.remove());$('#st').append(d);setTimeout(()=>d.remove(),1150)}

/* 첫 손님 때만 순서를 알려 준다 */
function coach(){const c=G.c;if(!c||c.done)return;document.querySelectorAll('.hint').forEach(x=>x.classList.remove('hint'));
 if(G.aim)return tip('무엇을 데울까요? 상품을 누르세요.');
 if(c.job==='oden')return tip(left(c).length?'먼저 차를 눌러 바코드를 찍어요.':c.heard?'말한 것만, 말한 만큼 컵에 담아요.':'겨울 편의점의 인기 상품, 어묵이에요! 잘 들어 봐요.');
 if(c.job==='split')return tip(left(c).length?'먼저 상품을 하나씩 눌러 찍어요.':'따로 담을 상품을 눌러 옆 봉투로 옮겨요.');
 if(c.want.drop)return tip(c.out.length?'뺐어요. 다시 누르면 되돌려요.':'손님 마음이 바뀌었어요! 안 산다는 상품을 눌러 빼요.');
 if(G.first&&newTip(c.no)&&!c.heard)return tip(newTip(c.no));
 if(!(G.first&&G.n===0))return tip(G.heat?'데우는 동안 다른 걸 챙겨요.':c.scan.length<c.goods.length?'바코드를 찍고, 들은 것만 챙겨요.':'부탁한 것만 챙겨서 건네요.');
 if(c.scan.length<c.goods.length){tip('먼저 상품을 눌러 바코드를 찍어요.');$('#goods').querySelectorAll('.good').forEach(b=>b.classList.add('hint'));return}
 const k=Object.keys(c.give).find(k=>c.give[k]<c.want[k]);
 if(k&&c.heard){tip(mode==='easy'?`이제 ${TOOL[k][1]}을 눌러 챙겨요.`.replace('봉투을','봉투를'):'이제 부탁한 것을 눌러 챙겨요.');if(mode==='easy')$(`.tool[data-k=${k}]`).classList.add('hint');return}
 if(k)return tip('손님 말을 끝까지 들어 봐요.');
 tip('다 챙겼어요! 노란 버튼을 눌러 건네요.');$('#give').classList.add('hint')}

function tick(dt){const c=G.c;if(!c||G.pause||G.mid)return;lockGive();
 if(G.heat){G.heat.left-=dt;const b=$('.tool .run');if(b)b.style.transform=`scaleX(${Math.max(0,1-G.heat.left/G.heat.len)})`;if(G.heat.left<=0)heated()}
 if(G.busy||c.done)return;
 if(c.later&&!c.changed&&c.heard&&!c.talking&&(c.wt=(c.wt||0)+dt)>1.4)change(); // 말을 바꾸기 직전에 일시정지해도 이어지게
 if(G.solo){$('#pat').hidden=true;return}
 if(G.seq){const to=LEN*Math.min(.98,(G.n+.55)/G.seq);G.t+=Math.max(0,to-G.t)*Math.min(1,dt*.35)}else G.t=Math.min(LEN,G.t+dt);const m=Math.floor(G.t/LEN*60);$('#ck').textContent=m>=60?'20:00':'19:'+String(m).padStart(2,'0');$('#dy').style.width=G.t/LEN*100+'%';
 if((G.seq?!G.line.length:G.t>=LEN)&&!G.last){G.last=1;G.line=[];drawLine();$('#cb').textContent='마지막 손님!'}
 if(PAT[mode]&&!(G.first&&G.n<3)){if(!speaking(c))c.pat-=dt/(PAT[mode]*WHO[c.id].pat);G.line.forEach(q=>q.pat=Math.max(.5,q.pat-dt/(PAT[mode]*3)));
  document.querySelectorAll('.wp i').forEach((e,i)=>{if(G.line[i])e.style.transform=`scaleX(${G.line[i].pat})`})}
 const p=$('#pat');p.hidden=!PAT[mode];p.firstChild.style.transform=`scaleX(${Math.max(0,c.pat)})`;p.className='pat'+(c.pat<.25?' low':c.pat<.55?' mid':'');
 if(c.pat<.25&&!c.cross){c.cross=1;Actor.set('hmm')}
 if(c.pat<=0)leave()}

/* ── 손으로 하는 일 ── */
function item(i,b){const c=G.c;if(G.busy||c.done)return;const k=c.goods[i];
 if(G.aim){G.aim=false;aim();if(c.hot.includes(k)){bump(b);tip('그건 이미 데웠어요.');return}return NOHEAT[k]?stopHeat(k,b):cook(i,b)}
 if(c.want.drop&&(c.scan.includes(i)||k===c.want.drop)){const o=c.out.includes(i);c.out=o?c.out.filter(x=>x!==i):[...c.out,i];b.classList.toggle('drop',!o);o?SE.put():SE.off();return coach()}
 if(c.scan.includes(i))return bump(b);c.scan.push(i);SE.scan();const s=document.createElement('div');s.className='scan';b.append(s);setTimeout(()=>{s.remove();b.insertAdjacentHTML('beforeend',`<span class="ok">${CK}</span>`)},200);bags();coach()}
function stopHeat(k,b){const c=G.c,t=$('#tip');bump(b);SE.bad();pop('잠깐!','r');c.stop=(c.stop||0)+1;if(t)t.innerHTML=`<b>린 선배</b> <span class="jp">${furi(STOP[0])}</span> ${NOHEAT[k]}${josa(NOHEAT[k],'은','는')} 전자레인지에 넣으면 위험해요.`;if(!speaking(c)){hush();speak(STOP[0],{who:'rin',pitch:CAST.rin.pitch,rate:1.1})}}
function aim(){$('#goods').querySelectorAll('.good').forEach(b=>b.classList.toggle('aim',G.aim));$('.tool[data-k=heat]').classList.toggle('pick',G.aim);coach()}
function cook(i,b){const len=G.rule&&G.rule.id==='slow'?HEAT*2.1:HEAT;G.heat={i,left:len,len,c:G.c};SE.put();b.classList.add('away');coach()}
function heated(){const {i,c}=G.heat;G.heat=null;$('.tool .run').style.transform='scaleX(0)';if(G.c!==c)return;const k=c.goods[i],b=$(`.good[data-i="${i}"]`);c.hot.push(k);b.classList.remove('away');b.classList.add('hot');b.querySelector('.steam').removeAttribute('hidden');SE.ding();
 if(k==='ice')b.classList.add('melt');
 if(k!==c.want.heat&&!c.usual){pop('えっ！？','r');Actor.set(k==='ice'?'worry':'hmm')}coach()}
function tool(k,b){const c=G.c;if(G.busy||!c||c.done)return;
 if(k==='heat'){if(G.heat){bump(b);return tip('전자레인지를 쓰는 중이에요.')}if(G.aim){G.aim=false;return aim()}const left=c.goods.filter(g=>!c.hot.includes(g));if(!left.length)return bump(b);if(c.goods.length===1)return cook(0,$('.good'));G.aim=true;return aim()}
 const max=k==='bag'||k==='kara'?1:5;if(c.give[k]>=max)return bump(b);c.give[k]++;SE.put();tray();coach()}
function tray(){const c=G.c,t=$('#tray');if(!t)return;const ks=c?Object.keys(c.give).filter(k=>c.give[k]):[];t.innerHTML=ks.length?ks.map(k=>`<button class="chip" data-k="${k}" aria-label="${TOOL[k][1]} 하나 빼기">${icon(k)}×${c.give[k]}<u>−</u></button>`).join(''):c&&c.job==='oden'?'컵이에요. 담은 것을 누르면 하나 빼요.':'챙긴 물건이 여기 쌓여요. 누르면 하나 빼요.';
 t.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{if(c.done)return;c.give[b.dataset.k]--;SE.off();tray();coach()})}
function again(){const c=G.c;if(G.busy||!c||c.done)return;if(PAT[mode])c.pat=Math.max(.04,c.pat-(c.usual?.2:.1));c.said=[];c.ag=(c.ag||0)+1;if(c.ag===2&&mode!=='easy')tip(mode==='basic'?'두 번 물어봤으니 뜻도 보여 드릴게요.':'두 번 물어봤으니 글자로 보여 드릴게요.');
 if(c.usual&&c.reveal){talk([L('えっ、忘{わす}れた？','어, 잊었어?'),...c.reveal]);return}
 if(c.ag===1&&VOICE){const g=G;hush();c.talking=true;mine('もう一度{いちど}お願{ねが}いします').then(()=>{if(G===g&&g.c===c&&!c.done)talk(c.lines,true)})}else talk(c.lines,true)}

function check(c){const e=[],w=c.want;
 if(c.job==='split'){const a=c.goods.filter((k,i)=>c.sp[i]),o=c.goods.filter((k,i)=>!c.sp[i]),nm=x=>x.map(k=>GOOD[k][1]).join(', ');if(!(a.length===1&&a[0]===w.sep||o.length===1&&o[0]===w.sep))e.push({k:'sep',say:oops(c.id,'sep'),got:!a.length||!o.length?'한 봉투에 다 담았어요':`${nm(a.length>1?o:a)}만 따로 담았어요`,need:`${GOOD[w.sep][1]}만 따로 담기`});return e}
 if(c.job==='oden'){const bad=POT.filter(k=>c.give[k]!==w[k]),f=q=>POT.filter(k=>q[k]).map(k=>k==='kara'?TOOL[k][1]:`${TOOL[k][1]} ${KN[q[k]]||q[k]+'개'}`).join(', ')||'없음';if(bad.length)e.push({k:'oden',say:oops(c.id,'oden'),got:`담은 것: ${f(c.give)}`,need:f(w),odd:bad[0]==='kara'});return e}
 if(w.drop){const i=c.goods.indexOf(w.drop);if(!c.out.includes(i)||c.out.length>1)e.push({k:'drop',say:oops(c.id,'drop'),got:c.out.includes(i)?'다른 상품까지 뺐어요':'그대로 계산했어요',need:`${GOOD[w.drop][1]} 빼기`})}
 c.hot.filter(k=>k!==w.heat).forEach(k=>e.push({k:'heat',say:oops(c.id,'hot',k),got:`${GOOD[k][1]}${(GOOD[k][1].charCodeAt(GOOD[k][1].length-1)-44032)%28?'을':'를'} 데웠어요`,need:'안 데우기',hot:k}));
 if(w.heat&&!c.hot.includes(w.heat))e.push({k:'heat',say:oops(c.id,'cold'),got:'안 데웠어요',need:`${GOOD[w.heat][1]} 데우기`});
 for(const k of['chop','spoon','straw','oshi','bag'])if(c.give[k]!==w[k]){const f=c.give[k]<w[k];e.push({k,say:oops(c.id,k,f?'few':'many'),got:c.give[k]?`${CNT(k,c.give[k])} 드렸어요`:'안 드렸어요',need:w[k]?`${TOOL[k][1]} ${CNT(k,w[k])}`:`${TOOL[k][1]} 필요 없음`,rule:k==='oshi'&&G.rule&&G.rule.id==='oshi'})}
 return e}

function give(){const c=G.c;if(G.busy||!c||c.done)return;
 if(left(c).length){tip('아직 바코드를 안 찍은 상품이 있어요.');$('#goods').querySelectorAll('.good').forEach((b,i)=>{if(left(c).includes(i))bump(b)});return}
 if(G.heat){tip('아직 데우는 중이에요. 조금만 기다려요.');return bump($('.tool[data-k=heat]'))}
 if(speaking(c)){tip('손님이 아직 말하고 있어요.');return}
 c.done=true;hush();if(G.aim){G.aim=false;aim()}G.n++;const e=check(c),g=G;g.busy=true;evt('손님',WHO[c.id].n,e.length?'틀림':'맞음',...(e.length?[{chop:'젓가락',spoon:'숟가락',straw:'빨대',oshi:'물수건',bag:'봉투',heat:'데우기',oden:'오뎅',sep:'따로담기',drop:'빼기'}[e[0].k]||e[0].k]:[]));mine('お待{ま}たせいたしました！').then(()=>{if(G===g)e.length?wrong(c,e):right(c)})}

async function right(c){const g=G;if(c.id==='yamada'&&!g.solo){const y=store.get('rush-yamada',null)||{h:G0,n:-1};y.n++;store.set('rush-yamada',y);if(y.n>0&&STORY[y.n-1]){c.bye=L(...STORY[y.n-1]);g.story=c.bye}}G.perf++;G.combo++;G.maxc=Math.max(G.maxc,G.combo);const add=100+Math.round((PAT[mode]?Math.max(0,c.pat):.3)*50)+Math.min(G.combo-1,5)*20;G.pts+=add;$('#pt').textContent=G.pts.toLocaleString();$('#cb').textContent=G.combo>1?`${G.combo}명 연속 완벽!`:'저녁 러시';keep(g);
 SE.ok();Actor.set(joy(c.id,G.combo));pop(G.combo>1?`${G.combo}연속! +${add}`:`완벽! +${add}`,'y');const [ja,ko]=c.bye?[c.bye.ja,c.bye.ko]:WHO[c.id].thx;c.said=[];bubble(L(ja,ko),mode==='easy'||!!c.bye);ear(true);
 const s=speak(ja,{pitch:WHO[c.id].pitch,rate:WHO[c.id].rate,lip:1});await Promise.race([s,wait(c.bye?6000:1500)]);if(c.bye)await wait(900);if(G===g)out()}
async function wrong(c,e){if(c.id==='yamada'&&!store.get('rush-yamada',null))store.set('rush-yamada',{h:G0,n:0});G.combo=0;$('#cb').textContent='저녁 러시';if(e.length===1){G.near=(G.near||0)+1;G.pts+=30;$('#pt').textContent=G.pts.toLocaleString()}
 SE.bad();Actor.set(e.some(x=>x.hot==='ice')?'worry':'hmm');e.sort((a,b)=>(b.hot==='ice')-(a.hot==='ice')||!!b.hot-!!a.hot);const s=e[0].say;c.said=[];bubble(L(s[0],s[1]),true);speak(s[0],{pitch:WHO[c.id].pitch,rate:WHO[c.id].rate,lip:1});
 if(!G.shot||e[0].hot)G.shot={id:c.id,say:s,good:e[0].hot||c.goods[0],melt:e[0].hot==='ice'};
 const src=c.usual&&c.reveal?c.reveal:c.lines,rows=e.map(x=>{let l=x.rule?L(G.rule.ja,G.rule.ko):x.k==='oden'?src.filter(l=>l.k==='oden')[x.odd?1:0]:[...src].reverse().find(l=>l.k===x.k);if(l&&!G.missed.some(m=>m.ja===l.ja))G.missed.push(l);return`<li>${l?`<b>${furi(l.ja)}</b>${l.ko}<br>`:(x.k==='heat'?'데워 달라는 말은 없었어요.<br>':'부탁하지 않은 물건이에요.<br>')}<strong>정답: ${x.need}</strong> · ${x.got}</li>`});
 keep(G);
 if(c.bye)rows.push(`<li><b>${furi(c.bye.ja)}</b>${c.bye.ko}</li>`);
 $('#pan').innerHTML=`<div class="miss"><h3>${e.length===1?'아깝다! 하나만 달랐어요 (+30)':'앗, 다르게 들었어요'}</h3><ul>${rows.join('')}</ul></div><button class="cta" id="nx">${G.solo?'다음':G.last||G.t>=LEN?'근무 마치기':'다음 손님'}</button>`;
 $('#nx').onclick=()=>{hush();panel();out()}}
async function leave(){const c=G.c;c.done=true;hush();G.n++;G.combo=0;$('#cb').textContent='저녁 러시';SE.bad();if(G.aim){G.aim=false;aim()}Actor.set(upset(c.id));c.said=[];const g=G;bubble(leaveL(c.id),true);speak(leaveL(c.id).ja,{pitch:WHO[c.id].pitch,rate:WHO[c.id].rate,lip:1});
 const src=c.usual&&c.reveal?c.reveal:c.lines;src.filter(l=>l.k&&l.k!=='*').forEach(l=>{if(!G.missed.some(m=>m.ja===l.ja))G.missed.push(l)});G.left=(G.left||0)+1;keep(g);await wait(1900);if(G===g)out()}
async function out(){const g=G;G.busy=true;G.heat=null;$('#cust').classList.add('gone');$('#goods').innerHTML='';$('#bub').innerHTML='';const r=$('.tool .run');if(r)r.style.transform='scaleX(0)';await wait(260);if(G!==g||!await interlude(g,()=>{panel();drawLine()}))return;
 if(G.t>=LEN||!G.line.length)return end();enter()}

/* ── 결과 ── */
const RANK=[[.85,'rin','すごい！もう一人前{いちにんまえ}だね！','대단해! 이제 어엿한 한 사람 몫이네!','에이스 알바'],[.6,'rin','いい感{かん}じ！この調子{ちょうし}！','좋은데! 이대로 쭉!','듬직한 알바'],[.35,'tencho','よく頑張{がんば}ったね。次{つぎ}はもっといけるよ。','열심히 했어. 다음엔 더 잘할 거야.','성실한 신입'],[0,'tencho','大丈夫{だいじょうぶ}、最初{さいしょ}はみんなこうだよ。','괜찮아, 처음엔 다 이래.','긴장한 신입']];
function end(){hush();const g=G;clearInterval(g.iv);G=null;if(g.solo){noteAdd(g.missed);if(DAY&&DAY.onRush)DAY.onRush(g);return}const ratio=g.n?g.perf/g.n:0,r=RANK.find(x=>ratio>=x[0]),b=store.get('rush-best',{}),old=b[mode]||0,rec=g.pts>old;if(rec){b[mode]=g.pts;store.set('rush-best',b)}store.set('rush-plays',store.get('rush-plays',0)+1);
 window.__end={n:g.n,perf:g.perf,pts:g.pts,maxc:g.maxc};noteAdd(g.missed);if(DAY&&DAY.onRush)return DAY.onRush(g);
 const s=g.shot;
 app.innerHTML=`<div class="sec"><div class="boss" style="margin-top:6px">${facePic(r[1])}<div>${two(r[2],r[3])}</div></div>
 <p class="big">${g.pts.toLocaleString()}<small>점</small></p><p class="best">${r[4]} · ${rec&&old?`최고 기록! (전에는 ${old.toLocaleString()}점)`:rec?'첫 기록이에요!':`최고 기록까지 ${(old-g.pts).toLocaleString()}점`}</p>
 <div class="res"><div><b>${g.n}명</b>응대한 손님</div><div><b>${g.perf}명</b>완벽하게</div><div><b>${g.maxc}명</b>최고 연속</div></div>
 <button class="cta" id="re">한 판 더</button><button class="sub" id="hm">처음 화면으로</button>
 ${s?`<h2>오늘의 명장면</h2><div class="shot"><svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice">${img('stage/store-eve',0,-60,400,307)}${Puppet.ok?person(s.id,97,40,206,'worry'):`<g transform="translate(97 40) scale(.33)"><image href="char/${s.id}.webp" width="${GEO[s.id].w}" height="627"/><image href="char/${s.id}-worry.webp" x="${GEO[s.id].face[0]}" y="${GEO[s.id].face[1]}" width="${GEO[s.id].face[2]}" height="${GEO[s.id].face[3]}"/></g>`}${s.melt?`<ellipse cx="318" cy="186" rx="46" ry="8" fill="#fff6e2" stroke="#e5cfa4" stroke-width="2"/>`:''}<image href="stage/${s.good}.webp" x="288" y="${s.melt?150:118}" width="60" height="${s.melt?38:72}" preserveAspectRatio="${s.melt?'none':'xMidYMax meet'}"/></svg><p>${furi(s.say[0])}<small>${s.say[1]}</small></p></div>`:''}
 ${g.story?`<h2>단골 야마다와 가까워졌어요</h2><div class="boss">${facePic('yamada')}<div>${furi(g.story.ja)}<small>${g.story.ko}</small></div></div>`:''}
 ${g.missed.length?`<h2>오늘 놓친 말</h2><ul class="note">${g.missed.slice(0,6).map((l,i)=>`<li><button data-i="${i}" aria-label="다시 듣기">${PLAY}</button><span>${furi(l.ja)}<small>${l.ko}</small></span></li>`).join('')}</ul>`:'<p style="margin-top:18px;text-align:center;font-weight:700">놓친 말이 하나도 없어요!</p>'}</div>`;
 speak(r[2],{pitch:r[1]==='rin'?1.3:.8,who:r[1]});$('#re').onclick=()=>{SE.door();brief()};$('#hm').onclick=home;app.querySelectorAll('.note button').forEach(x=>x.onclick=()=>{hush();speak(g.missed[+x.dataset.i].ja,{rate:.9})});scrollTo(0,0)}
document.addEventListener('visibilitychange',()=>{if(G)G.pause=document.hidden||PAUSED;if(document.hidden)hush();else if(!PAUSED)retalk()});

// 표정 규칙: 큰 웃음은 연속 성공 때만, 큰 당황은 정말 큰일일 때만
function calmFace(id){return id==='kimura'&&!(DAY&&DAY.n>2)?'stern':'normal'}
function joy(id,n){return n>2?'happy':id==='kimura'?'happy':'bright'}
function upset(id){return['suzuki','sato','miyamoto','kimura'].includes(id)?'angry':'hmm'}
