// 3일차: 이번엔 내가 말하기. 계산대에 놓인 상품을 보고 꼭 필요한 말을 직접 만든다 → 대답을 듣고 움직인다 → 합계를 말한다
// 정답은 상품과 상황으로만 정해진다. 직원의 말은 누구에게나 정중한 です・ます
const THING={bento:['お弁当{べんとう}、','도시락','heat'],chicken:['唐揚{からあ}げ、','가라아게',''],chop:['お箸{はし}、','젓가락','give'],spoon:['スプーン、','숟가락','give'],straw:['ストロー、','빨대','give'],bag:['レジ袋{ぶくろ}は、','봉투','use'],ice:['アイス、','아이스크림',''],tea:['お茶{ちゃ}、','차',''],milk:['牛乳{ぎゅうにゅう}、','우유',''],mikan:['みかん、','귤',''],cupnoodle:['カップ麺{めん}、','컵라면',''],bread:['パン、','빵','']},
 VERB={heat:['温{あたた}めますか？','데울까요?'],give:['お付{つ}けしますか？','함께 넣어 드릴까요?'],use:['ご利用{りよう}ですか？','필요하세요?']},
 YEN={bento:480,chicken:230,tea:150,ice:150,milk:140,cupnoodle:210,mikan:120,bread:140},
 ASKWHY={bento:'도시락은 데울지 물어봐요.',chop:'젓가락으로 먹는 상품이 있어요.',spoon:'숟가락으로 먹는 상품이 있어요.',straw:'종이팩 우유에는 빨대가 필요해요.',bag:'상품이 세 개예요. 봉투(10엔)가 필요한지 물어봐요.'},
 HUN=['','百{ひゃく}','二百{にひゃく}','三百{さんびゃく}','四百{よんひゃく}','五百{ごひゃく}','六百{ろっぴゃく}','七百{ななひゃく}','八百{はっぴゃく}'],TEN=['','十{じゅう}','二十{にじゅう}','三十{さんじゅう}','四十{よんじゅう}','五十{ごじゅう}','六十{ろくじゅう}','七十{ななじゅう}','八十{はちじゅう}','九十{きゅうじゅう}'],
 BAGYEN=10,sumOf=(g,n)=>g.reduce((a,k)=>a+YEN[k],0)+(n&&n.bag?BAGYEN:0), // 봉투를 받으면 봉투값도 더한다
 priceJa=n=>`${HUN[n/100|0]}${TEN[n%100/10]}円{えん}です。`,
 // 손님: 상품, 필요한 말과 대답(1 네 / 0 괜찮아요)
 DECK={t1:['emma',['bento'],{bento:1,chop:1}],t2:['leo',['ice'],{spoon:1}],a:['emma',['bento','tea'],{bento:1,chop:0}],b:['leo',['cupnoodle','bento'],{bento:1,chop:1}],c:['miyamoto',['bento','milk'],{bento:0,chop:1,straw:1}],
  d:['leo',['chicken','tea','mikan'],{chop:1,bag:1}],e:['emma',['ice','milk'],{spoon:1,straw:0}],f:['emma',['cupnoodle','mikan','milk'],{chop:1,straw:1,bag:0}],g:['miyamoto',['ice','tea','mikan'],{spoon:1,bag:1}],h:['miyamoto',['bento','chicken'],{bento:1,chop:1}]},
 HEY={emma:['これ、おねがいします！','이거 부탁해요!','これと、これと、これ！','이거랑, 이거랑, 이거!'],leo:['これ、おねがいします！','이거 부탁해요!','これと、これと、これ！','이거랑, 이거랑, 이거!'],miyamoto:['こちらを、お願{ねが}いします。','이걸로 부탁드려요.','こちらを、お願{ねが}いします。','이걸로 부탁드려요.']},
 YES={emma:['はい、おねがいします！','네, 부탁해요!'],leo:['はい、おねがいします！','네, 부탁해요!'],miyamoto:['はい、お願{ねが}いします。','네, 부탁드려요.']},NO={emma:['いいえ、だいじょうぶです！','아니요, 괜찮아요! (필요 없어요)'],leo:['いいえ、だいじょうぶです！','아니요, 괜찮아요! (필요 없어요)'],miyamoto:['いえ、結構{けっこう}です。','아뇨, 괜찮습니다. (필요 없어요)']},
 PAY={emma:['オッケー！ お金{かね}、あります！','오케이! 돈 있어요!'],leo:['オッケー！ お金{かね}、あります！','오케이! 돈 있어요!'],miyamoto:['はい。……とても、いいですね。','네. …아주 좋네요.']},
 ACT={heat:['데우기','그대로 드리기'],give:['넣어 드리기','넣지 않기'],use:['봉투에 담기 (+10엔)','그대로 드리기']},ICON3={bento:'heat',chop:'chop',spoon:'spoon',straw:'straw',bag:'bag'},
 // 모두에게 한 번에 알리는 말: 전할 내용이 정해져 있고, 맞는 조각은 줄마다 하나뿐이다
 TELL={line:{who:'emma',hey:['どこに、ならびますか？','어디에 줄 서요?'],tip:'엠마와 레오, 다른 손님까지 <b>모두에게</b> 말해요.',q:'계산대 앞에 한 줄로 서 달라고 하기',s:[[['こちらに一列{いちれつ}に、','이쪽에 한 줄로',1],['お弁当{べんとう}、','도시락',0],['レジ袋{ぶくろ}、','봉투',0]],[['お並{なら}びくださいませ。','줄 서 주십시오.',1],['温{あたた}めますか？','데울까요?',0],['ご利用{りよう}ですか？','필요하세요?',0]]],ok:['はーい、ならびます！','네~, 줄 설게요!']},
  cash:{who:'leo',lead:['申{もう}し訳{わけ}ございません。','죄송합니다.'],hey:['おかいけい、おねがいします！','계산 부탁해요!'],tip:'엠마와 레오, 다른 손님까지 <b>모두에게</b> 말해요.',q:'카드 단말기 고장! 현금만 된다고 하기',s:[[['カードは','카드는',1],['レジ袋{ぶくろ}は','봉투는',0],['お箸{はし}は','젓가락은',0]],[['ご利用{りよう}いただけません。','이용하실 수 없습니다.',1],['ご利用{りよう}いただけます。','이용하실 수 있습니다.',0],['お付{つ}けしますか？','넣어 드릴까요?',0]],[['現金{げんきん}のみです。','현금만 됩니다.',1],['カードのみです。','카드만 됩니다.',0],['無料{むりょう}です。','무료입니다.',0]]],ok:['オッケー！ お金{かね}、あります！','오케이! 돈 있어요!']}};

/* o: {list:[손님 키 또는 'line','cash'], calm, tut, group} */
function talkShift(d,o){return new Promise(done=>{BGM.play(o.dark?null:o.calm?'story':'rush');const list=[...o.list],N=list.length;
 const g=G={t:0,pts:0,combo:0,n:0,perf:0,sum:0,hint:o.hint??3,c:null,busy:true};
 app.innerHTML=hudHTML(o.ck||'18:00',o.pct??20,o.label||'관광객 응대','<div class="pts" id="pt">0</div><small>점수</small>')+stageHTML(o.tint||'#ff8a3c',o.op??.06)+'<div class="pan" id="pan"></div>';bindPause();scrollTo(0,0);const st=$('#st');st.classList.remove('tall');st.classList.add('short','talk');if(o.dark)st.classList.add(o.dark);st.querySelectorAll('svg').forEach(e=>(e.getAttribute('viewBox')||'').startsWith('0 -46')&&e.setAttribute('viewBox','0 0 400 286'));
 let last=performance.now();g.iv=setInterval(()=>{if(G!==g)return clearInterval(g.iv);const n=performance.now(),dt=Math.min(.25,(n-last)/1000);last=n;if(!g.pause&&!g.mid)tk(dt)},100);
 const live=c=>G===g&&g.c===c,tip=t=>{const e=$('#tip');if(e)e.innerHTML=t},hear=()=>mode==='easy'||g.c.mean;
 const say2=(id,ja,ko,force)=>{$('#bub').innerHTML=`<div class="bub${force?' react':''}"><p>${jp(ja)}${mode==='easy'||force?`<small>${ko}</small>`:''}</p><div class="who">${who(id).n} · ${who(id).tag}</div></div>`;return speak(ja,{pitch:who(id).pitch,rate:who(id).rate,lip:1})};
 const mebub=t=>{const e=document.createElement('div');e.className='mebub jp';e.innerHTML=jp(t);$('#st').append(e);return e};
 const goods=c=>{const xs=c.goods.length>2?[39,52,65]:c.goods.length>1?[42,57]:[49];$('#goods').innerHTML=c.goods.map((k,i)=>`<span class="good g3${c.hot===k?' hot':''}" style="--x:${xs[i]}%;width:${GOOD[k][2]/4.3}%;bottom:8.600%;animation-delay:${i*.08}s"><img src="${SRC('stage/'+k)}" alt="${GOOD[k][1]}">${c.hot&&c.hot===k?STEAM:''}</span>`).join('')+(c.got.length?`<div class="got3">${c.got.map(k=>`<i>${icon(k)}</i>`).join('')}</div>`:'')};
 // 지금 줄에 놓을 조각
 const rows=c=>{if(c.tell){const n=mode!=='easy'&&innerHeight>=(c.tell.lead?880:800)?3:2;return c.tell.s.map(r=>[...r].slice(0,n).sort(()=>Math.random()-.5))}
  if(c.step==='sum'){const h=c.sum/100|0,t=c.sum%100/10,near=(v,lo,hi)=>{const p=[v];for(const q of[v+1,v-1,v+2,v-2])if(q>=lo&&q<=hi&&p.length<3)p.push(q);return p.sort((a,b)=>a-b)};return[near(h,1,8).map(x=>[HUN[x],String(x*100),x===h?1:0]),near(t,1,9).map(x=>[TEN[x],String(x*10),x===t?1:0])]}
  const left=c.need.filter(k=>!c.said.includes(k)),pool=['bento','chop','spoon','straw','bag',...c.goods].filter(k=>k!=='chicken').filter((k,i,a)=>a.indexOf(k)===i&&!c.said.includes(k)&&!left.includes(k)&&!(k==='bento'&&!c.goods.includes(k))&&!(k==='bag')&&!(k==='spoon'&&(c.goods.includes('bento')||c.goods.includes('cupnoodle')))&&!(k==='straw'&&c.goods.includes('tea'))).sort(()=>Math.random()-.5);
  const th=[...left,...pool].slice(0,4).sort(()=>Math.random()-.5);return[th.map(k=>[THING[k][0],THING[k][1],k]),['heat','give','use'].map(v=>[VERB[v][0],VERB[v][1],v])]};
 const ui=()=>{const c=g.c;c.s=rows(c);c.sel=c.s.map(()=>null);c.res=c.s.map(()=>null);const q=c.tell?c.tell.q:c.step==='sum'?'합계 금액 말하기':'상품을 보고, 필요한 말 하기';
  $('#pan').innerHTML=`<div class="say"><span id="tip"></span></div><div class="cards"><p class="goal"><small>${c.tell?'전할 말':'할 일'}</small>${q}${c.tell||c.step==='sum'?'':`<span class="need">${c.need.map(k=>`<i${c.said.includes(k)?' class="on"':''}></i>`).join('')}</span>`}</p>${c.tell&&c.tell.lead?`<p class="lead5"><span class="jp">${jp(c.tell.lead[0])}</span>${mode==='easy'?`<small>${c.tell.lead[1]}</small>`:''}</p>`:''}${c.s.map((s,a)=>`<div class="prow${c.step==='sum'?' num':!c.tell&&!a?' things':''}">${s.map((x,b)=>`<button class="pc" data-a="${a}" data-b="${b}">${!c.tell&&c.step!=='sum'&&!a&&mode!=='real'?(GOOD[x[2]]?`<img src="${SRC('stage/'+x[2])}" alt="">`:icon(ICON3[x[2]])):''}<span class="jp">${jp(x[0].replace(/は?、$/,''))}</span>${mode==='easy'||c.mean?`<small>${x[1]}</small>`:''}<i></i></button>`).join('')}</div>`).join('')}${c.step==='sum'?`<p class="tail jp">${jp('円{えん}です。')}</p>`:''}</div>
  <div class="acts"><button id="ges"></button><button class="go" id="give">${two('言{い}う','이렇게 말하기')}</button></div>${mode==='easy'?'':'<div class="mini"><button id="mean">뜻 보기</button></div>'}`;
  $('#pan').querySelectorAll('.pc').forEach(b=>b.onclick=()=>{if(c.done||g.busy)return;const a=+b.dataset.a;c.sel[a]=+b.dataset.b;c.res[a]=null;SE.put();paint()});
  $('#ges').onclick=()=>{if(c.done||g.busy||!g.hint)return;g.hint--;SE.put();c.hinted=1;const k=c.need&&c.need.find(k=>!c.said.includes(k));tip(c.tell?`<b>${c.tell.s.map(r=>r.find(x=>x[2])[1]).join(' ')}</b>라는 뜻이 되게 골라요.`:c.step==='sum'?`계산대에 <b>${c.sum}엔</b>이라고 나와 있어요.`:`린 선배가 눈짓했어요. <b>${ASKWHY[k]}</b>`);paint()};
  $('#give').onclick=go;if($('#mean'))$('#mean').onclick=()=>{c.mean=1;$('#pan').querySelectorAll('.pc').forEach(b=>{if(!b.querySelector('small'))b.querySelector('.jp').insertAdjacentHTML('afterend',`<small>${c.s[+b.dataset.a][+b.dataset.b][1]}</small>`)});$('#mean').remove()};paint()};
 const paint=()=>{const c=g.c;$('#pan').querySelectorAll('.pc').forEach(b=>{const a=+b.dataset.a,on=c.sel[a]===+b.dataset.b,r=on?c.res[a]:null;b.className='pc'+(on?' on':'')+(r!=null?' r'+(r?2:0):'');b.querySelector('i').textContent=r!=null?(r?'○':'✕'):''});
  const h=$('#ges');if(!h)return;h.innerHTML=`<b>린 선배에게 눈짓</b><small>힌트 · ${g.hint}번 남음</small>`;h.disabled=g.busy||c.done||!g.hint;$('#give').disabled=g.busy||c.done||c.sel.some(x=>x==null);
  if(o.tut&&!c.done&&!g.busy&&!c.hinted&&!c.res.some(x=>x===0)){const e=c.sel.findIndex(x=>x==null);tip(c.step==='sum'?(e>=0?'계산대에 나온 금액을 <b>백, 십 순서로</b> 골라요.':'<b>말하기</b>를 눌러요.'):e===0?'계산대 위 <b>상품</b>을 보고, 물어볼 물건을 골라요.':e>0?'그 물건에 <b>맞는 말</b>을 골라요.':'문장이 됐어요. <b>말하기</b>를 눌러요.')}};
 const right=c=>c.tell?L((c.tell.lead?c.tell.lead[0]:'')+c.tell.s.map(r=>r.find(x=>x[2])[0]).join(''),(c.tell.lead?c.tell.lead[1]+' ':'')+c.tell.s.map(r=>r.find(x=>x[2])[1]).join(' ')+' (내가 말하기)'):c.step==='sum'?L(priceJa(c.sum),`${c.sum}엔입니다. (내가 말하기)`):(k=>L(THING[k][0]+VERB[THING[k][2]][0],`${THING[k][1]}, ${VERB[THING[k][2]][1]} (내가 말하기)`))(c.need.find(k=>!c.said.includes(k)));
 const oh=async(c,t)=>{if(!c.miss)evt('말하기',who(c.cur).n,'틀림',...c.sel.map((b,a)=>c.s[a][b][1]));c.miss++;g.combo=0;SE.bad();Actor.set('hmm');if(c.miss===1)noteAdd([right(c)]);tip(t);await say2(c.cur,'ん……？','응…?',mode!=='real');if(!live(c))return;g.busy=false;c.res=c.res.map((r,a)=>{if(r===0)c.sel[a]=c.sel[a];return r});paint()};
 async function go(){const c=g.c;if(!c||c.done||g.busy||c.sel.some(x=>x==null))return;g.busy=true;paint();hush();$('#bub').innerHTML='';const p=c.sel.map((b,a)=>c.s[a][b]);
  if(!c.tell&&c.step!=='sum'){const k=p[0][2],v=p[1][2],T=THING[k],okT=c.need.includes(k)&&!c.said.includes(k),okV=okVerb(k,v);c.res=[okT?1:0,okT?(okV?1:0):null];
   if(!okT||!okV){const b=mebub(p.map(x=>x[0]).join(''));paint();if(c.cur==='emma'&&k==='ice'&&v==='heat'){if(!c.miss)evt('말하기',who(c.cur).n,'틀림','아이스크림','데울까요');c.miss++;g.combo=0;SE.bad();Actor.set('shock',false,1);tip('아이스크림을 데우면 녹아 버려요!');await say2('emma','アイス、あたためない！だいじょうぶ！','아이스크림, 안 데워요! 괜찮아요!',true);b.remove();if(live(c)){g.busy=false;paint()}return}
    await oh(c,okT?T[2]==='heat'?`${T[1]}은 <b class="jp">${furi(VERB.heat[0])}</b>라고 물어요.`:`${T[1]}${josa(T[1],'은','는')} 데우는 물건이 아니에요. <b class="jp">${furi(VERB.give[0])}</b>나 <b class="jp">${furi(VERB.use[0])}</b>라고 물어요.`:T[2]?`${T[1]}${jo(T[1])} 필요한 상품이 없어요.`:k==='mikan'||k==='tea'||k==='milk'||k==='cupnoodle'||k==='ice'?`${T[1]}에 대해서는 물어볼 게 없어요. 함께 드릴 물건을 생각해 봐요.`:'다른 상품을 봐요.');b.remove();return}
   const b=mebub(p.map(x=>x[0]).join(''));paint();SE.put();await speak(p.map(x=>x[0]).join(''),{who:'me',pitch:1.15,rate:1.1});if(!live(c))return;b.remove();c.said.push(k);const y=c.ans[k];Actor.set(y?'bright':'normal');const r=y?YES[c.cur]:k==='bento'&&c.cur==='miyamoto'?['お弁当{べんとう}は、そのままで結構{けっこう}です。','도시락은 그대로 주셔도 돼요.']:NO[c.cur];say2(c.cur,r[0],r[1]);return act(c,k,y,r)}
  c.res=p.map(x=>x[2]);paint();const all=c.res.every(Boolean),ja=(c.tell&&c.tell.lead?c.tell.lead[0]:'')+p.map(x=>x[0]).join('')+(c.step==='sum'?'円{えん}です。':''),b=mebub(ja);
  if(!all){await oh(c,c.tell?'<b>✕ 조각만</b> 바꿔서 다시 말해요.':'계산대에 나온 금액과 달라요. <b>✕ 조각만</b> 바꿔요.');b.remove();return}
  await speak(ja,{who:'me',pitch:1.15,rate:1.1});if(!live(c))return;b.remove();win(c)}
 // 대답을 듣고 움직인다: だいじょうぶ, 結構 는 "필요 없어요"
 function act(c,k,y,r){const v=THING[k][2],A=ACT[v];$('#pan').innerHTML=`<div class="say"><span id="tip">손님 대답을 듣고 골라요.</span></div><div class="act3"><button class="op" data-y="1">${icon(ICON3[k])}<b>${A[0]}</b></button><button class="op" data-y="0"><b>${A[1]}</b></button></div><div class="mini"><button id="re">대답 다시 듣기</button></div>`;g.busy=false;c.wait=y;
  const again=()=>{hush();say2(c.cur,r[0],r[1])};$('#re').onclick=again;g.again=again;
  $('#pan').querySelectorAll('.op').forEach(b=>b.onclick=async()=>{if(g.busy||c.done)return;g.busy=true;if(+b.dataset.y!==y){if(!c.miss)evt('말하기',who(c.cur).n,'틀림','대답듣기');c.miss++;g.combo=0;SE.bad();b.classList.add('no');Actor.set('hmm');if(c.miss===1)noteAdd([L(r[0],r[1])]);tip(y?'<b class="jp">おねがいします</b>는 <b>해 달라</b>는 말이에요.':`<b class="jp">${c.cur==='miyamoto'?furi('結構{けっこう}です'):'だいじょうぶです'}</b>는 여기서 <b>필요 없다</b>는 말이에요.`);await wait(500);if(live(c))g.busy=false;return}
   hush();c.wait=null;g.again=null;if(y){if(v==='heat'){c.hot=k;SE.ding()}else{c.got.push(ICON3[k]);SE.ok()}}else SE.put();goods(c);await wait(420);if(!live(c))return;c.hinted=0;if(c.said.length>=c.need.length){c.step='sum';const e=document.createElement('div');e.className='total3';e.textContent=c.sum+'円';$('#st').append(e);SE.scan()}ui();g.busy=false;paint();if(!o.tut)tip(c.step==='sum'?c.ans.bag?'봉투 10엔까지 더한 금액을 말해요.':'계산대에 나온 금액을 말해요.':'하나 더! 다른 상품도 봐요.')})}
 async function win(c){if(!c.miss)evt('말하기',who(c.cur).n,'맞음');c.done=true;paint();g.n++;const q=c.miss===0?1:c.miss===1?.75:c.miss===2?.5:.3;g.sum+=q;const add=c.miss===0?100+Math.min(g.combo,5)*20+(o.calm||!PAT[mode]?20:Math.round(Math.max(0,c.pat)*50)):c.miss===1?60:30;if(c.miss===0){g.perf++;g.combo++}g.pts+=add;$('#pt').textContent=g.pts.toLocaleString();$('#cb').textContent=g.combo>1?`${g.combo}명 연속 완벽!`:o.label||'관광객 응대';SE.ok();pop(c.miss===0&&g.combo>1?`${g.combo}연속! +${add}`:`잘 전했어요! +${add}`,'y');
  Actor.set(joy(c.cur,g.combo));const ok=c.tell?c.tell.ok:PAY[c.cur];await Promise.all([say2(c.cur,ok[0],ok[1]),wait(1300)]);if(!live(c))return;if(!c.tell)await mine('ありがとうございます！');if(live(c))out()}
 async function out(){g.busy=true;hush();$('#st').querySelectorAll('.total3,.mebub').forEach(e=>e.remove());if(!(o.group&&list.length)){$('#cust').classList.add('gone');$('#bub').innerHTML='';$('#goods').innerHTML='';await wait(260)}if(G!==g||!await interlude(g))return;if(!list.length){clearInterval(g.iv);hush();G={story:1};return done(g)}enter()}
 async function enter(){g.busy=true;const k=list.shift(),T=TELL[k],D=DECK[k],c=g.c=T?{tell:T,cur:T.who,goods:[],got:[],miss:0,pat:1}:{cur:D[0],goods:D[1],ans:D[2],need:Object.keys(D[2]),said:[],got:[],sum:sumOf(D[1],D[2]),step:'ask',miss:0,pat:1};
  $('#pan').innerHTML='';$('#st').classList.toggle('tell',!!T);const el=$('#cust');el.classList.remove('gone');el.classList.add('in');Actor.show(Puppet.ok?el:$('#cg'),c.cur,'normal');void el.getBoundingClientRect();await wait(40);el.classList.remove('in');await wait(280);if(!live(c))return;goods(c);ui();if(!o.tut)tip(T?T.tip:'계산대 위 상품을 보고, 필요한 말을 물어봐요.');
  const h=HEY[c.cur],m=T?T.hey:c.goods.length>2&&c.cur!=='miyamoto'?h.slice(2):h;g.busy=false;paint();c.hey=()=>say2(c.cur,m[0],m[1]);g.again=c.hey;g.retalk=()=>{if(!g.busy&&g.again)g.again()};c.hey();if(o.clock)$('#ck').textContent='18:'+String(g.n*10).padStart(2,'0'),$('#dy').style.width=20+g.n*3+'%'}
 function tk(dt){const c=g.c,p=$('#pat');if(!c||c.done||!p)return;if(o.calm||!PAT[mode]||g.n<2){p.hidden=true;return}if(!g.busy)c.pat-=dt/(PAT[mode]*1.8);p.hidden=false;p.firstChild.style.transform=`scaleX(${Math.max(0,c.pat)})`;p.className='pat'+(c.pat<.25?' low':c.pat<.55?' mid':'');if(c.pat<=0&&!g.busy){c.done=true;g.n++;g.combo=0;g.busy=true;SE.bad();const r=right(c);noteAdd([r]);Actor.set('hmm');if($('#ges'))paint();tip(`할 말: <b class="jp">${furi(r.ja)}</b>`);say2(c.cur,'また、あとで……。','나중에 다시 올게요…',true);wait(2200).then(()=>G===g&&out())}}
 enter()})}
// 함께 드리는 물건(젓가락, 숟가락, 빨대, 봉투)은 「お付けしますか？」도 「ご利用ですか？」도 맞는 말이다
const okVerb=(k,v)=>{const t=THING[k][2];return t===v||(t==='give'||t==='use')&&v!=='heat'};
const jo=t=>(t.charCodeAt(t.length-1)-44032)%28?'이':'가';

/* ── 3일차 장면 ── */
async function c1(d){await narr(d,'16:50','출근길',[['나흘 만의 출근이에요.','문에 붙어 있던 그 종이는 없어졌어요. 테이프 자국만 남아 있었어요.']],'#ff8a3c',.12);SE.door();await scene('17:00','출근');
 await say(d,'tencho','おはよう！今日{きょう}は観光客{かんこうきゃく}の団体{だんたい}さんが来{く}るよ。','안녕! 오늘은 관광객 단체 손님이 와.','normal',{cap:'3일차. 가게 앞에 관광버스 안내판이 섰어요.'});
 await say(d,'tencho','実{じつ}は、私{わたし}……英語{えいご}が、ぜんぜん……。','실은 나… 영어를 전혀….','hmm');
 await say(d,'tencho','前{まえ}に「ホット？」って聞{き}いたら、「ノー、アイム、クール」って……。','전에 "핫?"이라고 물었더니 "노, 아임 쿨"이라고….','worry',{cap:'커피를 따뜻한 걸로 드릴지 묻고 싶었대요.'});
 await say(d,'rin','あはは！それ、断{ことわ}られたんですよ！','아하하! 그거 거절당한 거예요!','happy');await recall(d,'17:05')}
async function c2(d){await scene('17:30','먼저 물어보기');
 await say(d,'rin','大丈夫{だいじょうぶ}！商品{しょうひん}を見{み}れば、聞{き}くことが分{わ}かるよ！','괜찮아! 상품을 보면 물어볼 말이 보여!','bright',{cap:'오늘은 듣는 게 아니라 <b>내가 먼저 물어볼</b> 차례예요.'});
 await say(d,'rin','あ、もう来{き}た。言{い}ってみて！','아, 벌써 왔다. 말해 봐!','bright',{next:'첫 손님 맞이하기'});
 await veil('17:30','말하기 연습','상품을 보고, 먼저 물어보기',1);
 await talkShift(d,{list:['t1','t2'],calm:1,tut:1,hint:3,op:0,ck:'17:30',pct:10,label:'말하기 연습'});alive(d);
 await scene('17:55','먼저 물어보기');await say(d,'rin','いい声{こえ}！必要{ひつよう}なことは、こっちから聞{き}いてね。','목소리 좋다! 필요한 건 우리가 먼저 물어봐 줘.','bright',{cap:'여기서 <b class="jp">だいじょうぶです</b>는 "필요 없어요"라는 뜻이에요. 묻는 말은 가게와 상품에 따라 조금씩 달라요.',next:'손님 맞이하기'})}
async function c3(d){const P=a=>a[R(a.length)];await scene('18:00','수다스러운 손님');await mid(3,'leo');d.mids=mids(3);
 await veil('18:10','관광객 응대','필요한 말을 먼저 물어보기',1);
 const g=await talkShift(d,{clock:1,list:['a','b','c',P(['e','f']),P(['g','h','d'])]});d.mids=null;alive(d);d.rush={n:g.n,perf:g.perf,pts:g.pts};d.max+=10;d.got+=g.n?Math.round(g.sum/g.n*10):0;const tb=store.get('talk-best',{});tb[mode]=Math.max(tb[mode]||0,g.pts);store.set('talk-best',tb);
 await scene('19:05','잠깐 쉬는 시간','#ff8a3c',.12);const q=g.n?g.perf/g.n:0;await say(d,'rin',q>=.6?'すごい！全部{ぜんぶ}通{つう}じてる！':'うん、いい感{かん}じ！最初{さいしょ}はみんなこうだよ。',q>=.6?'대단해! 다 통하고 있어!':'응, 좋아! 처음엔 다들 이래.',q>=.6?'happy':'bright',{cap:`손님 <b>${g.n}명</b> · 완벽하게 <b>${g.perf}명</b> · ${g.pts.toLocaleString()}점`});
 await gone();await scene('19:15','조심스러운 질문','#ff8a3c',.14);await mid(3,'miya')}
async function c4(d){await scene('19:30','버스가 떠나기 전','#1b2a5a',.14);
 await say(d,'mori','すみません！バスが十分後{じゅっぷんご}に出{で}ます！','죄송해요! 버스가 10분 뒤에 떠나요!','hmm',{cap:'가이드 모리 씨가 손님들을 데리고 뛰어 들어왔어요.'});
 await say(d,'mori','みんなに、まとめて案内{あんない}してもらえますか？','모두에게 한꺼번에 안내해 주실 수 있을까요?','normal',{cap:'손님이 한꺼번에 몰렸어요. <b>꼭 전할 말</b>을 정확하게 말해요.',next:'모두에게 말하기'});
 await veil('19:30','단체 손님','꼭 전할 말을 정확하게',1);
 const g=await talkShift(d,{list:['line','cash'],calm:1,group:1,hint:1,ck:'19:30',pct:50,label:'단체 손님',tint:'#1b2a5a',op:.14});alive(d);d.max+=6;d.got+=Math.round(g.sum/2*6);
 await scene('19:40','버스가 떠나기 전','#1b2a5a',.18);await say(d,'mori',g.sum>=2?'完璧{かんぺき}です！通訳{つうやく}、いりませんね！':'間{ま}に合{あ}いました！助{たす}かりました！',g.sum>=2?'완벽해요! 통역이 필요 없네요!':'시간 맞췄어요! 덕분에 살았어요!',g.sum>=2?'happy':'bright');
 await say(d,'leo','ねえ、店員{てんいん}さん！今日{きょう}、最後{さいご}の日{ひ}なんだ。','있지, 점원님! 나 오늘이 마지막 날이야.','hmm');
 await say(d,'leo','モリさんに、かっこいい「ありがとう」、言{い}いたい！','모리 씨한테 멋진 "고마워"를 말하고 싶어!','bright',{next:'한마디 가르쳐 주기'});
 const th=await choose(d,'레오에게 어떤 말을 가르쳐 줄까요?',[{ja:'お世話{せわ}になりました。',ko:'신세 많이 졌습니다.',r:2,e:'그동안 신세를 진 사람과 헤어질 때 하는 감사 인사예요. 알바를 그만두는 날에도 써요.',re:['mori','え……レオくん、どこで覚{おぼ}えたんだ？……泣{な}かせるなよ。','어… 레오 군, 어디서 배웠어? …사람 울리지 마.','hmm']},{ja:'お疲{つか}れ様{さま}です。',ko:'수고하십니다.',r:1,e:'상대의 수고를 알아주는 인사예요. 며칠 동안의 고마움을 전하기에는 조금 아쉬워요.',re:['mori','ははは、会社{かいしゃ}の人{ひと}みたいだな！','하하하, 회사 사람 같은데!','bright']},{ja:'ごちそうさまでした。',ko:'잘 먹었습니다.',r:0,e:'밥을 다 먹고 하는 인사예요. 함께 먹은 게 없어서 모리 씨가 당황했어요.',re:['mori','え？ 俺{おれ}、何{なに}もおごってないぞ？','어? 나 아무것도 안 사 줬는데?']}]);
 await say(d,'leo',...(th.r===2?['店員{てんいん}さんも、お世話{せわ}になりました！','점원님도, 신세 많이 졌습니다!']:['店員{てんいん}さんも、ありがとう！','점원님도, 고마워요!']),'bright',{cap:'버스에 오르던 레오가 뒤돌아 크게 손을 흔들었어요.'});
 await say(d,'mori','レオくん、日本{にほん}に来{き}た日{ひ}は、ずっと黙{だま}ってたんです。','레오 군, 일본에 온 날은 내내 말이 없었어요.','gentle',{cap:'버스에 타려던 모리 씨가 걸음을 멈췄어요.'});
 await say(d,'mori','この店{みせ}で「温{あたた}めますか？」って聞{き}かれて、初{はじ}めて「はい」って言{い}えたそうです。','이 가게에서 "데워 드릴까요?"라는 말을 듣고, 처음으로 "네"라고 말할 수 있었대요.','gentle');
 await say(d,'mori','こういう店{みせ}、減{へ}りましたよね。……ずっと、続{つづ}けてくださいね。','이런 가게, 많이 줄었잖아요. …오래오래 계속해 주세요.','gentle');SE.door();
 await say(d,'tencho','……ありがとうございます。','…감사합니다.','hmm',{cap:'점장님은 그 말밖에 하지 않았어요. "네"라고는 대답하지 못했어요.'})}
async function c5(d){await scene('20:15','버스가 떠난 뒤','#1b2a5a',.18);SE.door();$('#goods').innerHTML=LETTERD;
 await say(d,'tanaka','あの手紙{てがみ}、これでした。','그 편지, 이거였어요.','gentle',{cap:'<b class="jp">すいようび、はっぴょうかい。パパ、きてね。</b><br>수요일, 학예회예요. 아빠, 와 줘요.'});
 await say(d,'tanaka','もう三回{さんかい}、行{い}けてないんです。……水曜日{すいようび}も、仕事{しごと}で。','벌써 세 번이나 못 갔어요. …수요일도 일이 있고요.','hmm');
 await say(d,'tanaka','……今度{こんど}は、なんて返事{へんじ}すればいいですかね。','…이번엔 뭐라고 답장하면 좋을까요.','hmm');$('#goods').innerHTML='';SE.door();await gone();
 await narr(d,'20:20','버스가 떠난 뒤',[['이번에는, 건넬 말이 떠오르지 않았어요.','다나카 씨는 처음으로, 뛰지 않고 걸어 나갔어요.']],'#1b2a5a',.3);
 await scene('20:30','조용해진 가게','#1b2a5a',.2);$('#goods').innerHTML=PHOTO;
 await say(d,'tencho','その写真{しゃしん}、気{き}になる？となりはね、うちの最初{さいしょ}のアルバイト。','그 사진, 궁금해? 옆에 있는 건 우리 가게 첫 알바생이야.','gentle',{cap:'점장님이 사진 액자의 먼지를 닦고 있었어요.'});
 await say(d,'tencho','「いらっしゃいませ」も言{い}えなくてね。毎日{まいにち}、二人{ふたり}で練習{れんしゅう}したよ。','"어서 오세요"도 못 해서, 매일 둘이서 연습했지.','gentle');
 await say(d,'tencho','今度{こんど}は丁寧{ていねい}すぎて、お客{きゃく}さんに笑{わら}われてたなあ。','나중엔 말이 너무 정중해서, 손님들이 웃곤 했어.','happy',{next:'한마디 건네기'});
 const ph=await tell(d,'사진을 보는 점장님에게',[{ja:'会{あ}いたいですか？',ko:'만나고 싶으세요?'},{ja:'私{わたし}も、写真{しゃしん}に入{はい}りたいです。',ko:'저도 사진에 들어가고 싶어요.'},{ja:'店長{てんちょう}、髪{かみ}が黒{くろ}いですね。',ko:'점장님, 머리가 까맣네요.'}]);store.set('baito2-photo',ph);
 await say(d,'tencho',...[['……うん。会{あ}えたら、「おかえり」って言{い}うよ。','…응. 만나면 "어서 와"라고 할 거야.','gentle'],['……いいね。じゃあ日曜日{にちようび}に、みんなで撮{と}ろうか。','…좋네. 그럼 일요일에 다 같이 찍을까.','gentle'],['はは、そこ？苦労{くろう}したんだよ、いろいろと。','하하, 거기야? 고생했거든, 이것저것.','happy']][ph]);$('#goods').innerHTML='';
 await scene('21:00','마지막 손님','#1b2a5a',.24);await say(d,'rin','あ、木村{きむら}さんだ。……今日{きょう}、ちょっと違{ちが}う？','아, 기무라 씨다. …오늘 좀 다른데?','normal',{next:'계산대에 서기'});
 await veil('21:00','마지막 손님','기무라 씨의 부탁 듣기',1);
 const g=await new Promise(r=>{d.onRush=r;start(null,[{id:'kimura',goods:['bento','cancoffee'],lines:[L('……温{あたた}めて。','…데워 줘.','heat'),L(`……箸{はし}、${N.chop[2]}。`,'…젓가락, 두 개.','chop')],want:W({heat:'bento',chop:2}),pat:1,no:0}])});d.onRush=null;alive(d);d.max+=2;d.got+=g.perf?2:1;
 await scene('21:05','마지막 손님','#1b2a5a',.24);await say(d,'rin','木村{きむら}さん、今日{きょう}はお箸{はし}、二膳{にぜん}なんですね。','기무라 씨, 오늘은 젓가락이 두 개네요.');
 const A=[['「俺{おれ}も会{あ}いたい」って。……来{き}たんだ。孫{まご}が。','"나도 보고 싶어"래. …왔어. 손주가.'],['「もう二十歳{はたち}だよ」って、笑{わら}われた。……今{いま}、外{そと}にいる。','"나 벌써 스무 살이야"라며 웃더군. …지금 밖에 있어.'],['「ずっと待{ま}ってたよ」って。……来{き}たんだ。孫{まご}が。','"계속 기다렸어"래. …왔어. 손주가.']][store.get('baito2-card',2)??2];
 await say(d,'kimura',...A,'happy',{cap:'지난주에 함께 쓴 생일 카드의 답장이 왔나 봐요.'});
 await say(d,'kimura','……あんたの、おかげだ。','…자네 덕분이야.','happy');
 await say(d,'rin','……今{いま}、笑{わら}ったよね？ 木村{きむら}さん。','…방금 웃었지? 기무라 씨.','bright',{cap:'린 선배가 나에게만 들리게 속삭였어요.'});
 await say(d,'kimura','……日曜{にちよう}、また来{く}る。……仕事{しごと}で。','…일요일에 또 올게. …일 때문에.','hmm',{cap:'「일」이라고 말할 때만 목소리가 작아졌어요.'});await gone();
 await special(d,'suzuki',async()=>{await say(d,'suzuki','今{いま}、木村{きむら}くんの声{こえ}がしたの。','방금 기무라 군 목소리가 들렸어요.','hmm',{cap:'기무라가 나가고 문이 닫히자마자, 다른 문으로 스즈키 할머니가 들어왔어요.',next:'대답하기'});
 const w=await tell(d,'몇 초 차이로 놓친 스즈키 할머니에게',[{ja:'まだ、近{ちか}くにいるかもしれません！',ko:'아직 근처에 있을지도 몰라요!'},{ja:'何{なに}か、お伝{つた}えしましょうか？',ko:'뭔가 전해 드릴까요?'},{ja:'次{つぎ}は、お声{こえ}をかけておきますね！',ko:'다음엔 제가 말씀드려 볼게요!'}]);store.set('baito2-near',w);
 await say(d,'suzuki',...[['いいの、いいの。走{はし}る年{とし}じゃないもの。','괜찮아요, 괜찮아요. 뛸 나이도 아닌걸요.','gentle'],['ううん。……会{あ}えたら、自分{じぶん}で言{い}いたいの。','아니에요. …만나면, 직접 말하고 싶어요.','gentle'],['ふふ、頼{たの}もしいわ。約束{やくそく}よ。','후후, 든든하네요. 약속이에요.','happy']][w],{cap:'창밖으로 기무라와 손주가 나란히 걸어가고 있었어요.'})})}
const BADGE='<svg class="letter" viewBox="0 0 90 46" aria-hidden="true"><rect x="3" y="5" width="84" height="37" rx="7" fill="#fff" stroke="#17302b" stroke-width="2.600"/><path d="M4 12 q0 -7 7 -7 H79 q7 0 7 7 V15 H4Z" fill="#0f7c6e"/><circle cx="17" cy="29" r="7" fill="#ffc531" stroke="#17302b" stroke-width="2"/><path d="M31 25 H77 M31 33 H62" stroke="#17302b" stroke-width="4" stroke-linecap="round"/></svg>';
async function c6(d){await scene('22:00','퇴근','#101c44',.32);const g=grade(d);SE.ok();await say(d,'tencho',g.ja,g.ko,g.star>3?'happy':'bright',{cap:`점장님의 평가 ${'★'.repeat(g.star)}${'☆'.repeat(5-g.star)}${g.raise?` · 시급 +${g.raise}엔`:''}`});$('#goods').innerHTML=BADGE;
 await say(d,'tencho','それと、その「研修中{けんしゅうちゅう}」のバッジ、もう外{はず}していいよ。','그리고 그 "연수 중" 배지, 이제 떼도 돼.','gentle',{cap:'새 이름표를 받았어요. 이제 어엿한 점원이에요!'});
 await say(d,'rin','おめでとう！これで、本当{ほんとう}の仲間{なかま}だね！','축하해! 이제 진짜 동료네!','happy');
 await say(d,'rin','ねえ、店長{てんちょう}。一週間{いっしゅうかん}だけじゃなくて、延長{えんちょう}しましょうよ！','있잖아요, 점장님. 일주일만 말고 연장해요!','bright');
 const st=await tell(d,'나도 점장님께 한마디 할까요?',[{ja:'私{わたし}も、もっと働{はたら}きたいです。',ko:'저도 더 일하고 싶어요.'},{ja:'一週間{いっしゅうかん}、全力{ぜんりょく}でがんばります。',ko:'일주일 동안 온 힘을 다할게요.'},{ja:'店長{てんちょう}、何{なに}かありましたか？',ko:'점장님, 무슨 일 있으세요?'}]);store.set('baito2-stay',st);
 await say(d,'tencho',...[['……うん。そう、できたらいいね。','…응. 그럴 수 있으면 좋겠다.','hmm'],['……ありがとう。その気持{きも}ちだけで、十分{じゅうぶん}だよ。','…고마워. 그 마음만으로 충분해.','gentle'],['えっ。……いや、何{なん}でもないよ。ほんとに。','어. …아니, 아무것도 아니야. 정말로.','worry']][st],{cap:'점장님은 웃고 있었지만, 눈은 웃지 않았어요.'})}
const ENVL='<svg class="letter" viewBox="0 0 100 62" aria-hidden="true"><path d="M4 5H96V57H4Z" fill="#f3ead6" stroke="#17302b" stroke-width="2.600" stroke-linejoin="round"/><path d="M4 5 50 34 96 5" fill="none" stroke="#17302b" stroke-width="2.200" stroke-linejoin="round"/><g transform="rotate(-8 76 44)"><rect x="63" y="37" width="26" height="14" rx="2" fill="none" stroke="#c93a2e" stroke-width="2"/><text x="76" y="47.500" text-anchor="middle" font-family="var(--jp)" font-weight="800" font-size="9.500" fill="#c93a2e">本部</text></g></svg>',
 CRUMP='<svg class="letter" viewBox="0 0 160 130" role="img" aria-label="구겨진 봉투에 보이는 글자, 닫을 폐"><path d="M30 18 62 9 88 20 124 12 146 42 137 72 149 98 112 121 80 112 44 122 14 96 22 66 9 42Z" fill="#f3ead6" stroke="#17302b" stroke-width="3" stroke-linejoin="round"/><path d="M62 9 54 38 22 66M88 20 96 40 137 72M54 38 44 122M96 40 112 121M14 96 50 84M149 98 118 88" fill="none" stroke="#b9aa88" stroke-width="2.400" stroke-linejoin="round"/><text x="79" y="86" text-anchor="middle" font-family="var(--jp)" font-weight="900" font-size="58" fill="#17302b" transform="rotate(-6 79 66)">閉</text></svg>';
async function c7(d){await narr(d,'22:10','퇴근길',[[`${J('「研修中{けんしゅうちゅう}」')} 이름표는 버리지 않고 주머니에 넣었어요.`,'돌아보니, 점장님이 깜빡이는 간판을 혼자 올려다보고 있었어요.'],['기무라 씨는 일요일에 「일」로 온다고 했어요.','일요일은, 내 일주일이 끝나는 날이에요.']]);const ru=d.rush||{n:0,perf:0,pts:0};d.rows=()=>[['완벽하게 응대',`${ru.perf}/${ru.n}명`],['말하기 점수',ru.pts.toLocaleString()+'점']];const put=lineUI(d,'nakai','ナカイ');
 await put('研修{けんしゅう}卒業{そつぎょう}、おめでとう〜。','연수 졸업 축하해~.');await reply(d,put,[['ありがとうございます！','감사합니다!','敬語{けいご}、上手{じょうず}になったね〜','존댓말 많이 늘었네~'],['ナカイさん、起{お}きてたんですか？','나카이 씨, 깨어 있었어요?','今{いま}起{お}きた。朝{あさ}ごはんは夜{よる}九時{くじ}。','방금 일어났어. 아침밥은 밤 9시.'],['お世話{せわ}になりました！','신세 많이 졌습니다!','え、やめるの？！やめないで〜','어, 그만두는 거야?! 그만두지 마~']]);
 await put('ところで……夜勤{やきん}、来{き}てみない？','그런데… 야간 근무, 해 볼래?');
 $('#pan').innerHTML='<p class="cap2">답장을 쓰려다가, 가게에 목도리를 두고 온 게 생각났어요.</p><button class="cta" id="nx">가게로 돌아가기</button>';$('#nx').scrollIntoView({block:'nearest'});await new Promise(r=>$('#nx').onclick=r);alive(d);
 await scene('22:40','돌아온 가게','#101c44',.42);$('#goods').innerHTML=ENVL;
 await say(d,'tencho','……日曜日{にちようび}、か。','…일요일이라.','hmm',{cap:'점장님이 혼자 봉투를 읽고 있었어요. 봉투에는 <b class="jp">本部</b>(본부) 도장이 찍혀 있었어요.'});$('#goods').innerHTML='';
 await say(d,'tencho','あれ、忘{わす}れ物{もの}？……気{き}をつけて帰{かえ}ってね。','어라, 두고 간 거 있어? …조심히 들어가.','gentle',{cap:'나를 본 점장님은 얼른 봉투를 등 뒤로 숨겼어요.'});await gone();
 await narr(d,'22:45','돌아온 가게',[['나오는 길에, 쓰레기통 속 구겨진 봉투가 보였어요.','읽을 수 있는 글자는 하나뿐이었어요.'],[{art:CRUMP},'닫는다는 뜻의 글자.']],'#0b1230',.6)}
DAYS[3]={title:'이번엔 내가 말하기',sub:'먼저 물어보기',who:'emma',tease:'관광버스가 와요. 상품을 보고, 필요한 말을 먼저 물어봐요.',ev:[[.88,'もう一人前{いちにんまえ}だね。文句{もんく}なし！','이제 한 사람 몫을 하네. 흠잡을 데 없어!',60],[.72,'みんな、笑顔{えがお}で帰{かえ}ったよ。','모두 웃는 얼굴로 돌아갔어.',40],[.55,'言葉{ことば}が、ちゃんと届{とど}いてたよ。','말이 제대로 전해졌어.',20],[.35,'伝{つた}えようとする気持{きも}ちが一番{いちばん}！','전하려는 마음이 제일 중요해!',10],[-1,'三日間{みっかかん}、よく頑張{がんば}ったね。','사흘 동안 정말 애썼어.',0]],sc:[['출근',c1],['먼저 물어보기',c2],['관광객 응대',c3],['버스가 떠나기 전',c4],['마지막 손님',c5],['퇴근',c6],['퇴근길 LINE',c7]]};
