// 1일차: 출근 → 진열 → 길 안내 → 저녁 러시 → 잃어버린 물건 → 퇴근 → LINE
const CAST={nakai:{n:'나카이',tag:'야간 근무',pitch:.85,rate:.85},mori:{n:'모리',tag:'관광 가이드',pitch:1,rate:1.1},leo:{n:'레오',tag:'여행 온 대학생',pitch:1.05,rate:.95},rin:{n:'린 선배',tag:'2년 차',pitch:1.3,rate:1.05},tencho:{n:'오노 점장',tag:'점장',pitch:.8,rate:1}};
const who=id=>CAST[id]||WHO[id],BASE=1100;
const note=()=>store.get('baito2-note',[]);
function noteAdd(ls){const n=note();for(const l of ls){if(!l||!l.ja)continue;if(DAY){const t=DAY.miss.find(x=>x.ja===l.ja);if(t)t.c++;else DAY.miss.push({ja:l.ja,ko:l.ko,c:1,q:l.k&&typeof l.r!=='number'?1:0})}const f=n.find(x=>x.ja===l.ja);if(f){f.c++;f.t=Date.now()}else n.push({ja:l.ja,ko:l.ko,c:1,t:Date.now(),w:l.w||Actor.id||''})}store.set('baito2-note',n.slice(-80))}
const EXIT={};const alive=d=>{if(DAY!==d)throw EXIT};

/* ── 장면 도구 ── */
let cur=null;
// 이야기 장면: 무대가 화면 전체로 커지고, 대사와 버튼이 그 위에 얹힌다
function big(st){const a=document.createElement('div');a.className='bgp';a.style.backgroundImage=`url("${SRC('stage/bg-'+(st.dataset.t||'dusk'))}")`;st.prepend(a);const was=st.className;st.classList.remove('short','talk','tall');st.classList.add('story');fit();return()=>{a.remove();st.className=was;fit()}}
// 아래 버튼과 대사의 높이를 재서 인물의 크기와 자리를 맞춘다
let FBH=96;
function fit(){const st=$('#st'),im=!!(st&&st.classList.contains('story'));app.classList.toggle('imm',im);if(!im){const q=$('#pan');if(q&&q.classList.contains('tapl'))q.classList.remove('tapl');return}const p=$('#pan'),b=st.querySelector('.bub'),H=app.clientHeight||innerHeight,W=app.clientWidth,line=!!(p&&p.querySelector('.nxt'));if(p)p.classList.toggle('tapl',line);
 const ph=p?p.offsetHeight:0;if(b)FBH=b.offsetHeight;const bh=st.classList.contains('empty')?0:FBH,duo=st.classList.contains('duo')&&!st.classList.contains('solo'),u=.5233*W,
  top=66+Math.max(0,H-640)*(duo?.3:.14); // 머리 꼭대기가 올 자리. 화면이 길수록 조금 내려온다
 // 먼저 크게 다가서고, 그래도 낮으면 몸을 들어 올린다. 몸 아래쪽은 글자 뒤의 어둠에 묻힌다
 let bot=Math.min(ph+bh*.34,H*.5);const z=Math.max(1.18,Math.min(duo?1.86:2.5,(H-top-bot)/u));bot=Math.min(Math.max(bot,H-top-z*u),Math.max(bot,duo?ph+bh*1.25+26:Math.max(ph+bh*.95,252))); // 대사가 짧아도 얼굴 높이는 그대로
 app.style.setProperty('--ph',ph+'px');app.style.setProperty('--bh',bh+'px');app.style.setProperty('--cb',(st.classList.contains('nr')?0:Math.max(0,bot))+'px');app.style.setProperty('--cz',z.toFixed(3))}
new MutationObserver(fit).observe(app,{childList:true,subtree:true,attributes:true,attributeFilter:['class','hidden']});addEventListener('resize',fit);if(document.fonts)document.fonts.ready.then(fit);
// 장막: 화면이 천천히 어두워지고, 시각과 장면 이름이 잠깐 나온 뒤 밝아진다. 누르면 바로 넘어간다
// 어두워지면 돌아오므로 그 뒤에 새 화면을 그린다. play=1(놀이 시작)이면 글자를 다 보여 준 뒤에 돌아온다
let VEIL=Promise.resolve(),vt=0,vl='';
async function veil(ck,label,sub,play){const d=DAY,my=++vt;hush();let e=$('.veil');if(!e||e.classList.contains('off')){if(e)e.remove();e=document.createElement('div');e.className='veil';document.body.append(e);void e.offsetWidth;e.classList.add('on');await wait(440)}
 if(DAY!==d||my!==vt){e.remove();throw EXIT}
 e.innerHTML=label?`<div>${ck?`<b>${ck}</b>`:''}<span>${label}</span>${sub?`<small>${sub}</small>`:''}</div>`:'';let go;const tp=new Promise(r=>go=r);e.onclick=()=>go();const ms=!label?0:!ck?700:sub?1900:label===vl?850:1300;if(label)vl=label;
 const lift=async()=>{await raw(70);if(my!==vt)return;e.classList.add('off');await wait(label?480:340);if(my===vt)e.remove()};
 if(play){await Promise.race([wait(ms),tp]);if(DAY!==d||my!==vt){e.remove();throw EXIT}VEIL=lift()}else VEIL=Promise.race([wait(ms),tp]).then(lift)}
async function scene(ck,label,tint='#fff',op=0,bare){await veil(ck,bare?'':label);BGM.play(DAY&&DAYS[DAY.n].night?'night':DAY&&DAY.n===5&&tint==='#0b1540'?null:'story');cur=null;G={story:1};const h=+ck.slice(0,2)+ +ck.slice(3)/60,nt=DAY&&DAYS[DAY.n].night;app.innerHTML=hudHTML(ck,(nt?(h<12?h+24:h)-22:h-17)/5*100,label,`<div class="pts">${wage(DAY?DAY.n:1).toLocaleString()}엔</div><small>시급</small>`)+stageHTML(tint,op)+'<div class="pan" id="pan"></div>';bindPause();big($('#st'));scrollTo(0,0)}
async function show(id,mood='normal'){await VEIL;const el=$('#cust');if(cur!==id){if(cur){$('#bub').innerHTML='';el.classList.add('gone');await wait(340)}el.classList.remove('gone');el.classList.add('in');Actor.show(Puppet.ok?el:$('#cg'),id,mood);cur=id;void el.getBoundingClientRect();await wait(40);el.classList.remove('in');await wait(430)}else if(Actor.mood!==mood)Actor.set(mood)}
// 독백: 인물 없이 주인공의 혼잣말만 천천히 나온다. pages: [[줄, 줄], ...], 첫 칸이 {art} 이면 그림을 함께 보여 준다
async function narr(d,ck,label,pages,tint='#101c44',op=.3){alive(d);await scene(ck,label,tint,op,1);const st=$('#st');st.classList.add('empty','nr');await VEIL;
 for(const g of pages){alive(d);const a=g[0]&&g[0].art?g[0].art:'',L=a?g.slice(1):g,o=$('.nar');if(o)o.remove();st.insertAdjacentHTML('beforeend',`<div class="nar">${a}${L.map((t,i)=>`<p style="animation-delay:${(.15+(a?.5:0)+i*.75).toFixed(2)}s">${t}</p>`).join('')}</div>`);$('#pan').innerHTML='<button class="cta nxt" id="nx">다음</button>';
  const t0=performance.now(),full=(a?650:150)+(L.length-1)*750+500;let all=0;await new Promise(r=>{const ok=()=>{if(!all&&performance.now()-t0<full){all=1;$('.nar').classList.add('all');return}r()};$('#nx').onclick=ok;st.onclick=e=>{if(!e.target.closest('button'))ok()}});st.onclick=null;SE.put();$('.nar').classList.add('bye');await wait(320)}alive(d);await veil()}
const J=t=>`<span class="jp" lang="ja">${furi(t)}</span>`;
const POSTER=x=>`<div class="post"><span class="hnd jp" lang="ja">${furi('アルバイト募集{ぼしゅう}')}</span><span class="hnd jp big" lang="ja">${furi('一週間{いっしゅうかん}だけ')}</span><span class="hnd jp" lang="ja">${furi('未経験{みけいけん}、大歓迎{だいかんげい}')}</span>${x?`<span class="hnd jp ers" lang="ja">${furi('最後{さいご}に')}</span>`:'<small>알바 모집. 딱 일주일만.<br>경험 없어도 대환영.</small>'}</div>`;
// 15년 전 사진: 점장과 첫 알바생(미야모토). 얼굴은 바래서 보이지 않는다
const PHOTO='<svg class="letter photo" viewBox="0 0 120 92" aria-hidden="true"><rect x="2" y="2" width="116" height="88" rx="2" fill="#5b3f28"/><rect x="7" y="7" width="106" height="78" fill="#f6ead0"/><rect x="11" y="11" width="98" height="70" fill="#d9bf92"/><path d="M11 11H109V25H11Z" fill="#a98a5c"/><path d="M11 25H109V29H11Z" fill="#efdcb4"/><path d="M17 33H47V81H17ZM73 33H103V81H73Z" fill="#cdb081"/><path d="M50 33H70V81H50Z" fill="#ecd8ae"/><path d="M28 81V63Q28 54 37 53H46Q55 54 55 63V81Z" fill="#8b6f48"/><path d="M36 53 41.500 60 47 53Z" fill="#efdcb4"/><circle cx="41.500" cy="43" r="9.500" fill="#e8cfa2"/><path d="M31.500 43Q30 31 41.500 31.500 53 31 51.500 43 49 37 41.500 37.500 34 37 31.500 43Z" fill="#4b3622"/><path d="M37.500 47.500Q41.500 45 45.500 47.500" stroke="#4b3622" stroke-width="2.200" fill="none" stroke-linecap="round"/><path d="M66 81V62Q66 56 72 55H80Q86 56 86 62V81Z" fill="#8b6f48"/><path d="M72 55 76 61 80 55Z" fill="#efdcb4"/><circle cx="76" cy="46" r="8.200" fill="#e8cfa2"/><path d="M67 52Q65 36.500 76 36.500 87 36.500 85 52L83 52Q83.500 43 76 42.500 68.500 43 69 52Z" fill="#6d5033"/><path d="M11 11H109V81H11Z" fill="#fff3d6" opacity=".2"/><path d="M60 40 93 33 96 60 68 60Z" fill="#fff8e6" opacity=".5"/></svg>';
async function gone(){$('#bub').innerHTML='';$('#cust').classList.add('gone');await wait(460);cur=null}
const bubHTML=(id,ja,ko,force)=>`<div class="bub${force?' react':''}"><p>${jp(ja)}<small${mode==='easy'||force?'':' hidden'}>${ko}</small></p><div class="who">${who(id).n} · ${({sato:'대학생 손님',tanaka:'회사원 손님'})[id]||who(id).tag}</div></div>`;
// 한마디: 누르면 다음으로. 말하는 중에 눌러도 된다
async function say(d,id,ja,ko,mood='normal',o={}){alive(d);await show(id,mood);alive(d);$('#bub').innerHTML=bubHTML(id,ja,ko);hush();
 const talkIt=()=>{hush();return speak(ja,{pitch:who(id).pitch,rate:who(id).rate,lip:1})};d.redo=talkIt;talkIt();if(o.stay)return;
 $('#pan').innerHTML=`${o.cap?`<p class="cap2">${o.cap}</p>`:''}<button class="cta${o.next?'':' nxt'}" id="nx">${o.next||'다음'}</button><div class="mini"><button id="re">다시 듣기</button>${mode==='easy'?'':'<button id="mean">뜻 보기</button>'}</div>`;
 $('#re').onclick=talkIt;if($('#mean'))$('#mean').onclick=e=>{$('#bub small').hidden=false;e.target.remove()};
 const t0=performance.now();await new Promise(r=>{const ok=()=>performance.now()-t0>280&&r();$('#nx').onclick=ok;$('#st').onclick=e=>{if(!e.target.closest('button'))ok()}});$('#st').onclick=null;hush();SE.put();await wait(150);alive(d)}
// 고르기: r 2 정답, 1 아쉬움, 0 실수
async function choose(d,q,os,free){alive(d);const a=[...os].sort(()=>Math.random()-.5);$('#pan').innerHTML=`<p class="ask">${q}</p><div class="opts">${a.map((o,i)=>`<button class="op" data-i="${i}"><span class="jp">${jp(o.ja)}</span>${mode==='easy'?`<small>${o.ko}</small>`:''}</button>`).join('')}</div><div class="mini"><button id="re">상대 말 다시 듣기</button>${mode==='easy'?'':'<button id="mean">뜻 보기</button>'}</div>`;
 $('#re').onclick=()=>d.redo&&d.redo();if($('#mean'))$('#mean').onclick=e=>{e.target.remove();const b=$('#bub small');if(b)b.hidden=false;$('#pan').querySelectorAll('.op').forEach(x=>x.insertAdjacentHTML('beforeend',`<small>${a[x.dataset.i].ko}</small>`))};
 const o=await new Promise(r=>$('#pan').querySelectorAll('.op').forEach(b=>b.onclick=()=>r(a[b.dataset.i])));alive(d);evt('답',d.i+1,['틀림','아쉬움','맞음'][o.r],o.ko);hush();
 const good=os.find(x=>x.r===2);if(free)SE.ok();else{d.max+=2;d.got+=o.r;if(o.r===2)SE.ok();else if(o.r)SE.put();else SE.bad();if(o.r<2)noteAdd([good])}d.redo=null;
 await speak(o.ja,{pitch:1.15,rate:1.1,who:'me'});alive(d);
 if(o.re){await show(o.re[0],o.re[3]||(o.r===2?'bright':o.r===1?'normal':'hmm'));alive(d);$('#bub').innerHTML=bubHTML(...o.re.slice(0,3),true);speak(o.re[1],{pitch:who(o.re[0]).pitch,rate:who(o.re[0]).rate,lip:1})}
 $('#pan').innerHTML=`<div class="miss"><h3>${o.r===2?'좋아요!':free?'첫날이니까 괜찮아요!':o.r===1?'통하긴 해요':'앗, 실수!'}</h3><ul><li><b>${furi(good.ja)}</b>${good.ko}${o===good?`<br>${furi(o.e)}`:''}</li>${o===good?'':`<li class="mine">내가 고른 말: <span class="jp">${furi(o.ja)}</span><br>${furi(o.e)}</li>`}</ul></div><button class="cta" id="nx">다음</button>`;
 await new Promise(r=>$('#nx').onclick=r);hush();alive(d);return o}

/* ── 장면 1. 출근 ── */
async function s1(d){await narr(d,'16:50','첫 출근길',[['일본에 온 지 한 달.',`하고 싶은 말은 많은데, 입에서는 늘 ${J('「すみません」')}만 나왔어요.`],[{art:POSTER()},'그러다 골목 끝 편의점에서 이 종이를 봤어요.','딱 일주일만이라니, 이상한 종이였어요.'],['그리고 오늘이 그 첫날이에요.','자동문이 열리고, 따뜻한 불빛이 쏟아졌어요.']],'#ff8a3c',.12);SE.door();await scene('17:00','출근');
 await say(d,'tencho','おはようございます！','안녕하세요! (아침 인사)','bright',{cap:'오후 5시, 미나토마트 아르바이트 첫날이에요. 그런데 점장님이 아침 인사를 하네요?',next:'대답하기'});
 await choose(d,'점장님께 뭐라고 답할까요? <small>첫인사라 점수는 없어요.</small>',[{ja:'おはようございます。',ko:'안녕하세요. (아침 인사)',r:2,e:'이 가게는 저녁에도 그날 처음 만나면 이렇게 인사해요. 「お疲{つか}れ様{さま}です」를 쓰는 가게도 많아요.',re:['tencho','うん、いい挨拶{あいさつ}だ！','응, 인사 좋네!']},{ja:'こんばんは。',ko:'안녕하세요. (저녁 인사)',r:1,e:'「こんばんは」도 저녁 인사로 맞는 말이에요. 다만 이 가게에서는 밤에도 「おはようございます」로 인사해요.',re:['tencho','うちはね、夜{よる}でも「おはよう」なんだよ。','우리는 밤에도 「おはよう」야.']},{ja:'お疲{つか}れ様{さま}でした。',ko:'수고하셨습니다.',r:1,e:'「お疲{つか}れ様{さま}でした」는 주로 일이 끝났을 때 해요. 이 가게의 출근 인사는 「おはようございます」예요.',re:['tencho','ははは、まだ始{はじ}まったばかりだよ！','하하, 이제 막 시작했어!','happy']}],true);
 await say(d,'tencho','面接{めんせつ}でも言{い}ったけど、一週間{いっしゅうかん}だけ、頼{たの}むね。','면접 때도 말했지만, 딱 일주일만 부탁할게.','gentle',{cap:'왜 일주일만일까요? 점장님은 웃기만 하고 말해 주지 않았어요.'});
 $('#goods').innerHTML=BADGE;await say(d,'tencho','はい、これ。今日{きょう}から、きみの名札{なふだ}だよ。','자, 이거. 오늘부터 네 이름표야.','gentle',{cap:'이름 옆에 작게 <b class="jp">研修中</b>(연수 중)이라고 적혀 있어요.'});$('#goods').innerHTML='';
 await say(d,'tencho','こちら、リンさん。何{なん}でも聞{き}いてね。','이쪽은 린 씨. 뭐든 물어봐.');
 await say(d,'rin','はじめまして、リンです！困{こま}ったら、こっそり教{おし}えるからね。','처음 뵙겠습니다, 린이에요! 곤란하면 몰래 알려 줄게.','bright');
 await say(d,'rin','ねえ、日本{にほん}には、どうして来{き}たの？','있잖아, 일본에는 왜 왔어?','normal',{next:'대답하기'});
 const w=await tell(d,'나는 왜 일본에 왔을까요?',WHY.map(x=>({ja:x[0],ko:x[1]})));store.set('baito2-why',w);
 await say(d,'rin',...[['じゃあ、ここは最高{さいこう}の教室{きょうしつ}だよ！','그럼 여기가 최고의 교실이야!','bright'],['……わかる。私{わたし}も、そうだったから。','…알 것 같아. 나도 그랬거든.','gentle'],['あはは、正直{しょうじき}！ コンビニは、逃{に}げ場所{ばしょ}にもなるよ。','아하하, 솔직하네! 편의점은 도망쳐 오기에도 좋은 곳이야.','bright']][w]);
 await say(d,'rin','私{わたし}はね、もう二年{にねん}。……すぐ辞{や}めるつもりだったのに。','나는 벌써 2년째야. …금방 그만둘 생각이었는데.','gentle');
 await say(d,'rin','この店{みせ}、変{へん}な人{ひと}ばっかり来{く}るの。……いい意味{いみ}でね！','이 가게, 이상한 사람만 와. …좋은 뜻으로!','bright')}
const WHY=[['日本語{にほんご}で、ちゃんと話{はな}したいんです！','일본어로 제대로 말하고 싶어요!'],['ちがう自分{じぶん}に、なりたいんです。','다른 내가 되고 싶어요.'],['ちょっと、逃{に}げてきました！','사실은 좀, 도망쳐 왔어요!']];

/* ── 장면 2. 진열: 듣고 제자리에 놓기 ── */
const ROW=[['上{うえ}の段{だん}','윗단'],['真{ま}ん中{なか}の段{だん}','가운데 단'],['下{した}の段{だん}','아랫단']];
const SHELF=[[['tea','bread','milk','cancoffee','beer'],[2,0,1]],[['milk','cancoffee','bread','tea','beer'],[0,2,1]],[['bread','beer','tea','milk','cancoffee'],[1,2,0]]];
async function s2(d){await scene('17:30','상품 진열');await say(d,'rin','まずは品出{しなだ}し！私{わたし}の言{い}う場所{ばしょ}に並{なら}べてね。','먼저 상품 진열! 내가 말하는 자리에 놓아 줘.','bright',{next:'진열 시작'});
 const [P,R3]=SHELF[R(SHELF.length)].map(a=>[...a]),J=k=>GOOD[k][0],K=k=>GOOD[k][1],eun=w=>(w.charCodeAt(w.length-1)-44032)%28?'은':'는',wa=w=>(w.charCodeAt(w.length-1)-44032)%28?'과':'와';
 const at={},want={},[a,b,c,e,f]=P,row=(k,r)=>({k,r,ja:`${J(k)}は、${ROW[r][0]}に。`,ko:`${K(k)}${eun(K(k))} ${ROW[r][1]}에.`});
 const jobs=[row(a,R3[0]),row(b,R3[1]),row(c,R3[2]),{k:e,r:R3[0],ja:`${J(e)}は、${J(a)}の隣{となり}に。`,ko:`${K(e)}${eun(K(e))} ${K(a)} 옆에.`},{swap:[b,c],ja:`あっ、ごめん！${J(b)}と${J(c)}、逆{ぎゃく}だった！`,ko:`앗, 미안! ${K(b)}${wa(K(b))} ${K(c)}, 반대였어!`},{k:f,r:R3[1],ja:`最後{さいご}に、${J(f)}を${J(c)}の隣{となり}に。`,ko:`마지막으로 ${K(f)}${(K(f).charCodeAt(K(f).length-1)-44032)%28?'을':'를'} ${K(c)} 옆에.`}];
 let sel=null,j=0,bad=0,lock=false,done,hl=0,wr=0,hints=0,idle=0;const guide=!doneAny(1);const fin=new Promise(r=>done=r),V=()=>({who:'rin',pitch:CAST.rin.pitch,rate:mode==='real'?1.15:1});
 await veil('17:30','상품 진열','듣고, 제자리에 놓기',1);
 app.innerHTML=hudHTML('17:30',10,'상품 진열',`<div class="pts" id="sc">0/6</div><small>진열</small>`)+`<div class="shelf"><div class="boss rinsay">${facePic('rin')}<div id="rs1"></div></div><div class="rows">${ROW.map((x,i)=>`<button class="srow" data-r="${i}" aria-label="${x[1]}">${mode==='easy'?`<em>${furi(x[0])}<small>${x[1]}</small></em>`:''}<span></span></button>`).join('')}</div></div><div class="pan"><div class="say"><span id="tip">상품을 누르고, 놓을 단을 누르세요.</span></div><div class="crate" id="crate"></div><div class="mini"><button id="re">다시 듣기</button><button id="hi">힌트 보기</button></div></div>`;bindPause();scrollTo(0,0);G={story:1};
 const pic=k=>`<button class="sg${sel===k?' on':''}" data-k="${k}" aria-label="${K(k)}"><img src="stage/${k}.webp" alt="" style="height:${k==='bread'?74:92}%"></button>`;
 const draw=()=>{app.querySelectorAll('.srow').forEach((e,i)=>{e.querySelector('span').innerHTML=Object.keys(at).filter(k=>at[k]===i).map(k=>pic(k).replace(/button/g,'i')).join('')});$('#crate').innerHTML=P.filter(k=>at[k]==null).map(pic).join('')||'<small>다 꺼냈어요!</small>';$('#sc').textContent=j+'/6';
  app.querySelectorAll('.sg').forEach(b=>b.onclick=ev=>{if(lock||PAUSED)return;const k=b.dataset.k;if(at[k]!=null&&(sel||!(jobs[j]&&jobs[j].swap)))return;ev.stopPropagation();sel=sel===k?null:k;SE.put();draw()});mark()};
 const tell=(ja,ko)=>{const real=mode==='real'&&!noVoice;$('#rs1').innerHTML=real?`<div class="ear on">${'<i></i>'.repeat(9)}</div>`:two(ja,ko);hush();speak(ja,V()).then(ok=>ok&&ear(false))};d.redo=()=>tell(jobs[j].ja,jobs[j].ko);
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
  if(k!==q.k)return no(`それは${J(k)}だよ！`,`그건 ${K(k)}${(K(k).charCodeAt(K(k).length-1)-44032)%28?'이야':'야'}!`);if(r!==q.r)return no('そこじゃないよ〜！','거기 아니야~!');at[k]=r;ok()});
 step();await fin;clearTimeout(idle);alive(d);d.max+=4;d.got+=Math.max(0,4-bad);hush();await scene('18:00','한가한 시간');
 await say(d,'rin',bad||hints?'うん、いい感{かん}じ！最初{さいしょ}はみんなこうだよ。':'すごい、一回{いっかい}で全部{ぜんぶ}！',(bad||hints?'응, 좋아! 처음엔 다 이래.':'대단해, 한 번에 전부!'),bad||hints?'bright':'happy');$('#goods').innerHTML=PHOTO;
 await say(d,'rin','ねえ、レジの上{うえ}、見{み}て。十五年前{じゅうごねんまえ}の写真{しゃしん}。','있잖아, 계산대 위 좀 봐. 15년 전 사진이야.','bright',{cap:'빛바랜 사진이 작은 액자에 들어 있어요.'});
 await say(d,'rin','店長{てんちょう}、髪{かみ}が真{ま}っ黒{くろ}！別人{べつじん}みたいでしょ。','점장님 머리가 새까매! 딴사람 같지?','happy');
 await say(d,'rin','となりの子{こ}は……だれだろう。聞{き}いても、教{おし}えてくれないんだよね。','옆에 있는 애는… 누굴까. 물어봐도 안 알려 주더라.','hmm',{cap:'허리를 꼿꼿이 편 앳된 알바생이에요. 얼굴은 바래서 잘 보이지 않아요.'})}

/* ── 장면 3. 길 안내 ── */
async function s3(d){await scene('18:30','한가한 시간');SE.door();
 await say(d,'sato','すみません、電池{でんち}ってどこにありますか？','저기요, 건전지 어디 있어요?','normal',{cap:'대학생 손님이 두리번거리며 다가왔어요. 건전지는 안쪽 선반에 있어요.',next:'대답하기'});
 await choose(d,'어떻게 안내할까요?',[{ja:'ご案内{あんない}します。こちらでございます。',ko:'안내해 드릴게요. 이쪽입니다.',r:2,e:'직접 데려다주는 가장 친절한 안내예요.',re:['sato','あ、ありがとうございます！','아, 감사합니다!']},{ja:'あっちです。',ko:'저쪽이요.',r:1,e:'뜻은 통하지만 손님에게는 조금 퉁명스러워요.',re:['sato','あ、あっち……ですか。','아, 저, 저쪽이요…?']},{ja:'電池{でんち}は扱{あつか}っておりません。',ko:'건전지는 취급하지 않습니다.',r:0,e:'있는 상품을 없다고 했어요. 모를 때는 「確認{かくにん}いたします」(확인해 드릴게요)라고 하면 돼요.',re:['sato','え、そこに見{み}えてますけど……','어, 저기 보이는데요…']}]);
 await say(d,'sato','あ、やっぱり……電球{でんきゅう}にします。','아, 생각해 보니… 전구로 할게요.','hmm');
 await say(d,'rin','あの子{こ}、よく気{き}が変{か}わるんだよね。「やっぱり」に気{き}をつけて！','저 애, 마음이 자주 바뀌어. 「やっぱり」(아, 그냥…)가 나오면 조심해!','bright')}

/* ── 장면 4. 저녁 러시 ── */
async function s4(d){if(!d.rs){await scene('18:55','곧 저녁 러시','#ff8a3c',.1); // 러시 도중에 돌아왔으면 앞 이야기는 건너뛴다
 await say(d,'tencho','昔{むかし}からね、この時間{じかん}が一番{いちばん}好{す}きなんだ。','옛날부터 난 이 시간이 제일 좋더라.','gentle',{cap:'점장님은 유리문 너머, 역에서 나오는 사람들을 보고 있었어요.'});
 await say(d,'tencho','みんな、「ただいま」って顔{かお}で入{はい}ってくるから。','다들 "다녀왔습니다" 하는 얼굴로 들어오거든.','gentle');
 await say(d,'tencho','そろそろ混{こ}む時間{じかん}だ。レジ、頼{たの}んだよ！','슬슬 붐빌 시간이야. 계산대 부탁해!');
 await say(d,'rin','聞{き}いて、動{うご}く。それだけ！','듣고, 움직인다. 그게 다야!','bright',{next:'러시 시작'})}
 await veil('19:00','저녁 러시','듣고, 챙기고, 건네기',1);noVoice=mute();SE.door();const g=await new Promise(r=>{d.onRush=r;d.mids=mids(1);start(null)});d.onRush=null;alive(d);const q=g.n?(g.perf+(g.near||0)*.5)/g.n:0; // 하나만 틀린 손님은 절반
 d.rush={n:g.n,perf:g.perf,pts:g.pts,maxc:g.maxc};d.max+=10;d.got+=Math.round(q*10);
 await scene('20:05','러시 끝','#1b2a5a',.16);
 $('#bub').innerHTML='';await say(d,'rin',q>=.8?'完璧{かんぺき}！本当{ほんとう}に初日{しょにち}？':q>=.5?'ふう、乗{の}り切{き}ったね！':'お疲{つか}れ！すごい行列{ぎょうれつ}だったね。',q>=.8?'완벽해! 진짜 첫날 맞아?':q>=.5?'휴, 잘 버텼다!':'수고했어! 줄이 엄청났지.',q>=.8?'happy':'bright',{cap:`<b>${g.n}명</b> 중 <b>${g.perf}명</b> 완벽 · 최고 <b>${g.maxc}연속</b> · ${g.pts.toLocaleString()}점`});
 await say(d,'rin','はい、お水{みず}。……声{こえ}、だんだん大{おお}きくなってたよ。','자, 물. …목소리가 점점 커지더라.','gentle');
 await say(d,'tencho','どう？「ただいま」の顔{かお}、見{み}えた？','어때? "다녀왔습니다" 하는 얼굴, 보였어?','bright',{next:'대답하기'});
 await say(d,'tencho',...[['うん。それが見{み}えたら、もう立派{りっぱ}な店員{てんいん}だ。','응. 그게 보였으면 벌써 훌륭한 점원이야.','happy'],['はは、それでいいんだ。そのうち、見{み}えてくるよ。','하하, 괜찮아. 곧 보이기 시작할 거야.','gentle'],['ははは！それも、正解{せいかい}だ！','하하하! 그것도 정답이네!','happy']][await tell(d,'손님들의 얼굴은 어땠나요?',[{ja:'はい、見{み}えました。',ko:'네, 보였어요.'},{ja:'忙{いそが}しくて、見{み}えませんでした。',ko:'바빠서 못 봤어요.'},{ja:'みんな、お腹{なか}が空{す}いた顔{かお}でした。',ko:'다들 배고픈 얼굴이었어요.'}])]);
 await gone();await scene('20:30','남아 있던 손님','#1b2a5a',.2);await mid(1,'miya')}

/* ── 장면 5. 잃어버린 물건 ── */
const LETTER='<svg class="letter" viewBox="0 0 90 62" aria-hidden="true"><path d="M4 6 L84 2 L87 54 L8 60 Z" fill="#fffdf4" stroke="#17302b" stroke-width="2.6" stroke-linejoin="round"/><g fill="#e2574c" font-family="var(--jp)" font-weight="800" font-size="12.5" transform="rotate(-3 45 30)"><text x="13" y="27">パパ、</text><text x="13" y="46" fill="#2f77b8">がんばって</text></g><path d="M66 13 q4 -6 8 0 q4 5 -8 13 q-12 -8 -8 -13 q4 -6 8 0" fill="#ffb3ba"/></svg>';
// 편지 뒷면. 아들이 만들어 준 답장 칸. ans 가 있으면 그 말이 천천히 써진다
const REPLY=['ありがとう','パパも、がんばるよ','にちようび、あそぼう'];
const LETTERB=ans=>`<svg class="letter wide" viewBox="0 0 120 66" aria-hidden="true"><path d="M4 4 L115 6 L113 62 L6 60 Z" fill="#fffdf4" stroke="#17302b" stroke-width="2.600" stroke-linejoin="round"/><text x="12" y="20" font-family="var(--jp)" font-weight="800" font-size="10.500" fill="#e2574c" transform="rotate(-2 30 20)">おへんじ</text><path d="M12 28 H106 V53 H12 Z" fill="none" stroke="#8fb7d6" stroke-width="1.800" stroke-dasharray="4 3"/>${ans?`<g><clipPath id="wr"><rect x="12" y="28" width="94" height="26"><animate attributeName="width" from="0" to="94" dur="2.4s" fill="freeze"/></rect></clipPath><text x="59" y="44.500" text-anchor="middle" clip-path="url(#wr)" font-family="var(--jp)" font-weight="700" font-size="9.500" fill="#1d3f7a">${ans}</text></g>`:''}</svg>`;
// 2일차: 아직 열지 않은 새 편지. 3일차: 열어 본 편지
const LETTERC='<svg class="letter" viewBox="0 0 90 62" aria-hidden="true"><path d="M8 8 L82 5 L84 55 L10 57 Z" fill="#fffdf4" stroke="#17302b" stroke-width="2.600" stroke-linejoin="round"/><path d="M8 8 L46 34 L82 5" fill="none" stroke="#17302b" stroke-width="2.200" stroke-linejoin="round"/><circle cx="46" cy="32" r="6" fill="#ffb3ba" stroke="#17302b" stroke-width="2"/><text x="46" y="50" text-anchor="middle" font-family="var(--jp)" font-weight="800" font-size="10" fill="#2f77b8">パパへ</text></svg>';
const LETTERD='<svg class="letter wide" viewBox="0 0 132 72" aria-hidden="true"><path d="M4 6 L126 3 L129 66 L7 69 Z" fill="#fffdf4" stroke="#17302b" stroke-width="2.600" stroke-linejoin="round"/><g font-family="var(--jp)" font-weight="800" font-size="11"><text x="13" y="24" fill="#2f8a4e">すいようび、</text><text x="13" y="40" fill="#e2574c">はっぴょうかい。</text><text x="13" y="57" fill="#2f77b8">パパ、きてね。</text></g><path d="M112 40v16" stroke="#8a5226" stroke-width="4" stroke-linecap="round"/><circle cx="112" cy="33" r="10" fill="#7cc576"/></svg>';
async function s5(d){await scene('21:00','조용해진 가게','#1b2a5a',.24);$('#goods').innerHTML=LETTER;
 await say(d,'rin','あれ？これ、誰{だれ}の忘{わす}れ物{もの}かな。','어? 이거, 누가 두고 간 걸까.','hmm',{cap:'계산대에 아이가 쓴 편지가 남아 있어요.'});
 const HINT=[['眼鏡{めがね}をかけた人{ひと}だったと思{おも}う。','안경 쓴 사람이었던 것 같아.'],['すごく急{いそ}いでた人{ひと}だよ。','엄청 급해 보이던 사람이야.'],['ネクタイもしてたかな。','넥타이도 매고 있었나.']];let miss=0;
 for(;;){const [ja,ko]=HINT[Math.min(miss,2)];await say(d,'rin',ja,ko,'normal',{stay:1});
  $('#pan').innerHTML=`<p class="ask">누구의 편지일까요?</p><div class="faces">${['tanaka','yamada','suzuki','sato'].sort(()=>Math.random()-.5).map(k=>`<button data-k="${k}" aria-label="${WHO[k].n}">${facePic(k)}<small>${WHO[k].n}</small></button>`).join('')}</div><div class="mini"><button id="re">다시 듣기</button>${mode==='easy'?'':'<button id="mean">뜻 보기</button>'}</div>`;
  $('#re').onclick=()=>d.redo();if($('#mean'))$('#mean').onclick=e=>{$('#bub small').hidden=false;e.target.remove()};
  const k=await new Promise(r=>app.querySelectorAll('.faces button').forEach(b=>b.onclick=()=>r(b.dataset.k)));alive(d);if(k==='tanaka')break;miss++;SE.bad();noteAdd([L(ja,ko)]);
  await say(d,'rin','うーん、違{ちが}う気{き}がする。','음, 아닌 것 같아.','hmm')}
 SE.ok();d.max+=2;d.got+=miss?1:2;await say(d,'rin','それだ！あのサラリーマンの人{ひと}！','그거다! 그 회사원분!','bright');SE.door();await gone();
 await say(d,'tanaka','す、すみません！子{こ}どもが書{か}いた手紙{てがみ}、届{とど}いてませんか？','죄, 죄송해요! 아이가 쓴 편지, 들어온 거 없나요?','worry',{cap:'다나카 씨가 숨을 헐떡이며 뛰어 들어왔어요.',next:'대답하기'});
 await choose(d,'편지를 건네며 뭐라고 할까요?',[{ja:'こちらのお手紙{てがみ}でしょうか？',ko:'이 편지가 맞나요?',r:2,e:'맞는지 확인하며 건네는 정중한 말이에요.',re:['tanaka','それです！ああ、よかった……！','그거예요! 아, 다행이다…!','happy']},{ja:'はい、どうぞ。',ko:'네, 여기요.',r:1,e:'건네는 말로는 자연스러워요. 잃어버린 물건은 맞는지 한번 확인하고 건네면 더 좋아요.',re:['tanaka','あ、これです！ありがとうございます！','아, 이거예요! 감사합니다!','happy']},{ja:'温{あたた}めますか？',ko:'데워 드릴까요?',r:0,e:'입에 붙어 버린 말이 나왔네요. 러시가 힘들긴 했나 봐요.',re:['tanaka','て、手紙{てがみ}は温{あたた}めないでください……！','펴, 편지는 데우지 마세요…!','worry']}]);
 $('#goods').innerHTML='';
 await say(d,'tanaka','さっきは急{いそ}がせて、すみません。……今日{きょう}が初日{しょにち}？そうは見{み}えませんでしたよ。','아까는 재촉해서 미안해요. …오늘이 첫날이라고요? 그렇게 안 보였어요.','gentle');
 await say(d,'tanaka','息子{むすこ}が書{か}いてくれたんです。毎日{まいにち}、お弁当{べんとう}を食{た}べながら読{よ}んでて。','아들이 써 준 거예요. 매일 도시락을 먹으면서 읽거든요.','gentle');
 $('#goods').innerHTML=LETTERB();
 await say(d,'tanaka','裏{うら}に、返事{へんじ}を書{か}くところがあるんです。','뒤에 답장 쓰는 칸이 있어요.','gentle',{cap:'편지 뒷면에 삐뚤빼뚤한 글씨로 <b class="jp">おへんじ</b>(답장)라고 적혀 있었어요. 그 아래는 비어 있었어요.'});
 await say(d,'tanaka','もう二週間{にしゅうかん}、書{か}けてなくて。','벌써 2주째, 못 쓰고 있어요.','hmm');
 await say(d,'tanaka','書{か}こうとすると、「ごめんね」しか出{で}てこなくて。','쓰려고 하면 "미안해"밖에 안 나와서요.','hmm');$('#goods').innerHTML='';
 await say(d,'tanaka','帰{かえ}ると、いつも寝{ね}てるんです。あと五分{ごふん}早{はや}ければって、毎日{まいにち}思{おも}います。','집에 가면 늘 자고 있어요. 5분만 빨랐으면, 하고 매일 생각해요.','gentle',{cap:'그래서 다나카 씨는 늘 뛰어 들어왔던 거예요.',next:'한마디 건네기'});
 const rp=await tell(d,'"미안해" 대신, 뭐라고 쓰면 좋을까요?',[{ja:'「ありがとう」は、どうですか？',ko:'"고마워"는 어때요?'},{ja:'「パパもがんばるよ」は、どうですか？',ko:'"아빠도 힘낼게"는 어때요?'},{ja:'「日曜日{にちようび}、あそぼう」は、どうですか？',ko:'"일요일에 놀자"는 어때요?'}]);store.set('baito2-tanaka',rp);
 await say(d,'tanaka',...[['……そうか。まだ、言{い}ってなかったな。','…그러네. 아직 말한 적이 없네.','gentle'],['はは、いいですね。約束{やくそく}みたいで。','하하, 좋네요. 약속 같아서.','bright'],['……日曜日{にちようび}。うん、日曜日{にちようび}なら。','…일요일. 응, 일요일이라면.','bright']][rp]);
 $('#goods').innerHTML=LETTERB(REPLY[rp]);
 await say(d,'tanaka','今日{きょう}は、五分{ごふん}早{はや}く帰{かえ}れそうです。','오늘은 5분 일찍 갈 수 있을 것 같아요.','happy',{cap:'계산대 볼펜으로, 다나카 씨는 아주 천천히 답장을 썼어요.'});$('#goods').innerHTML='';SE.door();await gone();
 await say(d,'rin','「がんばって」か。……あの字{じ}、反則{はんそく}だよね。','"힘내"라니. …그 글씨는 반칙이지.','gentle',{cap:'다나카 씨는 또 뛰어 나갔어요. 그런데 이번에는, 웃고 있었어요.'});
 await say(d,'rin','……間{ま}に合{あ}うといいね。','…늦지 않았으면 좋겠다.','gentle')}

/* ── 장면 6. 퇴근 ── */
const EVAL=[[.88,'初日{しょにち}とは思{おも}えないね！','첫날이라고는 안 믿기네!',50],[.72,'いい感{かん}じだよ。この調子{ちょうし}で！','좋아, 이대로 쭉!',30],[.55,'初日{しょにち}にしては上出来{じょうでき}。','첫날치고는 잘했어.',20],[.35,'明日{あした}も、焦{あせ}らずにね。','내일도 서두르지 말고 해.',10],[-1,'大丈夫{だいじょうぶ}、最初{さいしょ}はみんなそうだよ。','괜찮아, 처음엔 다 그래.',0]];
const grade=d=>{const E=DAYS[d.n].ev,q=d.max?d.got/d.max:0,i=E.findIndex(x=>q>=x[0]);return{star:5-i,ja:E[i][1],ko:E[i][2],raise:E[i][3]}};
async function s6(d){await scene('22:00','퇴근','#101c44',.32);
 await say(d,'tencho','お疲{つか}れ様{さま}。今日{きょう}はもう上{あ}がっていいよ。','수고했어. 오늘은 이제 퇴근해도 돼.');
 await choose(d,'뭐라고 하고 나갈까요?',[{ja:'お先{さき}に失礼{しつれい}します。',ko:'먼저 실례하겠습니다.',r:2,e:'남은 사람보다 먼저 갈 때 하는 퇴근 인사예요.',re:['tencho','お疲{つか}れ様{さま}！','수고했어!','gentle']},{ja:'お疲{つか}れ様{さま}でした。',ko:'수고하셨습니다.',r:2,e:'이것도 자연스러운 퇴근 인사예요. 남은 사람보다 먼저 간다는 뜻까지 전할 때는 「お先{さき}に失礼{しつれい}します」라고 해요.',re:['tencho','うん、お疲{つか}れ様{さま}！','응, 수고했어!']},{ja:'お先{さき}にどうぞ。',ko:'먼저 하세요.',r:0,e:'점장님에게 먼저 가라고 양보하는 말이 됐어요.',re:['tencho','え、私{わたし}が先{さき}に帰{かえ}るの？','어, 내가 먼저 가라고?']}]);
 const g=grade(d);SE.ok();await say(d,'tencho',g.ja,g.ko,g.star>3?'happy':g.star>1?'bright':'gentle',{cap:`오늘의 평가 ${'★'.repeat(g.star)}${'☆'.repeat(5-g.star)}${g.raise?` · 시급 +${g.raise}엔`:''}`});
 await say(d,'tencho','あの看板{かんばん}ね、ときどき消{き}えるんだ。','저 간판 말이야, 가끔 꺼져.','hmm',{cap:'나가려는데, 점장님이 문밖의 간판을 올려다봤어요.'});
 await say(d,'tencho','……あと少{すこ}しだけ、がんばってもらわないとね。','…조금만 더 버텨 줘야 할 텐데.','gentle',{cap:'간판 이야기인 줄 알았어요. 그때는요.'})}
// 하루의 끝: 일본에 온 이유에 따라 혼잣말이 달라진다
const WHYN=[['제대로 말하고 싶다고 했었죠.','오늘은 조금, 제대로 말한 것 같아요.'],['다른 내가 되고 싶다고 했었죠.','유리문에 비친 얼굴은 그대로인데, 목소리는 조금 커졌어요.'],['도망치듯 왔다고 했었죠.','그런데 오늘은, 도망치고 싶다는 생각이 한 번도 안 들었어요.']];

