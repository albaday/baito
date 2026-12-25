/* ── 배경 음악: 아주 작게 깔고, 누가 말하면 더 작아진다. 실전에서는 듣기에 방해되지 않게 일하는 동안 끈다 ── */
const BGM=(()=>{const V={home:.36,rush:.2,story:.13,night:.14,end:.3},buf={};let on=store.get('bgm',1),want=null,cur=null,duckG=null,talkers=0,dt=0,held=false;
 const ctx=()=>{try{ac=ac||new (window.AudioContext||webkitAudioContext)();if(!duckG){duckG=ac.createGain();duckG.connect(ac.destination)}return ac}catch(e){return null}};
 const load=n=>buf[n]=buf[n]||fetch('music/'+n+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((y,n)=>{const p=ac.decodeAudioData(b,y,n);if(p&&p.catch)p.catch(n)})).catch(()=>{delete buf[n];return null});
 function stop(sec=.9){const c=cur;cur=null;if(!c||!ac)return;clearTimeout(c.t);try{const n=ac.currentTime;c.g.gain.cancelScheduledValues(n);c.g.gain.setTargetAtTime(0,n,sec/4);if(c.s){c.s.onended=null;c.s.stop(n+sec+.2)}}catch(e){}}
 async function start(){const n=want;if(!on||!n||!ctx()||ac.state!=='running'||cur&&cur.n===n)return;stop();const c=cur={n};const b=await load(n);if(cur!==c)return;if(!b){cur=null;return}
  for(const k in buf)if(k!==n&&k!=='story')delete buf[k]; // 풀어 놓은 음악은 자리를 많이 차지해서 지금 것과 이야기 음악만 남긴다
  c.g=ac.createGain();c.g.gain.value=V[n];c.g.connect(duckG);const go=()=>{if(cur!==c)return;const s=c.s=ac.createBufferSource();s.buffer=b;s.connect(c.g);s.onended=()=>{if(cur===c)c.t=setTimeout(go,1200)};s.start()};go()}
 const quiet=n=>mode==='real'&&n!=='home'&&n!=='end';
 const level=()=>{if(!duckG)return;const n=ac.currentTime,d=talkers>0;duckG.gain.cancelScheduledValues(n);duckG.gain.setTargetAtTime(d?.3:1,n,d?.07:.45)};
 // 소리는 화면을 한 번 누른 뒤에야 낼 수 있다
 const tap=()=>{if(!on||!want||held)return;if(!ctx())return;if(ac.state==='running')return void start();const p=ac.resume();if(p)p.then(start,()=>0)};addEventListener('pointerup',tap,true);addEventListener('click',tap,true);
 document.addEventListener('visibilitychange',()=>{if(!ac)return;if(document.hidden)ac.suspend().catch(()=>0);else if(!held)ac.resume().then(start,()=>0)});
 return{get on(){return!!on},arm(){if(ctx())load('home')},get live(){return!!ac&&ac.state==='running'},start,get now(){return cur&&cur.n},get want(){return want},
  play(n,sec){if(n&&quiet(n))n=null;if(n===want&&(cur||!n))return;want=n;if(!n)return stop(sec);start()},
  talk(b){clearTimeout(dt);if(b){talkers=1;level()}else dt=setTimeout(()=>{talkers=0;level()},450)},
  hold(b){held=b;if(!ac)return;if(b)ac.suspend().catch(()=>0);else ac.resume().then(start,()=>0)},
  toggle(){on=on?0:1;store.set('bgm',on);if(on){if(ctx()){const p=ac.resume();p?p.then(start,()=>0):start()}}else stop(.3);return!!on}}})();
const SPK=on=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6l10-2v11" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="6.500" cy="18" r="2.700" fill="currentColor"/><circle cx="16.500" cy="15.500" r="2.700" fill="currentColor"/>${on?'':'<path d="M4 4 20 21" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/>'}</svg>`;
/* 가게 자동문: 브라우저는 화면을 한 번 누르기 전에는 소리를 못 내게 한다. 그래서 문을 눌러 들어오는 순간 차임과 음악을 같이 켠다.
   소리가 허락된 기기에서는 문이 저절로 열린다 */
function gate(){if(!BGM.on)return;BGM.arm();const e=document.createElement('button');e.className='gate';e.setAttribute('aria-label','가게에 들어가기');
 e.innerHTML=`<i></i><i></i><span class="gp">${SIGN}<b>가게에 들어가기</b><small>소리를 켜고 즐겨 주세요</small></span>`;document.body.append(e);
 let done=0;const open=()=>{if(done)return;done=1;clearInterval(iv);BGM.start();SE.door();e.classList.add('open');setTimeout(()=>e.remove(),Actor.still?250:950)};
 e.onclick=open;let n=0;const iv=setInterval(()=>{if(BGM.live)open();else if(++n>12)clearInterval(iv)},80)}
