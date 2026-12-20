// 알바 게임 공용 엔진. 날짜별 대본은 day1.js, day2.js 같은 파일에 window.DAY로 넣어요.
{
// ===== 배포 설정 =====
const GA_ID='G-V3L504WVPD';      // Google Analytics 측정 ID. 비우면 통계가 꺼져요
const FEEDBACK_URL='';           // 의견 설문(구글 폼 등) 주소. 비워 두면 버튼이 안 보여요
const BASE_WAGE=1100;
// ====================
const D=window.DAY;
if(/^G-[A-Z0-9]+$/.test(GA_ID)){try{window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',GA_ID,{anonymize_ip:true});const g=document.createElement('script');g.async=true;g.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;document.head.appendChild(g)}catch(e){}}
function track(name,p={}){try{if(window.gtag)gtag('event',name,Object.assign({day:D.n},p))}catch(e){}}
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

// ===== 화면 뼈대 =====
document.getElementById('app').innerHTML=`<div class="wrap">
<header><div class="sign"><b class="jp">ミナトマート</b><span id="dayLabel"></span></div><div class="stripe"></div>
<div class="hud"><span>시급 <strong id="wage"></strong></span><button class="fz jp" id="fz" aria-pressed="true">ふりがな ON</button><span>만족도 <strong id="score">0</strong> / <span id="max"></span></span></div></header>
<section class="stage" aria-label="편의점 계산대"><svg viewBox="0 0 400 300" role="img" aria-label="계산대 너머의 사람">
<rect width="400" height="300" fill="currentColor" style="color:var(--teal2)"/>
<g opacity=".95"><rect x="10" y="20" width="120" height="150" rx="6" fill="#e9e2cf"/><rect x="270" y="20" width="120" height="150" rx="6" fill="#e9e2cf"/>
<g fill="#c9bfa5"><rect x="14" y="64" width="112" height="5"/><rect x="14" y="110" width="112" height="5"/><rect x="274" y="64" width="112" height="5"/><rect x="274" y="110" width="112" height="5"/></g>
<g><rect x="20" y="36" width="18" height="28" rx="3" fill="#ff8a65"/><rect x="42" y="40" width="22" height="24" rx="3" fill="#4fc3f7"/><rect x="68" y="34" width="16" height="30" rx="3" fill="#ffd54f"/><rect x="88" y="42" width="30" height="22" rx="3" fill="#81c784"/>
<rect x="20" y="84" width="26" height="26" rx="3" fill="#ba68c8"/><rect x="50" y="88" width="18" height="22" rx="3" fill="#f06292"/><rect x="72" y="82" width="22" height="28" rx="3" fill="#4db6ac"/><rect x="98" y="86" width="20" height="24" rx="3" fill="#ffb74d"/>
<rect x="280" y="38" width="24" height="26" rx="3" fill="#e57373"/><rect x="308" y="34" width="16" height="30" rx="3" fill="#64b5f6"/><rect x="328" y="42" width="26" height="22" rx="3" fill="#aed581"/><rect x="358" y="36" width="20" height="28" rx="3" fill="#ffd54f"/>
<rect x="280" y="86" width="20" height="24" rx="3" fill="#9575cd"/><rect x="304" y="82" width="28" height="28" rx="3" fill="#4dd0e1"/><rect x="336" y="88" width="18" height="22" rx="3" fill="#ff8a65"/><rect x="358" y="84" width="22" height="26" rx="3" fill="#81c784"/></g>
<rect x="150" y="18" width="100" height="40" rx="8" fill="#0f7c6e"/><text x="200" y="44" text-anchor="middle" font-family="M PLUS Rounded 1c" font-weight="800" font-size="15" fill="#fff">レジ</text></g>
<g id="cust"></g>
<rect x="0" y="210" width="400" height="90" fill="#8a6a4a"/><rect x="0" y="206" width="400" height="10" fill="#a8855f"/>
<rect x="292" y="168" width="78" height="42" rx="6" fill="#3d4a46"/><rect x="300" y="174" width="62" height="18" rx="3" fill="#9be7d8"/><rect x="306" y="196" width="50" height="8" rx="2" fill="#2a3431"/>
<g id="items"></g></svg>
<div class="phone" id="phone" hidden><div><b class="jp" id="phName"></b><span>LINE · 퇴근길 메시지</span></div></div></section>
<div class="timer hide" id="timerBox"><i id="timerBar"></i></div>
<main class="talk" id="talk" aria-live="polite"></main>
<div class="modalBg" id="modal" role="dialog" aria-modal="true" aria-labelledby="mTitle"><div class="modal"><h2 id="mTitle"></h2><p id="mBody"></p><p>정식 출시 소식은 이 페이지에서 알려 드릴게요.</p><button class="next" id="mClose">확인</button></div></div>
<div class="modalBg" id="pModal" role="dialog" aria-modal="true" aria-labelledby="pTitle"><div class="modal"><h2 id="pTitle">이용 통계 안내</h2><p>이름, 연락처 같은 개인정보는 받지 않아요.</p><p>게임을 고치는 데 쓰려고 플레이 기록(문제별 정답 여부, 힌트 사용, 점수, 버튼 클릭, 설문 응답)을 익명 통계로 모아요. 통계 도구로 Google Analytics를 써요.</p><p>후리가나 설정, 최고 기록, 알바 수첩은 이 기기에만 저장돼요.</p><button class="next" id="pClose">확인</button></div></div>
<p class="note">체험판 · 원어민 검수 전 초안이에요. 음성은 기기의 일본어 음성 합성을 써서 기기마다 다르게 들릴 수 있어요. <button class="link" id="pOpen">이용 통계 안내</button></p>
</div>`;

// ===== 등장인물·소품 =====
const C={boss:{name:'오노 점장',suit:'#2f8f6e',skin:'#efc8a0',hair:'#6b6b6b',uni:1,mous:1,rate:.95,pitch:.8,jp:'小野店長'},
 rin:{name:'린 선배',suit:'#2f8f6e',skin:'#e9c29a',hair:'#2a1b12',uni:1,pony:1,rate:1.05,pitch:1.15,jp:'リン先輩'},
 tanaka:{name:'다나카 씨',suit:'#2c3e66',skin:'#f2c9a0',hair:'#1b1b1b',glass:1,rate:1.2,pitch:.85},
 yamada:{name:'야마다 씨',suit:'#5a6b7d',skin:'#d9a77c',hair:'#333',cap:1,rate:.95,pitch:.7},
 suzuki:{name:'스즈키 할머니',suit:'#d98fa8',skin:'#efcfb3',hair:'#c9c9c9',bun:1,rate:.85,pitch:1.25},
 sato:{name:'사토 군',suit:'#ef8a3a',skin:'#f0c79c',hair:'#6b4426',hood:1,rate:1.05,pitch:1.1},
 miyamoto:{name:'미야모토 씨',suit:'#8a5a9e',skin:'#f3cfae',hair:'#4a2c1d',long:1,rate:1.1,pitch:1.2},
 kimura:{name:'기무라 씨',suit:'#7a6a4f',skin:'#e6b98f',hair:'#8d8d8d',rate:.95,pitch:.75},
 nakai:{name:'나카이 씨',suit:'#2f8f6e',skin:'#efc6a0',hair:'#3a2a1a',uni:1,rate:1,pitch:.95}};
const ITEMS={1:'<rect x="150" y="186" width="58" height="22" rx="4" fill="#fff"/><rect x="154" y="190" width="50" height="14" rx="2" fill="#e8a33d"/><rect x="216" y="168" width="18" height="40" rx="5" fill="#7cc576"/><rect x="219" y="162" width="12" height="8" rx="2" fill="#2e7d32"/>',
 2:'<rect x="186" y="170" width="24" height="38" rx="5" fill="#d7dde3"/><rect x="186" y="178" width="24" height="16" fill="#e0a526"/><rect x="190" y="166" width="16" height="6" rx="2" fill="#b0b8c0"/>',
 3:'<circle cx="200" cy="194" r="13" fill="#f39c12"/><path d="M200 181 q4 -6 10 -4" stroke="#2e7d32" stroke-width="3" fill="none"/>',
 4:'<rect x="160" y="166" width="24" height="42" rx="3" fill="#f5f7fa"/><path d="M160 166 l12 -10 l12 10z" fill="#4a90d9"/><rect x="164" y="182" width="16" height="10" fill="#4a90d9"/><ellipse cx="222" cy="198" rx="24" ry="11" fill="#d9a05b"/>',
 5:'<path d="M180 176 h36 l-4 32 h-28z" fill="#e94b3c"/><g fill="#d9933f"><circle cx="190" cy="174" r="8"/><circle cx="202" cy="170" r="8"/><circle cx="210" cy="176" r="7"/></g>',
 6:'<path d="M150 176 h36 l-4 32 h-28z" fill="#e94b3c"/><g fill="#d9933f"><circle cx="160" cy="174" r="8"/><circle cx="172" cy="170" r="8"/><circle cx="180" cy="176" r="7"/></g><path d="M206 172 h40 l-5 36 h-30z" fill="#f4f1ea"/><rect x="204" y="166" width="44" height="8" rx="3" fill="#d84339"/><rect x="214" y="184" width="24" height="10" rx="2" fill="#f2b705"/>',
 7:'<rect x="160" y="160" width="80" height="48" rx="3" fill="#c79a5b"/><path d="M160 172 h80" stroke="#a87d43" stroke-width="3"/><rect x="194" y="160" width="12" height="48" fill="#e3c38c"/><rect x="214" y="180" width="20" height="14" fill="#fff"/>',
 9:'<rect x="188" y="172" width="22" height="36" rx="4" fill="#5b3a26"/><rect x="188" y="182" width="22" height="14" fill="#e8d5b5"/><rect x="191" y="168" width="16" height="6" rx="2" fill="#b0b8c0"/>'};

Object.assign(C,D.chars||{});Object.assign(ITEMS,D.items||{});

// ===== 도구 =====
const $=id=>document.getElementById(id);
const talk=$('talk');
const ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const furi=s=>esc(s).replace(/([\u3400-\u9fff々]+)\{([^}]+)\}/g,'<ruby>$1<rt>$2</rt></ruby>');
const plain=s=>String(s).replace(/\{[^}]+\}/g,'');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const yen=n=>'¥'+n.toLocaleString('ja-JP');
let mode='basic',listen=false,steps=[],idx=0,score=0,MAX=0,wrong=[],gifts=[],badBy={},timer=null,cur=null,mood='normal',voices=[],hinted=false,subs=[],hidJ=[],variant='';

// ===== 알바 수첩 (날짜를 넘어 쌓이는 기록) =====
const note=()=>store.get('baito-note',{raise:{},gifts:{}});
function startWage(){const n=note();let w=BASE_WAGE;for(let d=1;d<D.n;d++)w+=(n.raise[d]||0);return w}
function allGifts(){const n=note();return Object.keys(n.gifts).sort().flatMap(d=>n.gifts[d])}

// ===== 음성 =====
function loadVoices(){try{voices=speechSynthesis.getVoices().filter(v=>/^ja/i.test(v.lang))}catch(e){voices=[]}}
try{loadVoices();speechSynthesis.onvoiceschanged=loadVoices}catch(e){}
let curFin=null;
function speak(text,o={}){return new Promise(res=>{const t=plain(text);const est=Math.max(700,t.length*130/(o.rate||1));let done=false;const fin=()=>{if(!done){done=true;curFin=null;res()}};curFin=fin;
 try{if(!('speechSynthesis' in window)||!voices.length&&!speechSynthesis.getVoices().length){setTimeout(fin,est);return}
  const u=new SpeechSynthesisUtterance(t);u.lang='ja-JP';u.rate=o.rate||1;u.pitch=o.pitch||1;u.volume=o.volume??1;
  if(voices.length){u.voice=o.clerk?voices[0]:(voices[1]||voices[0])}
  u.onend=fin;u.onerror=fin;speechSynthesis.speak(u);setTimeout(fin,est*2+2500)}catch(e){setTimeout(fin,est)}})}
function hush(){try{speechSynthesis.cancel()}catch(e){}if(curFin)curFin()}
const CLERK={clerk:1,rate:1.15};
const vo=who=>who==='me'||!C[who]?CLERK:{rate:C[who].rate,pitch:C[who].pitch};
const canListen=async()=>{for(let t=0;t<15;t++){try{loadVoices()}catch(e){}if(voices.length)return true;await wait(100)}return false};

// ===== 그림 =====
function face(m){const c=C[cur];if(!c)return'';
 const eye=m==='happy'?'<path d="M178 102 q6 -6 12 0 M210 102 q6 -6 12 0" stroke="#222" stroke-width="3" fill="none"/>':'<circle cx="184" cy="102" r="3.6" fill="#222"/><circle cx="216" cy="102" r="3.6" fill="#222"/>';
 const mouth=m==='happy'?'<path d="M188 120 q12 12 24 0" stroke="#222" stroke-width="3" fill="none"/>':m==='angry'?'<path d="M188 124 q12 -8 24 0" stroke="#222" stroke-width="3" fill="none"/><path d="M176 92 l14 4 M224 92 l-14 4" stroke="#222" stroke-width="3"/>':m==='worry'?'<path d="M190 122 h20" stroke="#222" stroke-width="3"/><path d="M178 92 l12 -3 M222 92 l-12 -3" stroke="#222" stroke-width="2.5"/><ellipse cx="236" cy="96" rx="4" ry="6" fill="#7cc8ff"/>':'<path d="M190 120 q10 5 20 0" stroke="#222" stroke-width="3" fill="none"/>';
 let hair;
 if(c.bun)hair=`<circle cx="200" cy="64" r="16" fill="${c.hair}"/><path d="M166 100 q0 -40 34 -40 q34 0 34 40 q-6 -22 -34 -24 q-28 2 -34 24z" fill="${c.hair}"/>`;
 else if(c.hood)hair=`<path d="M164 104 q-2 -46 36 -46 q38 0 36 46 q-6 -26 -20 -30 q-6 10 -16 4 q-10 8 -20 -2 q-12 6 -16 28z" fill="${c.hair}"/>`;
 else if(c.pony)hair=`<path d="M232 80 q30 10 22 52 q-10 -20 -24 -30z" fill="${c.hair}"/><path d="M165 104 q-1 -46 35 -46 q36 0 35 46 q-8 -24 -35 -28 q-26 4 -35 28z" fill="${c.hair}"/><circle cx="234" cy="82" r="5" fill="#f2b705"/>`;
 else if(c.long)hair=`<path d="M164 104 q-4 -48 36 -48 q40 0 36 48 l4 50 q-10 4 -16 -2 l-4 -60 q-10 -14 -20 -16 q-12 6 -32 4 q-6 10 -8 18 l-2 54 q-8 6 -16 0z" fill="${c.hair}"/>`;
 else if(c.cap)hair=`<path d="M164 92 q2 -34 36 -34 q34 0 36 34z" fill="#2d4f7c"/><rect x="160" y="88" width="62" height="8" rx="4" fill="#24406a"/><path d="M168 96 v8 M232 96 v8" stroke="${c.hair}" stroke-width="5"/>`;
 else hair=`<path d="M166 100 q0 -42 34 -42 q34 0 34 42 q-4 -18 -18 -22 q-16 6 -32 0 q-14 4 -18 22z" fill="${c.hair}"/>`;
 const glass=c.glass?'<g stroke="#333" stroke-width="2.5" fill="none"><circle cx="184" cy="102" r="9"/><circle cx="216" cy="102" r="9"/><path d="M193 102 h14"/></g>':'';
 const mous=c.mous?`<path d="M186 114 q7 -5 14 0 q7 -5 14 0 q-7 4 -14 1 q-7 3 -14 -1z" fill="${c.hair}"/>`:'';
 const stub=c.cap?'<g fill="#7a5a44" opacity=".35"><circle cx="186" cy="128" r="1.6"/><circle cx="194" cy="131" r="1.6"/><circle cx="202" cy="132" r="1.6"/><circle cx="210" cy="131" r="1.6"/><circle cx="218" cy="128" r="1.6"/></g>':'';
 const base=`<path d="M140 210 q0 -62 60 -66 q60 4 60 66z" fill="${c.suit}"/>`;
 const body=c.uni?`${base}<path d="M184 148 l16 18 l16 -18" stroke="#fff" stroke-width="3" fill="none"/><rect x="214" y="170" width="26" height="12" rx="2" fill="#fff"/><rect x="217" y="174" width="20" height="3" fill="#2f8f6e"/>`
  :c.tee?`${base}<path d="M184 148 q16 12 32 0" stroke="#fff" stroke-width="3" fill="none"/>`
  :c.hood?`${base}<path d="M186 150 l14 18 l14 -18" stroke="#fff" stroke-width="3" fill="none"/>`
  :c.bun?`${base}<path d="M200 150 v60" stroke="#fff" stroke-width="2" stroke-dasharray="2 8"/>`
  :c.cap?`${base}<path d="M170 160 v50 M230 160 v50" stroke="#465565" stroke-width="4"/><rect x="176" y="176" width="16" height="12" rx="2" fill="#465565"/>`
  :`${base}<path d="M188 146 l12 22 l12 -22z" fill="#fff"/><path d="M198 152 l2 22 l2 -22z" fill="#c0392b"/>`;
 const pack=c.pack?'<path d="M172 150 q-6 30 -2 60 M228 150 q6 30 2 60" stroke="#4a3426" stroke-width="9" fill="none"/><path d="M164 196 h10 M226 196 h10" stroke="#c9a227" stroke-width="3"/>':'';
 const flag=c.flag?'<path d="M262 54 v156" stroke="#6b6b6b" stroke-width="3"/><path d="M262 56 h38 l-9 11 l9 11 h-38z" fill="#ffc531"/><circle cx="262" cy="52" r="4" fill="#6b6b6b"/>':'';
 return `${flag}${body}${pack}<rect x="190" y="130" width="20" height="18" fill="${c.skin}"/><ellipse cx="200" cy="104" rx="34" ry="38" fill="${c.skin}"/>${hair}${eye}${glass}${mous}${stub}${mouth}${c.bun?'<path d="M180 116 q-4 4 0 8 M220 116 q4 4 0 8" stroke="#c98" stroke-width="2" fill="none"/>':''}`}
function draw(m){mood=m;$('cust').innerHTML=face(m)}
function setItems(n){$('items').innerHTML=ITEMS[n]||''}
async function enter(){const g=$('cust');g.classList.add('out');await wait(50);draw('normal');await wait(30);g.classList.remove('out');await wait(450)}
async function leave(){const g=$('cust');g.classList.add('out');setItems(0);await wait(450);cur=null}
const modeName=()=>mode==='easy'?'입문':mode==='real'?'실전 근무':'기본 근무';
function hud(){$('score').textContent=score;$('max').textContent=MAX;$('dayLabel').textContent=D.label+' · '+modeName()}

// ===== 말풍선 =====
function bub(who,text,sub,opt={}){const d=document.createElement('div');const me=who==='me';d.className='bub '+(me?'me':'c')+(opt.ln?' ln':'');
 const p=document.createElement('p');p.className='jp';
 if(!me&&C[who])p.innerHTML=`<span class="who">${esc(C[who].name)}</span>`;
 const body=document.createElement('span');body.innerHTML=opt.quiet?'……':furi(text);p.appendChild(body);
 let lis=null;if(opt.listen&&!opt.quiet){body.hidden=true;lis=document.createElement('span');lis.className='lis';lis.innerHTML=ICON+'소리로만 들려요';p.appendChild(lis)}
 let s=null;if(opt.quiet){const q=document.createElement('small');q.textContent='(너무 작아서 잘 안 들려요)';p.appendChild(q)}
 else if(sub){s=document.createElement('small');s.innerHTML=furi(sub);p.appendChild(s);if(opt.hide)s.hidden=true}
 const say=()=>{hush();speak(text,Object.assign({},vo(who),opt.quiet?{volume:.25}:{}))};
 const b=document.createElement('button');b.className='say';b.setAttribute('aria-label','다시 듣기');b.innerHTML=ICON;b.onclick=e=>{e.stopPropagation();say()};
 d.append(p,b);talk.appendChild(d);return {s,body:lis?body:null,lis}}
function line(cls,text){const p=document.createElement('p');p.className=cls;p.innerHTML=furi(text);talk.appendChild(p);return p}
async function focus(who,ln){if(!ln&&C[who]&&who!==cur){cur=who;await enter()}}
async function sayLine(l,quiz,ln){const [who,ja,ko,o]=l;if(who==='sys'){line('sys',ja);await wait(300);return null}
 await focus(who,ln);
 const q=o&&o.quiet;const r=bub(who,ja,ko,{hide:quiz&&who!=='me',quiet:q,ln,listen:quiz&&listen&&!ln&&who!=='me'});
 await speak(ja,Object.assign({},vo(who),q?{volume:.25}:{}));return r}
function showHidden(){subs.forEach(x=>x.hidden=false);hidJ.forEach(({body,lis})=>{body.hidden=false;lis.remove()});hidJ=[]}

// ===== 타이머 =====
function startTimer(sec,onEnd){const box=$('timerBox'),bar=$('timerBar');box.classList.remove('hide');const t0=Date.now();clearInterval(timer);
 timer=setInterval(()=>{const left=1-(Date.now()-t0)/(sec*1000);bar.style.width=Math.max(0,left*100)+'%';if(left<.5&&mood==='normal')draw('worry');if(left<=0){clearInterval(timer);onEnd()}},100)}
function stopTimer(){clearInterval(timer);$('timerBox').classList.add('hide')}

// ===== 진행 =====
const scored=s=>s.kind==='build'||(s.o&&s.kind!=='line');
const answerText=s=>s.ans.map(i=>s.tiles[i]).join('');
function goodText(s){if(s.kind==='build')return `<span class="jp">${furi(answerText(s))}</span>`;const g=s.o.find(x=>x.r===2);return s.kind==='act'?`${esc(g.t)} (${furi(g.k)})`:`<span class="jp">${furi((g.pre||'')+g.t)}</span>`}
function memo(head,body){const f=document.createElement('div');f.className='fb';f.innerHTML=`<b>${head}</b><span class="memo">린 선배 메모</span>${body}`;talk.appendChild(f)}
function hintBtn(s,ln){if(!subs.length&&!hidJ.length)return;const hb=document.createElement('button');hb.className='hint';hb.textContent='린 선배에게 물어보기 '+(mode==='easy'||ln?'(감점 없음)':'(정답이어도 +1)');
 hb.onclick=e=>{e.stopPropagation();hinted=true;track('hint_open',{step:s.id,mode});showHidden();hb.remove()};talk.appendChild(hb);s._hb=hb}
async function run(){const s=steps[idx];talk.innerHTML='';hinted=false;subs=[];hidJ=[];stopTimer();
 if(s.cond&&badBy[s.cond])return advance();
 const ln=s.kind==='line';$('phone').hidden=!ln;
 if(ln){cur=null;$('cust').innerHTML='';setItems(0);$('phName').textContent=(C[s.from]||C.rin).jp}
 else if(s.who!==cur){cur=s.who;if(s.enter)await enter();else draw('normal')}else draw('normal');
 if(s.mood&&!ln)draw(s.mood);
 if(s.items!=null)setItems(s.items);
 if(s.sys)line('sys',s.sys);
 const quiz=scored(s)||!!s.o;
 for(const l of s.lines||[]){const r=await sayLine(l,quiz,ln);if(r){if(r.s&&r.s.hidden)subs.push(r.s);if(r.body)hidJ.push(r)}}
 if(s.kind==='build')return runBuild(s);
 if(!s.o){if(s.gift)gifts.push(s.gift);return finish()}
 hintBtn(s,ln);
 line('prompt',s.p);
 const box=document.createElement('div');box.className='opts';talk.appendChild(box);
 const btns=[];const act=s.kind==='act';const showK=mode==='easy'&&!act;
 shuffle(s.o.map((o,i)=>i)).forEach((i,n)=>{const o=s.o[i];const b=document.createElement('button');b.className='opt'+(act?' act':'');b.style.animationDelay=(n*90)+'ms';
  b.innerHTML=`<span class="t">${act?esc(o.t):furi((o.pre||'')+o.t)}<span class="k"${showK?'':' hidden'}>${furi(o.k)}</span></span><span class="mk"></span>`;
  const row=document.createElement('div');row.className='row';row.append(b);
  if(!act){const r=document.createElement('button');r.className='rep';r.setAttribute('aria-label','선택지 들어 보기');r.innerHTML=ICON;r.onclick=e=>{e.stopPropagation();hush();speak((o.pre||'')+o.t,CLERK)};row.append(r)}
  b.onclick=()=>pick(i,b,btns);box.appendChild(row);btns.push([b,o])});
 if(mode==='real'&&s.timer)startTimer(s.timer,()=>timeUp(btns))}
function reveal(btns,ln){showHidden();const s=steps[idx];if(s._hb){s._hb.remove();s._hb=null}
 btns.forEach(([b,o])=>{b.disabled=true;b.querySelector('.k').hidden=false;if(ln)return;b.classList.add(o.r===2?'good':o.r===1?'mid':'bad');b.querySelector('.mk').textContent=o.r===2?'◎ +2':o.r===1?'△ +1':'✕ −1'})}
function miss(s){badBy[s.who]=(badBy[s.who]||0)+1}
async function timeUp(btns){const s=steps[idx];hush();score-=1;hud();miss(s);if(btns)reveal(btns);else showHidden();draw('angry');track('answer',{step:s.id,result:'timeout',hint:hinted,mode});
 wrong.push({id:s.id,tag:s.tag,a:goodText(s)});const e=s.kind==='build'?s.e:s.o.find(o=>o.r===2).e;
 memo('시간 초과! 만족도 −1',`정답: ${goodText(s)}<br>${furi(e)}`);finish()}
async function pick(i,b,btns){stopTimer();hush();const s=steps[idx],o=s.o[i];const ln=s.kind==='line';reveal(btns,ln);
 let got=0;
 if(!ln){got=hinted&&mode!=='easy'&&o.r===2?1:o.r;score+=got;hud();if(got!==o.r)b.querySelector('.mk').textContent='◎ +1';
  if(o.r<0)miss(s);track('answer',{step:s.id,result:o.r===2?'good':o.r===1?'mid':'bad',hint:hinted,mode});
  if(o.r<2)wrong.push({id:s.id,tag:s.tag,a:goodText(s)})}
 else track('line_reply',{choice:plain(o.t)});
 if(s.kind==='act'){if(o.say){bub('me',o.say,'');await speak(o.say,CLERK)}else line('sys',`(${o.t})`)}
 else{const t=(o.pre||'')+o.t;bub('me',t,'',{ln});await speak(t,CLERK)}
 const re=o.re||(o.r<0?s.ng:null);
 draw(ln||o.r===2?'happy':o.r===1?'normal':'angry');
 if(re){await focus(re[0],ln);if(!ln)draw(o.r===2?'happy':o.r===1?'normal':'angry');bub(re[0],re[1],re[2],{ln});await speak(re[1],vo(re[0]))}
 const head=ln?'답장 완료':o.r===2?(got===1?'좋아요! (힌트 사용으로 +1)':'좋아요!'):o.r===1?'아쉬워요':'앗, 실수!';
 memo(head+(o.g?'<span class="tag">현장 말</span>':''),furi(o.e)+(!ln&&o.r<2?`<br>정답: ${goodText(s)}`:''));
 finish()}

// ===== 문장 조각 맞추기 =====
function runBuild(s){line('prompt',s.p);
 const ok=[answerText(s),...(s.alt||[])].map(plain);
 const ans=document.createElement('div');ans.className='ans jp';ans.setAttribute('aria-label','만든 문장');
 const pool=document.createElement('div');pool.className='tiles';
 const chk=document.createElement('button');chk.className='next';chk.textContent='확인';chk.disabled=true;
 talk.append(ans,pool,chk);
 let placed=[],tries=0,ended=false;const order=shuffle(s.tiles.map((t,i)=>i));
 const render=()=>{if(ended)return;ans.innerHTML='';pool.innerHTML='';
  placed.forEach((ti,n)=>{const b=document.createElement('button');b.className='tile';b.innerHTML=furi(s.tiles[ti]);b.setAttribute('aria-label',plain(s.tiles[ti])+' 빼기');b.onclick=()=>{placed.splice(n,1);ans.classList.remove('ng');render()};ans.appendChild(b)});
  order.forEach(ti=>{const b=document.createElement('button');b.className='tile';b.innerHTML=furi(s.tiles[ti]);b.disabled=placed.includes(ti);b.onclick=()=>{hush();speak(s.tiles[ti],CLERK);placed.push(ti);ans.classList.remove('ng');render()};pool.appendChild(b)});
  chk.disabled=placed.length<s.ans.length};
 render();
 const done=async(got,res)=>{ended=true;stopTimer();hush();chk.remove();pool.querySelectorAll('button').forEach(b=>b.disabled=true);ans.querySelectorAll('button').forEach(b=>b.disabled=true);
  score+=got;hud();track('answer',{step:s.id,result:res,mode,tries});
  if(got<2){wrong.push({id:s.id,tag:s.tag,a:goodText(s)});if(got<0)miss(s)}
  draw(got===2?'happy':got===1?'normal':'angry');
  const t=answerText(s);bub('me',t,s.k||'');await speak(t,CLERK);
  memo(got===2?'좋아요! ◎ +2':got===1?'두 번째에 성공! △ +1':'아쉬워요 ✕ −1',furi(s.e)+(got<2?`<br>정답: ${goodText(s)}`:''));finish()};
 chk.onclick=()=>{const got=plain(placed.map(i=>s.tiles[i]).join(''));tries++;
  if(ok.includes(got)){ans.classList.add('ok');done(tries===1?2:1,tries===1?'good':'mid')}
  else if(tries===1){ans.classList.add('ng');const m=document.createElement('p');m.className='sys';m.textContent='순서가 조금 달라요. 한 번 더 해 보세요. (조각을 누르면 빠져요)';chk.before(m);setTimeout(()=>m.remove(),2600)}
  else{ans.classList.add('ng');done(-1,'bad')}};
 if(mode==='real'&&s.timer)startTimer(s.timer,()=>{ended=true;chk.remove();talk.querySelectorAll('.tile').forEach(b=>b.disabled=true);timeUp(null)})}

async function finish(){const s=steps[idx];const ln=s.kind==='line';
 for(const l of s.after||[])await sayLine(l,false,ln);
 if(s.eval)await evaluate();
 const n=document.createElement('button');n.className='next';n.textContent=idx<steps.length-1?'다음':'근무 결과 보기';talk.appendChild(n);
 n.onclick=async()=>{hush();n.disabled=true;if(s.leave)await leave();advance()};n.focus({preventScroll:true})}
function advance(){if(idx<steps.length-1){idx++;run()}else result()}
const RATIO=[.88,.69,.5,.31,-99];
function rank(){const i=RATIO.findIndex(x=>score>=x*MAX);const r=D.rank[i];return {stars:5-i,ja:r[0],ko:r[1],raise:r[2]}}
async function evaluate(){const r=rank();const ev=D.evaluator;await wait(300);line('sys',D.evalTitle);
 const x=D.evalExtra;if(x&&(badBy[x.who]||0)>=x.min){bub(ev,x.ja,x.ko);await speak(x.ja,vo(ev))}
 bub(ev,r.ja,r.ko);await speak(r.ja,vo(ev));
 line('prompt',`${'★'.repeat(r.stars)}${'☆'.repeat(5-r.stars)} · 만족도 ${score}/${MAX} · 시급 +${r.raise}엔`);
 $('wage').textContent=yen(startWage()+r.raise)}
function result(){stopTimer();$('phone').hidden=true;cur=null;$('cust').innerHTML='';setItems(0);const r=rank();
 track('day_complete',{mode,score,stars:r.stars,variant});
 const bk='baito-best-d'+D.n;const best=store.get(bk,{});const prev=best[mode];const isBest=prev!=null&&score>prev;if(prev==null||score>prev){best[mode]=score;store.set(bk,best)}
 const nb=note();nb.raise[D.n]=Math.max(nb.raise[D.n]||0,r.raise);nb.gifts[D.n]=[...new Set([...(nb.gifts[D.n]||[]),...gifts])];store.set('baito-note',nb);
 store.set('baito-wrong-d'+D.n,wrong.map(w=>w.id));
 const book=allGifts();
 const again=mode==='easy'?'<button class="btn2" id="again">기본 근무로 다시 하기 (뜻은 답한 뒤 공개)</button>':mode==='basic'?'<button class="btn2" id="again">실전 근무 도전 (소리로만 듣기 + 제한 시간)</button>':'<button class="btn2" id="again">실전 근무 다시 하기</button>';
 talk.innerHTML=`<p class="sys">${esc(D.label)} 근무 결과</p>
 <p class="prompt">${esc(D.rankTitle)} ${'★'.repeat(r.stars)}${'☆'.repeat(5-r.stars)} · 만족도 ${score}/${MAX}${isBest?' · 최고 기록 경신!':''}</p>
 <div class="fb"><b>알바 수첩</b>다음 근무 시급 ${yen(startWage()+nb.raise[D.n])}${book.length?`<div class="book">${book.map(g=>`<span>${esc(g)}</span>`).join('')}</div>`:''}</div>
 ${wrong.length?`<div class="fb"><b>다음 출근 전에 복습할 표현</b>${wrong.map(w=>`<div>${esc(w.tag)} → ${w.a}</div>`).join('')}</div>`:'<div class="fb"><b>실수 없이 완벽한 근무였어요!</b></div>'}
 <p class="sys" style="margin-top:14px">${esc(D.nextText)}</p>
 <button class="next" id="nextDay">${esc(D.next.label)}</button>
 ${again}<button class="btn2" id="home">처음 화면으로</button><div id="sv"></div>`;
 survey();
 $('nextDay').onclick=()=>{hush();track(D.next.event,{mode,score});if(D.next.href)location.href=D.next.href;else{$('mTitle').textContent=D.next.soonTitle;$('mBody').textContent=D.next.soonBody;$('modal').classList.add('on')}};
 $('again').onclick=()=>{hush();start(mode==='easy'?'basic':'real')};
 $('home').onclick=()=>{hush();intro()}}

// ===== 설문 =====
function survey(){const SQ=[['fun','재미있었나요?',['별로','보통','재밌어요']],['useful','실제 일본 알바에 도움이 될 것 같나요?',['아니요','조금','많이요']],['next','다음에 해 보고 싶은 상황은?',D.surveyNext]];
 const key='baito-survey-d'+D.n;const done=store.get(key,null);const box=$('sv');if(!box)return;
 if(done){box.innerHTML='<div class="survey"><b>설문에 답해 주셔서 고마워요!</b>'+(FEEDBACK_URL?'<button class="btn2" id="fbLink">의견 더 남기기</button>':'')+'</div>';const fl=$('fbLink');if(fl)fl.onclick=()=>window.open(FEEDBACK_URL,'_blank','noopener');return}
 const ans={};const d=document.createElement('div');d.className='survey';d.innerHTML='<b>짧은 설문 (3문항, 10초)</b>';
 SQ.forEach(([k,q,opts])=>{const p=document.createElement('p');p.className='q';p.textContent=q;const row=document.createElement('div');row.className='choices';
  opts.forEach(t=>{const b=document.createElement('button');b.textContent=t;b.setAttribute('aria-pressed','false');b.onclick=()=>{row.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');if(ans[k]!==t){ans[k]=t;track('survey',{q:k,a:t})}
   if(Object.keys(ans).length===SQ.length){store.set(key,ans);setTimeout(survey,500)}};row.appendChild(b)});d.append(p,row)});
 box.innerHTML='';box.appendChild(d)}

// ===== 출근 전 복습 =====
function review(done){const pool=D.review||[];if(!pool.length)return done();
 const prevWrong=store.get('baito-wrong-d'+(D.n-1),null)||[];
 const first=shuffle(pool.filter(x=>prevWrong.includes(x.from)));const items=[...first,...shuffle(pool.filter(x=>!first.includes(x)))].slice(0,3);
 let i=0,ok=0;$('phone').hidden=true;setItems(0);cur=D.reviewer;draw('happy');
 const show=()=>{const q=items[i];talk.innerHTML='';hush();
  line('sys',`${D.reviewTitle} (${i+1}/${items.length})${i===0&&first.length?' · 지난번에 틀린 표현부터 나와요':''}`);
  bub(D.reviewer,q.q,q.qk);speak(q.q,vo(D.reviewer));
  const box=document.createElement('div');box.className='opts';talk.appendChild(box);const btns=[];
  shuffle(q.o.map((o,k)=>k)).forEach((k,n)=>{const o=q.o[k];const b=document.createElement('button');b.className='opt'+(o.ko?' ko':'');b.style.animationDelay=(n*90)+'ms';
   b.innerHTML=`<span class="t">${furi(o.t)}</span><span class="mk"></span>`;
   b.onclick=()=>{hush();const sk=$('rvSkip');if(sk)sk.remove();btns.forEach(([x,y])=>{x.disabled=true;x.classList.add(y.r?'good':'bad');if(y.r)x.querySelector('.mk').textContent='◎'});if(o.r)ok++;else b.querySelector('.mk').textContent='✕';
    draw(o.r?'happy':'worry');track('review_answer',{from:q.from,result:o.r?'good':'bad'});
    memo(o.r?'정답!':'아깝다!',furi(q.e));
    const n=document.createElement('button');n.className='next';n.textContent=i<items.length-1?'다음 문제':'출근 준비하기';n.onclick=()=>{if(++i<items.length){draw('happy');show()}else end()};talk.appendChild(n);n.focus({preventScroll:true})};
   box.appendChild(b);btns.push([b,o])});
  const sk=document.createElement('button');sk.className='btn2';sk.id='rvSkip';sk.textContent='복습 건너뛰기';sk.onclick=()=>{hush();track('review_skip',{at:i});done()};talk.appendChild(sk)};
 const end=()=>{track('review_done',{ok,total:items.length});done()};
 show()}

// ===== 출근 전 단어 =====
function words(done){let i=0;$('phone').hidden=true;cur='rin';draw('happy');
 const show=()=>{const w=D.words[i];talk.innerHTML=`<p class="sys">출근 전, 린 선배가 오늘 쓸 단어를 알려 줘요. (${i+1}/${D.words.length})</p>
  <div class="word"><p class="jp big">${furi(w[0])}</p><p class="mean">${esc(w[1])}</p><p class="jp ex">${furi(w[2])}</p><p class="exk">${esc(w[3])}</p><button class="say" id="wSay" aria-label="다시 듣기">${ICON}</button></div>
  <button class="next" id="wNext">${i<D.words.length-1?'다음 단어':'출근하기'}</button><button class="btn2" id="wSkip">단어 건너뛰기</button>`;
  const sp=()=>{hush();speak(w[0],vo('rin')).then(()=>speak(w[2],vo('rin')))};sp();$('wSay').onclick=sp;
  $('wNext').onclick=()=>{hush();if(++i<D.words.length)show();else done()};
  $('wSkip').onclick=()=>{hush();track('words_skip',{at:i});done()}};
 show()}

// ===== 시작 =====
function pickVariant(){const all=D.steps.filter(s=>s.rand).map(s=>s.id);if(!all.length)return'';const k='baito-seen-d'+D.n;let seen=store.get(k,[]);let pool=all.filter(v=>!seen.includes(v));if(!pool.length){pool=all;seen=[]}
 const v=pool[Math.floor(Math.random()*pool.length)];seen.push(v);store.set(k,seen);return v}
function unlock(){try{speechSynthesis.speak(new SpeechSynthesisUtterance(''))}catch(e){}loadVoices()}
function start(m){mode=m;listen=false;variant=pickVariant();steps=D.steps.filter(s=>!s.rand||s.id===variant);
 MAX=steps.filter(scored).length*2;idx=0;score=0;wrong=[];gifts=[];badBy={};cur=null;
 $('wage').textContent=yen(startWage());$('phone').hidden=true;$('cust').innerHTML='';setItems(0);hud();track('day_start',{mode,variant});
 const go=async()=>{if(mode==='real'){talk.innerHTML='';line('sys','일본어 음성을 준비하는 중이에요…');listen=await canListen();
  if(!listen){talk.innerHTML='';line('sys','이 기기에서는 일본어 음성을 찾지 못해서, 실전 근무도 일본어 글자를 보여 주면서 진행해요. 제한 시간은 그대로예요.');const b=document.createElement('button');b.className='next';b.textContent='출근하기';b.onclick=()=>run();talk.appendChild(b);b.focus({preventScroll:true});return}}
  run()};
 review(()=>words(go))}
function setFuri(on){document.body.classList.toggle('nofuri',!on);const b=$('fz');b.textContent='ふりがな '+(on?'ON':'OFF');b.setAttribute('aria-pressed',String(on));try{localStorage.setItem('baito-furi',on?'1':'0')}catch(e){}}
let fOn=true;try{fOn=localStorage.getItem('baito-furi')!=='0'}catch(e){}setFuri(fOn);
$('fz').onclick=()=>{fOn=!fOn;setFuri(fOn)};
$('mClose').onclick=()=>$('modal').classList.remove('on');
$('pOpen').onclick=()=>$('pModal').classList.add('on');
$('pClose').onclick=()=>$('pModal').classList.remove('on');
function intro(){stopTimer();hush();$('phone').hidden=true;const I=D.intro;cur=I.who;draw('happy');setItems(0);score=0;
 MAX=D.steps.filter(s=>scored(s)&&!s.rand).length*2+(D.steps.some(s=>s.rand)?2:0);$('score').textContent=0;$('max').textContent=MAX;$('dayLabel').textContent=D.label;$('wage').textContent=yen(startWage());
 const best=store.get('baito-best-d'+D.n,{});const book=allGifts();
 talk.innerHTML=`<p class="sys">${esc(I.sys)}</p>
 <div class="bub c"><p class="jp"><span class="who">${esc(C[I.who].name)}</span>${furi(I.ja)}<small>${esc(I.ko)}</small></p></div>
 <div class="fb">손님과 동료의 일본어를 듣고 알맞은 대답을 고르거나, 문장 조각을 맞춰 직접 말해 보세요. 모르겠으면 린 선배에게 물어볼 수 있어요. 한자 위 읽기(ふりがな)는 위 버튼으로 끄고 켤 수 있어요. 소리를 켜고 시작해 주세요.</div>
 ${D.prevLink?`<p class="best">${esc(D.prevLink.text)} <a href="${esc(D.prevLink.href)}">${esc(D.prevLink.label)}</a></p>`:''}
 <p class="prompt">근무 방식을 골라 주세요</p>
 <button class="mode" id="goEasy"><b>입문 근무</b><span>일본어가 처음이에요 · 선택지 뜻이 처음부터 보이고, 힌트를 써도 감점이 없어요</span></button>
 <button class="mode" id="goBasic"><b>기본 근무</b><span>어느 정도 해요 · 일본어 글자를 보며 풀고, 뜻은 답한 뒤에 보여요</span></button>
 <button class="mode" id="goReal"><b>실전 근무</b><span>진짜 알바처럼 · 손님 말은 소리로만 들리고 제한 시간이 있어요</span></button>
 ${Object.keys(best).length?`<p class="best">최고 기록 · ${[['easy','입문'],['basic','기본'],['real','실전']].filter(([k])=>best[k]!=null).map(([k,n])=>`${n} ${best[k]}/${MAX}`).join(' · ')}</p>`:''}
 ${book.length?`<p class="best">알바 수첩 · 시급 ${yen(startWage())} · 받은 선물 ${book.length}개</p>`:''}`;
 $('goEasy').onclick=()=>{unlock();start('easy')};$('goBasic').onclick=()=>{unlock();start('basic')};$('goReal').onclick=()=>{unlock();start('real')}}
intro();
}
