// 3일차: 이번엔 내가 말하기. 문장 조각을 골라 외국인 손님에게 통하는 일본어를 만든다
// 조각: [일본어, 뜻, 엠마에게, 레오에게, 엉뚱하게 알아듣는 말, 뜻]  2 통함 · 1 갸우뚱 · 0 안 통함
const TALK={
 heat:{q:'도시락을 데울지 물어보기',g:'전자레인지를 가리켜요',s:[
  [['お弁当{べんとう}、','도시락',2,2],['こちら、','이쪽',1,1,'こちら？ どちら？','이쪽? 어느 쪽?'],['お品物{しなもの}、','상품',0,0,'しなもの……くだもの？ りんご、ほしいです！','시나모노… 구다모노(과일)? 사과, 갖고 싶어요!']],
  [['温{あたた}かくしますか？','따뜻하게 할까요?',2,1,'なが〜い。もっと、みじかく！','길어~. 더 짧게!'],['温{あたた}めますか？','데울까요?',1,1,'え、わたし？ わたしは、さむくないです！','어, 저요? 저는 안 추워요!'],['チンする？','땡 할까? (반말)',0,2,'チン……？ だれですか？','칭…? 누구예요?']]],ok:['はい！ あつあつ、おねがいします！','네! 뜨끈하게 부탁해요!']},
 bag:{q:'봉투가 3엔인데 필요한지 묻기',g:'봉투를 들어 보여요',s:[
  [['袋{ふくろ}は、','봉투는',2,2],['レジ袋{ぶくろ}は、','비닐봉투는',1,1,'レジ……？ レシート？','레지…? 영수증?'],['ビニールは、','비닐은',0,0,'ビニール？ レコードは、かいません！','바이닐? 레코드는 안 사요!']],
  [['三円{さんえん}です。','3엔이에요.',2,2],['有料{ゆうりょう}です。','유료예요.',0,0,'むりょう？ やったー！','무료? 야호!']],
  [['いりますか？','필요해요?',2,1,'いりま……すか？ うーん。','이리마…스카? 음.'],['いる？','필요해? (반말)',1,2,'いる？ だれが、いる？','있어? 누가 있어?'],['よろしいですか？','괜찮으시겠어요?',0,1,'よろしく！ こちらこそ！','잘 부탁해요? 저야말로!']]],ok:['ひとつ、ください！','하나 주세요!']},
 cash:{q:'단말기 고장! 현금만 된다고 하기',g:'카드에 ✕ 표시를 해요',s:[
  [['カードは使{つか}えません。','카드는 못 써요.',2,2],['カード、だめなんだ。','카드, 안 돼. (반말)',1,2,'だめ……？ わたし、だめ？','안 돼…? 제가 안 돼요?'],['カードはご利用{りよう}いただけません。','카드는 이용하실 수 없습니다.',0,0,'カード！ はい、どうぞ！','카드! 네, 여기요!']],
  [['お金{かね}だけです。','돈만 돼요.',2,2],['現金{げんきん}のみです。','현금만 됩니다.',0,1,'げんき？ はい、げんきです！','건강해요? 네, 건강해요!']]],ok:['オッケー！ お金{かね}、あります！','오케이! 돈 있어요!']},
 sold:{q:'다 팔렸고 내일 또 오라고 하기',g:'빈 선반을 보여 줘요',s:[
  [['ごめんなさい、','미안해요',2,2],['申{もう}し訳{わけ}ございません、','대단히 죄송합니다',1,1,'もうしわ……け？ まほうの言葉{ことば}？','모시와…케? 마법의 말?']],
  [['もうありません。','이제 없어요.',2,2],['売{う}り切{き}れちゃった。','다 팔려 버렸어. (반말)',1,2,'ちゃった？ お茶{ちゃ}？','찻타? 차(오차)?'],['品切{しなぎ}れです。','품절입니다.',0,0,'きれい？ ありがとう！','예쁘다고요? 고마워요!']],
  [['明日{あした}、また来{き}てね。','내일 또 와요.',2,2],['明日{あした}、入荷{にゅうか}します。','내일 입고됩니다.',0,0,'ちゅうか？ ラーメン、すきです！','주카(중화요리)? 라멘 좋아해요!']]],ok:['ざんねん！ 明日{あした}、来{き}ます！','아쉽다! 내일 올게요!']},
 toilet:{q:'화장실 위치 알려 주기 (쭉 가서 왼쪽)',g:'손으로 방향을 가리켜요',s:[
  [['トイレは、','화장실은',2,2],['お手洗{てあら}いは、','화장실은 (공손)',0,1,'て？ わたしの手{て}、きれいです！','손? 제 손은 깨끗해요!'],['化粧室{けしょうしつ}は、','화장실은 (격식)',0,0,'けしき？ ふじさん？','케시키(경치)? 후지산?']],
  [['まっすぐ行{い}って、','쭉 가서',2,2],['突{つ}き当{あ}たりを、','막다른 곳에서',0,0,'つき？ お月{つき}さま？','쓰키(달)? 달님?']],
  [['左{ひだり}です。','왼쪽이에요.',2,2],['左手{ひだりて}でございます。','왼편에 있습니다.',1,0,'ひだりて？ この手{て}？','왼손? 이 손이요?']]],ok:['あ、あそこ！ ありがとう！','아, 저기! 고마워요!']},
 hot:{q:'아주 뜨거우니 조심하라고 하기',g:'후후 부는 흉내를 내요',s:[
  [['とても熱{あつ}いです。','아주 뜨거워요.',2,2],['熱{あつ}いよ！','뜨거워! (반말)',1,2,'あついよ……？ 今日{きょう}は、さむいです。','더워요…? 오늘은 추운데요.'],['お熱{あつ}くなっております。','뜨거워져 있습니다.',0,0,'おあつく……お肉{にく}、あつい？','오아쓰쿠… 고기가 두꺼워요?']],
  [['気{き}をつけて！','조심해요!',2,2],['お気{き}をつけくださいませ。','부디 조심하십시오.',1,0,'おき……おきなわ？ 行{い}きたい！','오키… 오키나와? 가고 싶어요!']]],ok:['ふーふー、します！','후후 불게요!']},
 chop:{q:'젓가락이 몇 개 필요한지 묻기',g:'손가락으로 하나, 둘 세요',s:[
  [['お箸{はし}、','젓가락',2,2],['割{わ}り箸{ばし}、','나무젓가락',1,1,'わり……さんすう？','와리… 산수(나누기)?']],
  [['いくつ、','몇 개',2,2],['何人分{なんにんぶん}、','몇 사람 것',1,2,'なんにん？ にんじん？','난닌? 닌진(당근)?'],['何膳{なんぜん}、','몇 벌',0,0,'せん？ 千本{せんぼん}も、いりません！','천? 천 개나 필요 없어요!']],
  [['いりますか？','필요해요?',2,1,'いりま……すか？ うーん。','이리마…스카? 음.'],['いる？','필요해? (반말)',1,2,'いる？ だれが、いる？','있어? 누가 있어?']]],ok:['ふたつ、おねがい！','두 개 부탁해요!']},
 line:{q:'선에 맞춰 줄을 서 달라고 하기',g:'바닥의 선을 가리켜요',s:[
  [['この線{せん}に、','이 선에',2,2],['こちらに、','이쪽에',1,1,'こちら？ どちら？','이쪽? 어느 쪽?'],['ラインに、','라인에',0,0,'LINE？ はい、友{とも}だちになりましょう！','LINE? 좋아요, 친구 해요!']],
  [['並{なら}んでください。','줄 서 주세요.',2,2],['並{なら}んで！','줄 서! (반말)',1,2,'ならんで？ らんらんらん♪','나란데? 랄랄라♪'],['お並{なら}びくださいませ。','줄 서 주십시오.',0,1,'ならび……ナビ？ スマホ、あります！','나라비… 내비? 스마트폰 있어요!']]],ok:['はーい、ならびます！','네~, 줄 설게요!']}};
const MARK=['✕','△','◎'],POL={'お品物{しなもの}、':1,'温{あたた}かくしますか？':1,'チンする？':0,'ビニールは、':1,'いりますか？':1,'いる？':0,'カードは使{つか}えません。':1,'カード、だめなんだ。':0,'お金{かね}だけです。':1,'ごめんなさい、':1,'もうありません。':1,'売{う}り切{き}れちゃった。':0,'明日{あした}、また来{き}てね。':0,'トイレは、':1},
 hearV=(x,id)=>id==='miyamoto'?POL[x[0]]??2:x[id==='leo'?3:2];
CAST.group={n:'단체 손님',tag:'엠마와 레오'};

/* o: {ids, topics, calm, tut, group} */
function talkShift(d,o){return new Promise(done=>{const ks=Object.keys(TALK);let bag=[],i=0;const LEN=150,list=o.topics?[...o.topics]:null;
 const g=G={t:0,pts:0,combo:0,n:0,perf:0,sum:0,ges:o.ges??3,c:null,busy:true};
 const next=()=>{if(list)return list.shift();if(!bag.length)bag=[...ks].sort(()=>Math.random()-.5);return[i++%2?'leo':'emma',bag.shift()]};
 app.innerHTML=hudHTML(o.ck||'18:00',o.pct??20,o.label||'관광객 응대','<div class="pts" id="pt">0</div><small>점수</small>')+stageHTML(o.tint||'#ff8a3c',o.op??.06)+'<div class="pan" id="pan"></div>';bindPause();scrollTo(0,0);const st=$('#st');st.classList.remove('tall');st.classList.add('short','talk');st.querySelectorAll('svg').forEach(e=>(e.getAttribute('viewBox')||'').startsWith('0 -46')&&e.setAttribute('viewBox','0 0 400 286'));
 let last=performance.now();g.iv=setInterval(()=>{if(G!==g)return clearInterval(g.iv);const n=performance.now(),dt=Math.min(.25,(n-last)/1000);last=n;if(!g.pause&&!g.mid)tk(dt)},100);
 const say2=(id,ja,ko,force)=>{$('#bub').innerHTML=`<div class="bub${force?' react':''}"><p>${jp(ja)}${mode==='easy'||force?`<small>${ko}</small>`:''}</p><div class="who">${who(id).n} · ${id==='leo'?'반말이 편해요':id==='emma'?'쉬운 말만 알아요':id==='miyamoto'?'정중한 말이 좋아요':who(id).tag}</div></div>`;return speak(ja.replace('♪',''),{pitch:who(id).pitch,rate:who(id).rate,lip:1})};
 const tip=t=>{const e=$('#tip');if(e)e.innerHTML=t};
 const val=x=>{const c=g.c,m=Math.min(...c.ids.map(id=>hearV(x,id)));return c.ges&&m===1?2:m};
 const ui=()=>{const c=g.c,T=TALK[c.k];$('#pan').innerHTML=`<div class="say"><span id="tip"></span></div><div class="cards${o.group?' crowd':''}"><p class="goal"><small>전할 말</small>${T.q}</p>${c.s.map((s,a)=>`<div class="prow">${s.map((x,b)=>`<button class="pc" data-a="${a}" data-b="${b}"><span class="jp">${jp(x[0])}</span>${mode==='easy'||c.mean?`<small>${x[1]}</small>`:''}<i></i></button>`).join('')}</div>`).join('')}</div>
  <div class="acts"><button id="ges"></button><button class="go" id="give">${two('言{い}う','이렇게 말하기')}</button></div>${mode==='easy'?'':'<div class="mini"><button id="mean">뜻 보기</button></div>'}`;
  $('#pan').querySelectorAll('.pc').forEach(b=>b.onclick=()=>{if(c.done||g.busy)return;const a=+b.dataset.a;c.sel[a]=+b.dataset.b;c.res[a]=null;SE.put();paint()});
  $('#ges').onclick=()=>{if(c.done||g.busy||c.ges||!g.ges)return;c.ges=1;g.ges--;SE.put();pop(T.g);paint()};$('#give').onclick=go;if($('#mean'))$('#mean').onclick=()=>{c.mean=1;ui()};paint()};
 const paint=()=>{const c=g.c;$('#pan').querySelectorAll('.pc').forEach(b=>{const a=+b.dataset.a,on=c.sel[a]===+b.dataset.b,r=on?c.res[a]:null;b.className='pc'+(on?' on':'')+(r!=null?' r'+r:'');b.querySelector('i').textContent=r!=null?MARK[r]:''});
  $('#ges').innerHTML=c.ges?`<b>몸짓 함께!</b><small>${TALK[c.k].g}</small>`:`<b>몸짓도 하기</b><small>△를 ◎로 · ${g.ges}번 남음</small>`;$('#ges').disabled=g.busy||c.done||!!c.ges||!g.ges;$('#ges').classList.toggle('used',!!c.ges);$('#give').disabled=g.busy||c.done||c.sel.some(x=>x==null);
  if(o.tut&&!c.done&&!g.busy){const e=c.sel.findIndex(x=>x==null),w=c.res.findIndex(x=>x!=null&&x<2);tip(w>=0?'<b>✕, △ 조각만</b> 바꿔서 다시 말해요.':e>=0?`<b>${e+1}번째 줄</b>에서 조각을 하나 골라요.`:'문장이 됐어요. <b>말하기</b>를 눌러요.')}};
 const me=t=>{const e=document.createElement('div');e.className='mebub jp';e.innerHTML=jp(t);$('#st').append(e);return e};
 const best=c=>{const p=c.s.map(s=>[...s].sort((x,y)=>Math.min(...c.ids.map(i=>hearV(y,i)))-Math.min(...c.ids.map(i=>hearV(x,i))))[0]);return{ja:p.map(x=>x[0]).join(''),ko:p.map(x=>x[1].replace(/ \(.*\)/,'')).join(' ')+' (내가 말하기)'}};
 async function go(){const c=g.c;if(!c||c.done||g.busy||c.sel.some(x=>x==null))return;g.busy=true;c.tries++;paint();hush();$('#bub').innerHTML='';const p=c.sel.map((b,a)=>c.s[a][b]),b=me(p.map(x=>x[0]).join('')),k=tok;await speak(p.map(x=>x[0]).join(''),{who:'me',pitch:1.15,rate:1.1});if(G!==g||tok!==k)return;b.remove();c.res=p.map(val);paint();const lo=Math.min(...c.res);
  if(lo===2)return win(c);g.combo=0;const wi=c.res.indexOf(lo);let x=p[wi],id=c.ids.find(i=>hearV(x,i)===Math.min(...c.ids.map(i=>hearV(x,i))));SE.bad();if(o.group&&id!==c.cur){await face(c,id);if(G!==g)return}Actor.set('hmm');if(c.tries===1)noteAdd([best(c)]);
  const m=id==='miyamoto'?(lo?['もう少{すこ}し、丁寧{ていねい}だと嬉{うれ}しいです。','조금 더 정중하면 기쁘겠어요.']:['あら……お友{とも}だちみたいですね。','어머… 친구 사이 같네요.']):x[4]?[x[4],x[5]]:['ん……？','응…?'];const s=say2(id,m[0],m[1],mode!=='real');if(c.tries>=3&&!o.tut){c.done=true;paint();await s;await wait(500);if(G!==g)return;g.n++;Actor.set('bright');tip(`통하는 말: <b class="jp">${furi(best(c).ja)}</b>`);await say2(id,...(id==='miyamoto'?['大丈夫{だいじょうぶ}です。ありがとうございます。','괜찮아요. 감사합니다.']:['……だいじょうぶ！ ありがとう！','…괜찮아요! 고마워요!']),true);await wait(1700);return G===g&&out()}
  tip(['','<b>✕, △ 조각만</b> 바꿔서 다시 말해요.',id==='miyamoto'?'한 번만 더! 가장 정중한 말을 골라요.':id==='leo'?'한 번만 더! 친구에게 하듯 말해 봐요.':'한 번만 더! 짧고 쉬운 말이 잘 통해요.'][Math.min(2,c.tries)]||'');await s;if(G!==g)return;g.busy=false;paint()}
 async function win(c){c.done=true;paint();g.n++;const q=c.tries===1?1:c.tries===2?.6:.3;g.sum+=q;let add=c.tries===1?100+Math.min(g.combo,5)*20+(o.calm||!PAT[mode]?20:Math.round(Math.max(0,c.pat)*50)):c.tries===2?60:30;if(c.tries===1){g.perf++;g.combo++}g.pts+=add;$('#pt').textContent=g.pts.toLocaleString();$('#cb').textContent=g.combo>1?`${g.combo}명 연속으로 통했어요!`:o.label||'관광객 응대';SE.ok();pop(c.tries===1&&g.combo>1?`${g.combo}연속! +${add}`:`통했다! +${add}`,'y');if(o.group)for(const i of c.ids)fc(i,2);
  Actor.set(joy(c.cur,g.combo));const T=TALK[c.k],ok=c.cur==='miyamoto'?['はい。……とても、いいですね。','네. …아주 좋네요.']:T.ok;await Promise.all([say2(c.cur,ok[0],ok[1]),wait(1500)]);await wait(150);if(G===g)out()}
 const fc=(id,v)=>{};
 async function face(c,id){c.cur=id;const el=$('#cust');el.classList.add('gone');await wait(200);if(G!==g)return;Actor.show(Puppet.ok?el:$('#cg'),id,'normal');el.classList.remove('gone');await wait(200)}
 async function out(){g.busy=true;hush();if(!(o.group&&list&&list.length)){$('#cust').classList.add('gone');$('#bub').innerHTML='';await wait(260)}if(G!==g||!await interlude(g))return;if((!list&&g.t>=LEN)||(list&&!list.length)){clearInterval(g.iv);hush();G={story:1};return done(g)}enter()}
 async function enter(){g.busy=true;const[w,k]=next(),ids=w==='both'?['emma','leo']:[w],c=g.c={k,ids,cur:ids[0],s:TALK[k].s.map(s=>[...s].sort(()=>Math.random()-.5)),tries:0,pat:1};c.sel=c.s.map(()=>null);c.res=c.s.map(()=>null);ui();tip(o.tut?'':o.group?'<b>둘 다</b> 알아들을 말을 골라요.':w==='miyamoto'?'<b>미야모토</b>: 가장 정중한 말을 좋아해요.':w==='leo'?'<b>레오</b>: 딱딱한 말보다 반말이 통해요.':'<b>엠마</b>: 짧고 쉬운 말이 통해요.');
  const el=$('#cust');el.classList.remove('gone');el.classList.add('in');Actor.show(Puppet.ok?el:$('#cg'),c.cur,'normal');void el.getBoundingClientRect();await wait(40);el.classList.remove('in');await wait(280);if(G!==g)return;const H={heat:'これ、たべたいです！',bag:'これと、これと、これ！',cash:'おかいけい、おねがいします！',sold:'おにぎり、どこですか？',toilet:'すみません、トイレ……！',hot:'おいしそう！ たべます！',chop:'いっしょに、たべます！',line:'レジは、どこですか？'}[k],HK={heat:'이거 먹고 싶어요!',bag:'이거랑, 이거랑, 이거!',cash:'계산 부탁해요!',sold:'삼각김밥 어디 있어요?',toilet:'저기요, 화장실…!',hot:'맛있겠다! 먹을게요!',chop:'같이 먹을 거예요!',line:'계산대가 어디예요?'}[k];
  const MH={heat:['こちらを、お願{ねが}いします。','이걸로 부탁드려요.'],bag:['お会計{かいけい}を、お願{ねが}いします。','계산 부탁드려요.'],cash:['カードで、お願{ねが}いします。','카드로 부탁드려요.'],sold:['鮭{さけ}のおにぎりは、ありますか？','연어 삼각김밥 있나요?'],toilet:['お手洗{てあら}いは、どちらでしょうか？','화장실은 어느 쪽인가요?']}[k];
  g.busy=false;paint();if(w==='miyamoto')say2(c.cur,...MH);else say2(c.cur,H,HK);if(o.clock)$('#ck').textContent='18:'+String(g.n*10).padStart(2,'0'),$('#dy').style.width=20+g.n*3+'%'}
 g.retalk=()=>{if(g.busy&&g.c&&!g.c.done&&g.c.tries){g.busy=false;$('#st').querySelectorAll('.mebub').forEach(e=>e.remove());paint()}};
 function tk(dt){const c=g.c;if(!c||c.done)return;if(!list){g.t=Math.min(LEN,g.t+dt);const m=Math.floor(g.t/LEN*60);$('#ck').textContent=m>=60?'19:00':'18:'+String(m).padStart(2,'0');$('#dy').style.width=20+g.t/LEN*20+'%'}
  const p=$('#pat');if(o.calm||!PAT[mode]||g.n<2){p.hidden=true;return}if(!g.busy)c.pat-=dt/(PAT[mode]*1.5);p.hidden=false;p.firstChild.style.transform=`scaleX(${Math.max(0,c.pat)})`;p.className='pat'+(c.pat<.25?' low':c.pat<.55?' mid':'');if(c.pat<=0&&!g.busy){c.done=true;g.n++;g.combo=0;g.busy=true;paint();SE.bad();noteAdd([best(c)]);Actor.set('hmm');tip(`통하는 말: <b class="jp">${furi(best(c).ja)}</b>`);say2(c.cur,'また、あとで……。','나중에 다시 올게요…',true);wait(2200).then(()=>G===g&&out())}}
 enter()})}

/* ── 3일차 장면 ── */
async function c1(d){scene('17:00','출근');
 await say(d,'tencho','おはよう！今日{きょう}は観光客{かんこうきゃく}の団体{だんたい}さんが来{く}るよ。','안녕! 오늘은 관광객 단체 손님이 와.','normal',{cap:'3일차. 가게 앞에 관광버스 안내판이 섰어요.'});
 await say(d,'tencho','実{じつ}は、私{わたし}……英語{えいご}が、ぜんぜん……。','실은 나… 영어를 전혀….','hmm');await recall(d,'17:05')}
async function c2(d){scene('17:30','쉬운 일본어');
 await say(d,'rin','大丈夫{だいじょうぶ}！難{むずか}しい敬語{けいご}より、短{みじか}く、やさしく！','괜찮아! 어려운 존댓말보다 짧고 쉽게!','bright',{cap:'오늘은 듣는 게 아니라 <b>내가 말할</b> 차례예요.'});
 await say(d,'rin','あ、もう来{き}た。言{い}ってみて！','아, 벌써 왔다. 말해 봐!','bright',{next:'첫 손님 맞이하기'});
 await talkShift(d,{topics:[['emma','heat'],['leo','bag']],calm:1,tut:1,ges:3,op:0,ck:'17:30',pct:10,label:'말하기 연습'});alive(d);
 scene('17:55','쉬운 일본어');await say(d,'rin','人{ひと}によって、伝{つた}わる言葉{ことば}が違{ちが}うんだね。','사람마다 통하는 말이 다르네.','gentle',{cap:'엠마에게는 <b>짧고 쉬운 말</b>, 레오에게는 <b>반말</b>이 통해요. 정중한 말을 좋아하는 손님도 와요.',next:'손님 맞이하기'})}
async function c3(d){const pick=a=>a.splice(R(a.length),1)[0],E=['hot','sold','chop'],Q=['chop','hot','line'],M=['heat','bag','cash','toilet'],a=pick(E),b=pick(Q.filter(k=>k!==a)),c=pick(M),e=pick(E.filter(k=>k!==b)),f=pick(M);d.mids=MID[3]();
 const g=await talkShift(d,{clock:1,topics:[['emma',a],['leo',b],['miyamoto',c],['emma',e],['miyamoto',f]]});d.mids=null;alive(d);d.rush={n:g.n,perf:g.perf,pts:g.pts};d.max+=10;d.got+=g.n?Math.round(g.sum/g.n*10):0;const tb=store.get('talk-best',{});tb[mode]=Math.max(tb[mode]||0,g.pts);store.set('talk-best',tb);
 scene('19:05','잠깐 쉬는 시간','#ff8a3c',.12);const q=g.n?g.perf/g.n:0;await say(d,'rin',q>=.6?'すごい！全部{ぜんぶ}通{つう}じてる！':'LINE、交換{こうかん}しなかった？だいじょうぶ？',q>=.6?'대단해! 다 통하고 있어!':'LINE 교환한 거 아니지? 괜찮아?',q>=.6?'happy':'bright',{cap:`손님 <b>${g.n}명</b> · 한 번에 통한 말 <b>${g.perf}번</b> · ${g.pts.toLocaleString()}점<br>실제 가게에서 일할 때는 반말보다 <b>짧은 です・ます</b>가 안전해요.`})}
async function c4(d){scene('19:30','버스가 떠나기 전','#1b2a5a',.14);
 await say(d,'mori','すみません！バスが十分後{じゅっぷんご}に出{で}ます！','죄송해요! 버스가 10분 뒤에 떠나요!','hmm',{cap:'가이드 모리 씨가 손님들을 데리고 뛰어 들어왔어요.'});
 await say(d,'mori','みんなに、一度{いちど}で伝{つた}えられますか？','모두에게 한 번에 전달할 수 있을까요?','normal',{cap:'엠마와 레오, <b>둘 다</b> 알아들어야 해요. 몸짓은 한 번만 쓸 수 있어요.',next:'모두에게 말하기'});
 const g=await talkShift(d,{topics:[['both','line'],['both','cash']],calm:1,group:1,ges:1,ck:'19:30',pct:50,label:'단체 손님',tint:'#1b2a5a',op:.14});alive(d);d.max+=6;d.got+=Math.round(g.sum/2*6);
 scene('19:40','버스가 떠나기 전','#1b2a5a',.18);await say(d,'mori',g.sum>=2?'完璧{かんぺき}です！通訳{つうやく}、いりませんね！':'間{ま}に合{あ}いました！助{たす}かりました！',g.sum>=2?'완벽해요! 통역이 필요 없네요!':'시간 맞췄어요! 덕분에 살았어요!',g.sum>=2?'happy':'bright');
 await say(d,'leo','ねえ、店員{てんいん}さん！今日{きょう}、最後{さいご}の日{ひ}なんだ。','있잖아요, 점원님! 오늘이 마지막 날이야.','hmm');
 await say(d,'leo','モリさんに、かっこいい「ありがとう」、言{い}いたい！','모리 씨한테 멋진 "고마워"를 말하고 싶어!','bright',{next:'한마디 가르쳐 주기'});
 await choose(d,'레오에게 어떤 말을 가르쳐 줄까요?',[{ja:'お世話{せわ}になりました。',ko:'신세 많이 졌습니다.',r:2,e:'도움을 준 사람과 헤어질 때 하는 가장 멋진 감사예요. 알바를 그만두는 날에도 써요.',re:['mori','え……レオくん、どこで覚{おぼ}えたんだ？……泣{な}かせるなよ。','어… 레오 군, 어디서 배웠어? …사람 울리지 마.','hmm']},{ja:'お疲{つか}れ様{さま}です。',ko:'수고하십니다.',r:1,e:'같이 일하는 사이의 인사라서 이별 인사로는 조금 가벼워요.',re:['mori','ははは、会社{かいしゃ}の人{ひと}みたいだな！','하하하, 회사 사람 같은데!','bright']},{ja:'ごちそうさまでした。',ko:'잘 먹었습니다.',r:0,e:'밥을 얻어먹었을 때 하는 말이라 모리 씨가 당황했어요.',re:['mori','え？ 俺{おれ}、何{なに}もおごってないぞ？','어? 나 아무것도 안 사 줬는데?']}]);
 await say(d,'leo','店員{てんいん}さんも、お世話{せわ}になりました！','점원님도, 신세 많이 졌습니다!','bright',{cap:'버스가 떠날 때까지 레오가 창밖으로 손을 흔들었어요.'})}
async function c5(d){scene('21:00','마지막 손님','#1b2a5a',.24);await say(d,'rin','あ、木村{きむら}さんだ。……今日{きょう}、ちょっと違{ちが}う？','아, 기무라 씨다. …오늘 좀 다른데?','normal',{next:'계산대에 서기'});
 const g=await new Promise(r=>{d.onRush=r;start(null,[{id:'kimura',goods:['bento','cancoffee'],lines:[L('……温{あたた}め。','…데우기.','heat'),L(`……箸{はし}、${N.chop[2]}。`,'…젓가락, 두 개.','chop')],want:W({heat:'bento',chop:2}),pat:1,no:0}])});d.onRush=null;alive(d);d.max+=2;d.got+=g.perf?2:1;
 scene('21:05','마지막 손님','#1b2a5a',.24);await say(d,'rin','木村{きむら}さん、今日{きょう}はお箸{はし}、二膳{にぜん}なんですね。','기무라 씨, 오늘은 젓가락이 두 개네요.');
 const A=[['「俺{おれ}も会{あ}いたい」って。……来{き}たんだ。孫{まご}が。','"나도 보고 싶어"래. …왔어. 손주가.'],['「もう二十歳{はたち}だよ」って、笑{わら}われた。……今{いま}、外{そと}にいる。','"나 벌써 스무 살이야"라며 웃더군. …지금 밖에 있어.'],['「ずっと待{ま}ってたよ」って。……来{き}たんだ。孫{まご}が。','"계속 기다렸어"래. …왔어. 손주가.']][store.get('baito2-card',2)??2];
 await say(d,'kimura',...A,'happy',{cap:'지난주에 함께 쓴 생일 카드의 답장이 왔나 봐요.'});
 await say(d,'kimura','……あんたの、おかげだ。','…자네 덕분이야.','happy');
 await say(d,'rin','……今{いま}、笑{わら}ったよね？ 木村{きむら}さん。','…방금 웃었지? 기무라 씨.','bright');
 await say(d,'kimura','……日曜{にちよう}、また来{く}る。……仕事{しごと}で。','…일요일에 또 올게. …일 때문에.','hmm',{cap:'「일」이라고 말할 때만 목소리가 작아졌어요.'});await gone();
 await special(d,'suzuki',async()=>{await say(d,'suzuki','今{いま}、木村{きむら}くんの声{こえ}がしたの。','방금 기무라 군 목소리가 들렸어.','hmm',{cap:'기무라가 나가고 문이 닫히자마자, 다른 문으로 스즈키 할머니가 들어왔어요.',next:'대답하기'});
 const w=await tell(d,'몇 초 차이로 놓친 스즈키 할머니에게',[{ja:'まだ、近{ちか}くにいるかもしれません！',ko:'아직 근처에 있을지도 몰라요!'},{ja:'日曜日{にちようび}に、また来{く}るそうです。',ko:'일요일에 또 온대요.'},{ja:'次{つぎ}は、引{ひ}き止{と}めておきます！',ko:'다음엔 붙잡아 둘게요!'}]);store.set('baito2-near',w);
 await say(d,'suzuki',...[['いいの、いいの。走{はし}る年{とし}じゃないもの。','괜찮아, 괜찮아. 뛸 나이도 아닌걸.','gentle'],['まあ、日曜日{にちようび}……。美容院{びよういん}、行{い}かなくちゃ。','어머, 일요일…. 미용실 가야겠네.','happy'],['ふふ、頼{たの}もしいわ。約束{やくそく}よ。','후후, 든든하네. 약속이야.','happy']][w],{cap:'창밖으로 기무라와 손주가 나란히 걸어가고 있었어요.'})})}
const BADGE='<svg class="letter" viewBox="0 0 90 46" aria-hidden="true"><rect x="3" y="5" width="84" height="37" rx="7" fill="#fff" stroke="#17302b" stroke-width="2.600"/><path d="M4 12 q0 -7 7 -7 H79 q7 0 7 7 V15 H4Z" fill="#0f7c6e"/><circle cx="17" cy="29" r="7" fill="#ffc531" stroke="#17302b" stroke-width="2"/><path d="M31 25 H77 M31 33 H62" stroke="#17302b" stroke-width="4" stroke-linecap="round"/></svg>';
async function c6(d){scene('22:00','퇴근','#101c44',.32);const g=grade(d);SE.ok();await say(d,'tencho',g.ja,g.ko,g.star>3?'happy':'bright',{cap:`점장님의 평가 ${'★'.repeat(g.star)}${'☆'.repeat(5-g.star)}${g.raise?` · 시급 +${g.raise}엔`:''}`});$('#goods').innerHTML=BADGE;
 await say(d,'tencho','それと、その「研修中{けんしゅうちゅう}」のバッジ、もう外{はず}していいよ。','그리고 그 "연수 중" 배지, 이제 떼도 돼.','gentle',{cap:'새 이름표를 받았어요. 이제 어엿한 점원이에요!'});
 await say(d,'rin','おめでとう！これで、本当{ほんとう}の仲間{なかま}だね！','축하해! 이제 진짜 동료네!','happy');
 await say(d,'rin','ねえ、店長{てんちょう}。一週間{いっしゅうかん}だけじゃなくて、延長{えんちょう}しましょうよ！','있잖아요, 점장님. 일주일만 말고 연장해요!','bright');
 const st=await tell(d,'나도 점장님께 한마디 할까요?',[{ja:'私{わたし}も、もっと働{はたら}きたいです。',ko:'저도 더 일하고 싶어요.'},{ja:'一週間{いっしゅうかん}、全力{ぜんりょく}でがんばります。',ko:'일주일 동안 온 힘을 다할게요.'},{ja:'店長{てんちょう}、何{なに}かありましたか？',ko:'점장님, 무슨 일 있으세요?'}]);store.set('baito2-stay',st);
 await say(d,'tencho',...[['……うん。そう、できたらいいね。','…응. 그럴 수 있으면 좋겠다.','hmm'],['……ありがとう。その気持{きも}ちだけで、十分{じゅうぶん}だよ。','…고마워. 그 마음만으로 충분해.','gentle'],['えっ。……いや、何{なん}でもないよ。ほんとに。','어. …아니, 아무것도 아니야. 정말로.','worry']][st],{cap:'점장님은 웃고 있었지만, 눈은 웃지 않았어요.'})}
async function c7(d){const ru=d.rush||{n:0,perf:0,pts:0};d.rows=()=>[['한 번에 통한 말',`${ru.perf}/${ru.n}번`],['말하기 점수',ru.pts.toLocaleString()+'점']];const put=lineUI(d,'nakai','ナカイ');
 await put('研修{けんしゅう}卒業{そつぎょう}、おめでとう〜。','연수 졸업 축하해~.');await reply(d,put,[['ありがとうございます！','감사합니다!','敬語{けいご}、上手{じょうず}になったね〜','존댓말 많이 늘었네~'],['ナカイさん、起{お}きてたんですか？','나카이 씨, 깨어 있었어요?','今{いま}起{お}きた。朝{あさ}ごはんは夜{よる}九時{くじ}。','방금 일어났어. 아침밥은 밤 9시.'],['お世話{せわ}になりました！','신세 많이 졌습니다!','え、やめるの？！やめないで〜','어, 그만두는 거야?! 그만두지 마~']]);
 await put('ところで……夜勤{やきん}、来{き}てみない？','그런데… 야간 근무, 해 볼래?');await put('あ、そうだ。本部{ほんぶ}から封筒{ふうとう}が来{き}てた。','아, 맞다. 본부에서 봉투가 왔더라.');await put('店長{てんちょう}、読{よ}んでから、ずっと黙{だま}ってる……。','점장님, 읽고 나서 계속 말이 없어….');await lineEnd(d)}
DAYS[3]={title:'이번엔 내가 말하기',sub:'통하는 말 만들기',who:'emma',tease:'관광버스가 와요. 문장 조각을 골라 직접 말해요. 어려운 존댓말은 오히려 안 통할지도 몰라요.',ev:[[.88,'もう一人前{いちにんまえ}だね。文句{もんく}なし！','이제 한 사람 몫을 하네. 흠잡을 데 없어!',60],[.72,'みんな、笑顔{えがお}で帰{かえ}ったよ。','모두 웃는 얼굴로 돌아갔어.',40],[.55,'言葉{ことば}が、ちゃんと届{とど}いてたよ。','말이 제대로 전해졌어.',20],[.35,'伝{つた}えようとする気持{きも}ちが一番{いちばん}！','전하려는 마음이 제일 중요해!',10],[-1,'三日間{みっかかん}、よく頑張{がんば}ったね。','사흘 동안 정말 애썼어.',0]],sc:[['출근',c1],['쉬운 일본어',c2],['관광객 응대',c3],['버스가 떠나기 전',c4],['마지막 손님',c5],['퇴근',c6],['퇴근길 LINE',c7]]};
