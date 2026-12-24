// 중간 표정: 갸우뚱(hmm) 무뚝뚝(stern) 흐뭇(gentle) 밝음(bright). 기존 얼굴을 섞어 만든다
const MOODB={hmm:'normal',stern:'normal',gentle:'normal',bright:'happy'};
// 그림 캐릭터를 살아 움직이게 하는 부품. 게임 엔진에서도 그대로 쓴다.
const GEO={"rin": {"w": 627, "face": [212, 166, 214, 180], "eye": [226, 204, 180, 56], "skin": {"normal": [287, 292, 65, 30], "happy": [287, 292, 65, 30], "angry": [287, 292, 65, 30], "worry": [287, 292, 65, 30]}, "lip": {"normal": [299.2, 303.7, 339.0, 303.5, 2.4], "happy": [295.5, 301.6, 342.5, 301.4, 4.6], "angry": [302.5, 307.4, 335.5, 307.2, -2.2], "worry": [304.5, 306.6, 333.5, 306.4, -1.6]}, "pen": {"w": 1.75, "open": 0.36, "ink": "#4a2b1c", "low": "#8d4d3c", "inn": "#8a3d38", "tng": "#dc857a", "lip": 5.4, "lipc": "#f6b69d", "hi": 1}}, "tencho": {"w": 652, "face": [228, 106, 196, 194], "eye": [252, 150, 152, 44], "skin": {"normal": [289, 235, 95, 31], "happy": [289, 235, 95, 57], "angry": [295, 241, 87, 41], "worry": [299, 245, 79, 35]}, "lip": {"normal": [304, 254, 368, 247.5, 4], "angry": [307, 266, 367, 259, -4], "worry": [312, 265, 364, 259.5, -3]}}, "tanaka": {"w": 650, "face": [218, 132, 212, 190], "eye": [242, 172, 162, 48], "skin": {"normal": [285, 262, 91, 31], "happy": [283, 255, 95, 61], "angry": [284, 258, 98, 47], "worry": [295, 267, 75, 38]}, "lip": {"normal": [298, 280, 362, 274.5, 4], "angry": [301, 285, 362, 279.5, -6], "worry": [308, 289, 357, 284.5, -5]}}, "yamada": {"w": 627, "face": [220, 120, 198, 198], "eye": [236, 162, 162, 44], "skin": {"normal": [269, 256, 108, 33], "happy": [267, 251, 111, 56], "angry": [269, 251, 110, 52], "worry": [280, 263, 88, 37]}, "lip": {"normal": [282, 275, 363, 268.5, 5], "angry": [288, 281, 357, 274.5, -5], "worry": [294, 284, 354, 279.5, -4]}}, "suzuki": {"w": 636, "face": [226, 154, 218, 208], "eye": [246, 212, 170, 54], "skin": {"normal": [294, 300, 88, 32], "happy": [292, 289, 94, 63], "angry": [297, 305, 86, 33], "worry": [302, 305, 75, 38]}, "lip": {"normal": [307, 318, 368, 312.5, 5], "angry": [310, 325, 369, 321, -6], "worry": [316, 326, 363, 322, -4]}}, "sato": {"w": 627, "face": [238, 170, 182, 164], "eye": [242, 196, 176, 46], "skin": {"normal": [291, 289, 79, 26], "happy": [288, 283, 84, 45], "angry": [297, 293, 67, 27], "worry": [289, 286, 82, 42]}, "lip": {"normal": [302, 300.5, 358, 300, 4], "angry": [308, 309, 353, 309, -6], "worry": [306, 306, 354, 306, -4]}}, "nakai": {"w": 644, "face": [234, 126, 192, 208], "eye": [246, 188, 164, 36], "skin": {"normal": [285, 284, 89, 26], "happy": [284, 282, 92, 28], "angry": [289, 287, 80, 28], "worry": [285, 276, 89, 47]}, "lip": {"normal": [296, 295.5, 362, 295.5, 4], "angry": [301, 304, 357, 304, -6], "worry": [304, 300, 354, 300, -4]}}, "miyamoto": {"w": 644, "face": [234, 126, 192, 208], "eye": [237, 184, 186, 50], "skin": {"normal": [293, 277, 73, 31], "happy": [290, 270, 79, 45], "angry": [298, 281, 62, 27], "worry": [291, 273, 76, 43]}, "lip": {"normal": [304, 289, 355, 289, 5], "angry": [309, 296.5, 349, 296.5, -5], "worry": [307, 294.5, 351, 294.5, -4]}}, "kimura": {"w": 644, "face": [234, 126, 192, 208], "eye": [249, 178, 159, 37], "skin": {"normal": [282, 277, 95, 26], "happy": [279, 273, 101, 29], "angry": [285, 280, 91, 29], "worry": [288, 273, 82, 44]}, "lip": {"normal": [293, 288.5, 366, 288.5, 3], "angry": [297, 298, 364, 298, -6], "worry": [304, 295, 354, 295, -4]}}, "emma": {"w": 644, "face": [234, 126, 192, 208], "eye": [234, 179, 192, 61], "skin": {"normal": [293, 276, 74, 31], "happy": [288, 268, 83, 52], "angry": [298, 279, 63, 27], "worry": [290, 268, 80, 50]}, "lip": {"normal": [304, 288.5, 356, 288.5, 5], "angry": [309, 295, 350, 295, -5], "worry": [306, 293, 352, 293, -4]}}, "leo": {"w": 644, "face": [234, 126, 192, 208], "eye": [244, 191, 170, 47], "skin": {"normal": [284, 287, 91, 27], "happy": [280, 283, 99, 46], "angry": [288, 292, 82, 29], "worry": [289, 282, 81, 50]}, "lip": {"normal": [295, 298.5, 364, 298.5, 5], "angry": [300, 310, 359, 310, -6], "worry": [306, 307, 353, 307, -4]}}, "mori": {"w": 644, "face": [234, 126, 192, 208], "eye": [247, 182, 164, 40], "skin": {"normal": [283, 281, 94, 26], "happy": [278, 274, 103, 48], "angry": [287, 283, 87, 30], "worry": [286, 274, 87, 48]}, "lip": {"normal": [294, 292.5, 366, 292.5, 4], "angry": [298, 302, 363, 302, -6], "worry": [304, 299, 355, 299, -4]}}};
const SRC=k=>typeof IMG==='object'?IMG[k]:(k.startsWith('stage/')?'':'char/')+k+'.webp';

// ── 일본어 읽기(가나) → 입 모양 순서 ──
const VOWEL={};[['a','あかさたなはまやらわがざだばぱぁゃゎ'],['i','いきしちにひみりぎじぢびぴぃ'],['u','うくすつぬふむゆるぐずづぶぷぅゅ'],['e','えけせてねへめれげぜでべぺぇ'],['o','おこそとのほもよろをごぞどぼぽぉょ']].forEach(([v,s])=>{for(const c of s)VOWEL[c]=v});
const SHAPE={a:[1,.92],i:[.3,1],u:[.26,.7],e:[.55,.97],o:[.62,.74],n:[0,.9]}; // [벌림, 너비]
function visemes(kana,rate=1){
  const s=kana.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)),mora=128/rate,out=[];
  for(const c of s){const last=out[out.length-1];
    if('ゃゅょぁぃぅぇぉ'.includes(c)&&last&&!last.rest){last.v=VOWEL[c];continue}
    if(c==='ー'){if(last)last.ms+=mora*.9;continue}
    if(c==='っ'){out.push({v:'n',ms:mora*.7});continue}
    if(c==='ん'){out.push({v:'n',ms:mora*.9});continue}
    if(/[、。！？!?…\s]/.test(c)){if(last&&!last.rest)out.push({v:'n',ms:c==='、'?210:300,rest:1});continue}
    const v=VOWEL[c];if(!v)continue;
    // 같은 모음이 이어지면 입을 다시 벌리지 않고 이어 간다 (예: とう, よろ)
    const glide=last&&!last.rest&&'あいうえおやゆよわを'.includes(c);
    out.push({v,ms:mora*(.9+Math.random()*.2),lips:'まみむめもばびぶべぼぱぴぷぺぽ'.includes(c),glide,k:.82+Math.random()*.3})}
  return out}

const Actor={
  el:null,id:null,mood:'normal',blinkT:0,raf:0,o:0,w:1,on:0,seq:null,
  still:matchMedia('(prefers-reduced-motion:reduce)').matches,
  html(id){
    const g=GEO[id],s=206/627,im=(name,[x,y,w,h],cls)=>`<image class="${cls}" href="${SRC(id+name)}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
    return `<g class="act"><g transform="translate(${200-330*s} 8) scale(${s})"><g class="breath">
      ${im('',[0,0,g.w,627],'on')}
      ${['happy','angry','worry'].map(m=>im('-'+m,g.face,'f f-'+m)).join('')}
      ${im('-blink',g.eye,'e')}
      <g class="lip" opacity="0">${['normal','happy','angry','worry'].map(m=>im('-skin-'+m,g.skin[m],'k k-'+m)).join('')}
        <path class="in" fill="#a8484a"/><path class="tg" fill="#ea877d"/><path class="ln" fill="none" stroke="#1c100f" stroke-linecap="round" stroke-linejoin="round"/></g>
    </g></g></g>`},
  show(el,id,mood='normal'){this.stop();this.el=el;this.id=id;el.innerHTML=this.html(id);this.set(mood,true);this.blinkLoop()},
  base(){return MOODB[this.mood]||this.mood},
  key(){const b=this.base();return b==='happy'?'normal':b},
  set(mood,quiet){
    this.mood=mood;
    this.el.querySelectorAll('.f').forEach(x=>x.classList.toggle('on',x.classList.contains('f-'+this.base())));
    this.el.querySelectorAll('.k').forEach(x=>x.classList.toggle('on',x.classList.contains('k-'+this.base())));
    this.el.querySelector('.e').classList.remove('on');
    if(quiet)return;
    const a=this.el.querySelector('.act');a.className.baseVal='act';a.getBoundingClientRect();a.classList.add('do-'+this.base())},
  // o: 벌림(0~1), w: 너비(0~1)
  lips(o,w){
    const [x0,y0,x1,y1,sag]=GEO[this.id].lip[this.key()],W=x1-x0,H=W*(this.base()==='happy'?.22:this.mood==='worry'?.21:.17)*(GEO[this.id].pen?1.7:1)*o;
    const c=.5*(1-w)*W,sl=(y1-y0)/W,lx=x0+c,rx=x1-c,ww=rx-lx,ly=y0+sl*c,s=sag*(.55+.45*w);
    const pt=(t,d)=>(lx+ww*t).toFixed(2)+' '+(ly+sl*ww*t+d).toFixed(2);
    const curve=d=>`C${pt(.24,d)} ${pt(.68,d)} ${pt(1,0)}`,back=d=>`C${pt(.72,d)} ${pt(.26,d)} ${pt(0,0)}`;
    const top=s-H*.22,bot=s+H*1.12,q=k=>this.el.querySelector(k);
    q('.ln').setAttribute('d',`M${pt(0,0)}${curve(top)}${back(bot)}`);
    q('.ln').setAttribute('stroke-width',((W/627*18+1.05)*(GEO[this.id].pen?.62:1)).toFixed(2));
    q('.in').setAttribute('d',`M${pt(0,0)}${curve(top)}${back(bot)}Z`);
    const tt=top+(bot-top)*.42;q('.tg').setAttribute('d',H<2?'':`M${pt(.1,(top+bot)*.17)}C${pt(.3,tt)} ${pt(.68,tt)} ${pt(.9,(top+bot)*.17)}C${pt(.7,bot*.98)} ${pt(.28,bot*.98)} ${pt(.1,(top+bot)*.17)}Z`)},
  at(ms){ // 이 순간의 목표 입 모양
    let t=ms;for(const m of this.seq){if(t<m.ms){const [o,w]=SHAPE[m.v],k=m.k||1;
      if(m.lips&&t<45)return[0,.92];
      return[o*k*(!m.glide&&t<32?.5:1),w]}t-=m.ms}
    return null},
  talk(kana,rate=1){ // 녹음이 없을 때: 글자 길이로 어림한 시간표
    this.seq=visemes(kana,rate);const total=this.seq.reduce((a,m)=>a+m.ms,0),t0=performance.now();
    this.run(now=>this.at(now-t0));return total},
  // 녹음 음성: 구절마다 시작·끝 시각에 글자를 맞추고, 벌림은 그 순간의 실제 소리 크기를 따른다
  voice(clip,audio){
    this.seq=[];let end=0;
    for(const [a,b,kana] of clip.seq){
      if(a*1000>end+1)this.seq.push({v:'n',ms:a*1000-end});
      const q=visemes(kana),sum=q.reduce((n,m)=>n+m.ms,0);q.forEach(m=>{m.ms*=(b-a)*1000/sum;if(m.k)m.k=1});
      this.seq.push(...q);end=b*1000}
    let base=null,t0=0;
    this.run(now=>{
      const c=audio.currentTime*1000;                       // currentTime이 띄엄띄엄 바뀌는 기기가 있어 사이를 시계로 잇는다
      if(base===null||Math.abs(base+now-t0-c)>70){base=c;t0=now}
      const t=base+now-t0+45,g=this.at(t);if(!g)return null; // 입이 따라오는 시간만큼 살짝 먼저 움직인다
      const i=t/20,l=i|0,e0=parseInt(clip.env[l]||0,36)/35,e1=parseInt(clip.env[l+1]||0,36)/35,e=e0+(e1-e0)*(i-l);
      return[g[0]*Math.max(0,Math.min(1.08,(e-.22)*1.5)),g[1]]})},
  run(target){
    if(this.still||!this.el)return;cancelAnimationFrame(this.raf);
    let last=performance.now();this.end=false;
    const step=now=>{if(!this.el.querySelector('.lip'))return;const dt=Math.min(50,Math.max(0,now-last));last=now;
      let g=this.end?null:target(now);const alive=!!g;
      if(!g)g=[0,.95];
      const ease=1-Math.exp(-dt/(g[0]>this.o?48:62));   // 여는 건 조금 빠르게, 닫는 건 천천히
      this.o+=(g[0]-this.o)*ease;this.w+=(g[1]-this.w)*(1-Math.exp(-dt/80));
      this.on+=((alive||this.o>.04?1:0)-this.on)*(1-Math.exp(-dt/45));
      this.lips(this.o,this.w);this.el.querySelector('.lip').setAttribute('opacity',this.on>.97?1:this.on.toFixed(3));
      if(!alive&&this.on<.02&&this.o<.05){this.el.querySelector('.lip').setAttribute('opacity',0);this.on=this.o=0;return}
      this.raf=requestAnimationFrame(step)};
    this.raf=requestAnimationFrame(step)},
  hush(){this.end=true},
  blinkLoop(){clearTimeout(this.blinkT);if(this.still)return;
    this.blinkT=setTimeout(()=>{const e=this.el.querySelector('.e');if(!e)return;
      if(this.mood!=='happy'){e.classList.add('on');setTimeout(()=>e.classList.remove('on'),130)}
      this.blinkLoop()},1800+Math.random()*2600)},
  stop(){cancelAnimationFrame(this.raf);clearTimeout(this.blinkT);this.o=this.on=0;this.w=1}
};
