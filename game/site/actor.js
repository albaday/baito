// 중간 표정: 갸우뚱(hmm) 무뚝뚝(stern) 흐뭇(gentle) 밝음(bright). 기존 얼굴을 섞어 만든다
const MOODB={hmm:'normal',stern:'normal',gentle:'normal',bright:'happy'};
// 그림 캐릭터를 살아 움직이게 하는 부품. 게임 엔진에서도 그대로 쓴다.
const GEO={"rin": {"w": 627, "face": [212, 166, 214, 180], "eye": [226, 204, 180, 56], "skin": {"normal": [284, 292, 71, 45], "happy": [284, 292, 71, 45], "angry": [284, 292, 71, 45], "worry": [284, 292, 71, 45], "shock": [284, 292, 71, 45], "sad": [284, 292, 71, 45]}, "lip": {"normal": [299.2, 303.7, 339.0, 303.5, 2.4], "happy": [295.5, 301.6, 342.5, 301.4, 4.6], "angry": [302.5, 307.4, 335.5, 307.2, -2.2], "worry": [304.5, 306.6, 333.5, 306.4, -1.6], "shock": [308.4, 304.1, 329.8, 304.1, 1.2], "sad": [303.2, 306.3, 335.0, 306.1, -2.4]}, "pen": {"w": 1.75, "open": 0.36, "ink": "#4a2b1c", "low": "#8d4d3c", "inn": "#8a3d38", "tng": "#dc857a", "lip": 5.4, "lipc": "#f6b69d", "hi": 1}}, "tencho": {"w": 627, "face": [207, 161, 214, 186], "eye": [237, 213, 152, 36], "skin": {"normal": [276, 303, 76, 39], "happy": [276, 303, 76, 39], "angry": [276, 303, 76, 39], "worry": [276, 303, 76, 39], "shock": [276, 303, 76, 39], "sad": [276, 303, 76, 39]}, "lip": {"normal": [286.4, 308.3, 341.9, 308.3, 4.2], "happy": [284.4, 306.8, 343.9, 306.8, 5.8], "angry": [289.4, 310.3, 338.9, 310.3, -2.0], "worry": [291.4, 309.8, 336.9, 309.8, -1.5], "shock": [299.2, 308.8, 329.1, 308.8, 1.2], "sad": [290.4, 310.9, 337.9, 310.9, -2.4]}, "pen": {"w": 1.75, "open": 0.36, "ink": "#1d1512", "low": "#8d5a45", "inn": "#8a3d38", "tng": "#dc857a", "lip": 0, "lipc": "", "hi": 1, "gap": 0}}, "tanaka": {"w": 627, "face": [207, 160, 214, 186], "eye": [238, 214, 152, 32], "skin": {"normal": [277, 299, 76, 39], "happy": [277, 299, 76, 39], "angry": [277, 299, 76, 39], "worry": [277, 299, 76, 39], "shock": [277, 299, 76, 39], "sad": [277, 299, 76, 39]}, "lip": {"normal": [287.9, 306.6, 340.9, 306.6, 2.5], "happy": [285.9, 305.1, 342.9, 305.1, 4.1], "angry": [290.9, 308.6, 337.9, 308.6, -2.0], "worry": [292.9, 308.1, 335.9, 308.1, -1.5], "shock": [300.1, 307.1, 328.7, 307.1, 1.2], "sad": [291.9, 309.2, 336.9, 309.2, -2.4]}, "pen": {"w": 1.75, "open": 0.36, "ink": "#1d1512", "low": "#8d5a45", "inn": "#8a3d38", "tng": "#dc857a", "lip": 0, "lipc": "", "hi": 1, "gap": 0, "sh": [8.6, 11.6, 2.6, "#c69a7a"]}}, "yamada": {"w": 627, "face": [207, 159, 214, 186], "eye": [245, 214, 136, 31], "skin": {"normal": [267, 293, 96, 41], "happy": [267, 293, 96, 41], "angry": [267, 293, 96, 41], "worry": [267, 293, 96, 41], "shock": [267, 293, 96, 41], "sad": [267, 293, 96, 41]}, "lip": {"normal": [278.5, 301.0, 350.3, 301.0, 4.5], "happy": [276.5, 299.5, 352.3, 299.5, 6.1], "angry": [281.5, 303.0, 347.3, 303.0, -2.0], "worry": [283.5, 302.5, 345.3, 302.5, -1.5], "shock": [295.0, 301.5, 333.8, 301.5, 1.2], "sad": [282.5, 303.6, 346.3, 303.6, -2.4]}, "pen": {"w": 1.75, "open": 0.27, "ink": "#1d1512", "low": "#8a5030", "inn": "#8a3d38", "tng": "#dc857a", "lip": 0, "lipc": "", "hi": 1, "gap": 0, "sh": [13.4, 18.4, 3, "#c08558"]}}, "suzuki": {"w": 627, "face": [206, 176, 214, 186], "eye": [231, 228, 162, 37], "skin": {"normal": [277, 303, 77, 49], "happy": [277, 303, 77, 49], "angry": [277, 303, 77, 49], "worry": [277, 303, 77, 49], "shock": [277, 303, 77, 49], "sad": [277, 303, 77, 49]}, "lip": {"normal": [286.7, 311.5, 341.5, 311.5, 5.3], "happy": [284.7, 310.0, 343.5, 310.0, 6.9], "angry": [289.7, 313.5, 338.5, 313.5, -2.0], "worry": [291.7, 313.0, 336.5, 313.0, -1.5], "shock": [299.3, 312.0, 328.9, 312.0, 1.2], "sad": [290.7, 314.1, 337.5, 314.1, -2.4]}, "pen": {"w": 1.75, "open": 0.36, "ink": "#3a2620", "low": "#99594c", "inn": "#8a3d38", "tng": "#dc857a", "lip": 6.2, "lipc": "#efa697", "hi": 1, "gap": 0}}, "sato": {"w": 627, "face": [206, 161, 214, 186], "eye": [238, 206, 150, 50], "skin": {"normal": [267, 282, 92, 47], "happy": [267, 282, 92, 47], "angry": [267, 282, 92, 47], "worry": [267, 282, 92, 47], "shock": [267, 282, 92, 47], "sad": [267, 282, 92, 47]}, "lip": {"normal": [291.3, 300.6, 340.4, 299.7, 3.0], "happy": [279.2, 294.4, 346.5, 294.1, 11.0], "angry": [295.0, 308.6, 333.3, 308.6, -2.6], "worry": [293.1, 304.6, 334.6, 304.6, -2.0], "shock": [299.7, 306.2, 326.7, 306.6, -1.5], "sad": [297.7, 309.9, 329.3, 309.2, -3.0]}, "pen": {"w": 1.6, "open": 0.36, "ink": "#3b2a20", "low": "#96604a", "inn": "#8a3d38", "tng": "#dc857a", "lip": 0, "lipc": "", "hi": 1, "gap": 1}, "spr": {"happy": [274.9, 289.4, 75.8, 32.3, 294.1], "shock": [295.4, 296.0, 35.6, 18.5, 305.3]}}, "nakai": {"w": 627, "face": [207, 159, 214, 186], "eye": [239, 213, 147, 32], "skin": {"normal": [277, 293, 77, 38], "happy": [277, 293, 77, 38], "angry": [277, 293, 77, 38], "worry": [277, 293, 77, 38], "shock": [277, 293, 77, 38], "sad": [277, 293, 77, 38]}, "lip": {"normal": [288.1, 300.6, 341.5, 300.3, 1.9], "happy": [286.1, 299.1, 343.5, 298.8, 3.5], "angry": [291.1, 302.6, 338.5, 302.3, -2.0], "worry": [293.1, 302.1, 336.5, 301.8, -1.5], "shock": [300.4, 301.0, 329.2, 301.0, 1.2], "sad": [292.1, 303.2, 337.5, 302.9, -2.4]}, "pen": {"w": 1.75, "open": 0.36, "ink": "#1d1512", "low": "#8d5a45", "inn": "#8a3d38", "tng": "#dc857a", "lip": 0, "lipc": "", "hi": 1, "gap": 0, "sh": [10.6, 11, 2.6, "#c69a7a"]}}, "miyamoto": {"w": 627, "face": [207, 164, 214, 186], "eye": [232, 211, 163, 47], "skin": {"normal": [281, 293, 69, 46], "happy": [281, 293, 69, 46], "angry": [281, 293, 69, 46], "worry": [281, 293, 69, 46], "shock": [281, 293, 69, 46], "sad": [281, 293, 69, 46]}, "lip": {"normal": [292.1, 300.3, 337.2, 300.3, 6.3], "happy": [290.1, 298.8, 339.2, 298.8, 7.9], "angry": [295.1, 302.3, 334.2, 302.3, -2.0], "worry": [297.1, 301.8, 332.2, 301.8, -1.5], "shock": [302.5, 300.8, 326.8, 300.8, 1.2], "sad": [296.1, 302.9, 333.2, 302.9, -2.4]}, "pen": {"w": 1.75, "open": 0.36, "ink": "#3a2620", "low": "#a3604a", "inn": "#8a3d38", "tng": "#dc857a", "lip": 6.4, "lipc": "#f1b5a2", "hi": 1, "gap": 1}}, "kimura": {"w": 627, "face": [206, 163, 214, 186], "eye": [241, 218, 143, 31], "skin": {"normal": [271, 309, 86, 37], "happy": [271, 309, 86, 37], "angry": [271, 309, 86, 37], "worry": [271, 309, 86, 37], "shock": [271, 309, 86, 37], "sad": [271, 309, 86, 37]}, "lip": {"normal": [279.5, 318.3, 348.0, 317.8, -2.3], "happy": [280.5, 316.8, 347.0, 316.3, 3.0], "angry": [282.5, 320.3, 345.0, 319.8, -3.2], "worry": [284.5, 319.8, 343.0, 319.3, -1.5], "shock": [295.3, 318.6, 332.2, 318.6, 1.2], "sad": [283.5, 320.9, 344.0, 320.4, -2.4]}, "pen": {"w": 1.75, "open": 0.27, "ink": "#3a231a", "low": "#85503a", "inn": "#8a3d38", "tng": "#dc857a", "lip": 0, "lipc": "", "hi": 1, "gap": 0, "sh": [13.6, 10.2, 3, "#b98a6a"]}}, "emma": {"w": 627, "face": [207, 164, 214, 186], "eye": [230, 207, 168, 53], "skin": {"normal": [279, 294, 71, 46], "happy": [279, 294, 71, 46], "angry": [279, 294, 71, 46], "worry": [279, 294, 71, 46], "shock": [279, 294, 71, 46], "sad": [279, 294, 71, 46]}, "lip": {"normal": [291.0, 302.3, 338.2, 302.3, 3.9], "happy": [289.0, 300.8, 340.2, 300.8, 5.5], "angry": [294.0, 304.3, 335.2, 304.3, -2.0], "worry": [296.0, 303.8, 333.2, 303.8, -1.5], "shock": [301.9, 302.8, 327.3, 302.8, 1.2], "sad": [295.0, 304.9, 334.2, 304.9, -2.4]}, "pen": {"w": 1.75, "open": 0.36, "ink": "#5a3420", "low": "#a3604a", "inn": "#8a3d38", "tng": "#dc857a", "lip": 7.6, "lipc": "#f5ab92", "hi": 1, "gap": 0, "ul": 2.8, "ulc": "#f2a78f"}}, "leo": {"w": 627, "face": [206, 160, 214, 186], "eye": [240, 209, 144, 43], "skin": {"normal": [269, 285, 88, 54], "happy": [269, 285, 88, 54], "angry": [269, 285, 88, 54], "worry": [269, 285, 88, 54], "shock": [269, 285, 88, 54], "sad": [269, 285, 88, 54]}, "lip": {"normal": [280.9, 294.4, 345.3, 294.4, 5.1], "happy": [278.9, 292.9, 347.3, 292.9, 6.7], "angry": [283.9, 296.4, 342.3, 296.4, -2.0], "worry": [285.9, 295.9, 340.3, 295.9, -1.5], "shock": [295.7, 294.9, 330.5, 294.9, 1.2], "sad": [284.9, 297.0, 341.3, 297.0, -2.4]}, "pen": {"w": 1.75, "open": 0.3, "ink": "#24140f", "low": "#8a4030", "inn": "#8a3d38", "tng": "#dc857a", "lip": 11.4, "lipc": "#d38260", "hi": 0, "gap": 0, "ul": 5, "ulc": "#c9745a", "sh": [12.8, 17.8, 3.4, "#a7613f"]}}, "mori": {"w": 627, "face": [207, 161, 214, 186], "eye": [246, 216, 133, 30], "skin": {"normal": [273, 293, 84, 37], "happy": [273, 293, 84, 37], "angry": [273, 293, 84, 37], "worry": [273, 293, 84, 37], "shock": [273, 293, 84, 37], "sad": [273, 293, 84, 37]}, "lip": {"normal": [282.8, 300.8, 345.8, 300.8, 1.1], "happy": [280.8, 299.3, 347.8, 299.3, 2.7], "angry": [285.8, 302.8, 342.8, 302.8, -2.0], "worry": [287.8, 302.3, 340.8, 302.3, -1.5], "shock": [297.3, 301.3, 331.3, 301.3, 1.2], "sad": [286.8, 303.4, 341.8, 303.4, -2.4]}, "pen": {"w": 1.75, "open": 0.3, "ink": "#140e0c", "low": "#8a5030", "inn": "#8a3d38", "tng": "#dc857a", "lip": 0, "lipc": "", "hi": 1, "gap": 0, "sh": [13.8, 12, 2.6, "#c0906e"]}}};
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
      ${['happy','angry','worry','shock','sad'].map(m=>im('-'+m,g.face,'f f-'+m)).join('')}
      ${im('-blink',g.eye,'e')}
      <g class="lip" opacity="0">${im('-skin',g.skin.normal,'k k-normal k-happy k-angry k-worry k-shock k-sad')}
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
