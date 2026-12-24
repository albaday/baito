// 중간 표정: 갸우뚱(hmm) 무뚝뚝(stern) 흐뭇(gentle) 밝음(bright). 기존 얼굴을 섞어 만든다
const MOODB={hmm:'normal',stern:'normal',gentle:'normal',bright:'happy'};
// 그림 캐릭터를 살아 움직이게 하는 부품. 게임 엔진에서도 그대로 쓴다.
const GEO={"rin": {"w": 627, "face": [212, 166, 214, 180], "eye": [226, 204, 180, 56], "skin": {"normal": [281, 282, 74, 56], "happy": [281, 282, 74, 56], "angry": [281, 282, 74, 56], "worry": [281, 282, 74, 56], "shock": [281, 282, 74, 56], "sad": [281, 282, 74, 56]}, "lip": {"normal": [299.2, 303.7, 339.0, 303.5, 2.4], "happy": [293.1, 300.6, 342.5, 301.0, 9.1], "angry": [304.9, 310.5, 332.0, 310.5, -1.3], "worry": [307.6, 310.2, 329.3, 310.2, -1.0], "shock": [310.2, 310.5, 325.4, 310.9, -0.8], "sad": [303.6, 310.9, 331.3, 310.5, -3.5]}, "pen": {"w": 1.75, "open": 0.36, "ink": "#4a2b1c", "low": "#8d4d3c", "inn": "#74302d", "tng": "#e08d84", "lip": 5.4, "lipc": "#f6b69d", "hi": 1}, "spr": {"happy": [288.8, 290.1, 58.0, 40.2, 300.6], "shock": [305.9, 299.3, 23.7, 21.8, 310.2]}}, "tencho": {"w": 627, "face": [207, 161, 214, 186], "eye": [237, 213, 152, 36], "skin": {"normal": [265, 289, 97, 56], "happy": [265, 289, 97, 56], "angry": [265, 289, 97, 56], "worry": [265, 289, 97, 56], "shock": [265, 289, 97, 56], "sad": [265, 289, 97, 56]}, "lip": {"normal": [286.4, 308.3, 341.9, 308.3, 4.2], "happy": [277.2, 303.3, 349.8, 303.3, 13.8], "angry": [292.4, 315.8, 335.3, 315.8, -1.3], "worry": [294.4, 317.1, 333.3, 317.1, -1.6], "shock": [295.7, 317.8, 330.0, 318.1, -0.8], "sad": [291.1, 321.1, 335.3, 321.7, -4.9]}, "pen": {"w": 1.75, "open": 0.36, "ink": "#1d1512", "low": "#8d5a45", "inn": "#74302d", "tng": "#e08d84", "lip": 0, "lipc": "", "hi": 1, "gap": 0}, "spr": {"happy": [273.0, 296.7, 81.1, 40.9, 303.3], "shock": [291.4, 305.9, 42.9, 23.1, 317.5]}}, "tanaka": {"w": 627, "face": [207, 160, 214, 186], "eye": [238, 214, 152, 32], "skin": {"normal": [268, 289, 91, 49], "happy": [268, 289, 91, 49], "angry": [268, 289, 91, 49], "worry": [268, 289, 91, 49], "shock": [268, 289, 91, 49], "sad": [268, 289, 91, 49]}, "lip": {"normal": [287.9, 306.6, 340.9, 306.6, 2.5], "happy": [280.5, 303.3, 347.1, 303.9, 9.6], "angry": [294.4, 313.2, 333.3, 313.2, -2.0], "worry": [295.0, 314.5, 332.6, 314.2, -2.5], "shock": [297.7, 314.8, 329.3, 314.5, -1.5], "sad": [294.4, 317.1, 332.6, 317.1, -3.3]}, "pen": {"w": 1.75, "open": 0.36, "ink": "#1d1512", "low": "#8d5a45", "inn": "#74302d", "tng": "#e08d84", "lip": 0, "lipc": "", "hi": 1, "gap": 0, "sh": [8.6, 11.6, 2.6, "#c69a7a"]}, "spr": {"happy": [276.2, 296.7, 75.2, 34.3, 303.3], "shock": [293.4, 303.9, 40.2, 19.1, 313.5]}}, "yamada": {"w": 627, "face": [207, 159, 214, 186], "eye": [245, 214, 136, 31], "skin": {"normal": [260, 282, 107, 63], "happy": [260, 282, 107, 63], "angry": [260, 282, 107, 63], "worry": [260, 282, 107, 63], "shock": [260, 282, 107, 63], "sad": [260, 282, 107, 63]}, "lip": {"normal": [278.5, 301.0, 350.3, 301.0, 4.5], "happy": [272.0, 297.3, 354.4, 296.7, 17.5], "angry": [286.5, 312.5, 338.6, 312.5, -2.6], "worry": [289.8, 315.1, 336.6, 315.1, -2.6], "shock": [296.4, 316.5, 330.0, 315.8, -2.3], "sad": [286.5, 319.1, 341.2, 319.1, -8.6]}, "pen": {"w": 1.75, "open": 0.27, "ink": "#1d1512", "low": "#8a5030", "inn": "#74302d", "tng": "#e08d84", "lip": 0, "lipc": "", "hi": 1, "gap": 0, "sh": [13.4, 18.4, 3, "#c08558"]}, "spr": {"happy": [267.7, 290.1, 91.0, 48.1, 296.7], "shock": [292.1, 304.6, 42.2, 19.8, 314.5]}}, "suzuki": {"w": 627, "face": [206, 176, 214, 186], "eye": [231, 228, 162, 37], "skin": {"normal": [271, 297, 84, 44], "happy": [271, 297, 84, 44], "angry": [271, 297, 84, 44], "worry": [271, 297, 84, 44], "shock": [271, 297, 84, 44], "sad": [271, 297, 84, 44]}, "lip": {"normal": [286.7, 311.5, 341.5, 311.5, 5.3], "happy": [283.2, 310.5, 343.2, 309.9, 7.6], "angry": [289.1, 322.4, 334.6, 322.4, -4.0], "worry": [294.4, 321.1, 329.3, 321.1, -1.3], "shock": [299.7, 323.1, 324.0, 323.1, -0.7], "sad": [291.1, 324.0, 333.3, 324.4, -4.5]}, "pen": {"w": 1.75, "open": 0.36, "ink": "#3a2620", "low": "#99594c", "inn": "#74302d", "tng": "#e08d84", "lip": 6.2, "lipc": "#efa697", "hi": 1, "gap": 0}, "spr": {"happy": [278.9, 304.6, 68.6, 27.7, 309.9], "shock": [295.4, 311.9, 33.0, 21.8, 322.7]}}, "sato": {"w": 627, "face": [206, 161, 214, 186], "eye": [238, 206, 150, 50], "skin": {"normal": [267, 278, 92, 51], "happy": [267, 278, 92, 51], "angry": [267, 278, 92, 51], "worry": [267, 278, 92, 51], "shock": [267, 278, 92, 51], "sad": [267, 278, 92, 51]}, "lip": {"normal": [291.3, 300.6, 340.4, 299.7, 3.0], "happy": [279.2, 292.7, 346.5, 292.7, 10.5], "angry": [295.0, 308.6, 333.3, 308.6, -2.6], "worry": [293.1, 304.6, 334.6, 304.6, -2.0], "shock": [299.7, 306.2, 326.7, 306.6, -1.5], "sad": [297.7, 309.9, 329.3, 309.2, -3.0]}, "pen": {"w": 1.6, "open": 0.36, "ink": "#3b2a20", "low": "#96604a", "inn": "#74302d", "tng": "#e08d84", "lip": 0, "lipc": "", "hi": 1, "gap": 1}, "spr": {"happy": [274.9, 285.5, 75.8, 36.3, 292.7], "shock": [295.4, 296.0, 35.6, 18.5, 305.3]}}, "nakai": {"w": 627, "face": [207, 159, 214, 186], "eye": [239, 213, 147, 32], "skin": {"normal": [271, 282, 84, 48], "happy": [271, 282, 84, 48], "angry": [271, 282, 84, 48], "worry": [271, 282, 84, 48], "shock": [271, 282, 84, 48], "sad": [271, 282, 84, 48]}, "lip": {"normal": [288.1, 300.6, 341.5, 300.3, 1.9], "happy": [283.2, 295.4, 343.2, 295.4, 10.5], "angry": [293.1, 306.2, 333.9, 306.6, -1.8], "worry": [295.0, 306.6, 332.6, 306.6, -1.3], "shock": [298.3, 306.6, 328.0, 306.6, -1.3], "sad": [292.4, 307.2, 333.9, 307.2, -4.6]}, "pen": {"w": 1.75, "open": 0.36, "ink": "#1d1512", "low": "#8d5a45", "inn": "#74302d", "tng": "#e08d84", "lip": 0, "lipc": "", "hi": 1, "gap": 0, "sh": [10.6, 11, 2.6, "#c69a7a"]}, "spr": {"happy": [278.9, 290.1, 68.6, 32.3, 295.4], "shock": [294.1, 296.7, 38.2, 17.1, 305.3]}}, "miyamoto": {"w": 627, "face": [207, 164, 214, 186], "eye": [232, 211, 163, 47], "skin": {"normal": [275, 284, 76, 50], "happy": [275, 284, 76, 50], "angry": [275, 284, 76, 50], "worry": [275, 284, 76, 50], "shock": [275, 284, 76, 50], "sad": [275, 284, 76, 50]}, "lip": {"normal": [292.1, 300.3, 337.2, 300.3, 6.3], "happy": [287.1, 300.0, 338.6, 299.3, 10.2], "angry": [297.0, 313.2, 330.0, 313.2, -0.7], "worry": [299.7, 312.5, 329.3, 312.5, -2.0], "shock": [304.3, 310.5, 322.7, 311.2, -1.0], "sad": [296.4, 312.5, 330.0, 312.5, -3.3]}, "pen": {"w": 1.75, "open": 0.36, "ink": "#3a2620", "low": "#a3604a", "inn": "#74302d", "tng": "#e08d84", "lip": 6.4, "lipc": "#f1b5a2", "hi": 1, "gap": 1}, "spr": {"happy": [282.8, 292.1, 60.0, 34.9, 299.3], "shock": [300.0, 301.3, 27.0, 18.5, 310.5]}}, "kimura": {"w": 627, "face": [206, 163, 214, 186], "eye": [241, 218, 143, 31], "skin": {"normal": [266, 303, 92, 42], "happy": [266, 303, 92, 42], "angry": [266, 303, 92, 42], "worry": [266, 303, 92, 42], "shock": [266, 303, 92, 42], "sad": [266, 303, 92, 42]}, "lip": {"normal": [279.5, 318.3, 348.0, 317.8, -2.3], "happy": [299.7, 330.3, 325.4, 330.3, 1.3], "angry": [279.2, 317.1, 345.8, 317.1, -2.0], "worry": [280.5, 319.8, 343.2, 319.8, -3.3], "shock": [279.2, 319.8, 345.8, 318.4, -2.6], "sad": [278.6, 325.7, 343.8, 325.0, -7.6]}, "pen": {"w": 1.75, "open": 0.27, "ink": "#3a231a", "low": "#85503a", "inn": "#74302d", "tng": "#e08d84", "lip": 0, "lipc": "", "hi": 1, "gap": 0, "sh": [13.6, 10.2, 3, "#b98a6a"]}}, "emma": {"w": 627, "face": [207, 164, 214, 186], "eye": [230, 207, 168, 53], "skin": {"normal": [272, 282, 81, 53], "happy": [272, 282, 81, 53], "angry": [272, 282, 81, 53], "worry": [272, 282, 81, 53], "shock": [272, 282, 81, 53], "sad": [272, 282, 81, 53]}, "lip": {"normal": [291.0, 302.3, 338.2, 302.3, 3.9], "happy": [283.8, 296.0, 341.2, 295.4, 10.9], "angry": [297.0, 309.9, 330.6, 310.2, -2.8], "worry": [297.7, 309.5, 329.3, 309.2, -0.8], "shock": [303.0, 310.5, 324.0, 310.5, 0.0], "sad": [295.7, 310.5, 330.6, 310.5, -5.3]}, "pen": {"w": 1.75, "open": 0.36, "ink": "#5a3420", "low": "#a3604a", "inn": "#74302d", "tng": "#e08d84", "lip": 7.6, "lipc": "#f5ab92", "hi": 1, "gap": 0, "ul": 2.8, "ulc": "#f2a78f"}, "spr": {"happy": [279.5, 289.4, 65.9, 38.2, 295.4], "shock": [298.7, 301.3, 29.7, 21.1, 311.9]}}, "leo": {"w": 627, "face": [206, 160, 214, 186], "eye": [240, 209, 144, 43], "skin": {"normal": [262, 273, 101, 60], "happy": [262, 273, 101, 60], "angry": [262, 273, 101, 60], "worry": [262, 273, 101, 60], "shock": [262, 273, 101, 60], "sad": [262, 273, 101, 60]}, "lip": {"normal": [280.9, 294.4, 345.3, 294.4, 5.1], "happy": [274.6, 287.1, 350.4, 286.8, 11.7], "angry": [289.8, 304.6, 336.6, 304.6, -5.3], "worry": [287.1, 303.0, 337.2, 303.3, -6.4], "shock": [295.0, 304.6, 330.6, 304.6, -3.3], "sad": [289.1, 308.2, 335.9, 307.9, -7.7]}, "pen": {"w": 1.75, "open": 0.3, "ink": "#24140f", "low": "#8a4030", "inn": "#74302d", "tng": "#e08d84", "lip": 11.4, "lipc": "#d38260", "hi": 0, "gap": 0, "ul": 5, "ulc": "#c9745a", "sh": [12.8, 17.8, 3.4, "#a7613f"]}, "spr": {"happy": [270.3, 280.9, 84.4, 44.8, 286.8], "shock": [290.8, 293.4, 44.2, 16.5, 301.6]}}, "mori": {"w": 627, "face": [207, 161, 214, 186], "eye": [246, 216, 133, 30], "skin": {"normal": [267, 281, 95, 51], "happy": [267, 281, 95, 51], "angry": [267, 281, 95, 51], "worry": [267, 281, 95, 51], "shock": [267, 281, 95, 51], "sad": [267, 281, 95, 51]}, "lip": {"normal": [282.8, 300.8, 345.8, 300.8, 1.1], "happy": [279.2, 296.0, 349.8, 294.1, 12.2], "angry": [289.1, 306.6, 340.5, 305.9, -3.0], "worry": [293.1, 309.5, 337.2, 309.2, -1.5], "shock": [299.7, 307.9, 328.7, 307.9, -2.6], "sad": [289.1, 313.2, 341.9, 312.5, -8.2]}, "pen": {"w": 1.75, "open": 0.3, "ink": "#140e0c", "low": "#8a5030", "inn": "#74302d", "tng": "#e08d84", "lip": 0, "lipc": "", "hi": 1, "gap": 0, "sh": [13.8, 12, 2.6, "#c0906e"]}, "spr": {"happy": [274.9, 288.8, 79.1, 36.3, 294.1], "shock": [295.4, 295.4, 37.6, 20.4, 305.6]}}};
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
