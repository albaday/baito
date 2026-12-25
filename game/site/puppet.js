// 고개를 움직이는 부품. 그림 한 장을 촘촘한 그물에 붙여 머리 쪽만 기울이고, 목에서만 부드럽게 이어지게 한다.
// WebGL이 안 되는 기기에서는 예전 방식(actor.js)이 그대로 쓰인다.
const Puppet=(()=>{
 const W=720,H=660,OX=30,OY=33,N=32,Q=1.5,IMGS={}; // Q: 그림을 몇 배로 또렷하게 그릴지
 // 기본 자세: tilt 도(+는 화면 오른쪽으로 갸웃), turn(+는 화면 오른쪽을 봄), nod(+는 고개 숙임) / amp 움직임 크기, spd 빠르기
 const POSE={rin:[0,0,0,1.1,1.1],tencho:[1.5,.2,0,.8,.8],tanaka:[-2,.35,.1,.8,1.5],yamada:[1.5,-.2,0,.7,.8],suzuki:[0,0,0,1,.65],sato:[-4.5,-.5,.55,1,1],nakai:[5,.45,.2,.8,.7],miyamoto:[4.5,-.5,0,.9,.9],kimura:[-2.5,.55,.2,.5,.6],emma:[-5.5,.5,-.1,1.35,1.35],leo:[5,-.45,-.1,1.3,1.3],mori:[3,.4,0,1,1.1]};
 // 몸 전체(bs)는 사람이 바뀔 때만, 얼굴 칸(src)만 움직일 때마다 새로 그려 보낸다
 const bs=document.createElement('canvas'),bx=bs.getContext('2d'),src=document.createElement('canvas'),x=src.getContext('2d'),cv=document.createElement('canvas');cv.width=W*Q;cv.height=H*Q;cv.className='pup';let gl,U,ok=false;
 try{gl=cv.getContext('webgl',{premultipliedAlpha:true,antialias:false});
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

 const FACES=['happy','worry','angry','shock','sad'],LV=.75; // LV: 평소에 쓰는 표정 세기. 감정이 실린 대사에서만 1까지 간다
 const parts=id=>['','-happy','-angry','-worry','-shock','-sad','-blink','-skin','-flow'].map(s=>id+s);
 async function load(ids,soft){if(!ok)return;await Promise.all(ids.flatMap(parts).map(k=>new Promise(r=>{const i=new Image;i.onload=()=>r(IMGS[k]=i);let q=0;i.onerror=()=>{if(++q<4)return setTimeout(()=>i.src=SRC(k),700*q);if(soft||k.endsWith('-flow'))IMGS[k]=document.createElement('canvas');else ok=false;r()};i.src=SRC(k)})))}
 /* 표정 세기: 표정마다 [눈썹과 눈을 어느 그림으로, 얼마나] + 입 [모양, 얼마나, 쉴 때 벌림]. 살짝(gentle, hmm…)과 세게(happy, worry…)가 같은 길 위에 있다 */
 const face=(m,lv)=>({happy:['happy',lv,'happy',0,lv>.97?1:.55*lv/LV],bright:['happy',.72,'happy',0,.4],gentle:['happy',.7,'',0,0],worry:['worry',lv,'worry',lv,0],hmm:['worry',.62,'worry',.45,0],angry:['angry',lv,'angry',lv,0],stern:['angry',.6,'angry',.4,0],shock:['shock',lv,'shock',lv,lv>.97?1:.7*lv/LV],sad:['sad',lv,'sad',lv,0]}[m]||['',0,'',0,0]);
 // 두 그림 사이를 눈썹, 눈의 움직임 지도로 이어 준다. 겹쳐 비치는 구간은 아주 짧고, 멈춰 있을 때는 언제나 한 그림만 보인다
 const MG=(()=>{const c=document.createElement('canvas'),TX={};let g,u={},pr,last='';try{g=c.getContext('webgl',{premultipliedAlpha:true,preserveDrawingBuffer:true,antialias:false});
   const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw g.getShaderInfoLog(o);return o};pr=g.createProgram();
   g.attachShader(pr,sh(g.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a.x*2.-1.,1.-a.y*2.,0.,1.);}'));
   g.attachShader(pr,sh(g.FRAGMENT_SHADER,`#ifdef GL_FRAGMENT_PRECISION_HIGH
   precision highp float;
   #else
   precision mediump float;
   #endif
   varying vec2 v;uniform sampler2D A,B,C,F,G;uniform vec4 K;uniform vec2 S,E;
   vec2 mv(sampler2D m,vec2 p,float s){return(texture2D(m,vec2(clamp(p.x,E.x,1.-E.x)*.5+s,clamp(p.y,E.y,1.-E.y))).rg*255.-128.)/5./S;}
   void main(){vec2 p=v,b=mv(F,p,.5)*K.x,c=mv(G,p,.5)*K.z;float w=max(0.,1.-K.y-K.w);
    gl_FragColor=(texture2D(A,p+b+c)*w+texture2D(B,p+mv(F,p,0.)*(1.-K.x)+c)*K.y+texture2D(C,p+mv(G,p,0.)*(1.-K.z)+b)*K.w)/(w+K.y+K.w);}`));
   g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))throw 1;g.useProgram(pr);['A','B','C','F','G','K','S','E'].forEach(n=>u[n]=g.getUniformLocation(pr,n));['A','B','C','F','G'].forEach((n,i)=>g.uniform1i(u[n],i));
   g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),g.STATIC_DRAW);const l=g.getAttribLocation(pr,'a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
   g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL,g.NONE)}catch(e){g=null}
  const tex=(k,make)=>{if(!TX[k]){const t=TX[k]=g.createTexture();g.activeTexture(g.TEXTURE7);g.bindTexture(g.TEXTURE_2D,t);for(const [n,q] of [['WRAP_S','CLAMP_TO_EDGE'],['WRAP_T','CLAMP_TO_EDGE'],['MIN_FILTER','LINEAR'],['MAG_FILTER','LINEAR']])g.texParameteri(g.TEXTURE_2D,g['TEXTURE_'+n],g[q]);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,make())}return TX[k]};
  const box=id=>{const g=GEO[id],k=Math.round(g.w*Q)/g.w,q=Math.round(627*Q)/627,[a,b,w,h]=g.face;return[Math.round(a*k),Math.round(b*q),Math.round(w*k),Math.round(h*q)]};
  const crop=(id,m)=>()=>{const g=GEO[id],[rx,ry,rw,rh]=box(id),c=document.createElement('canvas');c.width=rw;c.height=rh;const q=c.getContext('2d'),sw=Math.round(g.w*Q),sh=Math.round(627*Q);q.setTransform(sw/g.w,0,0,sh/627,-rx,-ry);q.drawImage(IMGS[id],0,0,g.w,627);if(m)q.drawImage(IMGS[id+'-'+m],...g.face);return c};
  const flow=(id,m)=>()=>{const f=IMGS[id+'-flow'],c=document.createElement('canvas');if(!f.width||f.width===300){c.width=c.height=2;const q=c.getContext('2d');q.fillStyle='rgb(128,128,0)';q.fillRect(0,0,2,2);return c}const h=f.height/FACES.length;c.width=f.width;c.height=h;c.getContext('2d').drawImage(f,0,-FACES.indexOf(m)*h);return c};
  const ss=t=>{t=Math.max(0,Math.min(1,(t-.36)/.18));return t*t*(3-2*t)};
  return{box,get ok(){return!!g&&!g.isContextLost()},draw(id,m1,t1,m2,t2){const [,,w,h]=box(id);m2=m2||m1;const key=[id,m1,t1.toFixed(3),m2,t2.toFixed(3)].join();if(key===last)return c;last=key;if(c.width!==w||c.height!==h){c.width=w;c.height=h}
   const T=[tex(id,crop(id)),tex(id+m1,crop(id,m1)),tex(id+m2,crop(id,m2)),tex('f'+id+m1,flow(id,m1)),tex('f'+id+m2,flow(id,m2))];T.forEach((t,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t)});
   const f=IMGS[id+'-flow'],fw=f.width&&f.width!==300?f.width/2:2,fh=f.width&&f.width!==300?f.height/FACES.length:2;g.viewport(0,0,w,h);g.uniform2f(u.S,w,h);g.uniform2f(u.E,.5/fw,.5/fh);g.uniform4f(u.K,t1,ss(t1),t2,ss(t2));g.drawArrays(g.TRIANGLES,0,6);return c}}})();
 // 새 그림의 입: 원래 입과 같은 구조(가운데가 끊긴 윗선 두 개 + 분홍 아랫입술)를 그대로 그리고, 말할 때 아랫입술이 내려가며 벌어진다
 function mouth(g,L,o,wd,gp=1){const [x0,y0,x1,y1,sag]=L,n=g.pen,mx=(x0+x1)/2,W=(x1-x0)*(.42+.58*Math.min(1,wd))*(1-.06*o),a=mx-W/2,b=mx+W/2,H=W*n.open*o,up=sag-H*(sag<0?.02:.13),dn=sag+H*.92,th=n.lip*(1-.22*o);
  const Y=(t,d)=>y0+(y1-y0)*t+4*t*(1-t)*d,X=t=>a+W*t,flat=(t,d)=>y0+(y1-y0)*t+Math.pow(4*t*(1-t),.62)*d; // flat: 아래쪽은 둥글고 도톰하게
  const line=(f,d,t0,t1)=>{for(let i=0;i<=24;i++){const t=t0+(t1-t0)*i/24;x[i?'lineTo':'moveTo'](X(t),f(t,d))}},back=(f,d,t0,t1)=>{for(let i=24;i>=0;i--){const t=t0+(t1-t0)*i/24;x.lineTo(X(t),f(t,d))}};
  if(n.sh){const [sw,sy,st,sc]=n.sh,c=(x0+x1)/2,yy=y0+(y1-y0)/2+sy+Math.max(0,dn-sag)*.8;x.fillStyle=sc;x.beginPath();x.moveTo(c-sw,yy);x.quadraticCurveTo(c,yy-.3,c+sw,yy);x.quadraticCurveTo(c,yy+st*2,c-sw,yy);x.fill()} // 아랫입술 밑 그림자
  if(n.ul){x.fillStyle=n.ulc;x.beginPath();line(Y,up,.06,.94);for(let i=24;i>=0;i--){const t=.06+.88*i/24,u=i/24;x.lineTo(X(t),Y(t,up)-n.ul*Math.pow(4*u*(1-u),.6)*(1-.3*Math.exp(-Math.pow((u-.5)/.09,2))))}x.fill()} // 윗입술
  if(n.lipc){const q=.11;x.fillStyle=n.lipc;x.beginPath();line(flat,H>.6?dn-.4:sag,q,1-q);for(let i=24;i>=0;i--){const t=q+(1-2*q)*i/24,u=(t-q)/(1-2*q);x.lineTo(X(t),flat(t,H>.6?dn-.4:sag)+th*4*u*(1-u))}x.fill()}
  if(H>.6){x.save();x.beginPath();line(Y,up,0,1);back(flat,dn,0,1);x.closePath();x.fillStyle=n.inn;x.fill();x.clip();x.fillStyle=n.tng;x.beginPath();x.ellipse(mx,Y(.5,0)+dn+H*.06,W*.33,H*.55,0,0,7);x.fill();x.restore();
   x.strokeStyle=n.low;x.lineWidth=n.w*.62;x.lineCap='round';x.beginPath();line(flat,dn,.03,.97);x.stroke()}
  if(n.lipc&&n.hi){x.fillStyle='#fff';const k=x.globalAlpha;x.globalAlpha=k*.8;x.beginPath();x.ellipse(mx-W*.09,flat(.41,H>.6?dn:sag)+th*.5,1.25,.55,0,0,7);x.fill();x.globalAlpha=k}
  const gap=gp*(n.gap===0?0:.055)*Math.max(0,1-H/2.5),tw=t=>n.w*(.27+.25*Math.pow(Math.abs(2*t-1),1.4)); // 윗선: 입꼬리는 굵고 가운데로 갈수록 가늘다
  x.fillStyle=n.ink;for(const [t0,t1] of [[0,.5-gap],[.5+gap,1]]){x.beginPath();for(let i=0;i<=16;i++){const t=t0+(t1-t0)*i/16;x[i?'lineTo':'moveTo'](X(t),Y(t,up)-tw(t))}for(let i=16;i>=0;i--){const t=t0+(t1-t0)*i/16;x.lineTo(X(t),Y(t,up)+tw(t))}x.fill()}
  for(const t of [0,1]){x.beginPath();x.arc(X(t),Y(t,up),tw(t),0,7);x.fill()}}
 // q: {t:{표정:세기}, L:[입 자리], sp:{happy,shock}(그림 입), o 벌림, w 너비, ov 입을 따로 그리는 정도}
 let bid=null;
 function paint(id,q,blink){const g=GEO[id],im=(k,[a,b,w,h],o=1)=>{if(o>.01){x.globalAlpha=o;x.drawImage(IMGS[k],a,b,w,h)}};
  const sw=Math.round(g.w*Q),sh=Math.round(627*Q),[rx,ry,rw,rh]=MG.box(id);
  if(bid!==id){bid=null;if(bs.width!==sw||bs.height!==sh){bs.width=sw;bs.height=sh}bx.setTransform(sw/g.w,0,0,sh/627,0,0);bx.clearRect(0,0,g.w,627);bx.drawImage(IMGS[id],0,0,g.w,627);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,bs);bid=id}
  if(src.width!==rw||src.height!==rh){src.width=rw;src.height=rh}x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.clearRect(0,0,rw,rh);x.drawImage(bs,rx,ry,rw,rh,0,0,rw,rh);x.setTransform(sw/g.w,0,0,sh/627,-rx,-ry);const on=FACES.filter(m=>q.t[m]>.004).sort((a,b)=>q.t[b]-q.t[a]);
  if(on.length){if(MG.ok){const c=MG.draw(id,on[0],q.t[on[0]],on[1],on[1]?q.t[on[1]]:0);x.save();x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,rw,rh);x.drawImage(c,0,0);x.restore()}else for(const m of on)im(id+'-'+m,g.face,Math.min(1,q.t[m]*1.3))}
  if(blink)im(id+'-blink',g.eye);
  if(q.ov>.01){const A=q.ov,o=Math.max(0,Math.min(1.05,q.o));im(id+'-skin',g.skin.normal,A);const k=['happy','shock'].reduce((a,b)=>q.sp[b]>q.sp[a]?b:a),sp=g.spr&&g.spr[k],e=Math.max(0,Math.min(1,(o-.05)/.13)),s=sp?q.sp[k]*e:0;
   if(s<.99){x.globalAlpha=A*(1-s);mouth(g,q.L,sp?o*(1-q.sp[k]):o,q.w,q.gp)}
   if(s>.01){const f=g.face,m=IMGS[id+'-'+k],r=m.width/f[2],z=.26+.74*Math.pow(Math.min(1,o),.8),kw=.88+.12*Math.min(1,q.w);x.globalAlpha=A*s;x.drawImage(m,(sp[0]-f[0])*r,(sp[1]-f[1])*r,sp[2]*r,sp[3]*r,sp[0]+sp[2]*(1-kw)/2,sp[4]+(sp[1]-sp[4])*z,sp[2]*kw,sp[3]*z)}}
  gl.texSubImage2D(gl.TEXTURE_2D,0,rx,ry,gl.RGBA,gl.UNSIGNED_BYTE,src)}
 // 이 표정이 다 자리 잡았을 때의 모습
 function goal(id,mood,lv){const [f,t,mk,ma,o]=face(mood,lv),g=GEO[id],N=g.lip.normal,M=mk&&mk!=='happy'&&g.lip[mk]||N,sp={happy:+(mk==='happy'),shock:+(mk==='shock')};
  return{t:Object.fromEntries(FACES.map(m=>[m,m===f?t:0])),L:N.map((v,i)=>v+(M[i]-v)*(mk==='shock'?1:ma)),sp,o,w:1,gp:mk&&mk!=='happy'?0:1,ov:mood==='normal'||t>.97?0:1}}
 function draw(id,p,lag,br){const g=GEO[id],[a,b,w,h]=g.face,r=Math.PI/180,z=(v,m)=>Math.max(-m,Math.min(m,v));gl.viewport(0,0,W*Q,H*Q);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
  gl.uniform2f(U.S,g.w,627);gl.uniform4f(U.F,a+w/2,b+h/2,w,h);gl.uniform4f(U.M,z(p[0],10)*r,z(p[1],1.1),z(p[2],1.3),0);gl.uniform1f(U.lag,z(lag,10)*r);gl.uniform1f(U.br,br);gl.drawArrays(gl.TRIANGLES,0,N*N*6)}
 const cache={};
 function still(id,mood='normal'){const k=id+mood;if(cache[k])return cache[k];paint(id,goal(id,mood,LV));const p=POSE[id],w=mood==='worry';draw(id,[p[0]+(w?-2:0),p[1],p[2]+(w?.6:0)],p[0],0);cache[k]=cv.toDataURL('image/png');back();return cache[k]}
 // 다른 사람을 그린 뒤 지금 서 있는 사람으로 되돌린다
 const back=()=>{if(!S.id)return;S.dirty=1;S.pt=0;if(Actor.still){paint(S.id,goal(S.id,S.mood,S.lv));draw(S.id,S.p,S.lag,0)}};
 // 줄 서 있는 모습은 한가할 때 한 명씩 미리 만들어 둔다. 말하는 중에는 하지 않는다
 function warm(ids){const L=ids.flatMap(i=>[...new Set(['normal',typeof calmFace==='function'?calmFace(i):'normal'])].map(m=>[i,m]));const step=()=>{if(!L.length||!ok)return;const live=S.id&&cv.isConnected;if(live&&(S.on>.05||Actor.on>.05))return void setTimeout(step,700);const [i,m]=L.shift(),k=i+m;if(cache[k]||!IMGS[i])return step();
   paint(i,goal(i,m,LV));const p=POSE[i],w=m==='worry';draw(i,[p[0]+(w?-2:0),p[1],p[2]+(w?.6:0)],p[0],0);cv.toBlob(b=>{if(b&&!cache[k])cache[k]=URL.createObjectURL(b)});back();setTimeout(step,live?900:120)};setTimeout(step,200)}

 /* 살아 있는 한 명 */
 const S={id:null};let raf=0;
 function gesture(now){const [t,u,n,amp,spd]=POSE[S.id],talk=S.on>.3,R=()=>Math.random()*2-1,M={normal:[0,0,0],happy:[Math.sign(t||1)*2,0,-.25],worry:[-1.5,0,.7],angry:[0,0,.35],hmm:[t<0?-2.6:2.6,0,.15],stern:[0,0,.3],gentle:[0,0,.3],bright:[1,0,-.2],shock:[0,-1.2,-1],sad:[-1.5,.3,1.3]}[S.mood];
  S.goal=[t+M[0]+R()*(talk?1.7:1.3)*amp,u+M[1]+R()*.5*amp,n+M[2]+R()*.3*amp];S.next=now+(talk?500+Math.random()*900:1300+Math.random()*2300)/spd}
 const SPD={shock:17,happy:10,bright:9,angry:10,worry:9,hmm:8,sad:6.5,gentle:7};
 function aim(mood,lv){S.lv=lv;S.g=goal(S.id,mood,lv);S.spd=SPD[mood]||8;S.dirty=1}
 function loop(now){if(!S.id||!cv.isConnected){raf=0;return}if(S.last&&now-S.last<10){raf=requestAnimationFrame(loop);return}const dt=Math.min(.05,(now-(S.last||now))/1000);S.last=now;const A=Actor,spd=POSE[S.id][4];
  if(now>S.next)gesture(now);
  const imp=(S.imp?Math.max(0,1-(now-S.imp.t)/S.imp.d):0)*(S.lv>LV?1:.6),goal=[...S.goal];if(imp){const q=(now-S.imp.t)/1000;if(S.imp.k==='nod')goal[2]+=Math.sin(q*13)*1.5*imp;if(S.imp.k==='jolt')goal[2]-=2.6*imp*imp;if(S.imp.k==='sink')goal[2]+=1.1*imp;if(S.imp.k==='shake')goal[1]+=Math.sin(q*20)*1.2*imp}
  goal[2]+=A.o*A.on*.55;                                       // 말할 때 입이 벌어지는 박자에 살짝 끄덕
  for(let i=0;i<3;i++){const k=(imp?150:30)*spd,c=2*Math.sqrt(k)*.86;S.v[i]+=((goal[i]-S.p[i])*k-S.v[i]*c)*dt;S.p[i]+=S.v[i]*dt}
  S.lag+=(S.p[0]-S.lag)*(1-Math.exp(-dt*5));
  // 센 표정은 말하는 동안만. 말이 끝나고 잠깐 뒤에 중간 세기로 가라앉는다
  const on=+(S.lip.n['.lip'].a.opacity||0);if(on>.3)S.tk=now;if(S.lv>LV&&now-S.tk>650)aim(S.mood,LV);
  const q=S.q,g=S.g;let moving=0;
  for(const m of FACES){const d=g.t[m]-q.t[m],up=g.t[m]>0,w=up?S.spd:Math.max(9,S.spd);if(Math.abs(d)>.002||Math.abs(S.tv[m])>.02){S.tv[m]+=(d*w*w-S.tv[m]*w*1.9)*dt;q.t[m]=Math.max(0,Math.min(1,q.t[m]+S.tv[m]*dt));moving=1}else if(d){q.t[m]=g.t[m];S.tv[m]=0;moving=1}}
  const r=1-Math.exp(-dt*S.spd*.95),go=(a,b,k=r)=>{const d=b-a;if(Math.abs(d)<.004)return b;moving=1;return a+d*k};
  for(let i=0;i<5;i++)q.L[i]=go(q.L[i],g.L[i]);for(const k in q.sp)q.sp[k]=go(q.sp[k],g.sp[k]);S.ro=go(S.ro,g.o);q.gp=go(q.gp,g.gp);const still0=moving;
  S.rv=go(S.rv,still0?1:g.ov,1-Math.exp(-dt*30));
  if(on||S.on||moving||S.dirty||S.blink!==S.bl){S.on=on;if(now-(S.pt||0)<31)S.dirty=1;else{S.pt=now;S.bl=S.blink;S.dirty=0;q.ov=Math.max(on,S.rv);q.o=S.ro+(A.o-S.ro)*on;q.w=1+(A.w-1)*on;paint(S.id,q,S.blink)}}
  // 느린 기기에서는, 가만히 서 있는 동안 몸짓을 절반만 그려서 누르는 느낌이 끊기지 않게 한다
  S.avg=(S.avg||16)*.95+Math.min(100,dt*1000)*.05;if(S.avg>21&&!on&&!moving&&!imp&&now-(S.dt||0)<45){raf=requestAnimationFrame(loop);return}S.dt=now;
  draw(S.id,S.p,S.lag,Math.sin(now/540));raf=requestAnimationFrame(loop)}
 function install(){if(!ok)return;const n={},el={querySelector:k=>n[k]||(n[k]={a:{},setAttribute(a,v){this.a[a]=v}})};['.lip','.ln','.in','.tg'].forEach(k=>el.querySelector(k));
  Object.assign(Actor,{show(box,id,mood='normal'){this.stop();this.el=el;this.id=id;if(cv.parentNode!==box)box.replaceChildren(cv);n['.lip'].a.opacity=0;const p=POSE[id].slice(0,3);Object.assign(S,{id,mood,p:[...p],v:[0,0,0],goal:p,lag:p[0],next:0,imp:null,last:0,blink:false,bl:false,dirty:1,on:0,tk:0,lv:LV,spd:8,q:goal(id,mood,LV),g:goal(id,mood,LV),tv:Object.fromEntries(FACES.map(m=>[m,0])),lip:{n,on:0}});S.ro=S.q.o;S.rv=S.q.ov;this.mood=mood;
    if(this.still){paint(id,S.q);draw(id,p,p[0],0);return}
    paint(id,S.q);draw(id,p,p[0],0);if(!raf)raf=requestAnimationFrame(loop);this.blinkLoop()},
   set(mood,quiet,lv=LV){this.mood=S.mood=mood;S.tk=performance.now();aim(mood,lv);if(this.still){paint(S.id,goal(S.id,mood,lv));draw(S.id,S.p,S.lag,0);return}
    S.next=0;if(!quiet){const t=performance.now();S.imp={happy:{k:'nod',t,d:700},angry:{k:'shake',t,d:750},worry:{k:'nod',t,d:260},gentle:{k:'nod',t,d:420},shock:{k:'jolt',t,d:620},sad:{k:'sink',t,d:1100}}[mood]||null}},
   blinkLoop(){clearTimeout(this.blinkT);if(this.still)return;this.blinkT=setTimeout(()=>{if(!cv.isConnected)return;if(this.mood!=='happy'&&this.mood!=='gentle'){S.blink=true;setTimeout(()=>S.blink=false,130)}this.blinkLoop()},1700+Math.random()*2700)}})}
 return{load,install,still,warm,get ok(){return ok},S,cv,POSE,draw,paint}})();
