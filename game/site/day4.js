// 4일차: 맞장구. 밤 손님의 사연을 들으며 알맞은 맞장구를 치면 마음이 열리고 숨은 이야기가 나온다
const AIZ={hee:['へえ〜！','오~! (관심)'],ee:['えっ！？','네?! (놀람)'],sore:['それで、それで？','그래서요? (다음)'],taihen:['大変{たいへん}ですね……。','힘드시겠어요 (위로)'],yokatta:['よかったですね！','잘됐네요! (기쁨)']};
const OFF={yokatta:['……よくは、ないかな。','…좋은 일은 아닌데.'],taihen:['ん？ 大変{たいへん}じゃないよ。','응? 힘든 일은 아닌데.'],ee:['そんなに、びっくりする？','그렇게 놀랄 일이야?'],sore:['……ちょっと、待{ま}って。','…잠깐만.'],hee:['……うん。','…응.'],none:['……聞{き}いてる？','…듣고 있어?']};
const OFFT={yokatta:['……よくは、ないです。','…좋은 일은 아니에요.'],taihen:['あ、大変{たいへん}じゃないですよ。','아, 힘든 일은 아니에요.'],ee:['そんなに、びっくりします？','그렇게 놀랄 일인가요?'],sore:['……ちょっと、待{ま}ってください。','…잠깐만요.'],hee:['……はい。','…네.'],none:['……聞{き}いてます？','…듣고 계세요?']};
// 끝까지 말하게 한다. 일시정지로 끊기면 다시 말한다
async function sayAll(d,ja,o){for(;;){hush();const ok=await speak(ja,o);alive(d);if(ok)return;await wait(120);alive(d)}}
/* ls: [일본어, 뜻, 가장 좋은 맞장구들, 괜찮은 맞장구들, 표정]  o.secret: 마음이 열리면 이어지는 말들 */
async function listen(d,id,ls,o={}){alive(d);const T={easy:0,basic:7,real:4.7}[mode],off=id==='tanaka'?OFFT:OFF,V={pitch:who(id).pitch,rate:who(id).rate,lip:1};let sum=0,run=0;const wrong=[];d.x.ai=d.x.ai||{n:0,ok:0};
 $('#pan').innerHTML=`<div class="heart"><small>마음</small><div><i id="hb"></i></div><span id="hx"></span></div><p class="cap2" id="at"></p><div class="aiz" id="az">${Object.entries(AIZ).map(([k,[j,ko]])=>`<button data-k="${k}" disabled><span class="jp">${jp(j)}</span>${mode==='easy'?`<small>${ko}</small>`:''}</button>`).join('')}</div><div class="tmb"><i id="tm"></i></div>`;
 const heart=()=>{$('#hb').style.width=Math.min(100,sum/(2*ls.length)*100)+'%'},tip=t=>$('#at').innerHTML=t;heart();
 for(let n=0;n<ls.length;n++){alive(d);const [ja,ko,best,ok,m]=ls[n],bs=[...$('#az').children];alive(d);bs.forEach(b=>{b.disabled=true;b.className=''});$('#tm').style.transform='scaleX(0)';tip(o.tut?'끝까지 들어요.':'듣는 중…');await show(id,m||'normal');alive(d);$('#bub').innerHTML=bubHTML(id,ja,ko);await sayAll(d,ja,V);
  tip(o.tut?`<b>지금!</b> ${mode==='easy'?'반짝이는 맞장구를 쳐 봐요.':'어울리는 맞장구를 쳐 봐요.'}`:'<b>지금 맞장구!</b>');bs.forEach(b=>{b.disabled=false;if(o.tut&&mode==='easy'&&b.dataset.k===best[0])b.classList.add('hint')});if(G)G.ai={best,ok};
  // 말이 끝나고 2.7초 안이면 '딱 좋은 때'
  let t=0,last=performance.now();const g=G;const k=await new Promise(r=>{const iv=setInterval(()=>{if(G!==g){clearInterval(iv);return r('none')}const q=performance.now(),dt=(q-last)/1000;last=q;if(g.pause)return;t+=dt;const L=T&&!o.tut?T:2.7,e=$('#tm');if(e){e.style.transform=`scaleX(${Math.max(0,1-t/L)})`;e.className=t<2.7?'now':''}if(T&&!o.tut&&t>T){clearInterval(iv);r('none')}},60);bs.forEach(b=>b.onclick=()=>{clearInterval(iv);r(b.dataset.k)})});alive(d);
  if(G)G.ai=null;const s=k==='none'?0:best.includes(k)?2:ok.includes(k)?1:0,b=bs.find(x=>x.dataset.k===k);bs.forEach(x=>{x.disabled=true;x.classList.remove('hint')});if(b)b.className=['r0','r1','r2'][s];
  d.x.ai.n++;if(s===2)d.x.ai.ok++;sum+=s;run=s===2?run+1:0;heart();$('#hx').textContent=run>1?`${run}번 연속 딱!`:'';
  if(k!=='none'){const e=document.createElement('div');e.className='mebub jp';e.innerHTML=jp(AIZ[k][0]);$('#st').append(e);if(s===2)SE.ok();else SE.put();await sayAll(d,AIZ[k][0],{pitch:1.15,rate:1.15});e.remove()}else SE.bad();
  if(s===2&&t<2.7)pop('딱 좋은 때!','y');
  if(s===0){noteAdd([L(ja,ko)]);wrong.push([ja,ko,best[0]]);await show(id,'hmm');$('#bub').innerHTML=bubHTML(id,...off[k],true);tip(k==='none'?'너무 오래 말이 없으면 상대가 불안해져요.':'앗, 이 말에는 조금 어색했어요.');await sayAll(d,off[k][0],V);await wait(500)}else await wait(180)}
 alive(d);const q=sum/(2*ls.length),open=q>=.55;d.max+=o.tut?0:4;d.got+=o.tut?0:Math.round(q*4);$('#pan').innerHTML='';
 if(!o.tut){const r=hearts();if(open)r[id]=1;store.set('baito2-open',r);d.x.ai.op=(d.x.ai.op||0)+(open?1:0);if(open){SE.ok();pop('마음이 열렸어요!','y');for(const l of o.secret)await say(d,id,...l)}else await say(d,id,id==='tanaka'?'……すみません、長{なが}くなりました。':'……まあ、いいや。また今度{こんど}な。',id==='tanaka'?'…죄송해요, 이야기가 길어졌네요.':'…뭐, 됐어. 다음에 얘기하지.','gentle',{cap:'하려던 말이 하나 더 있었던 것 같아요. 다음에 다시 들어 봐요.'})}
 if(wrong.length){$('#pan').innerHTML=`<div class="miss"><h3>이럴 땐 이렇게</h3><ul>${wrong.slice(0,2).map(([a,b,k])=>`<li><b>${furi(a)}</b>${b}<br><strong class="jp">${furi(AIZ[k][0])}</strong> ${AIZ[k][1]}</li>`).join('')}</ul></div><button class="cta" id="nx">다음</button>`;await new Promise(r=>$('#nx').onclick=r);alive(d)}
 return open}

/* ── 나카이의 그림 노트: 게임 속 그림을 연필 그림으로 바꾼다 ── */
async function sketch(id,mood){const im=new Image;im.src=Puppet.ok?Puppet.still(id,mood):SRC(id);try{await im.decode()}catch(e){return SRC(id)}const W=240,H=Math.round(W*im.height/im.width),c=document.createElement('canvas'),s=document.createElement('canvas');c.width=W;c.height=H;s.width=Math.round(W/7);s.height=Math.round(H/7);const x=c.getContext('2d'),y=s.getContext('2d');
 try{x.fillStyle='#fff';x.fillRect(0,0,W,H);x.drawImage(im,0,0,W,H);const p=x.getImageData(0,0,W,H),a=p.data;for(let i=0;i<a.length;i+=4){const v=.3*a[i]+.59*a[i+1]+.11*a[i+2];a[i]=a[i+1]=a[i+2]=v}x.putImageData(p,0,0);
  y.imageSmoothingEnabled=true;y.drawImage(c,0,0,s.width,s.height);x.imageSmoothingEnabled=true;const o=document.createElement('canvas');o.width=W;o.height=H;const z=o.getContext('2d');z.imageSmoothingQuality='high';z.drawImage(s,0,0,W,H);const b=z.getImageData(0,0,W,H).data;
  for(let i=0;i<a.length;i+=4){const v=Math.min(255,a[i]*255/Math.max(1,b[i])),q=Math.max(0,Math.min(255,(v-150)*2.4)),t=Math.min(q,150+a[i]*.45);a[i]=t*.96+6;a[i+1]=t*.95+4;a[i+2]=t*.9+8}x.putImageData(p,0,0);return c.toDataURL('image/png')}catch(e){return im.src}}

/* ── 4일차 장면 ── */
const NT='#0b1540';
async function e1(d){scene('22:00','밤 출근',NT,.36);SE.door();
 await say(d,'nakai','おはよう〜。……あ、もう夜{よる}か。','안녕~. …아, 벌써 밤이구나.','normal',{cap:'4일차. 오늘은 밤 10시부터 새벽 3시까지, 나카이 씨와 둘이에요.'});
 await say(d,'nakai','夜{よる}はね、話{はな}したい人{ひと}が来{く}るんだ。','밤에는 말이야, 이야기하고 싶은 사람이 와.','gentle');await recall(d,'22:05','nakai')}
async function e2(d){scene('22:20','맞장구 배우기',NT,.36);
 await say(d,'nakai','黙{だま}って聞{き}くと、相手{あいて}は不安{ふあん}になるんだ。','가만히 듣고만 있으면 상대는 불안해져.','normal',{cap:'일본에서는 듣는 사람이 중간중간 <b>맞장구(あいづち)</b>를 쳐 줘요.'});
 await say(d,'nakai','ぼくの話{はなし}で、練習{れんしゅう}してみて。','내 이야기로 연습해 봐.','bright',{next:'맞장구 쳐 보기'});
 await listen(d,'nakai',[['さっき、朝{あさ}ごはんを食{た}べたんだ。','아까 아침밥을 먹었거든.',['ee','hee'],['sore'],'normal'],['カレーを、三杯{さんばい}。','카레를 세 그릇.',['ee'],['hee','sore'],'bright'],['……食{た}べすぎて、おなかが痛{いた}い。','…너무 먹어서 배가 아파.',['taihen'],['ee','sore'],'hmm']],{tut:1});
 await say(d,'nakai','いいね。話{はな}しやすいよ。','좋네. 말하기 편해.','happy',{next:'밤 손님 맞이하기'})}
async function e3(d){scene('23:10','야마다의 밤',NT,.4);SE.door();
 await say(d,'yamada','おう。……今日{きょう}は、ちょっと話{はなし}、いいか？','어이. …오늘은 잠깐 얘기 좀 해도 되나?','hmm',{cap:'쉬는 날인데도 야마다가 찾아왔어요. 가라아게도 집지 않고요.',next:'이야기 듣기'});
 const op=await listen(d,'yamada',[['娘{むすめ}がな、韓国{かんこく}に留学{りゅうがく}するんだ。','딸이 말이야, 한국으로 유학을 가.',['hee','ee'],['yokatta','sore'],'normal'],['小{ちい}さい頃{ころ}からの夢{ゆめ}だったんだ。','어릴 때부터 꿈이었거든.',['yokatta','hee'],['sore'],'bright'],['でもな……昨日{きのう}、けんかしちまった。','근데… 어제 싸우고 말았어.',['ee','sore'],['taihen'],'hmm'],['「行{い}くな」って、言{い}っちまったんだ。','"가지 마"라고 말해 버렸어.',['taihen','sore'],['ee'],'hmm'],['それから、一言{ひとこと}も話{はな}してない。','그 뒤로 한마디도 안 했어.',['taihen'],['sore','ee'],'hmm']],
  {secret:[['本当{ほんとう}は……「いってらっしゃい」って、言{い}いたかった。','사실은… "잘 다녀와"라고 말하고 싶었어.','hmm',{cap:'야마다가 모자를 벗고 처음으로 작게 말했어요.'}]]});
 if(op){const i=await tell(d,'야마다에게 어떤 한국어를 알려 줄까요?',[{ja:'「チャル、ダニョワ。」',ko:'잘 다녀와.'},{ja:'「ポゴ、シプルコヤ。」',ko:'보고 싶을 거야.'},{ja:'「ファイティン！」',ko:'파이팅!'}]);store.set('baito2-yamada4',i);
  await say(d,'yamada',...[['チャル、ダニョワ……。よし、空港{くうこう}で言{い}う。','잘, 다녀와…. 좋아, 공항에서 말할게.','happy'],['ポゴ、シプルコヤ……。言{い}ったら、泣{な}くな。俺{おれ}が。','보고, 싶을 거야…. 말하면 울겠네. 내가.','hmm'],['ファイティン！……お、これは言{い}いやすい！','파이팅! …오, 이건 말하기 쉽네!','bright']][i])}
 await say(d,'yamada','……唐揚{からあ}げ、二{ふた}つくれ。娘{むすめ}の分{ぶん}も。','…가라아게 두 개 줘. 딸 것도.','gentle');await gone()}
async function e4(d){scene('00:30','다나카의 밤',NT,.44);SE.door();
 await say(d,'tanaka','こんばんは。……今日{きょう}は、走{はし}ってませんよ。','안녕하세요. …오늘은 안 뛰었어요.','gentle',{cap:'막차에서 내린 다나카가 처음으로 천천히 들어왔어요.',next:'이야기 듣기'});
 await listen(d,'tanaka',[['明日{あした}、息子{むすこ}の発表会{はっぴょうかい}なんです。','내일 아들 학예회예요.',['hee','yokatta'],['sore','ee'],'bright'],['役{やく}は……木{き}です。','역할은… 나무예요.',['ee','hee'],['sore','yokatta'],'normal'],['今{いま}まで三回{さんかい}、仕事{しごと}で行{い}けませんでした。','지금까지 세 번, 일 때문에 못 갔어요.',['taihen'],['sore'],'hmm'],['でも、明日{あした}は休{やす}みを取{と}ったんです！','그런데 내일은 휴가를 냈어요!',['yokatta'],['hee','ee'],'bright'],['実{じつ}は、会社{かいしゃ}を休{やす}むの、十年{じゅうねん}ぶりで。','사실 회사를 쉬는 게 10년 만이에요.',['ee'],['hee','taihen'],'normal']],
  {secret:[['木{き}のせりふ、一{ひと}つだけ、あるんです。','나무한테 대사가 딱 하나 있어요.','gentle'],['「がんばって」って。……ぼくに、言{い}ってる気{き}がして。','"힘내"래요. …저한테 하는 말 같아서요.','gentle',{cap:'1일차에 주운 편지에도 「がんばって」라고 쓰여 있었어요.'}]]});
 await say(d,'tanaka','お弁当{べんとう}、温{あたた}めなくていいです。ゆっくり帰{かえ}ります。','도시락 안 데워도 돼요. 천천히 갈게요.','happy');await gone()}
async function e5(d){scene('01:40','나카이의 노트',NT,.46);$('#goods').innerHTML='';
 $('#pan').innerHTML='<p class="cap2">손님이 뚝 끊긴 시간. 계산대 밑에서 낡은 노트를 발견했어요.</p>';const P=[['suzuki','happy'],['kimura','stern'],['sato','hmm'],['yamada','bright']],im=await Promise.all(P.map(p=>sketch(...p)));alive(d);
 $('#pan').innerHTML=`<p class="cap2">손님이 뚝 끊긴 시간. 계산대 밑에서 낡은 노트를 발견했어요.</p><div class="book">${im.map((s,i)=>`<figure><img src="${s}" alt="${who(P[i][0]).n} 연필 그림"></figure>`).join('')}</div><button class="cta" id="nx">노트 덮기</button>`;$('#st').classList.add('empty');await new Promise(r=>$('#nx').onclick=r);alive(d);$('#st').classList.remove('empty');SE.put();
 await say(d,'nakai','あ……見{み}ちゃった？','아… 봐 버렸어?','hmm',{next:'이야기 듣기'});
 const op=await listen(d,'nakai',[['実{じつ}は、漫画家{まんがか}になりたくて。','사실 만화가가 되고 싶거든.',['hee','ee'],['sore','yokatta'],'normal'],['もう十二回{じゅうにかい}、落{お}ちたんだけどね。','벌써 열두 번 떨어졌지만.',['taihen','ee'],['sore'],'hmm'],['でも昨日{きのう}、出版社{しゅっぱんしゃ}から電話{でんわ}が来{き}た。','그런데 어제 출판사에서 전화가 왔어.',['sore','ee'],['hee','yokatta'],'normal'],['「もう一度{いちど}、見{み}せてください」って！','"한 번 더 보여 주세요"래!',['yokatta'],['ee','hee'],'bright']],
  {secret:[['主人公{しゅじんこう}はね……新人{しんじん}の店員{てんいん}なんだ。','주인공은 말이야… 신입 점원이야.','gentle',{cap:'노트 마지막 장에는 계산대에 선 내가 그려져 있었어요.'}]]});
 const y=store.get('baito2-why',null);if(op&&y!=null)await say(d,'nakai',`最初{さいしょ}のせりふは……「${WHY[y][0]}」`,`첫 대사는… "${WHY[y][1]}"`,'gentle',{cap:'첫날 린 선배에게 한 내 대답이었어요. 린 선배한테 들었대요.'});
 if(op){const i=await tell(d,'만화 제목을 골라 줄까요?',[{ja:'「アルバイト初日{しょにち}」',ko:'알바 첫날'},{ja:'「夜{よる}のミナトマート」',ko:'밤의 미나토마트'},{ja:'「温{あたた}めますか？」',ko:'데워 드릴까요?'}]);store.set('baito2-title',i);await say(d,'nakai',...[['いいね。全部{ぜんぶ}、あの日{ひ}から始{はじ}まったもんね。','좋네. 전부 그날부터 시작됐으니까.','bright'],['かっこいい。ちょっと、こわそうだけど。','멋있다. 조금 무서울 것 같지만.','bright'],['……それ、泣{な}ける話{はなし}になりそう。','…그거, 눈물 나는 이야기가 될 것 같아.','gentle']][i])}}
async function e6(d){scene('02:30','본부에서 온 봉투',NT,.5);
 await say(d,'nakai','……これ、店長{てんちょう}が捨{す}てようとしてた。','…이거, 점장님이 버리려고 했어.','hmm',{cap:'나카이 씨가 구겨진 종이를 폈어요.',next:'읽어 보기'});
 const doc=`<div class="doc jp"><b>${mode==='real'?'ミナトマート各店へ':furi('ミナトマート 各店{かくてん}へ')}</b><p>${jp('閉店{へいてん}を検討{けんとう}しています。')}</p><p>${jp('日曜日{にちようび}に、最後{さいご}の審査{しんさ}をします。')}</p><p>${jp('審査員{しんさいん}は、もうお店{みせ}に通{かよ}っています。')}</p><i>${jp('本部{ほんぶ}')}</i></div>`,os=[['이 가게의 문을 닫을지, 일요일에 마지막으로 심사한다',1],['일요일에는 가게를 쉬고 대청소를 한다',0],['일요일부터 24시간 영업을 시작한다',0]].sort(()=>Math.random()-.5);
 $('#st').classList.add('empty');$('#pan').innerHTML=`${doc}<p class="ask">무슨 내용일까요?</p><div class="opts">${os.map((o,i)=>`<button class="op" data-i="${i}">${o[0]}</button>`).join('')}</div>`;const k=await new Promise(r=>$('#pan').querySelectorAll('.op').forEach(b=>b.onclick=()=>r(+b.dataset.i)));alive(d);d.max+=2;const ok=os[k][1];d.got+=ok?2:0;if(ok)SE.ok();else SE.bad();$('#st').classList.remove('empty');
 $('#pan').innerHTML=`<div class="miss"><h3>${ok?'맞아요':'다시 읽어 보면'}</h3><ul><li><b>${furi('閉店{へいてん}')}</b>가게 문을 닫는 것</li><li><b>${furi('検討{けんとう}')}</b>아직 정하지 않고 따져 보는 중</li><li><b>${furi('審査{しんさ}')}</b>살펴보고 합격인지 정하는 것</li><li><b>${furi('通{かよ}う')}</b>정기적으로 다니다</li></ul></div><button class="cta" id="nx">다음</button>`;await new Promise(r=>$('#nx').onclick=r);alive(d);
 await say(d,'nakai','だから……一週間{いっしゅうかん}、だったんだ。','그래서… 일주일이었던 거야.','hmm',{cap:'첫날 점장님이 "딱 일주일만"이라고 한 이유를 이제 알았어요.'});
 await say(d,'nakai','この店{みせ}……なくなるかも。','이 가게… 없어질지도 몰라.','hmm');await say(d,'nakai','でも、まだ決{き}まってない。日曜日{にちようび}まで、あるよ。','그래도 아직 정해진 건 아니야. 일요일까지 시간이 있어.','gentle');
 await say(d,'nakai','審査員{しんさいん}って……だれだと思{おも}う？','심사원 말이야… 누구라고 생각해?','hmm',{next:'떠올려 보기'});
 const w=await tell(d,'이미 가게에 오고 있다는 심사원은 누구일까요?',[{ja:'宮本{みやもと}さん……？',ko:'미야모토 씨…?'},{ja:'木村{きむら}さん……？',ko:'기무라 씨…?'},{ja:'……わかりません。',ko:'…모르겠어요.'}],'아직은 아무도 몰라요.');store.set('baito2-suspect',w);
 await say(d,'nakai',...[['ぼくも、そう思{おも}う。いつも、メモしてるし。','나도 그렇게 생각해. 늘 메모하잖아.','hmm'],['あはは、まさか。あの木村{きむら}さんが？','아하하, 설마. 그 기무라 씨가?','bright'],['だよね。みんな、いいお客{きゃく}さんだもん。','그렇지. 다들 좋은 손님이니까.','gentle']][w])}
async function e7(d){scene('03:00','퇴근',NT,.5);const g=grade(d);SE.ok();await say(d,'nakai',g.ja,g.ko,g.star>3?'happy':g.star>1?'bright':'gentle',{cap:`나카이 씨의 평가 ${'★'.repeat(g.star)}${'☆'.repeat(5-g.star)}${g.raise?` · 시급 +${g.raise}엔`:''}`})}
async function e8(d){const a=d.x.ai||{n:0,ok:0,op:0};d.rows=()=>[['딱 맞는 맞장구',`${a.ok}/${a.n}번`],['마음을 연 사람',`${a.op||0}/3명`]];const put=lineUI(d,'rin','リン','03:20');
 await put('起{お}きてる？','깨어 있어?');await reply(d,put,[['今{いま}、バイト終{お}わったところ。','지금 막 알바 끝났어.','おつかれ！夜{よる}の店{みせ}、静{しず}かだったでしょ？','수고했어! 밤의 가게, 조용했지?'],['寝{ね}てます。','자고 있어요.','起{お}きてるじゃん！','깨어 있잖아!'],['先輩{せんぱい}こそ、なんで起{お}きてるんですか？','선배야말로 왜 깨어 있어요?','……ちょっと、眠{ねむ}れなくて。','…좀, 잠이 안 와서.']]);
 await put('明日{あした}、話{はな}したいことがあるの。','내일, 하고 싶은 얘기가 있어.');await put('……変{へん}な声{こえ}で笑{わら}わないでね？','…이상한 소리로 웃지 마?');await lineEnd(d)}
DAYS[4]={title:'밤에 오는 사람들',sub:'맞장구 치기',who:'nakai',night:1,tease:'나카이와 밤 근무를 해요. 손님의 사연을 들으며 맞장구를 치면, 마음이 열려 숨은 이야기가 나와요.',ev:[[.88,'みんな、また話{はな}しに来{く}るよ。きみに。','다들 또 이야기하러 올 거야. 너한테.',60],[.72,'聞{き}き上手{じょうず}だね。','잘 들어 주는구나.',40],[.55,'夜勤{やきん}、向{む}いてるかも。','야간 근무, 잘 맞을지도.',20],[.35,'あいづち、少{すこ}しずつ慣{な}れるよ。','맞장구는 조금씩 익숙해져.',10],[-1,'聞{き}いてくれるだけで、うれしいもんだよ。','들어 주는 것만으로도 기쁜 거야.',0]],sc:[['밤 출근',e1],['맞장구 배우기',e2],['야마다의 밤',e3],['다나카의 밤',e4],['나카이의 노트',e5],['본부에서 온 봉투',e6],['퇴근',e7],['새벽 LINE',e8]]};
