/* ── 녹음한 목소리 받기: 인물별 묶음을 받아 두고, 못 받으면 기기 음성으로 읽는다 ── */
const VP={ix:null,at:{},got:0};
const VDAY={1:['rin','tencho','me','tanaka','yamada','suzuki','sato','miyamoto','emma','kimura'],2:['rin','tencho','me','tanaka','yamada','suzuki','sato','miyamoto','emma','kimura','nakai'],3:['rin','tencho','me','tanaka','yamada','suzuki','sato','miyamoto','emma','kimura','leo','mori','nakai'],4:['nakai','rin','tencho','me','kimura','suzuki','sato','miyamoto','tanaka','yamada']};
VP.start=(async()=>{try{const r=await fetch('voice/index.json');if(!r.ok)throw 0;VP.ix=await r.json();VOICE={}}catch(e){VP.ix=null}})();
function vpack(w){return VP.at[w]=VP.at[w]||(async()=>{const x=VP.ix[w];try{const r=await fetch('voice/'+x.f);if(!r.ok)throw 0;const rd=r.body&&r.body.getReader(),P=[];x.got=0;if(rd)for(;;){const {done,value}=await rd.read();if(done)break;P.push(value);x.got+=value.length}else P.push(await r.arrayBuffer());x.got=x.size;
 const B=new Blob(P),V={};if(B.size!==x.size)throw 0;for(const k in x.c){const [a,n,len,env]=x.c[k];let u;V[k]={len,env,get src(){return u=u||URL.createObjectURL(B.slice(a,a+n,'audio/mpeg'))}}}VOICE[w]=V}catch(e){x.bad=1;delete VP.at[w]}})()}
// 하루를 시작하기 전에 그날 나오는 사람들 목소리를 받는다. 오래 걸리면 그냥 시작할 수 있다
async function voiceFor(n){await VP.start;if(!VP.ix)return;const L=(VDAY[n]||Object.keys(VP.ix)).filter(w=>VP.ix[w]&&!VOICE[w]);if(!L.length)return;
 let go;const skip=new Promise(r=>go=r),all=Promise.all(L.map(vpack)),d=document.createElement('div');let t=0;
 if(await Promise.race([all.then(()=>1),raw(250)]))return;
 d.className='sheet';d.id='vload';d.innerHTML='<div role="status"><h2>목소리를 가져오는 중</h2><p>손님들이 가게로 오고 있어요.</p><div class="vbar"><i></i></div><button class="sub" hidden>기다리지 않고 시작</button></div>';document.body.append(d);const b=$('button',d);b.onclick=()=>go();
 const iv=setInterval(()=>{const s=L.reduce((a,w)=>a+VP.ix[w].size,0),g=L.reduce((a,w)=>a+(VP.ix[w].got||0),0);$('i',d).style.width=100*g/s+'%';if(++t>25)b.hidden=false},200);
 await Promise.race([all,skip]);clearInterval(iv);d.remove()}
