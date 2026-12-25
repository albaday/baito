// 깜짝 이벤트: 같은 일이 이어지다 지루해질 때쯤 하루에 하나씩 끼어드는 짧은 놀이
// 막간에 한 사람을 크게 세우고, 끝나면 원래 화면으로 돌려놓는다
async function special(d,id,body){alive(d);const g=G,re=g.retalk,st=$('#st');cur=null;hush();$('#bub').innerHTML='';$('#goods').innerHTML='';if($('#pat'))$('#pat').hidden=true;const back=big(st);st.classList.add('duo','solo');g.retalk=()=>d.redo&&d.redo();SE.door();await body();await gone();alive(d);if(!g.story)await veil('','다시 일하러 가요');st.classList.remove('duo','solo');back();g.retalk=re;$('#pan').innerHTML=''}

/* 듣고 고르기. tiles:{tag,img,label}  rounds:{ja,ko,need:{tag:개수},ok:[내 말,뜻],re:[대답,뜻]}  keep: 맞혀도 남겨 둔다 */
async function pickOut(d,id,tiles,rounds,o={}){alive(d);let miss=0;const T=mode==='easy'||!o.time?0:o.time*(mode==='real'?.75:1);
 $('#pan').innerHTML=`<p class="cap2" id="et">${o.tip}</p><div class="tiles n${tiles.length}">${tiles.map((t,i)=>`<button data-i="${i}" data-tag="${t.tag}" aria-label="${plain(t.label||t.name||'')}"><img src="${SRC('stage/'+t.img)}" alt="">${t.label?`<b class="jp">${o.date?t.label:jp(t.label)}${mode==='easy'&&t.ko?`<small>${t.ko}</small>`:''}</b>`:''}</button>`).join('')}</div>${T?`<div class="tmb"><i id="em"></i></div>`:''}<div class="mini"><button id="re">다시 듣기</button>${mode==='easy'?'':'<button id="mean">뜻 보기</button>'}</div>`;
 const V={pitch:who(id).pitch,rate:who(id).rate,lip:1},B=[...$('.tiles').children];
 for(const r of rounds){alive(d);await show(id,r.m||'normal');const need={...r.need};let left=Object.values(need).reduce((a,b)=>a+b,0),t=0,last=performance.now(),busy=false;$('#bub').innerHTML=bubHTML(id,r.ja,r.ko);const say=()=>{hush();return speak(r.ja,V)};d.redo=say;say();$('#re').onclick=say;if($('#mean'))$('#mean').onclick=()=>{const s=$('#bub small');if(s)s.hidden=false};
  await new Promise(res=>{const g=G;g.ev=need;const iv=setInterval(()=>{if(G!==g||DAY!==d){clearInterval(iv);return res()}const q=performance.now(),dt=(q-last)/1000;last=q;if(g.pause||!T)return;t+=dt;const e=$('#em');if(e){e.style.transform=`scaleX(${Math.max(0,1-t/T)})`;e.className=t<T*.6?'now':''}if(t>T){t=0;miss++;SE.bad();$('#et').innerHTML='<b>서둘러요!</b> 다시 말해 줄게요.';say()}},80);
   B.forEach((b,i)=>b.onclick=()=>{if(b.disabled||busy||PAUSED)return;const k=tiles[i].tag;if(need[k]>0){need[k]--;left--;SE.stamp?SE.stamp():SE.put();b.classList.add(o.keep?'yes':'took');b.disabled=!o.keep;if(!left){busy=true;clearInterval(iv);res()}}else{miss++;SE.bad();b.classList.remove('no');void b.offsetWidth;b.classList.add('no');noteAdd([L(r.ja,r.ko)]);$('#et').innerHTML=o.no||'그건 아니에요. 다시 들어 봐요.';say()}})});
  alive(d);G.ev=null;await wait(260);if(r.ok){const e=document.createElement('div');e.className='mebub jp';e.innerHTML=jp(r.ok[0]);$('#st').append(e);await sayAll(d,r.ok[0],{who:'me',pitch:1.15,rate:1.1});e.remove()}
  SE.ok();if(r.re){await show(id,'bright');$('#bub').innerHTML=bubHTML(id,...r.re);d.redo=()=>speak(r.re[0],V);await sayAll(d,r.re[0],V)}B.forEach(b=>b.classList.remove('yes'))}
 d.max+=2;d.got+=miss>2?0:miss?1:2;$('#pan').innerHTML='';return miss}

/* 1일차: 스즈키 할머니의 동전 지갑 */
const COIN=[500,100,100,100,100,50,50,10,10,10,10,10],PRICE=[['六百四十円{ろっぴゃくよんじゅうえん}','640엔',640],['八百七十円{はっぴゃくななじゅうえん}','870엔',870],['三百八十円{さんびゃくはちじゅうえん}','380엔',380]];
const coins=d=>special(d,'suzuki',async()=>{const [pj,pk,sum]=pick(PRICE);let miss=0;
 await say(d,'suzuki','ごめんなさいね。小銭{こぜに}が、よく見{み}えないの。','미안해요. 동전이 잘 안 보여서.','hmm',{cap:'스즈키 할머니가 동전 지갑을 통째로 내밀었어요.',next:'도와드리기'});
 const ask=[`${pj}、取{と}ってくださる？`,`${pk}, 꺼내 주시겠어요?`];await show('suzuki','normal');$('#bub').innerHTML=bubHTML('suzuki',...ask);const V={pitch:who('suzuki').pitch,rate:who('suzuki').rate,lip:1},talkIt=()=>{hush();return speak(ask[0],V)};d.redo=talkIt;talkIt();
 $('#pan').innerHTML=`<p class="cap2" id="et">동전을 눌러 <b>말한 만큼</b> 꺼내요.${mode==='easy'?' 지금 <b id="cs">0엔</b>':''}</p><div class="coins">${COIN.map((c,i)=>`<button data-i="${i}" class="c${c}" aria-label="${c}엔">${c}</button>`).join('')}</div><button class="cta" id="cg">${two('こちらでよろしいですか？','이만큼 맞는지 확인하기')}</button><div class="mini"><button id="re">다시 듣기</button>${mode==='easy'?'':'<button id="mean">뜻 보기</button>'}</div>`;
 const on=()=>[...document.querySelectorAll('.coins .on')].reduce((a,b)=>a+COIN[+b.dataset.i],0);document.querySelectorAll('.coins button').forEach(b=>b.onclick=()=>{b.classList.toggle('on');tone(1700,0,.12,.05);if($('#cs'))$('#cs').textContent=on()+'엔'});$('#re').onclick=talkIt;if($('#mean'))$('#mean').onclick=()=>{$('#bub small').hidden=false};if(G)G.coin=sum;
 for(;;){await new Promise(r=>$('#cg').onclick=r);alive(d);if(on()===sum)break;miss++;SE.bad();noteAdd([L(...ask)]);await show('suzuki','hmm');$('#bub').innerHTML=bubHTML('suzuki','あら、ちょっと違{ちが}うみたい。','어머, 조금 다른 것 같아요.',true);await sayAll(d,'あら、ちょっと違{ちが}うみたい。',V);await wait(250);$('#bub').innerHTML=bubHTML('suzuki',...ask);talkIt()}
 if(G)G.coin=0;SE.ok();d.max+=2;d.got+=miss>1?0:miss?1:2;await say(d,'suzuki','まあ、助{たす}かったわ。……お礼{れい}に、飴{あめ}をどうぞ。','어머, 덕분에 살았네. …고마우니까 사탕 하나 받아요.','happy',{cap:miss?'':'한 번에 딱 맞게 꺼냈어요!'})});

/* 2일차: 트럭 싣기 */
async function truck(d){await scene('19:00','트럭 도착','#1b2a5a');SE.horn();const c=(k,n)=>Array(n).fill(0).map(()=>({tag:k,img:'box',label:CITY[k][0],ko:CITY[k][1]}));
 await say(d,'rin','トラックが来{き}た！言{い}った箱{はこ}だけ、渡{わた}して！','트럭 왔다! 내가 말한 상자만 건네줘!','bright',{cap:'도쿄로 가는 상자는 다음 트럭이 가져가요.',next:'상자 싣기'});
 const tiles=[...c('sapporo',3),...c('fukuoka',2),...c('okinawa',1),...c('tokyo',2),...c('osaka',2)].sort(()=>Math.random()-.5);
 const m=await pickOut(d,'rin',tiles,[{ja:'札幌{さっぽろ}行{ゆ}きを、二{ふた}つ！',ko:'삿포로행 두 개!',need:{sapporo:2}},{ja:'次{つぎ}、福岡{ふくおか}と沖縄{おきなわ}を、一{ひと}つずつ！',ko:'다음, 후쿠오카랑 오키나와 하나씩!',need:{fukuoka:1,okinawa:1}},{ja:'最後{さいご}！ 東京{とうきょう}以外{いがい}、全部{ぜんぶ}！',ko:'마지막! 도쿄 빼고 전부!',need:{sapporo:1,fukuoka:1,osaka:2},m:'hmm',re:['出発{しゅっぱつ}！ 間{ま}に合{あ}った〜！','출발! 시간 맞췄다~!']}],{tip:'상자에 적힌 도시를 읽고 눌러요.',time:13,no:'<b>그 상자가 아니에요.</b> 다시 들어 봐요.'});SE.horn();return m}

/* 3일차: 이름을 모르는 물건 */
const RID=[['ice','白{しろ}くて、つめたくて、あまい！','하얗고 차갑고 달아요!'],['mikan','まるくて、オレンジ色{いろ}！ くだもの！','동그랗고 주황색! 과일!'],['coffee','黒{くろ}くて、にがい飲{の}み物{もの}！','검고 쓴 음료!'],['cupnoodle','お湯{ゆ}を入{い}れて、三分{さんぷん}待{ま}つ！','뜨거운 물을 넣고 3분 기다려요!'],['milk','牛{うし}さんの、白{しろ}い飲{の}み物{もの}！','소의 하얀 음료!'],['tea','緑色{みどりいろ}の飲{の}み物{もの}！ 日本{にほん}の味{あじ}！','초록색 음료! 일본의 맛!']];
const riddle=d=>special(d,'emma',async()=>{await say(d,'emma','名前{なまえ}、わからない……。でも、ほしい！','이름을 몰라요…. 그런데 갖고 싶어요!','hmm',{cap:'엠마가 두 손으로 모양을 그리며 설명하기 시작했어요.',next:'뭔지 맞혀 보기'});
 const q=[...RID].sort(()=>Math.random()-.5),tiles=[...RID].sort(()=>Math.random()-.5).map(([k])=>({tag:k,img:k,name:GOOD[k][1]}));
 await pickOut(d,'emma',tiles,q.slice(0,3).map(([k,ja,ko],i)=>({ja,ko,m:'bright',need:{[k]:1},ok:[`それは、${GOOD[k][0]}です！`,`그건 ${YE(GOOD[k][1])}!`],re:i<2?['それ！ それです！','그거! 그거예요!']:['名前{なまえ}、おぼえました！ ありがとう！','이름 외웠어요! 고마워요!']})),{keep:1,tip:'설명을 듣고 물건을 골라요. 이름은 내가 알려 줘요.',time:14})});

/* 4일차: 유통기한 골라내기 */
async function expiry(d){await scene('01:10','유통기한 확인','#0b1540');const it=(k,n)=>({tag:k+n,img:k,label:`${n}日`});
 await say(d,'nakai','夜{よる}の仕事{しごと}、もう一{ひと}つ。日付{ひづけ}のチェック。','밤 일이 하나 더 있어. 날짜 확인.','normal',{cap:'날짜 읽는 법이 특별한 날을 조심해요. 四日, 八日, 十日, 二十日…',next:'시작하기'});
 await pickOut(d,'nakai',[it('bread',9),it('bread',10),it('bread',15),it('bread',18),it('milk',8),it('milk',4),it('milk',20),it('bento',10),it('bento',24)].sort(()=>Math.random()-.5),[{ja:'十日{とおか}までのパンとお弁当{べんとう}、下{さ}げて。','ko':'10일까지인 빵이랑 도시락, 빼 줘.',need:{bread9:1,bread10:1,bento10:1}},{ja:'あ、四日{よっか}と八日{ようか}の牛乳{ぎゅうにゅう}が、まだある！すぐ下{さ}げて！','ko':'앗, 4일이랑 8일 우유가 아직 있어! 얼른 빼 줘!',need:{milk4:1,milk8:1},m:'hmm'},{ja:'最後{さいご}に、二十日{はつか}の牛乳{ぎゅうにゅう}を、奥{おく}に入{い}れて。',ko:'마지막으로 20일 우유를 안쪽에 넣어 줘.',need:{milk20:1},re:['完璧{かんぺき}。……ぼくより、目{め}が覚{さ}めてるね。','완벽해. …나보다 잠이 깼네.']}],{date:1,tip:'날짜를 듣고 해당하는 물건을 전부 눌러요.',time:15})}
