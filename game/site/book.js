/* ── 손님 수첩 ── 사람마다 한 권. 하루를 마치면 내가 쓴 메모가 늘어난다 */
const hearts=()=>store.get('baito2-open',{});
// c 표지색, k 일본어 이름, m 연필 그림 표정, buy 자주 사는 것, hab 눈에 띄는 점, w 날짜별 메모(배열이면 [마음을 열었을 때, 아닐 때]), say 기억할 말
const BOOK={
 rin:{c:'#1f8a78',k:'リン先輩{せんぱい}',n:'린 선배',m:'bright',buy:'퇴근길 메론빵',hab:'눈짓으로 몰래 알려 준다',w:{1:'첫날부터 몰래 도와준 선배. 내가 멍해지면 옆에서 작은 목소리로 답을 흘려 준다.',4:'새벽 세 시에 메시지가 왔다. 할 이야기가 있대. "이상한 소리로 웃지 마"라니, 무슨 뜻이지?'},pick:['baito2-why',1,['왜 일본에 왔냐고 묻길래, 일본어로 제대로 말하고 싶어서라고 했다.','왜 일본에 왔냐고 묻길래, 다른 내가 되고 싶어서라고 했다. 선배도 그랬대.','왜 일본에 왔냐고 묻길래, 조금 도망쳐 왔다고 했다. 선배는 크게 웃었다.']],say:['こっそり教{おし}えるね。','몰래 알려 줄게.']},
 tencho:{c:'#51606b',k:'小野{おの}店長{てんちょう}',n:'오노 점장님',m:'gentle',buy:'매일 아침 캔커피',hab:'콧수염, 밤에도 아침 인사',w:{1:'저녁인데도 "좋은 아침입니다"라고 인사한다. 이 가게의 규칙이래. 그런데 왜 나를 딱 일주일만 뽑았을까?',3:'영어를 전혀 못해서 관광버스가 오기 전부터 안절부절. 배지는 떼 줬는데, 연장하자는 말에는 끝까지 대답하지 않았다.',4:'본부에서 온 봉투를 버리려고 했다. 일요일에 가게를 닫을지 정해진대. 그래서 일주일이었구나.'},say:['おはようございます。','안녕하세요. (밤에도!)']},
 nakai:{c:'#2d3f7a',k:'ナカイさん',n:'나카이 씨',m:'gentle',buy:'카레 세 그릇',hab:'아침밥을 밤 9시에 먹는다',w:{2:'야간 담당. 하품하면서 들어오는데 짐 개수는 꼭 물어본다.',4:['만화가가 되고 싶어 한다. 열두 번이나 떨어졌는데, 새 만화의 주인공은 신입 점원이란다. 첫 대사는 내가 첫날 한 말이었다.','손님들을 연필로 그린 노트를 숨기고 있었다. 주인공이 누구인지는 끝까지 말해 주지 않았다.']},say:['聞{き}き上手{じょうず}だね。','잘 들어 주는구나.']},
 yamada:{c:'#34568b',k:'山田{やまだ}さん',n:'야마다 씨',m:'bright',buy:'가라아게',hab:'"늘 먹던 걸로"라고만 한다',w:{1:'밤 근무 전에 꼭 가라아게를 사 간다. 다나카 씨의 고등학교 야구부 선배라고!',4:['딸이 한국으로 유학을 간다. "가지 마"라고 해 버린 걸 계속 후회하고 있었다. 사실은 "잘 다녀와"라고 말하고 싶었대.','딸 이야기를 하다가 말끝을 흐렸다. 하지 못한 말이 하나 있는 것 같다.']},say:['いつもの。','늘 먹던 걸로.'],say4:['いってらっしゃい。','잘 다녀와.']},
 tanaka:{c:'#7a2f3b',k:'田中{たなか}さん',n:'다나카 씨',m:'gentle',buy:'도시락',hab:'늘 뛰어 들어온다',w:{1:'뛰어 들어와서 뛰어 나간다. 놓고 간 편지에는 아이 글씨로 "힘내"라고 적혀 있었다. 매일 도시락이랑 같이 읽는대.',4:['내일 아들 학예회에 간다. 회사를 쉬는 건 10년 만. 아들은 나무 역인데, 하나뿐인 대사가 "힘내"란다.','내일 아들 학예회에 간다. 회사를 쉬는 건 10년 만이래. 하려던 말이 더 있어 보였다.']},say:['がんばって。','힘내.']},
 miyamoto:{c:'#6d4c91',k:'宮本{みやもと}さん',n:'미야모토 씨',m:'normal',buy:'매번 다른 것 하나',hab:'계산이 끝나도 수첩에 적는다',w:{1:'말이 정말 정중하다. 계산이 끝났는데도 서서 뭔가를 적는다. 뭘 적는 걸까?',2:'점장님이 쉰다고 하니까 "여전히 바쁘시네요"라고 했다. 여전히? 전에도 온 적이 있나?',3:'본부 사람이냐고 물었더니 "그냥 손님"이란다. 점장님은 그 말투를 어디선가 들어 봤대.'},say:['いいお店{みせ}ですね。','좋은 가게네요.']},
 sato:{c:'#6f7d86',k:'佐藤{さとう}くん',n:'사토 군',m:'hmm',buy:'전구 (세 번째)',hab:'"역시"가 나오면 말이 바뀐다',w:{1:'건전지를 찾더니 역시 전구였단다. 사토 군의 말은 끝까지 들어야 한다.',2:'혼자 산 지 사흘째. 전구를 잘못 사서 방이 하루 종일 노을 색이래.'},pick:['baito2-sato',2,['나도 이틀째라고 했더니 마음이 놓인다며 웃었다.','노을 방이 멋지다고 했더니 그대로 두겠대.','하얀 전구 자리를 알려 줬는데, 또 고민하기 시작했다.']],say:['あ、やっぱり……','아, 역시…']},
 kimura:{c:'#6b4a2e',k:'木村{きむら}さん',n:'기무라 씨',m:'stern',m3:'happy',buy:'도시락과 캔커피',hab:'말이 아주 짧다',w:{2:'무서운 사람인 줄 알았다. 그런데 글씨가 서툴러서 안경을 두고 온 척한 거였다. 5년 못 본 손주에게 생일 선물을 보냈다. 지난달부터 갑자기 오기 시작했다는데, 왜일까?',3:'젓가락을 두 개 달라고 했다. 손주가 밖에서 기다리고 있었다. 웃는 얼굴을 처음 봤다. 일요일에 또 온단다. 일 때문이라는데, 무슨 일?'},pick:['baito2-card',2,['카드에는 "보고 싶구나"라고 써 줬다.','카드에 "무럭무럭 자라렴"이라고 써 줬는데, 손주는 스무 살이었다.','카드에 "오래 기다리셨습니다"라고 써 줬다. 그 말이 딱 맞았나 보다.']],say:['……箸{はし}、二膳{にぜん}。','…젓가락, 두 개.']},
 suzuki:{c:'#c0697a',k:'鈴木{すずき}さん',n:'스즈키 할머니',m:'happy',buy:'손주에게 보낼 간식',hab:'본론까지 오래 걸린다',w:{2:'이야기를 듣다 보면 뒤에 줄이 생긴다. 가게를 나가던 기무라 씨의 뒷모습을 한참 바라봤다.',3:'목소리만 듣고 기무라 씨라는 걸 알았대. 이번에도 몇 초 차이로 놓쳤다. 다음에는 꼭 만나게 해 주고 싶다.'},say:['また、間{ま}に合{あ}わなかった。','이번에도 늦었네.']},
 emma:{c:'#3c7fc0',k:'エマさん',n:'엠마 씨',m:'bright',buy:'후후 불어 먹는 도시락',hab:'쉬운 말만 알아듣는다',w:{3:'어려운 존댓말로 말했더니 눈만 깜빡였다. 짧게 말하니까 바로 웃어 줬다. 정중한 말이 늘 친절한 말은 아니구나.'},say:['おねがいします！','부탁해요!']},
 leo:{c:'#c98a12',k:'レオさん',n:'레오 씨',m:'happy',buy:'삼각김밥',hab:'계획이 틀어지면 별을 그린다',w:{3:'전철에서 잠들어서 교토까지 갔다. 거기서 먹은 라멘이 인생 최고였대. 떠나는 날에는 멋진 인사를 하나 배워 갔다.'},say:['お世話{せわ}になりました。','신세 많이 졌습니다.']},
 mori:{c:'#b8433a',k:'森{もり}さん',n:'모리 씨',m:'hmm',buy:'살 시간이 없다',hab:'손님보다 더 많이 뛴다',w:{3:'버스가 떠나기 10분 전에 손님들을 데리고 뛰어 들어온 가이드. 레오 씨의 작별 인사를 듣고 울 뻔했다.'},say:['助{たす}かりました！','덕분에 살았어요!']}};
const pages=id=>Object.entries(BOOK[id].w).filter(([n])=>dayRec(+n).done).map(([n,t])=>{const p=BOOK[id].pick,v=p&&p[1]===+n?store.get(p[0],null):null;return[+n,(Array.isArray(t)?t[hearts()[id]?0:1]:t)+(v!=null?' '+p[2][v]:'')]});
const PEOPLE=BOOK;
const seenPg=()=>store.get('baito2-seen',{});
function people(){hush();const ids=Object.keys(BOOK),sn=seenPg();app.innerHTML=`<div class="sec shelfpg"><h2>손님 수첩</h2><p>하루가 끝날 때마다 내가 적은 메모가 늘어나요.</p><div class="nbs">${ids.map((i,q)=>{const n=pages(i).length;return n?`<button class="nb" data-k="${i}" style="--c:${BOOK[i].c};--r:${[-1.2,.8,-.4,1.1][q%4]}deg" aria-label="${BOOK[i].n} 수첩 펼치기"><span class="ph">${facePic(i)}</span><b>${BOOK[i].n}</b>${n>(sn[i]||0)?'<em>새 메모</em>':''}</button>`:`<div class="nb no" style="--r:${[-1.2,.8,-.4,1.1][q%4]}deg"><span class="ph">?</span><b>아직 몰라요</b></div>`}).join('')}</div><button class="cta" id="hm">처음 화면으로</button></div>`;
 app.querySelectorAll('button.nb').forEach(b=>b.onclick=()=>openBook(b.dataset.k));$('#hm').onclick=()=>home();scrollTo(0,0)}
async function openBook(id){hush();SE.page();const B=BOOK[id],pg=pages(id),met=Object.keys(BOOK).filter(i=>pages(i).length),at=met.indexOf(id),sn=seenPg(),old=sn[id]||0,all=Object.keys(B.w).length,say=B.say4&&hearts()[id]&&dayRec(4).done?B.say4:B.say;sn[id]=pg.length;store.set('baito2-seen',sn);
 // 새로 생긴 메모만 한 글자씩 써진다
 let k=0;const ink=(t,on)=>on?[...t].map(c=>`<span style="animation-delay:${(.45+k++*.022).toFixed(2)}s">${c}</span>`).join(''):t;
 app.innerHTML=`<div class="bk" style="--c:${B.c}"><div class="sheet2"><div class="top"><div class="pic" id="pic"></div><div><h2 class="jh">${furi(B.k)}</h2><p class="hw nm">${B.n}</p></div></div>
 <dl class="hw"><dt>사는 것</dt><dd>${B.buy}</dd><dt>특징</dt><dd>${B.hab}</dd></dl>
 ${pg.map(([n,t],i)=>`<div class="memo"><i>${n}일차</i><p class="hw${i>=old?' new':''}">${ink(t,i>=old)}</p></div>`).join('')}
 ${pg.length<all?'<p class="hw more2">…다음 이야기는 아직 빈 페이지</p>':''}
 <button class="keep" id="ky"><span class="play">${PLAY}</span><span><small>기억할 말</small><b class="jh">${furi(say[0])}</b><span class="hw">${say[1]}</span></span></button></div>
 <div class="turn"><button id="pv" aria-label="이전 사람"${at?'':' disabled'}>‹</button><button class="cta" id="cl">수첩 덮기</button><button id="nxp" aria-label="다음 사람"${at<met.length-1?'':' disabled'}>›</button></div></div>`;scrollTo(0,0);
 const nw=app.querySelectorAll('.memo .new');$('.sheet2').onclick=e=>{if(!e.target.closest('button'))nw.forEach(x=>x.classList.remove('new'))};
 $('#ky').onclick=()=>{hush();const w=who(id);speak(say[0],{who:id,pitch:w.pitch,rate:Math.min(1,w.rate)})};$('#cl').onclick=()=>{SE.page();people()};$('#pv').onclick=()=>openBook(met[at-1]);$('#nxp').onclick=()=>openBook(met[at+1]);
 const src=await sketch(id,B.m3&&dayRec(3).done?B.m3:B.m),p=$('#pic');if(p&&$('.bk'))p.innerHTML=`<img src="${src}" alt="${B.n} 연필 그림">`}
// 종이 넘기는 소리: 바스락거리는 잡음이 부풀었다 가라앉고, 끝에 종이가 가볍게 내려앉는다
function paper(){try{ac=ac||new (window.AudioContext||webkitAudioContext)();if(ac.state==='suspended')ac.resume();const R=ac.sampleRate,T=.46+Math.random()*.08,N=R*(T+.12)|0,b=ac.createBuffer(1,N,R),d=b.getChannelData(0);let lo=0,hi=0,fl=.6,ft=.6,th=0;
 for(let i=0;i<N;i++){const t=i/R,u=t/T,n=Math.random()*2-1;if(i%(R/70|0)===0)ft=.25+Math.random()*.75;fl+=(ft-fl)*.004;const c=u<1?.10+.34*Math.sin(Math.PI*Math.min(1,u*1.15)):.1;lo+=c*(n-lo);hi+=.05*(lo-hi);
  const env=u<1?Math.pow(Math.sin(Math.PI*Math.pow(u,.62)),1.5):0,k=t-(T-.05);th+=.045*(n-th);d[i]=(lo-hi)*env*fl*.34+(k>0?th*Math.exp(-k*48)*Math.min(1,k*260)*.55:0)}
 const s=ac.createBufferSource();s.buffer=b;s.connect(ac.destination);s.start()}catch(e){}}
Object.assign(SE,{page:paper});

/* ── 게임 속 그림을 연필 그림으로 바꾼다 ── */
async function sketch(id,mood){const im=new Image;im.src=Puppet.ok?Puppet.still(id,mood):SRC(id);try{await im.decode()}catch(e){return SRC(id)}const W=240,H=Math.round(W*im.height/im.width),c=document.createElement('canvas'),s=document.createElement('canvas');c.width=W;c.height=H;s.width=Math.round(W/7);s.height=Math.round(H/7);const x=c.getContext('2d'),y=s.getContext('2d');
 try{x.fillStyle='#fff';x.fillRect(0,0,W,H);x.drawImage(im,0,0,W,H);const p=x.getImageData(0,0,W,H),a=p.data;for(let i=0;i<a.length;i+=4){const v=.3*a[i]+.59*a[i+1]+.11*a[i+2];a[i]=a[i+1]=a[i+2]=v}x.putImageData(p,0,0);
  y.imageSmoothingEnabled=true;y.drawImage(c,0,0,s.width,s.height);x.imageSmoothingEnabled=true;const o=document.createElement('canvas');o.width=W;o.height=H;const z=o.getContext('2d');z.imageSmoothingQuality='high';z.drawImage(s,0,0,W,H);const b=z.getImageData(0,0,W,H).data;
  for(let i=0;i<a.length;i+=4){const v=Math.min(255,a[i]*255/Math.max(1,b[i])),q=Math.max(0,Math.min(255,(v-150)*2.4)),t=Math.min(q,150+a[i]*.45);a[i]=t*.96+6;a[i+1]=t*.95+4;a[i+2]=t*.9+8}x.putImageData(p,0,0);return c.toDataURL('image/png')}catch(e){return im.src}}
