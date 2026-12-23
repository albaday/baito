// 1일차: 출근 → 진열 → 길 안내 → 저녁 러시 → 잃어버린 물건 → 퇴근 → LINE
const CAST={rin:{n:'린 선배',tag:'2년 차',pitch:1.3,rate:1.05},tencho:{n:'오노 점장',tag:'점장',pitch:.8,rate:1}};
const who=id=>CAST[id]||WHO[id],BASE=1100;
const note=()=>store.get('baito2-note',[]);
function noteAdd(ls){const n=note();for(const l of ls){if(!l||!l.ja)continue;if(DAY){const t=DAY.miss.find(x=>x.ja===l.ja);if(t)t.c++;else DAY.miss.push({ja:l.ja,ko:l.ko,c:1,q:l.k&&typeof l.r!=='number'?1:0})}const f=n.find(x=>x.ja===l.ja);if(f){f.c++;f.t=Date.now()}else n.push({ja:l.ja,ko:l.ko,c:1,t:Date.now()})}store.set('baito2-note',n.slice(-80))}
const EXIT={};const alive=d=>{if(DAY!==d)throw EXIT};

/* ── 장면 도구 ── */
let cur=null;
function scene(ck,label,tint='#fff',op=0){cur=null;G={story:1};const h=+ck.slice(0,2)+ +ck.slice(3)/60;app.innerHTML=hudHTML(ck,(h-17)/5*100,label,`<div class="pts">${BASE.toLocaleString()}엔</div><small>시급</small>`)+stageHTML(tint,op)+'<div class="pan" id="pan"></div>';bindPause();scrollTo(0,0)}
async function show(id,mood='normal'){const el=$('#cust');if(cur!==id){el.classList.remove('gone');el.classList.add('in');Actor.show(Puppet.ok?el:$('#cg'),id,mood);cur=id;void el.getBoundingClientRect();await wait(40);el.classList.remove('in');await wait(280)}else if(Actor.mood!==mood)Actor.set(mood)}
async function gone(){$('#bub').innerHTML='';$('#cust').classList.add('gone');await wait(300);cur=null}
const bubHTML=(id,ja,ko,force)=>`<div class="bub${force?' react':''}"><p>${jp(ja)}<small${mode==='easy'||force?'':' hidden'}>${ko}</small></p><div class="who">${who(id).n} · ${({sato:'대학생 손님',tanaka:'회사원 손님'})[id]||who(id).tag}</div></div>`;
// 한마디: 누르면 다음으로. 말하는 중에 눌러도 된다
async function say(d,id,ja,ko,mood='normal',o={}){alive(d);await show(id,mood);alive(d);$('#bub').innerHTML=bubHTML(id,ja,ko);hush();
 const talkIt=()=>{hush();return speak(ja,{pitch:who(id).pitch,rate:who(id).rate,lip:1})};d.redo=talkIt;talkIt();if(o.stay)return;
 $('#pan').innerHTML=`${o.cap?`<p class="cap2">${o.cap}</p>`:''}<button class="cta" id="nx">${o.next||'다음'}</button><div class="mini"><button id="re">다시 듣기</button>${mode==='easy'?'':'<button id="mean">뜻 보기</button>'}</div>`;
 $('#re').onclick=talkIt;if($('#mean'))$('#mean').onclick=e=>{$('#bub small').hidden=false;e.target.remove()};
 await new Promise(r=>{$('#nx').onclick=r;$('#st').onclick=e=>{if(!e.target.closest('button'))r()}});$('#st').onclick=null;hush();SE.put();alive(d)}
// 고르기: r 2 정답, 1 아쉬움, 0 실수
async function choose(d,q,os,free){alive(d);const a=[...os].sort(()=>Math.random()-.5);$('#pan').innerHTML=`<p class="ask">${q}</p><div class="opts">${a.map((o,i)=>`<button class="op" data-i="${i}"><span class="jp">${jp(o.ja)}</span>${mode==='easy'?`<small>${o.ko}</small>`:''}</button>`).join('')}</div><div class="mini"><button id="re">상대 말 다시 듣기</button>${mode==='easy'?'':'<button id="mean">뜻 보기</button>'}</div>`;
 $('#re').onclick=()=>d.redo&&d.redo();if($('#mean'))$('#mean').onclick=e=>{e.target.remove();const b=$('#bub small');if(b)b.hidden=false;$('#pan').querySelectorAll('.op').forEach(x=>x.insertAdjacentHTML('beforeend',`<small>${a[x.dataset.i].ko}</small>`))};
 const o=await new Promise(r=>$('#pan').querySelectorAll('.op').forEach(b=>b.onclick=()=>r(a[b.dataset.i])));alive(d);hush();
 const good=os.find(x=>x.r===2);if(free)SE.ok();else{d.max+=2;d.got+=o.r;if(o.r===2)SE.ok();else SE.bad();if(o.r<2)noteAdd([good])}d.redo=null;
 await speak(o.ja,{pitch:1.15,rate:1.1});alive(d);
 if(o.re){await show(o.re[0],o.re[3]||(o.r===2?'happy':o.r===1?'normal':'worry'));alive(d);$('#bub').innerHTML=bubHTML(...o.re.slice(0,3),true);speak(o.re[1],{pitch:who(o.re[0]).pitch,rate:who(o.re[0]).rate,lip:1})}
 $('#pan').innerHTML=`<div class="miss"><h3>${o.r===2?'좋아요!':free?'첫날이니까 괜찮아요!':o.r===1?'통하긴 해요':'앗, 실수!'}</h3><ul><li><b>${furi(good.ja)}</b>${good.ko}<br>${furi(o.e)}</li></ul></div><button class="cta" id="nx">다음</button>`;
 await new Promise(r=>$('#nx').onclick=r);hush();alive(d);return o}

/* ── 장면 1. 출근 ── */
async function s1(d){scene('17:00','출근');
 await say(d,'tencho','おはようございます！','안녕하세요! (아침 인사)','happy',{cap:'오후 5시, 미나토마트 아르바이트 첫날이에요. 그런데 점장님이 아침 인사를 하네요?',next:'대답하기'});
 await choose(d,'점장님께 뭐라고 답할까요? <small>첫인사라 점수는 없어요.</small>',[{ja:'おはようございます。',ko:'안녕하세요. (아침 인사)',r:2,e:'이 가게는 저녁에도 그날 처음 만나면 이렇게 인사해요. 「お疲{つか}れ様{さま}です」를 쓰는 가게도 많아요.',re:['tencho','うん、いい挨拶{あいさつ}だ！','응, 인사 좋네!']},{ja:'こんばんは。',ko:'안녕하세요. (저녁 인사)',r:1,e:'「こんばんは」도 저녁 인사로 맞는 말이에요. 다만 이 가게에서는 밤에도 「おはようございます」로 인사해요.',re:['tencho','うちはね、夜{よる}でも「おはよう」なんだよ。','우리는 밤에도 「おはよう」야.']},{ja:'お疲{つか}れ様{さま}でした。',ko:'수고하셨습니다.',r:1,e:'「お疲{つか}れ様{さま}でした」는 주로 일이 끝났을 때 해요. 이 가게의 출근 인사는 「おはようございます」예요.',re:['tencho','ははは、まだ始{はじ}まったばかりだよ！','하하, 이제 막 시작했어!','happy']}],true);
 await say(d,'tencho','こちら、リンさん。何{なん}でも聞{き}いてね。','이쪽은 린 씨. 뭐든 물어봐.');
 await say(d,'rin','はじめまして、リンです！困{こま}ったら、こっそり教{おし}えるからね。','처음 뵙겠습니다, 린이에요! 곤란하면 몰래 알려 줄게.','happy')}

/* ── 장면 2. 진열: 듣고 제자리에 놓기 ── */
const ROW=[['上{うえ}の段{だん}','윗단'],['真{ま}ん中{なか}の段{だん}','가운데 단'],['下{した}の段{だん}','아랫단']];
async function s2(d){scene('17:30','상품 진열');await say(d,'rin','まずは品出{しなだ}し！私{わたし}の言{い}う場所{ばしょ}に並{なら}べてね。','먼저 상품 진열! 내가 말하는 자리에 놓아 줘.','happy',{next:'진열 시작'});
 const P=['tea','bread','milk','beer','cancoffee'].sort(()=>Math.random()-.5),R3=[0,1,2].sort(()=>Math.random()-.5),J=k=>GOOD[k][0],K=k=>GOOD[k][1],eun=w=>(w.charCodeAt(w.length-1)-44032)%28?'은':'는',wa=w=>(w.charCodeAt(w.length-1)-44032)%28?'과':'와';
 const at={},want={},[a,b,c,e,f]=P,row=(k,r)=>({k,r,ja:`${J(k)}は、${ROW[r][0]}に。`,ko:`${K(k)}${eun(K(k))} ${ROW[r][1]}에.`});
 const jobs=[row(a,R3[0]),row(b,R3[1]),row(c,R3[2]),{k:e,r:R3[0],ja:`${J(e)}は、${J(a)}の隣{となり}に。`,ko:`${K(e)}${eun(K(e))} ${K(a)} 옆에.`},{swap:[b,c],ja:`あっ、ごめん！${J(b)}と${J(c)}、逆{ぎゃく}だった！`,ko:`앗, 미안! ${K(b)}${wa(K(b))} ${K(c)}, 반대였어!`},{k:f,r:R3[1],ja:`最後{さいご}に、${J(f)}を${J(c)}の隣{となり}に。`,ko:`마지막으로 ${K(f)}${(K(f).charCodeAt(K(f).length-1)-44032)%28?'을':'를'} ${K(c)} 옆에.`}];
 let sel=null,j=0,bad=0,lock=false,done,hl=0,wr=0,hints=0,idle=0;const guide=!(store.get('baito2-day1',{})||{}).done;const fin=new Promise(r=>done=r),V=()=>({pitch:CAST.rin.pitch,rate:mode==='real'?1.15:1});
 app.innerHTML=hudHTML('17:30',10,'상품 진열',`<div class="pts" id="sc">0/6</div><small>진열</small>`)+`<div class="shelf"><div class="boss rinsay">${facePic('rin')}<div id="rs1"></div></div><div class="rows">${ROW.map((x,i)=>`<button class="srow" data-r="${i}" aria-label="${x[1]}">${mode==='easy'?`<em>${furi(x[0])}<small>${x[1]}</small></em>`:''}<span></span></button>`).join('')}</div></div><div class="pan"><div class="say"><span id="tip">상품을 누르고, 놓을 단을 누르세요.</span></div><div class="crate" id="crate"></div><div class="mini"><button id="re">다시 듣기</button><button id="hi">힌트 보기</button></div></div>`;bindPause();scrollTo(0,0);G={story:1};
 const pic=k=>`<button class="sg${sel===k?' on':''}" data-k="${k}" aria-label="${K(k)}"><img src="stage/${k}.webp" alt="" style="height:${k==='bread'?74:92}%"></button>`;
 const draw=()=>{app.querySelectorAll('.srow').forEach((e,i)=>{e.querySelector('span').innerHTML=Object.keys(at).filter(k=>at[k]===i).map(k=>pic(k).replace(/button/g,'i')).join('')});$('#crate').innerHTML=P.filter(k=>at[k]==null).map(pic).join('')||'<small>다 꺼냈어요!</small>';$('#sc').textContent=j+'/6';
  app.querySelectorAll('.sg').forEach(b=>b.onclick=ev=>{if(lock||PAUSED)return;const k=b.dataset.k;if(at[k]!=null&&(sel||!(jobs[j]&&jobs[j].swap)))return;ev.stopPropagation();sel=sel===k?null:k;SE.put();draw()});mark()};
 const tell=(ja,ko)=>{const real=mode==='real'&&!noVoice;$('#rs1').innerHTML=real?`<div class="ear on">${'<i></i>'.repeat(9)}</div>`:two(ja,ko);hush();speak(ja,V()).then(()=>ear(false))};d.redo=()=>tell(jobs[j].ja,jobs[j].ko);
 // 힌트: 뜻 → 상품과 자리. 두 번 틀리거나 오래 멈춰 있으면 버튼이 반짝인다
 const mark=()=>{app.querySelectorAll('.hint').forEach(e=>e.classList.remove('hint'));const q=jobs[j];if(guide&&j===0&&q){const on=sel===q.k;$('#tip').innerHTML=on?`<b>2.</b> 이제 반짝이는 ${ROW[q.r][1]}을 누르세요.`:`<b>1.</b> 반짝이는 ${K(q.k)}${(K(q.k).charCodeAt(K(q.k).length-1)-44032)%28?'을':'를'} 누르세요.`;(on?app.querySelectorAll('.srow')[q.r]:$(`.sg[data-k=${q.k}]`)).classList.add('hint');return}if(hl<2||!q)return;if(q.swap)q.swap.forEach(k=>{const e=$(`.sg[data-k=${k}]`);if(e)e.classList.add('hint')});else{const e=$(`.sg[data-k=${q.k}]`);if(e)e.classList.add('hint');app.querySelectorAll('.srow')[q.r].classList.add('hint')}};
 const nudge=()=>{clearTimeout(idle);idle=setTimeout(()=>{const b=$('#hi');if(b&&DAY===d&&hl<2)b.classList.add('blink')},14000)};
 const help=()=>{if(lock||PAUSED||j>=jobs.length)return;hints++;hl=mode==='easy'?2:Math.min(2,hl+1);const q=jobs[j],b=$('#hi');b.classList.remove('blink');noteAdd([q]);$('#rs1').innerHTML=`${furi(q.ja)}<small>${q.ko}</small>`;
  $('#tip').textContent=hl<2?'뜻이에요. 그래도 어려우면 한 번 더 누르세요.':q.swap?'반짝이는 두 상품의 자리를 서로 바꾸세요.':'반짝이는 상품을 반짝이는 단에 놓으세요.';b.textContent=hl<2?'놓을 곳도 보기':'힌트 다 봤어요';mark();nudge()};$('#hi').onclick=help;
 const step=()=>{if(j>=jobs.length)return done();if(d.job!==jobs[j]){hl=0;wr=0;const b=$('#hi');b.textContent='힌트 보기';b.classList.remove('blink');$('#tip').textContent=guide&&j===1?'잘했어요! 이제 듣고 혼자 놓아 보세요.':jobs[j].swap?'놓은 상품을 눌러서 다시 옮길 수 있어요.':'상품을 누르고, 놓을 단을 누르세요.'}d.job=jobs[j];draw();d.redo();if(hl)$('#rs1').innerHTML=`${furi(jobs[j].ja)}<small>${jobs[j].ko}</small>`;nudge()};$('#re').onclick=()=>!lock&&d.redo();
 const ok=async()=>{lock=true;SE.ok();j++;sel=null;draw();await wait(520);if(DAY!==d)return done();lock=false;step()};
 const no=async(ja,ko)=>{bad++;wr++;if(wr>1)$('#hi').classList.add('blink');SE.bad();noteAdd([jobs[j]]);sel=null;draw();if(!(guide&&j===0))$('#tip').innerHTML=`<span class="jp">${furi(ja)}</span> ${ko}`;bump($('#crate'));hush();speak(ja,V());nudge()};
 app.querySelectorAll('.srow').forEach(e=>e.onclick=()=>{if(lock||PAUSED)return;const r=+e.dataset.r,q=jobs[j];if(!sel)return bump(e);const k=sel;
  if(q.swap){at[k]=r;sel=null;SE.put();draw();const [x,y]=q.swap;if(at[x]===R3[2]&&at[y]===R3[1])ok();return}
  if(k!==q.k)return no(`それは${J(k)}だよ！`,`그건 ${K(k)}${(K(k).charCodeAt(K(k).length-1)-44032)%28?'이야':'야'}!`);if(r!==q.r)return no('そこじゃないよ〜！','거기가 아니야~!');at[k]=r;ok()});
 step();await fin;clearTimeout(idle);alive(d);d.max+=4;d.got+=Math.max(0,4-bad);hush();scene('18:00','한가한 시간');
 await say(d,'rin',bad||hints?'うん、いい感{かん}じ！最初{さいしょ}はみんなこうだよ。':'すごい、一回{いっかい}で全部{ぜんぶ}！',(bad||hints?'응, 좋아! 처음엔 다 이래.':'대단해, 한 번에 전부!'),'happy')}

/* ── 장면 3. 길 안내 ── */
async function s3(d){scene('18:30','한가한 시간');SE.door();
 await say(d,'sato','すみません、電池{でんち}ってどこにありますか？','저기요, 건전지 어디 있어요?','normal',{cap:'대학생 손님이 두리번거리며 다가왔어요. 건전지는 안쪽 선반에 있어요.',next:'대답하기'});
 await choose(d,'어떻게 안내할까요?',[{ja:'ご案内{あんない}します。こちらでございます。',ko:'안내해 드릴게요. 이쪽입니다.',r:2,e:'직접 데려다주는 가장 친절한 안내예요.',re:['sato','あ、ありがとうございます！','아, 감사합니다!']},{ja:'あっちです。',ko:'저쪽이요.',r:1,e:'뜻은 통하지만 손님에게는 조금 퉁명스러워요.',re:['sato','あ、あっち……ですか。','아, 저쪽… 이요.']},{ja:'電池{でんち}は扱{あつか}っておりません。',ko:'건전지는 취급하지 않습니다.',r:0,e:'있는 상품을 없다고 했어요. 모를 때는 確認いたします(확인해 드릴게요)라고 하면 돼요.',re:['sato','え、そこに見{み}えてますけど……','어, 저기 보이는데요…']}]);
 await say(d,'sato','あ、やっぱり……電球{でんきゅう}でした。','아, 역시… 전구였어요.','worry');
 await say(d,'rin','あの子{こ}、よく気{き}が変{か}わるんだよね。「やっぱり」に気{き}をつけて！','저 애, 자주 마음이 바뀌어. 「やっぱり」(역시)를 조심해!','happy')}

/* ── 장면 4. 저녁 러시 ── */
async function s4(d){scene('18:55','곧 저녁 러시','#ff8a3c',.1);
 await say(d,'tencho','そろそろ混{こ}む時間{じかん}だ。レジ、頼{たの}んだよ！','슬슬 붐빌 시간이야. 계산대 부탁해!');
 await say(d,'rin','聞{き}いて、動{うご}く。それだけ！','듣고, 움직인다. 그게 다야!','happy',{next:'러시 시작'});
 noVoice=!voices.length;SE.door();const g=await new Promise(r=>{d.onRush=r;start(null)});d.onRush=null;alive(d);const q=g.n?g.perf/g.n:0;d.rush={n:g.n,perf:g.perf,pts:g.pts,maxc:g.maxc};d.max+=10;d.got+=Math.round(q*10);
 scene('20:05','러시 끝','#1b2a5a',.16);
 $('#bub').innerHTML='';await say(d,'rin',q>=.8?'完璧{かんぺき}！本当{ほんとう}に初日{しょにち}？':q>=.5?'ふう、乗{の}り切{き}ったね！':'お疲{つか}れ！すごい行列{ぎょうれつ}だったね。',q>=.8?'완벽해! 진짜 첫날 맞아?':q>=.5?'휴, 잘 버텼다!':'수고했어! 줄이 엄청났지.','happy',{cap:`<b>${g.n}명</b> 중 <b>${g.perf}명</b> 완벽 · 최고 <b>${g.maxc}연속</b> · ${g.pts.toLocaleString()}점`})}

/* ── 장면 5. 잃어버린 물건 ── */
const LETTER='<svg class="letter" viewBox="0 0 90 62" aria-hidden="true"><path d="M4 6 L84 2 L87 54 L8 60 Z" fill="#fffdf4" stroke="#17302b" stroke-width="2.6" stroke-linejoin="round"/><g fill="#e2574c" font-family="var(--jp)" font-weight="800" font-size="12.5" transform="rotate(-3 45 30)"><text x="13" y="27">パパ、</text><text x="13" y="46" fill="#2f77b8">がんばって</text></g><path d="M66 13 q4 -6 8 0 q4 5 -8 13 q-12 -8 -8 -13 q4 -6 8 0" fill="#ffb3ba"/></svg>';
async function s5(d){scene('21:00','조용해진 가게','#1b2a5a',.24);$('#goods').innerHTML=LETTER;
 await say(d,'rin','あれ？これ、誰{だれ}の忘{わす}れ物{もの}かな。','어? 이거, 누가 두고 간 걸까.','worry',{cap:'계산대에 아이가 쓴 편지가 남아 있어요.'});
 const HINT=[['眼鏡{めがね}をかけた人{ひと}だったと思{おも}う。','안경 쓴 사람이었던 것 같아.'],['すごく急{いそ}いでた人{ひと}だよ。','엄청 급해 보이던 사람이야.'],['ネクタイもしてたかな。','넥타이도 매고 있었나.']];let miss=0;
 for(;;){const [ja,ko]=HINT[Math.min(miss,2)];await say(d,'rin',ja,ko,'normal',{stay:1});
  $('#pan').innerHTML=`<p class="ask">누구의 편지일까요?</p><div class="faces">${['tanaka','yamada','kimura','sato'].sort(()=>Math.random()-.5).map(k=>`<button data-k="${k}" aria-label="${WHO[k].n}">${facePic(k)}<small>${WHO[k].n}</small></button>`).join('')}</div><div class="mini"><button id="re">다시 듣기</button>${mode==='easy'?'':'<button id="mean">뜻 보기</button>'}</div>`;
  $('#re').onclick=()=>d.redo();if($('#mean'))$('#mean').onclick=e=>{$('#bub small').hidden=false;e.target.remove()};
  const k=await new Promise(r=>app.querySelectorAll('.faces button').forEach(b=>b.onclick=()=>r(b.dataset.k)));alive(d);if(k==='tanaka')break;miss++;SE.bad();noteAdd([L(ja,ko)]);
  await say(d,'rin','うーん、違{ちが}う気{き}がする。','음, 아닌 것 같아.','worry')}
 SE.ok();d.max+=2;d.got+=miss?1:2;await say(d,'rin','それだ！あのサラリーマンの人{ひと}！','그거다! 그 회사원분!','happy');SE.door();await gone();
 await say(d,'tanaka','す、すみません！手紙{てがみ}、ありませんでしたか？','죄, 죄송해요! 편지 없었나요?','worry',{cap:'다나카 씨가 숨을 헐떡이며 뛰어 들어왔어요.',next:'대답하기'});
 await choose(d,'편지를 건네며 뭐라고 할까요?',[{ja:'こちらのお手紙{てがみ}でしょうか？',ko:'이 편지 맞으신가요?',r:2,e:'맞는지 확인하며 건네는 정중한 말이에요.',re:['tanaka','それです！ああ、よかった……！','그거예요! 아, 다행이다…!']},{ja:'はい、どうぞ。',ko:'네, 여기요.',r:1,e:'괜찮지만, 물건을 찾아 줄 때는 맞는지 한번 확인하면 더 좋아요.',re:['tanaka','あ、これです！ありがとうございます！','아, 이거예요! 감사합니다!','happy']},{ja:'温{あたた}めますか？',ko:'데워 드릴까요?',r:0,e:'입에 붙어 버린 말이 나왔네요. 러시가 힘들긴 했나 봐요.',re:['tanaka','て、手紙{てがみ}は温{あたた}めないでください……！','펴, 편지는 데우지 마세요…!']}]);
 $('#goods').innerHTML='';
 await say(d,'tanaka','息子{むすこ}が書{か}いてくれたんです。毎日{まいにち}、お弁当{べんとう}と一緒{いっしょ}に読{よ}んでて。','아들이 써 준 거예요. 매일 도시락이랑 같이 읽거든요.','happy');
 await say(d,'tanaka','いつも急{いそ}がせて、すみません。……今日{きょう}が初日{しょにち}？そうは見{み}えませんでしたよ。','늘 재촉해서 미안해요. …오늘이 첫날이라고요? 그렇게 안 보였어요.','happy')}

/* ── 장면 6. 퇴근 ── */
const EVAL=[[.88,'初日{しょにち}とは思{おも}えないね！','첫날이라고는 안 믿기네!',50],[.72,'いい感{かん}じだよ。この調子{ちょうし}で！','좋아, 이대로 쭉!',30],[.55,'初日{しょにち}にしては上出来{じょうでき}。','첫날치고는 잘했어.',20],[.35,'明日{あした}も一緒{いっしょ}に頑張{がんば}ろう。','내일도 같이 힘내자.',10],[-1,'大丈夫{だいじょうぶ}、最初{さいしょ}はみんなそうだよ。','괜찮아, 처음엔 다 그래.',0]];
const grade=d=>{const q=d.max?d.got/d.max:0,i=EVAL.findIndex(x=>q>=x[0]);return{star:5-i,ja:EVAL[i][1],ko:EVAL[i][2],raise:EVAL[i][3]}};
async function s6(d){scene('22:00','퇴근','#101c44',.32);
 await say(d,'tencho','お疲{つか}れ様{さま}。今日{きょう}はもう上{あ}がっていいよ。','수고했어. 오늘은 이제 퇴근해도 돼.');
 await choose(d,'뭐라고 하고 나갈까요?',[{ja:'お先{さき}に失礼{しつれい}します。',ko:'먼저 실례하겠습니다.',r:2,e:'남은 사람보다 먼저 갈 때 하는 퇴근 인사예요.',re:['tencho','お疲{つか}れ様{さま}！','수고했어!']},{ja:'お疲{つか}れ様{さま}でした。',ko:'수고하셨습니다.',r:1,e:'틀리지 않아요. 앞에 お先に失礼します를 붙이면 완벽해요.',re:['tencho','うん、お疲{つか}れ様{さま}！','응, 수고했어!']},{ja:'お先{さき}にどうぞ。',ko:'먼저 하세요.',r:0,e:'점장님에게 먼저 가라고 양보하는 말이 됐어요.',re:['tencho','え、私{わたし}が先{さき}に帰{かえ}るの？','어, 내가 먼저 가라고?']}]);
 const g=grade(d);SE.ok();await say(d,'tencho',g.ja,g.ko,g.star>2?'happy':'normal',{cap:`오늘의 평가 ${'★'.repeat(g.star)}${'☆'.repeat(5-g.star)}${g.raise?` · 시급 +${g.raise}엔`:''}`})}

/* ── 장면 7. LINE ── */
async function s7(d){hush();G={story:1};app.innerHTML=hudHTML('22:30',100,'퇴근길',`<div class="pts">${BASE.toLocaleString()}엔</div><small>시급</small>`)+`<div class="line"><div class="lh">${facePic('rin')}<b class="jp">リン</b></div><div id="lg"></div></div><div class="pan" id="pan"></div>`;bindPause();scrollTo(0,0);
 const put=async(ja,ko,me)=>{alive(d);const lg=$('#lg');if(!me){lg.insertAdjacentHTML('beforeend','<div class="ty"><i></i><i></i><i></i></div>');await wait(750);alive(d);lg.lastElementChild.remove()}
  lg.insertAdjacentHTML('beforeend',`<div class="ms${me?' me':''}"><span class="jp">${jp(ja)}</span><small${mode==='easy'?'':' hidden'}>${ko}</small></div>`);SE.put();const e=lg.lastElementChild;e.onclick=()=>e.querySelector('small').hidden=false;e.scrollIntoView({block:'nearest'});await speak(ja,me?{pitch:1.15}:{pitch:1.3,rate:1.1});alive(d);await wait(250)};
 await put('今日{きょう}おつかれ〜！初日{しょにち}どうだった？','오늘 수고했어~! 첫날 어땠어?');
 const os=[['楽{たの}しかった！でも疲{つか}れた〜','재밌었어! 근데 피곤해~','わかる〜！明日{あした}もよろしくね！','알지~! 내일도 잘 부탁해!'],['大変{たいへん}有意義{ゆういぎ}な一日{いちにち}でした。','매우 뜻깊은 하루였습니다.','かたっ！タメ口{ぐち}でいいよ〜','딱딱해! 반말 해도 돼~'],['うん、おいしかった！','응, 맛있었어!','え、何{なに}食{た}べたの？','어, 뭐 먹었어?']];
 $('#pan').innerHTML=`<p class="ask">뭐라고 답장할까요?</p><div class="opts">${os.map((o,i)=>`<button class="op" data-i="${i}"><span class="jp">${jp(o[0])}</span>${mode==='easy'?`<small>${o[1]}</small>`:''}</button>`).join('')}</div>`;
 const o=os[await new Promise(r=>app.querySelectorAll('.op').forEach(b=>b.onclick=()=>r(+b.dataset.i)))];$('#pan').innerHTML=mode==='easy'?'':'<p class="cap2">메시지를 누르면 뜻이 나와요.</p>';
 await put(o[0],o[1],1);await put(o[2],o[3]);await put('あ、明日{あした}は店長{てんちょう}お休{やす}み。二人{ふたり}だけだよ。','아, 내일은 점장님 쉬는 날. 우리 둘뿐이야.');await put('宅配便{たくはいびん}の受付{うけつけ}、教{おし}えるね。……ちょっと怖{こわ}いお客{きゃく}さんが来{く}るかも。','택배 접수 알려 줄게. …조금 무서운 손님이 올지도.');
 $('#pan').innerHTML='<button class="cta" id="nx">오늘의 근무 결과 보기</button>';$('#nx').scrollIntoView({block:'nearest'});await new Promise(r=>$('#nx').onclick=r);alive(d)}

const SC=[['출근',s1],['상품 진열',s2],['길 안내',s3],['저녁 러시',s4],['잃어버린 물건',s5],['퇴근',s6],['퇴근길 LINE',s7]];
async function day1(from){const sv=from?store.get('baito2-save',null):null,d=DAY={n:1,i:sv?sv.i:0,got:sv?sv.got:0,max:sv?sv.max:0,rush:sv?sv.rush:null,miss:sv&&sv.miss||[]};if(sv)mode=sv.mode;noVoice=!voices.length;
 try{for(;d.i<SC.length;d.i++){store.set('baito2-save',{i:d.i,got:d.got,max:d.max,rush:d.rush,miss:d.miss,mode});await SC[d.i][1](d);alive(d)}
  store.set('baito2-save',null);payday(d)}catch(e){if(e!==EXIT)throw e}}
function payday(d){const g=grade(d),b=store.get('baito2-day1',{})||{},old=b[mode]||0;b[mode]=Math.max(old,g.star);const first=!b.done;b.done=1;store.set('baito2-day1',b);store.set('baito2-raise',Math.max(store.get('baito2-raise',0),g.raise));DAY=null;G=null;const r=d.rush||{n:0,perf:0,maxc:0,pts:0},pay=BASE*5,mt=[...d.miss].sort((a,b)=>b.c-a.c||b.q-a.q).slice(0,3);window.__day={star:g.star,got:d.got,max:d.max};
 app.innerHTML=`<div class="sec"><div class="slip"><h2 class="jp">ミナトマート</h2><p>1일차 급여 명세서</p><p class="stars">${'★'.repeat(g.star)}<span>${'★'.repeat(5-g.star)}</span></p><dl><dt>17:00~22:00 (5시간)</dt><dd>${pay.toLocaleString()}엔</dd><dt>러시에서 완벽하게</dt><dd>${r.perf}/${r.n}명</dd><dt>러시 점수</dt><dd>${r.pts.toLocaleString()}점</dd><dt>내일부터 시급</dt><dd><b>${(BASE+g.raise).toLocaleString()}엔</b></dd></dl></div>
 <h2>${mt.length?`오늘 놓친 말${d.miss.length>3?' 3개':''}`:'놓친 말이 하나도 없어요!'}</h2>${mt.length?`<ul class="note">${mt.map((l,i)=>`<li><button data-i="${i}" aria-label="듣기">${PLAY}</button><span>${furi(l.ja)}<small>${l.ko}</small></span></li>`).join('')}</ul>${d.miss.length>3?`<p class="more">나머지 ${d.miss.length-3}개는 알바 노트에 있어요.</p>`:''}`:''}
 <div class="tmr">${facePic('kimura')}<div><b>2일차 예고: 무서운 택배 손님</b>말이 아주 짧은 기무라가 상자를 들고 와요. 지역과 시간을 듣고 직접 송장을 찍어요.<br><strong>지금 만들고 있어요. 조금만 기다려 주세요!</strong></div></div>
 <button class="cta" id="hm">${first?'휴게실이 열렸어요! 들어가기':'휴게실로 가기'}</button><button class="sub" id="ag">1일차 다시 하기</button></div>`;
 SE.ok();app.querySelectorAll('.note button').forEach(b=>b.onclick=()=>{hush();speak(mt[+b.dataset.i].ja,{rate:.9})});$('#hm').onclick=()=>home();$('#ag').onclick=()=>day1();scrollTo(0,0)}

/* ── 휴게실(처음 화면) ── */
function home(){hush();G=null;DAY=null;mode=store.get('rush-mode','easy');const D1=store.get('baito2-day1',{})||{},sv=store.get('baito2-save',null),nt=note(),best=store.get('rush-best',{}),seen=D1.done||store.get('rush-plays',0);
 app.innerHTML=`<div class="hero"><svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice">${img('stage/store',0,-20,400,307)}${person('tencho',-22,58,176)}${person('yamada',252,64,170)}${person('rin',96,34,206)}</svg><h1><small>듣고 움직이는 일본 편의점 알바</small>알바 첫날</h1></div>
 <div class="sec"><div class="seg" role="radiogroup" aria-label="난이도">${Object.keys(MODES).map(k=>`<button role="radio" data-m="${k}">${MODES[k][0]}</button>`).join('')}</div><p class="md" id="md"></p>
 ${sv&&sv.i?`<button class="cta" id="ct">이어서 하기<small>1일차 · ${SC[sv.i][0]} (${MODES[sv.mode][0]})</small></button><button class="sub" id="d1">1일차 처음부터</button>`:`<button class="cta" id="d1">${D1.done?'1일차 다시 출근하기':'첫 출근하기'}<small>${D1.done?'':'17시부터 22시까지 · 약 8분'}</small></button>`}
 ${D1.done?`<div class="soon"><b>2일차 · 무서운 택배 손님</b><small>지금 만들고 있어요</small></div>`:''}
 ${seen?`<div class="two"><button class="card" id="ru"><b>저녁 러시만</b><small id="rb"></small></button><button class="card" id="nb"><b>알바 노트</b><small>${nt.length?`놓친 말 ${nt.length}개`:'아직 비어 있어요'}</small></button></div>`:''}</div>`;
 const sel=()=>{app.querySelectorAll('.seg button').forEach(b=>b.setAttribute('aria-checked',b.dataset.m===mode));$('#md').innerHTML=`${MODES[mode][1]} <span class="jp">${mode==='real'?'お箸':furi('お箸{はし}')}</span>${mode==='easy'?' 젓가락':''}`;const s=$('#d1 small');if(s&&D1.done)s.textContent=D1[mode]?`${MODES[mode][0]} 최고 ${'★'.repeat(D1[mode])}`:`${MODES[mode][0]}는 아직 안 해 봤어요`;if($('#rb'))$('#rb').textContent=best[mode]?`최고 ${best[mode].toLocaleString()}점`:'3분'};sel();
 app.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>{mode=b.dataset.m;store.set('rush-mode',mode);SE.put();sel()});
 const go=f=>()=>{SE.door();loadV();f()};$('#d1').onclick=go(()=>day1());if($('#ct'))$('#ct').onclick=go(()=>day1(true));if($('#ru')){$('#ru').onclick=go(brief);$('#nb').onclick=()=>book()}scrollTo(0,0)}
function book(){const n=note().sort((a,b)=>b.c-a.c||b.t-a.t);app.innerHTML=`<div class="sec"><h2 style="margin-top:8px">알바 노트</h2><p>일하다가 놓친 말이에요. 자주 놓친 말이 위에 와요.</p>${n.length?`<ul class="note">${n.map((l,i)=>`<li><button data-i="${i}" aria-label="듣기">${PLAY}</button><span>${furi(l.ja)}<small>${l.ko}${l.c>1?` · ${l.c}번 놓침`:''}</small></span></li>`).join('')}</ul>`:'<p><b>아직 놓친 말이 없어요.</b></p>'}<button class="cta" id="hm">휴게실로 돌아가기</button></div>`;
 app.querySelectorAll('.note button').forEach(b=>b.onclick=()=>{hush();speak(n[+b.dataset.i].ja,{rate:.9})});$('#hm').onclick=()=>home();scrollTo(0,0)}

app.innerHTML='<p style="padding:60px 20px;text-align:center">가게 문을 여는 중이에요…</p>';
(async()=>{const ids=['rin','tencho','tanaka','yamada','suzuki','sato','miyamoto','emma','kimura'];await Puppet.load(ids);if(Puppet.ok){ids.forEach(i=>Puppet.still(i));Puppet.install()}home()})();
