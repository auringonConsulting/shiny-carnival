/* A small watercolor wash behind the "Book a call" menu link. Its styles are in site.css (the "Book a call" block).
   Painted the way the intro paint is: translucent washes with wandering edges, mottled pigment and a darker rim,
   on a canvas a little smaller than it is shown. Separate from hero.js and paint.js.
   To stay cheap it paints a full picture only about once a second and blends from one picture to the next in
   between. It runs only while the link is on screen and the tab is visible, and does nothing at all until then.
   Reduced motion gets one still picture. If anything here fails, the words are still an ordinary link. */
(function(){'use strict';
var d=document,root=d.documentElement,link=d.querySelector('nav.top .nav-call');if(!link)return;
var mq=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):null,reduce=!!(mq&&mq.matches);
var SUN=[227,155,72],TERRA=[188,97,49],BROWN=[154,78,39],SAND=[233,194,137];  // the intro paint's terracotta, brown and sand, plus the sun
// The washes, back to front. x,y: centre, in px from the middle of the words. rx,ry: size. a: strength. rot: tilt.
// bleed: how far the pale wet edge reaches past the body. dx,dy: how far the wash wanders. calm: a steadier edge.
var WASHES=[
 {c:SAND, x:-7, y:-2, rx:45,ry:19,a:.40,rot:-.10,bleed:1.11,dx:2.5,dy:1.2},
 {c:TERRA,x:4,  y:-1, rx:51,ry:20,a:.12,rot:.05, bleed:1.10,dx:2.5,dy:1.0},
 {c:BROWN,x:2,  y:-18,rx:28,ry:7, a:.15,rot:-.04,bleed:1.12,dx:2.5,dy:0.7},
 {c:SUN,  x:3,  y:1,  rx:48,ry:16,a:.31,rot:-.03,bleed:1.08,dx:1.5,dy:0.8,sun:1,calm:.85},  // the sun wash, under the words
 {c:SUN,  x:-10,y:6,  rx:16,ry:6, a:.09,rot:.10, bleed:1.22,dx:7.0,dy:1.0,sun:1}            // where its pigment pools; this drifts slowly
];
var FLOW=0.10;       // how fast the edges wander
var SURGE=2.6;       // the tide: the edges gather a little speed about every twelve seconds, then ease off
var MOTTLE=0.46;     // how blotchy the pigment is (0 = flat color)
var LIFT=0.88;       // how much of the other pigment the sun wash pushes out from under the words (0 = none)
var SOAK=1.7;        // seconds to soak in on the first page of a visit (later pages: QUICK)
var QUICK=0.45;
var HOVER=0.22;      // under the pointer or keyboard focus: how much the paint around the words deepens
var WARM=0.28;       // ... and how much the sun wash warms up (it stays light, so the words stay readable)
var STEP=0.8;        // seconds between full pictures while it only drifts (FAST while soaking in or reacting)
var FAST=0.1;
var FPS=12;          // blends a second between pictures while it only drifts
var W=168,H=80,N=96,TAU=Math.PI*2,KS=[2,3,4,5];
function rngf(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function sm(x){x=x<0?0:x>1?1:x;return x*x*(3-2*x)}
try{
 var S=Math.max(1,Math.min(2,window.devicePixelRatio||1)*0.75),CW=Math.round(W*S),CH=Math.round(H*S);
 var mk=function(){var c=d.createElement('canvas');c.width=CW;c.height=CH;return c};
 var cv=mk(),out=cv.getContext&&cv.getContext('2d');if(!out)return;
 cv.className='call-wash';cv.setAttribute('aria-hidden','true');link.insertBefore(cv,link.firstChild);link.classList.add('has-wash');
 var ready=false,K0,K1,ctx,tgt,NOISE,CO=[],SI=[];
 // everything below this line waits until the link is first on screen (on a phone: until the menu is opened)
 var setup=function(){if(ready)return;ready=true;
  K0=mk();K1=mk();
  var R=rngf(7411),AM=[[0.11,0.08,0.055,0.035],[0.13,0.09,0.06,0.04],[0.12,0.10,0.05,0.04],[0.12,0.08,0.06,0.03],[0.14,0.09,0.05,0.03]],
      RT=[[1,1.3,0.8,1.6],[1.2,0.9,1.5,1.1],[0.9,1.4,1.1,1.7],[1.1,1.2,0.9,1.4],[1.0,1.5,1.2,0.8]],DR=[[1,-1,1,-1],[-1,1,-1,1],[1,1,-1,-1],[-1,-1,1,1],[1,-1,-1,1]];
  WASHES.forEach(function(w,i){w.amps=AM[i].concat([0.020,0.013]).map(function(v){return v*(w.calm||1)});w.rate=RT[i];w.dir=DR[i];w.ph=[];w.p=[];
   for(var k=0;k<6;k++){w.ph.push(R()*TAU);w.p.push(R()*TAU)}w.fx=TAU/(34+5*i);w.fy=TAU/(43+4*i);w.col='rgb('+w.c[0]+','+w.c[1]+','+w.c[2]+')'});
  for(var j=0;j<N;j++){CO.push(Math.cos(TAU*j/N));SI.push(Math.sin(TAU*j/N))}
  // mottled pigment: one field of soft noise in three sizes, fixed to the paper. Each wash reads its own patch of it.
  var OFF=Math.round(9*S),FW=CW+4*OFF,FH=CH+4*Math.round(OFF/2),rnd=rngf(9973),
      grid=function(step){var gw=Math.ceil(FW/step)+2,gh=Math.ceil(FH/step)+2,g=new Float32Array(gw*gh);for(var i=0;i<g.length;i++)g[i]=rnd()*2-1;return{g:g,gw:gw,step:step}},
      samp=function(G,x,y){var fx=x/G.step,fy=y/G.step,ix=Math.floor(fx),iy=Math.floor(fy),u=fx-ix,v=fy-iy;u=u*u*(3-2*u);v=v*v*(3-2*v);var g=G.g,gw=G.gw,i=iy*gw+ix;return(g[i]*(1-u)+g[i+1]*u)*(1-v)+(g[i+gw]*(1-u)+g[i+gw+1]*u)*v},
      G1=grid(17*S),G2=grid(7*S),G3=grid(Math.max(2,2.6*S)),fld=new Float32Array(FW*FH),sum=0,sq=0,i=0,x,y;
  for(y=0;y<FH;y++)for(x=0;x<FW;x++){var val=samp(G1,x,y)+0.5*samp(G2,x,y)+0.42*samp(G3,x,y);fld[i++]=val;sum+=val;sq+=val*val}
  var mean=sum/fld.length,sd=Math.sqrt(sq/fld.length-mean*mean);
  NOISE=WASHES.map(function(w,k){var c=mk(),x2=c.getContext('2d'),id=x2.createImageData(CW,CH),dd=id.data,amin=w.a*(1-MOTTLE),ox=k*OFF,oy=k*Math.round(OFF/2),p=0;
   for(var y=0;y<CH;y++)for(var x=0;x<CW;x++){var z=(fld[(y+oy)*FW+x+ox]-mean)/sd;z=z<-1.6?-1.6:z>1.6?1.6:z;var Al=Math.min(0.97,w.a*(1+MOTTLE*z/1.6*1.15)),beta=Math.max(0,(Al-amin)/(1-amin));
    dd[p++]=w.c[0];dd[p++]=w.c[1];dd[p++]=w.c[2];dd[p++]=Math.round(beta*255)}
   x2.putImageData(id,0,0);return c})};
 // the outline of one wash: an ellipse whose edge wanders (four slow waves) over a fixed fine roughness (paper tooth)
 var trace=function(w,k,T,F){
  var rot=w.rot+0.05*Math.sin(T*0.11+w.p[2]),cr=Math.cos(rot),sn=Math.sin(rot),
      cx=(W/2+w.x+w.dx*Math.sin(T*w.fx+w.p[0]))*S,cy=(H/2+w.y+w.dy*Math.sin(T*w.fy+w.p[1]))*S,rx=w.rx*k*S,ry=w.ry*k*S,am=w.amps,ph=w.ph;
  ctx.beginPath();
  for(var j=0;j<N;j++){var th=TAU*j/N,r=1+am[4]*Math.sin(7*th+ph[4])+am[5]*Math.sin(11*th+ph[5]);
   for(var m=0;m<4;m++)r+=am[m]*Math.sin(KS[m]*th+ph[m]+w.dir[m]*w.rate[m]*F);
   var x=CO[j]*r*rx,y=SI[j]*r*ry,px=x*cr-y*sn+cx,py=x*sn+y*cr+cy;if(j)ctx.lineTo(px,py);else ctx.moveTo(px,py)}
  ctx.closePath()};
 // One full picture, painted onto K1. T: seconds of drift. F: how far the edges have wandered. A: 0..1 soaked in.
 // h: 0..1 pointer or keyboard focus.
 var paint=function(q){var T=q.T,F=q.F,A=q.A,h=q.h,i,w,e,g=1+HOVER*h,n=WASHES.length,lifted=0;ctx=K1.getContext('2d');tgt=K1;
  ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.clearRect(0,0,CW,CH);
  // 1. the wet edge: each wash again (the large ones twice), paler and wider, on its own slower path. Where it runs ahead of the
  //    body the edge is soft; where the two meet the edge is crisp.
  ctx.globalCompositeOperation='multiply';
  for(i=0;i<n;i++){w=WASHES[i];e=sm(A*1.75-i*0.15);if(e<=0)continue;var k=(0.86+0.14*e)*(1+0.03*h);ctx.fillStyle=w.col;ctx.globalAlpha=Math.min(0.9,w.a*0.11*(w.sun?1:g))*e;
   trace(w,w.bleed*k,T,F*0.6+1.3);ctx.fill();if(w.rx>40){trace(w,(1+w.bleed)/2*k,T,F*0.8+0.6);ctx.fill()}}
  // 2. the body: flat color, mottled pigment on top, and a darker rim where pigment pools as it dries. Before the
  //    sun wash goes down it lifts most of the other pigment from under it, the way a wet wash pushes pigment to
  //    its edge. That keeps the paint under the words light, so they stay easy to read.
  for(i=0;i<n;i++){w=WASHES[i];e=sm(A*1.75-0.25-i*0.15);if(e<=0)continue;var rim=sm(A*2.2-1.2),gb=w.sun?0.7:g,gf=w.sun?1+WARM*h:1+(g-1)*0.15;
   if(w.sun&&!lifted){lifted=1;trace(w,0.84+0.16*e,T,F);ctx.globalCompositeOperation='destination-out';ctx.fillStyle='#000';ctx.globalAlpha=LIFT*e;ctx.fill();ctx.globalCompositeOperation='multiply'}
   trace(w,(0.84+0.16*e)*(1+(w.sun?0.05:0.03)*h),T,F);ctx.fillStyle=w.col;ctx.globalAlpha=Math.min(0.97,w.a*gf)*(1-MOTTLE)*e;ctx.fill();
   ctx.save();ctx.clip();ctx.globalAlpha=e;ctx.drawImage(NOISE[i],0,0);
   ctx.strokeStyle=w.col;ctx.lineJoin='round';ctx.globalAlpha=w.a*0.30*gb*e;ctx.lineWidth=6.5*S;ctx.stroke();
   ctx.globalAlpha=w.a*0.34*gb*rim;ctx.lineWidth=1.7*S;ctx.stroke();ctx.restore()}
  // 3. a last light softening, the way wet paint settles into paper
  var o=Math.max(1,1.3*S);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=0.5;ctx.drawImage(tgt,o,0);ctx.drawImage(tgt,0,o);ctx.globalAlpha=0.34;ctx.drawImage(tgt,-o,-o);ctx.globalAlpha=0.25;ctx.drawImage(tgt,o,-o)};
 // what is on screen: picture K0 blended into picture K1, u of the way there
 var show=function(u){out.globalCompositeOperation='source-over';out.globalAlpha=1;out.clearRect(0,0,CW,CH);
  if(u<1){out.globalAlpha=1-u;out.drawImage(K0,0,0);out.globalCompositeOperation='lighter'}out.globalAlpha=u>1?1:u;out.drawImage(K1,0,0)};
 // ---- when it moves ----
 var on=false,seen=false,raf=0,tm=0,last=0,hT=0,u=1,span=FAST,first=true,dur,
     now={T:0,F:0,A:reduce?1:0,h:0},was={T:0,F:0,A:0,h:0};   // the state painted on K1, and on K0
 try{first=!sessionStorage.getItem('auringonWash');sessionStorage.setItem('auringonWash','1')}catch(e){}
 var intro=root.classList.contains('intro-on');dur=first||intro?SOAK:QUICK;
 // on the home page it does nothing while the intro plays, then soaks in after the stones have
 var held=function(){if(intro&&!root.classList.contains('intro-on'))intro=false;return intro};
 var tide=function(t){var s=0.5+0.5*Math.sin(t*0.52-1.2);return FLOW*(1+SURGE*s*s*s)};
 var busy=function(){return now.A<1||Math.abs(now.h-hT)>0.002};
 var step=function(dt){var k;for(k in now)was[k]=now[k];if(now.A<1)now.A=Math.min(1,now.A+dt/dur);
  now.h+=(hT-now.h)*Math.min(1,dt*(hT>now.h?7:3.5));if(Math.abs(hT-now.h)<0.002)now.h=hT;now.T+=dt;now.F+=tide(now.T)*dt*(1+1.2*now.h);
  var t=K0;K0=K1;K1=t;paint(now);span=dt};
 var next=function(){if(!on)return;if(span<=FAST||u<0.02)raf=requestAnimationFrame(frame);else tm=setTimeout(function(){tm=0;if(on)raf=requestAnimationFrame(frame)},1000/FPS-6)};
 var frame=function(t){raf=0;if(!on)return;
  if(held()){last=0;tm=setTimeout(function(){tm=0;if(on)raf=requestAnimationFrame(frame)},120);return}
  var dt=Math.min(0.1,(t-(last||t))/1000);last=t;
  try{if(!ready)setup();u+=dt/span;if(u>=1){var over=(u-1)*span;step(busy()?FAST:STEP);u=Math.min(0.99,over/span)}show(u)}catch(e){on=false;return}next()};
 var stop=function(){on=false;if(raf)cancelAnimationFrame(raf);if(tm)clearTimeout(tm);raf=tm=0};
 var sync=function(){var want=!reduce&&seen&&!d.hidden;if(want&&!on){on=true;last=0;raf=requestAnimationFrame(frame)}else if(!want&&on)stop()};
 var still=function(){try{setup();now.A=1;now.h=hT;paint(now);u=1;show(1)}catch(e){}};
 // the pointer or keyboard focus arrives or leaves: start from what is on screen now and react at once
 var touch=function(v){if(hT===v)return;hT=v;if(!ready)return;if(reduce||!on){if(reduce||seen)still();return}
  try{var k,c0=K0.getContext('2d');for(k in now)now[k]=was[k]+(now[k]-was[k])*Math.min(1,u);c0.globalCompositeOperation='copy';c0.globalAlpha=1;c0.drawImage(cv,0,0);c0.globalCompositeOperation='source-over';
   var t=K0;K0=K1;K1=t;u=1;span=FAST}catch(e){}
  if(tm){clearTimeout(tm);tm=0;raf=requestAnimationFrame(frame)}};
 var kb=function(){try{return link.matches(':focus-visible')}catch(e){return true}};
 link.addEventListener('mouseenter',function(){touch(1)});link.addEventListener('mouseleave',function(){touch(d.activeElement===link&&kb()?1:0)});
 link.addEventListener('focus',function(){if(kb())touch(1)});link.addEventListener('blur',function(){touch(0)});
 d.addEventListener('visibilitychange',sync);
 if(mq){var flip=function(){reduce=mq.matches;if(reduce){stop();if(seen)still()}else sync()};if(mq.addEventListener)mq.addEventListener('change',flip);else if(mq.addListener)mq.addListener(flip)}
 if('IntersectionObserver' in window)new IntersectionObserver(function(es){seen=es[es.length-1].isIntersecting;if(seen&&reduce&&!ready)still();sync()}).observe(cv);
 else{seen=true;if(reduce)still();sync()}
}catch(e){}
})();
