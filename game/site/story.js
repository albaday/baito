// 막간 이야기: 놀이 중간에 손님들끼리 마주친다. 그리고 만난 사람들을 모아 보는 손님 수첩
// seat: [왼쪽, 오른쪽], ls: [누가, 일본어, 뜻, 표정, 설명]
async function duo(d,seat,ls,o={}){alive(d);const st=$('#st'),el=$('#cust'),g=G,re=g.retalk,pan=$('#pan');cur=null;hush();$('#bub').innerHTML='';$('#goods').innerHTML='';if($('#pat'))$('#pat').hidden=true;
 const b=document.createElement('div');b.id='cust2';el.after(b);const box=[el,b],mood=[0,0].map((_,i)=>o.mood&&o.mood[i]||calmFace(seat[i])),seen=[false,false];
 const back=big(st);st.classList.add('duo');
 const pic=(i)=>{box[i].innerHTML=`<img class="pup" alt="" src="${Puppet.ok?Puppet.still(seat[i],mood[i]):SRC(seat[i])}">`};
 el.className='';el.classList.remove('gone','in');el.innerHTML='';
 await VEIL;for(const [id,ja,ko,m,cap] of ls){alive(d);const i=seat.indexOf(id),j=1-i;mood[i]=m||calmFace(id);if(seen[j])pic(j);
  if(!seen[i]){box[i].className='in'}
  if(Puppet.ok)Actor.show(box[i],id,mood[i]);else pic(i);
  if(!seen[i]){seen[i]=true;SE.door();void box[i].getBoundingClientRect();await wait(40);box[i].className='';await wait(260);alive(d)}
  box[i].classList.remove('dim');box[j].classList.toggle('dim',seen[j]);st.dataset.who=i;$('#bub').innerHTML=bubHTML(id,ja,ko);
  const talkIt=()=>{hush();return speak(ja,{pitch:who(id).pitch,rate:who(id).rate,lip:1})};d.redo=talkIt;g.retalk=talkIt;talkIt();
  pan.innerHTML=`${cap?`<p class="cap2">${cap}</p>`:''}<button class="cta nxt" id="nx">다음</button><div class="mini"><button id="re">다시 듣기</button>${mode==='easy'?'':'<button id="mean">뜻 보기</button>'}</div>`;
  $('#re').onclick=talkIt;if($('#mean'))$('#mean').onclick=e=>{$('#bub small').hidden=false;e.target.remove()};
  const t0=performance.now();await new Promise(r=>{const ok=()=>performance.now()-t0>280&&r();$('#nx').onclick=ok;st.onclick=e=>{if(!e.target.closest('button'))ok()}});st.onclick=null;hush();SE.put();await wait(150);alive(d)}
 $('#bub').innerHTML='';for(const x of box)x.className='gone';await wait(420);alive(d);if(!g.story)await veil('','다시 일하러 가요');b.remove();el.innerHTML=Puppet.ok?'':'<svg viewBox="0 0 400 286"><g transform="translate(0 66)"><g id="cg"></g></g></svg>';back();delete st.dataset.who;g.retalk=re;cur=null;pan.innerHTML=''}
// 손님 한 명의 이야기: 몇 마디 듣고, 내가 한마디 건네면 대답이 달라진다 (정답은 없다)
async function solo(d,id,ls,q,os,key){alive(d);const st=$('#st'),el=$('#cust'),g=G,re=g.retalk,pan=$('#pan');
 cur=null;hush();$('#bub').innerHTML='';$('#goods').innerHTML='';if($('#pat'))$('#pat').hidden=true;const back=big(st);g.retalk=()=>d.redo&&d.redo();SE.door();
 for(const [ja,ko,m,cap,nx] of ls)await say(d,id,ja,ko,m,{cap,next:nx});
 const i=await tell(d,q,os);if(key)store.set(key,i);await say(d,id,...os[i].re);
 await gone();alive(d);if(!g.story)await veil('','다시 일하러 가요');back();g.retalk=re;pan.innerHTML=''}
// 끝까지 말하게 한다. 일시정지로 끊기면 다시 말한다
async function sayAll(d,ja,o){for(;;){hush();const ok=await speak(ja,o);alive(d);if(ok)return;await wait(120);alive(d)}}
const mids=n=>MID[n]().filter(x=>x.at),mid=(n,k)=>MID[n]().find(x=>x.k===k).run(DAY); // at 있는 것만 놀이 중간에, 나머지는 자기 장면에서
// 놀이 도중 정해진 손님 수가 지나면 막간을 튼다. 시계와 손님은 그동안 멈춘다
async function interlude(g,after){const d=DAY,m=d&&d.mids&&d.mids[0];if(!m||g.solo||g.n<m.at)return true;d.mids.shift();g.mid=1;try{await veil();$('#pan').innerHTML='';await m.run(d)}catch(e){if(e!==EXIT)throw e;return false}g.mid=0;if(G!==g)return false;await VEIL;if(G!==g)return false;if(after)after();return true}

const MID={
 1:()=>[{at:4,run:d=>duo(d,['yamada','tanaka'],[
   ['yamada','おう、田中{たなか}！まだ走{はし}ってるのか。','어이, 다나카! 아직도 뛰어다니냐.','bright','계산하고 나가던 야마다가 뛰어 들어온 다나카와 딱 마주쳤어요.'],
   ['tanaka','や、山田{やまだ}先輩{せんぱい}！？','야, 야마다 선배?!','worry'],
   ['yamada','高校{こうこう}の野球部{やきゅうぶ}の頃{ころ}から、変{か}わらないな。','고등학교 야구부 때랑 똑같네.','happy','둘은 고등학교 야구부 선후배였어요!'],
   ['tanaka','先輩{せんぱい}も、毎日{まいにち}唐揚{からあ}げですよね！','선배도 매일 가라아게잖아요!','bright']])},
  {at:8,run:coins},
  {k:'miya',run:d=>duo(d,['miyamoto','rin'],[
   ['miyamoto','……なるほど。いいお店{みせ}ですね。','…그렇군요. 좋은 가게네요.','gentle','미야모토 씨는 계산이 끝나도 수첩에 무언가를 적고 있어요.'],
   ['rin','あの人{ひと}、いつもメモしてるの。……なんでだろう？','저 사람, 늘 메모해. …왜일까?','hmm','린 선배가 작은 목소리로 속삭였어요.']])}],
 2:()=>[{k:'sato',run:d=>solo(d,'sato',[
   ['昨日{きのう}の電球{でんきゅう}、買{か}いまちがえました……。','어제 산 전구, 잘못 샀어요….','hmm','어제 전구를 사 간 대학생 사토예요.'],
   ['ピンクだったんです。部屋{へや}が、ずっと夕焼{ゆうや}けで。','분홍색이었어요. 방이 계속 노을 같아서.','hmm'],
   ['一人暮{ひとりぐ}らし、まだ三日目{みっかめ}なんです。','혼자 산 지 아직 사흘째예요.','normal','사토는 이번 주에 처음 집을 떠나 혼자 살기 시작했어요.','한마디 건네기']],'사토에게 뭐라고 할까요?',[
   {ja:'私{わたし}も、バイト二日目{ふつかめ}です。',ko:'저도 알바 이틀째예요.',re:['えっ、お互{たが}い、始{はじ}めたばかりですね！……なんか、安心{あんしん}しました。','어, 둘 다 이제 막 시작했네요! …왠지 마음이 놓여요.','bright']},
   {ja:'夕焼{ゆうや}けの部屋{へや}、いいですね。',ko:'노을 방, 멋지네요.',re:['そ、そうですか？ じゃあ、このままにします！','그, 그런가요? 그럼 그대로 둘게요!','bright']},
   {ja:'白{しろ}い電球{でんきゅう}は、あちらです。',ko:'하얀 전구는 저쪽이에요.',re:['ありがとうございます！……あ、やっぱりピンクも好{す}きかも。','감사합니다! …아, 그런데 분홍색도 좋은 것 같아요.','hmm']}],'baito2-sato')},
  {at:4,run:d=>duo(d,['miyamoto','rin'],[
   ['miyamoto','今日{きょう}、店長{てんちょう}さんは？','오늘 점장님은요?','normal'],
   ['rin','店長{てんちょう}は今日{きょう}、休{やす}みです。……何{なに}かご用{よう}ですか？','점장님은 오늘 쉬세요. …무슨 일이신가요?','hmm'],
   ['miyamoto','いえ。……相変{あいか}わらず、お忙{いそが}しいんですね。','아뇨. …여전히 바쁘시네요.','normal','미야모토 씨가 또 수첩에 무언가를 적었어요.'],
   ['rin','……「相変{あいか}わらず」？','…"여전히"?','hmm','린 선배가 고개를 갸웃했어요.']])}],
 3:()=>[{k:'leo',run:d=>solo(d,'leo',[
   ['昨日{きのう}ね、となりの駅{えき}まで行{い}きたかったんだ。','어제 말이야, 옆 역까지 가려고 했거든.','normal','계산을 마친 레오가 신나서 이야기를 시작했어요.'],
   ['でも、電車{でんしゃ}で寝{ね}ちゃって……京都{きょうと}に着{つ}いた！','근데 전철에서 잠들어서… 교토에 도착했어!','hmm'],
   ['そこで食{た}べたラーメン、人生{じんせい}で一番{いちばん}だった！','거기서 먹은 라멘이 내 인생 최고였어!','happy','레오는 계획이 틀어질 때마다 노트에 별을 그린대요.','한마디 건네기']],'레오에게 뭐라고 할까요?',[
   {ja:'迷子{まいご}も、わるくないですね。',ko:'길을 잃는 것도 나쁘지 않네요.',re:['でしょ！？ 迷子{まいご}は、旅{たび}のおまけだよ！','그렇지?! 길 잃기는 여행의 덤이야!','happy']},
   {ja:'次{つぎ}は、起{お}きていてくださいね。',ko:'다음엔 깨어 계세요.',re:['むり！ 日本{にほん}の電車{でんしゃ}、気持{きも}ちよすぎる！','무리야! 일본 전철은 너무 편해!','bright']},
   {ja:'そのラーメン、食{た}べたいです！',ko:'그 라멘, 먹고 싶어요!',re:['じゃあ、寝{ね}ながら行{い}って！ 着{つ}くから！','그럼 자면서 가! 도착할 거야!','happy']}],'baito2-leo')},
  {at:3,run:riddle},
  {k:'miya',run:d=>duo(d,['miyamoto','tencho'],[
   ['tencho','あの……もしかして、本部{ほんぶ}の方{かた}ですか？','저… 혹시 본부에서 오신 분인가요?','hmm','점장님이 용기를 내서 물어봤어요.'],
   ['miyamoto','……ふふ。ただの、お客{きゃく}ですよ。','…후후. 그냥 손님이에요.','bright'],
   ['tencho','そ、そうですか……。あれ、その話{はな}し方{かた}、どこかで……。','그, 그렇군요…. 어라, 그 말투 어디선가….','hmm','미야모토 씨는 더 말하지 않고, 웃으며 돌아섰어요.']])}]};
