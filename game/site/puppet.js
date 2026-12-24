// 고개를 움직이는 부품. 그림 한 장을 촘촘한 그물에 붙여 머리 쪽만 기울이고, 목에서만 부드럽게 이어지게 한다.
// WebGL이 안 되는 기기에서는 예전 방식(actor.js)이 그대로 쓰인다.
const Puppet=(()=>{
 const W=720,H=660,OX=30,OY=33,N=32,Q=1.5,IMGS={}; // Q: 그림을 몇 배로 또렷하게 그릴지
 // 기본 자세: tilt 도(+는 화면 오른쪽으로 갸웃), turn(+는 화면 오른쪽을 봄), nod(+는 고개 숙임) / amp 움직임 크기, spd 빠르기
 const POSE={rin:[0,0,0,1.1,1.1],tencho:[1.5,.2,0,.8,.8],tanaka:[-2,.35,.1,.8,1.5],yamada:[1.5,-.2,0,.7,.8],suzuki:[0,0,0,1,.65],sato:[-4.5,-.5,.55,1,1],nakai:[5,.45,.2,.8,.7],miyamoto:[4.5,-.5,0,.9,.9],kimura:[-2.5,.55,.2,.5,.6],emma:[-5.5,.5,-.1,1.35,1.35],leo:[5,-.45,-.1,1.3,1.3],mori:[3,.4,0,1,1.1]};
 const src=document.createElement('canvas'),x=src.getContext('2d'),cv=document.createElement('canvas');cv.width=W*Q;cv.height=H*Q;cv.className='pup';let gl,U,ok=false;
 try{gl=cv.getContext('webgl',{premultipliedAlpha:true,antialias:true,preserveDrawingBuffer:true});
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o},pr=gl.createProgram();
  gl.attachShader(pr,sh(gl.VERTEX_SHADER,`attribute vec2 a;uniform vec2 S;uniform vec4 F;uniform vec4 M;uniform float lag,br;varying vec2 v;
  void main(){vec2 p=a*S;v=a;float cx=F.x,cy=F.y,w=F.z,h=F.w,chin=cy+.5*h;
   float k=1.-smoothstep(chin+.05*h,chin+.5*h,p.y);                       // 1 머리(통째로 단단하게) … 0 몸. 휘는 곳은 목뿐
   float hair=.6*smoothstep(.62,1.,abs(p.x-cx)/w)*smoothstep(chin,chin+.3*h,p.y); // 옆머리 끝은 한 박자 늦게
   float t=mix(M.x,lag,hair)*k;vec2 q=vec2(cx,chin+.16*h),d=p-q;
   vec2 r=q+vec2(d.x*cos(t)-d.y*sin(t),d.x*sin(t)+d.y*cos(t));
   r.x+=M.y*w*.03*k;r.y+=M.z*h*.022*k;                                  // 눈코입만 따로 밀면 얼굴이 어긋나 보여서 머리 전체를 옮긴다
   r.y=S.y-(S.y-r.y)*(1.+.009*br);
   vec2 c=(r+vec2(${OX}.,${OY}.))/vec2(${W}.,${H}.);gl_Position=vec4(c.x*2.-1.,1.-c.y*2.,0.,1.);}`));
  gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,'precision mediump float;varying vec2 v;uniform sampler2D T;void main(){gl_FragColor=texture2D(T,v);}'));
  gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw 1;gl.useProgram(pr);U=n=>gl.getUniformLocation(pr,n);
  const u={};['S','F','M','lag','br'].forEach(n=>u[n]=U(n));U=u;
  const v=[];for(let j=0;j<N;j++)for(let i=0;i<N;i++){const q=[[i,j],[i+1,j],[i,j+1],[i+1,j],[i+1,j+1],[i,j+1]];q.forEach(([a,b])=>v.push(a/N,b/N))}
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());for(const [k,q] of [['WRAP_S','CLAMP_TO_EDGE'],['WRAP_T','CLAMP_TO_EDGE'],['MIN_FILTER','LINEAR'],['MAG_FILTER','LINEAR']])gl.texParameteri(gl.TEXTURE_2D,gl['TEXTURE_'+k],gl[q]);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);ok=true}catch(e){ok=false}

 const FACES=['happy','angry','worry','shock','sad','hmm','stern','gentle','bright'];
 const parts=id=>['','-happy','-angry','-worry','-shock','-sad','-blink','-skin'].map(s=>id+s);
 async function load(ids,soft){if(!ok)return;await Promise.all(ids.flatMap(parts).map(k=>new Promise(r=>{const i=new Image;i.onload=()=>r(IMGS[k]=i);let q=0;i.onerror=()=>{if(++q<4)return setTimeout(()=>i.src=SRC(k),700*q);if(soft)IMGS[k]=document.createElement('canvas');else ok=false;r()};i.src=SRC(k)})));if(ok)ids.forEach(mix)}
 // 기존 표정의 일부만 잘라 약한 표정을 만든다: 눈썹만 / 입만 / 눈만
 function mix(id){const g=GEO[id],[a,b,w,h]=g.face,e=g.eye,s=g.skin.happy,cut=(k,from,paint)=>{const c=document.createElement('canvas');c.width=Math.round(w*Q);c.height=Math.round(h*Q);const q=c.getContext('2d');q.scale(c.width/w,c.height/h);q.drawImage(IMGS[id+'-'+from],0,0,w,h);q.globalCompositeOperation='destination-in';paint(q);IMGS[id+'-'+k]=c},
   down=(y,f)=>q=>{const r=q.createLinearGradient(0,y-f/2,0,y+f/2);r.addColorStop(0,'#000');r.addColorStop(1,'#0000');q.fillStyle=r;q.fillRect(0,0,w,h)};
  cut('hmm','worry',down(e[1]-b+e[3]*.16,14));cut('stern','angry',down(e[1]-b+e[3]*.16,14));cut('gentle','happy',down(e[1]-b+e[3]+8,12));
  cut('bright','happy',q=>{const x0=s[0]-a,y0=s[1]-b,X=q.createLinearGradient(x0-16,0,x0+s[2]+16,0),t=16/(s[2]+32);X.addColorStop(0,'#0000');X.addColorStop(t,'#000');X.addColorStop(1-t,'#000');X.addColorStop(1,'#0000');q.fillStyle=X;q.fillRect(0,0,w,h);
   const Y=q.createLinearGradient(0,y0-12,0,y0+s[3]+12),u=12/(s[3]+24);Y.addColorStop(0,'#0000');Y.addColorStop(u,'#000');Y.addColorStop(1-u,'#000');Y.addColorStop(1,'#0000');q.fillStyle=Y;q.fillRect(0,0,w,h)})}
 // 새 그림의 입: 원래 입과 같은 구조(가운데가 끊긴 윗선 두 개 + 분홍 아랫입술)를 그대로 그리고, 말할 때 아랫입술이 내려가며 벌어진다
 function mouth(g,L,o,wd){const [x0,y0,x1,y1,sag]=L,n=g.pen,mx=(x0+x1)/2,W=(x1-x0)*(.42+.58*Math.min(1,wd))*(1-.06*o),a=mx-W/2,b=mx+W/2,H=W*n.open*o,up=sag-H*(sag<0?.02:.13),dn=sag+H*.92,th=n.lip*(1-.22*o);
  const Y=(t,d)=>y0+(y1-y0)*t+4*t*(1-t)*d,X=t=>a+W*t,flat=(t,d)=>y0+(y1-y0)*t+Math.pow(4*t*(1-t),.62)*d; // flat: 아래쪽은 둥글고 도톰하게
  const line=(f,d,t0,t1)=>{for(let i=0;i<=24;i++){const t=t0+(t1-t0)*i/24;x[i?'lineTo':'moveTo'](X(t),f(t,d))}},back=(f,d,t0,t1)=>{for(let i=24;i>=0;i--){const t=t0+(t1-t0)*i/24;x.lineTo(X(t),f(t,d))}};
  if(n.sh){const [sw,sy,st,sc]=n.sh,c=(x0+x1)/2,yy=y0+(y1-y0)/2+sy+Math.max(0,dn-sag)*.8;x.fillStyle=sc;x.beginPath();x.moveTo(c-sw,yy);x.quadraticCurveTo(c,yy-.3,c+sw,yy);x.quadraticCurveTo(c,yy+st*2,c-sw,yy);x.fill()} // 아랫입술 밑 그림자
  if(n.ul){x.fillStyle=n.ulc;x.beginPath();line(Y,up,.06,.94);for(let i=24;i>=0;i--){const t=.06+.88*i/24,u=i/24;x.lineTo(X(t),Y(t,up)-n.ul*Math.pow(4*u*(1-u),.6)*(1-.3*Math.exp(-Math.pow((u-.5)/.09,2))))}x.fill()} // 윗입술
  if(n.lipc){const q=.11;x.fillStyle=n.lipc;x.beginPath();line(flat,H>.6?dn-.4:sag,q,1-q);for(let i=24;i>=0;i--){const t=q+(1-2*q)*i/24,u=(t-q)/(1-2*q);x.lineTo(X(t),flat(t,H>.6?dn-.4:sag)+th*4*u*(1-u))}x.fill()}
  if(H>.6){x.save();x.beginPath();line(Y,up,0,1);back(flat,dn,0,1);x.closePath();x.fillStyle=n.inn;x.fill();x.clip();x.fillStyle=n.tng;x.beginPath();x.ellipse(mx,Y(.5,0)+dn+H*.06,W*.33,H*.55,0,0,7);x.fill();x.restore();
   x.strokeStyle=n.low;x.lineWidth=n.w*.62;x.lineCap='round';x.beginPath();line(flat,dn,.03,.97);x.stroke()}
  if(n.lipc&&n.hi){x.fillStyle='#fff';const k=x.globalAlpha;x.globalAlpha=k*.8;x.beginPath();x.ellipse(mx-W*.09,flat(.41,H>.6?dn:sag)+th*.5,1.25,.55,0,0,7);x.fill();x.globalAlpha=k}
  const gap=(n.gap===0?0:.055)*Math.max(0,1-H/2.5),tw=t=>n.w*(.27+.25*Math.pow(Math.abs(2*t-1),1.4)); // 윗선: 입꼬리는 굵고 가운데로 갈수록 가늘다
  x.fillStyle=n.ink;for(const [t0,t1] of [[0,.5-gap],[.5+gap,1]]){x.beginPath();for(let i=0;i<=16;i++){const t=t0+(t1-t0)*i/16;x[i?'lineTo':'moveTo'](X(t),Y(t,up)-tw(t))}for(let i=16;i>=0;i--){const t=t0+(t1-t0)*i/16;x.lineTo(X(t),Y(t,up)+tw(t))}x.fill()}
  for(const t of [0,1]){x.beginPath();x.arc(X(t),Y(t,up),tw(t),0,7);x.fill()}}
 function paint(id,fade,blink,lip){const g=GEO[id],im=(k,[a,b,w,h],o=1)=>{if(o>.01){x.globalAlpha=o;x.drawImage(IMGS[k],a,b,w,h)}};
  const sw=Math.round(g.w*Q),sh=Math.round(627*Q);if(src.width!==sw||src.height!==sh){src.width=sw;src.height=sh}x.setTransform(sw/g.w,0,0,sh/627,0,0);x.globalAlpha=1;x.clearRect(0,0,g.w,627);
  im(id,[0,0,g.w,627]);for(const m in fade)im(id+'-'+m,g.face,fade[m]);if(blink)im(id+'-blink',g.eye);
  if(lip&&lip.on>.01){const sk=MOODB[lip.mood]||lip.mood;im(id+'-skin',g.skin[sk],lip.on);x.globalAlpha=lip.on;const sp=g.spr&&g.spr[sk];if(sp){const f=g.face,m=IMGS[id+'-'+sk],r=m.width/f[2],o=Math.max(0,Math.min(1.05,Actor.o)),k=.42+.58*Math.pow(o,.9),q=o<.14?0:1,al=x.globalAlpha,kw=.88+.12*Math.min(1,Actor.w);if(q<1){x.globalAlpha=al*(1-q);const z=sk==='happy'?g.lip.normal:g.lip.worry;mouth(g,z,0,1);x.globalAlpha=al*q}if(q>0)x.drawImage(m,(sp[0]-f[0])*r,(sp[1]-f[1])*r,sp[2]*r,sp[3]*r,sp[0]+sp[2]*(1-kw)/2,sp[4]+(sp[1]-sp[4])*k,sp[2]*kw,sp[3]*k);x.globalAlpha=al}else if(g.pen)mouth(g,g.lip[sk]||g.lip.normal,Math.max(0,Math.min(1.1,Actor.o)),Actor.w);else{const P=k=>new Path2D(lip.n[k].a.d||'');x.fillStyle='#a8484a';x.fill(P('.in'));x.fillStyle='#ea877d';x.fill(P('.tg'));x.strokeStyle=g.pen?g.pen[1]:'#1c100f';x.lineCap=x.lineJoin='round';x.lineWidth=+lip.n['.ln'].a['stroke-width']||3;x.stroke(P('.ln'))}}
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src)}
 function draw(id,p,lag,br){const g=GEO[id],[a,b,w,h]=g.face,r=Math.PI/180,z=(v,m)=>Math.max(-m,Math.min(m,v));gl.viewport(0,0,W*Q,H*Q);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
  gl.uniform2f(U.S,g.w,627);gl.uniform4f(U.F,a+w/2,b+h/2,w,h);gl.uniform4f(U.M,z(p[0],10)*r,z(p[1],1.1),z(p[2],1.3),0);gl.uniform1f(U.lag,z(lag,10)*r);gl.uniform1f(U.br,br);gl.drawArrays(gl.TRIANGLES,0,N*N*6)}
 const cache={};
 function still(id,mood='normal'){const k=id+mood;if(cache[k])return cache[k];paint(id,mood==='normal'?{}:{[mood]:1});const p=POSE[id],w=mood==='worry';draw(id,[p[0]+(w?-2:0),p[1],p[2]+(w?.6:0)],p[0],0);cache[k]=cv.toDataURL('image/png');if(S.id)S.dirty=1;return cache[k]}

 /* 살아 있는 한 명 */
 const S={id:null};let raf=0;
 function gesture(now){const [t,u,n,amp,spd]=POSE[S.id],talk=S.lip.on>.3,R=()=>Math.random()*2-1,M={normal:[0,0,0],happy:[Math.sign(t||1)*2,0,-.25],worry:[-1.5,0,.7],angry:[0,0,.35],hmm:[t<0?-2.6:2.6,0,.15],stern:[0,0,.3],gentle:[0,0,.3],bright:[1,0,-.2],shock:[0,-1.2,-1],sad:[-1.5,.3,1.3]}[S.mood];
  S.goal=[t+M[0]+R()*(talk?1.7:1.3)*amp,u+M[1]+R()*.5*amp,n+M[2]+R()*.3*amp];S.next=now+(talk?500+Math.random()*900:1300+Math.random()*2300)/spd}
 function loop(now){if(!S.id||!cv.isConnected){raf=0;return}const dt=Math.min(.05,(now-(S.last||now))/1000);S.last=now;const A=Actor,spd=POSE[S.id][4];
  if(now>S.next)gesture(now);
  const imp=S.imp?Math.max(0,1-(now-S.imp.t)/S.imp.d):0,goal=[...S.goal];if(imp){const q=(now-S.imp.t)/1000;if(S.imp.k==='nod')goal[2]+=Math.sin(q*13)*1.5*imp;if(S.imp.k==='jolt')goal[2]-=2.6*imp*imp;if(S.imp.k==='sink')goal[2]+=1.1*imp;if(S.imp.k==='shake')goal[1]+=Math.sin(q*20)*1.2*imp}
  goal[2]+=A.o*A.on*.55;                                       // 말할 때 입이 벌어지는 박자에 살짝 끄덕
  for(let i=0;i<3;i++){const k=(imp?150:30)*spd,c=2*Math.sqrt(k)*.86;S.v[i]+=((goal[i]-S.p[i])*k-S.v[i]*c)*dt;S.p[i]+=S.v[i]*dt}
  S.lag+=(S.p[0]-S.lag)*(1-Math.exp(-dt*5));
  let moving=0;for(const m of FACES){const g=m===S.mood?1:0,d=g-S.fade[m];if(d){S.fade[m]=Math.abs(d)<.03?g:S.fade[m]+d*(1-Math.exp(-dt*22));moving=1}}
  const on=+(S.lip.n['.lip'].a.opacity||0);if(on||S.lip.on||moving||S.dirty||S.blink!==S.bl){S.lip.on=on;S.lip.mood=S.mood;S.bl=S.blink;S.dirty=0;paint(S.id,S.fade,S.blink,S.lip)}
  draw(S.id,S.p,S.lag,Math.sin(now/540));raf=requestAnimationFrame(loop)}
 function install(){if(!ok)return;const n={},el={querySelector:k=>n[k]||(n[k]={a:{},setAttribute(a,v){this.a[a]=v}})};['.lip','.ln','.in','.tg'].forEach(k=>el.querySelector(k));
  Object.assign(Actor,{show(box,id,mood='normal'){this.stop();this.el=el;this.id=id;if(cv.parentNode!==box)box.replaceChildren(cv);n['.lip'].a.opacity=0;const p=POSE[id].slice(0,3);Object.assign(S,{id,mood,p:[...p],v:[0,0,0],goal:p,lag:p[0],next:0,imp:null,last:0,blink:false,bl:false,dirty:1,fade:Object.fromEntries(FACES.map(m=>[m,+(m===mood)])),lip:{n,on:0,mood}});this.mood=mood;
    if(this.still){paint(id,S.fade);draw(id,p,p[0],0);return}
    paint(id,S.fade);draw(id,p,p[0],0);if(!raf)raf=requestAnimationFrame(loop);this.blinkLoop()},
   set(mood,quiet){this.mood=S.mood=mood;S.dirty=1;if(this.still){paint(S.id,{[mood==='normal'?'happy':mood]:mood==='normal'?0:1});draw(S.id,S.p,S.lag,0);return}
    S.next=0;if(!quiet){const t=performance.now();S.imp={happy:{k:'nod',t,d:700},angry:{k:'shake',t,d:750},worry:{k:'nod',t,d:260},gentle:{k:'nod',t,d:420},shock:{k:'jolt',t,d:620},sad:{k:'sink',t,d:1100}}[mood]||null}},
   blinkLoop(){clearTimeout(this.blinkT);if(this.still)return;this.blinkT=setTimeout(()=>{if(!cv.isConnected)return;if(this.mood!=='happy'&&this.mood!=='gentle'){S.blink=true;setTimeout(()=>S.blink=false,130)}this.blinkLoop()},1700+Math.random()*2700)}})}
 return{load,install,still,get ok(){return ok},S,cv,POSE,draw,paint}})();
