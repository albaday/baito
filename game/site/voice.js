/* ── 녹음한 목소리 받기: 처음 필요한 때로 나눈 묶음(1a 1b 2 3 4)을 앞에서부터 받아 둔다. 못 받으면 기기 음성으로 읽는다 ── */
const VP={ix:null,at:{},ok:{}},VG=['1a','1b','2','3','4','5'];
VP.start=(async()=>{try{const r=await fetch('voice/index.json');if(!r.ok)throw 0;VP.ix=await r.json();VOICE={}}catch(e){VP.ix=null}})();
function vpack(g){return VP.at[g]=VP.at[g]||(async()=>{const x=VP.ix[g];try{const js=fetch('voice/'+x.f+'.json').then(r=>{if(!r.ok)throw 0;return r.json()});js.catch(()=>{});const r=await fetch('voice/'+x.f+'.mp3');if(!r.ok)throw 0;const rd=r.body&&r.body.getReader(),P=[];x.got=0;if(rd)for(;;){const {done,value}=await rd.read();if(done)break;P.push(value);x.got+=value.length}else P.push(await r.arrayBuffer());x.got=x.size;
 const B=new Blob(P),C=await js;if(B.size!==x.size)throw 0;for(const w in C){const V=VOICE[w]=VOICE[w]||{};for(const k in C[w]){const [a,n,len,env]=C[w][k];let u;V[k]={len,env,get src(){return u=u||URL.createObjectURL(B.slice(a,a+n,'audio/mpeg'))}}}}VP.ok[g]=1}catch(e){delete VP.at[g]}})()}
// n일차 i번째 장면에 필요한 묶음. 1일차 앞 장면은 1a만 있으면 된다
const vneed=(n,i)=>n===1&&i<3?['1a']:VG.slice(0,n+1);
// 인물 그림: 처음 화면에 나오는 사람부터 받고 나머지는 뒤에서 받는다
const Cast={first:null,all:null};
// 장면을 시작하기 전에 목소리와 인물을 기다린다. 오래 걸리면 목소리는 기다리지 않고 시작할 수 있다
async function ready(n,i){await VP.start;const L=VP.ix?vneed(n,i).filter(g=>VP.ix[g]&&VP.ix[g].size&&!VP.ok[g]):[],cast=n===1&&i<2?Cast.first:Cast.all;
 let go;const skip=new Promise(r=>go=r),all=Promise.all(L.map(vpack)),both=Promise.all([all,cast]).then(()=>1);
 if(!await Promise.race([both,raw(250)])){const d=document.createElement('div');let t=0;d.className='sheet';d.id='vload';d.innerHTML='<div role="status"><h2>목소리를 가져오는 중</h2><p>손님들이 가게로 오고 있어요.</p><div class="vbar"><i></i></div><button class="sub" hidden>기다리지 않고 시작</button></div>';document.body.append(d);const b=$('button',d);b.onclick=()=>go();
  const iv=setInterval(()=>{const s=L.reduce((a,g)=>a+VP.ix[g].size,0),q=L.reduce((a,g)=>a+(VP.ix[g].got||0),0);$('i',d).style.width=(s?100*q/s:100)+'%';if(++t>25&&L.length)b.hidden=false},200);
  await Promise.race([both,skip]);await cast;clearInterval(iv);d.remove()}
 all.then(()=>{const g=VG[vneed(n,i).length];if(VP.ix&&VP.ix[g]&&VP.ix[g].size&&(!(+g>3)||+g<=LAST))vpack(g)})}
// 아직 안 받은 묶음에 있는 말이면 잠깐 기다려 본다
const vlate=()=>{const L=VP.ix?VG.filter(g=>VP.at[g]&&!VP.ok[g]):[];return L.length?Promise.race([Promise.all(L.map(g=>VP.at[g])),raw(6000)]):null};
