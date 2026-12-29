/* eslint-disable */
// @ts-nocheck
// Modelos 3D en segmentos [x1,y1,z1,x2,y2,z2,capa,peso] y visor en canvas 2D, para la portada y las cabeceras.
import { RM } from "./comun";

const COL=[[124,152,255],[255,200,61],[255,91,97]];
/* ---------- Modelos: segmentos [x1,y1,z1,x2,y2,z2,capa,peso] ---------- */
const lin=(o,a,b,c,w=1,n=1)=>{for(let i=0;i<n;i++){const t=i/n,u=(i+1)/n,m=(k,q)=>a[k]+(b[k]-a[k])*q;o.push([m(0,t),m(1,t),m(2,t),m(0,u),m(1,u),m(2,u),c,w])}};
const poli=(o,p,c,w=1,cerrar=true)=>{for(let i=0;i<p.length-(cerrar?0:1);i++)lin(o,p[i],p[(i+1)%p.length],c,w)};
const caja=(o,x,y,z,a,b,h,c,w=1)=>{const q=k=>[[x,y,k],[x+a,y,k],[x+a,y+b,k],[x,y+b,k]];poli(o,q(z),c,w);poli(o,q(z+h),c,w);q(z).forEach(p=>lin(o,p,[p[0],p[1],z+h],c,w))};
const L=1.35,A=.78,E=.62,C=.98,N=7,fx=i=>-L+i*2*L/(N-1);
const zt=y=>C-(C-E)*Math.abs(y)/A;
function nave(){const o=[];
 for(let i=0;i<N;i++){const x=fx(i),w=1.7;lin(o,[x,-A,0],[x,-A,E],0,w);lin(o,[x,A,0],[x,A,E],0,w);lin(o,[x,-A,E],[x,0,C],0,w,2);lin(o,[x,A,E],[x,0,C],0,w,2);lin(o,[x,-A,E*.72],[x,-A*.72,zt(A*.72)],0,1);lin(o,[x,A,E*.72],[x,A*.72,zt(A*.72)],0,1)}
 for(const y of [-A,-A*.66,-A*.33,0,A*.33,A*.66,A])lin(o,[-L,y,zt(y)],[L,y,zt(y)],0,y===0||Math.abs(y)===A?1.5:.7,N-1);
 for(const s of [-A,A]){lin(o,[-L,s,0],[L,s,0],0,1.3,N-1);lin(o,[-L,s,E*.5],[L,s,E*.5],0,.7,N-1);for(const i of [0,N-2]){lin(o,[fx(i),s,0],[fx(i+1),s,E],0,.7);lin(o,[fx(i+1),s,0],[fx(i),s,E],0,.7)}}
 for(const x of [-L,L])lin(o,[x,-A,0],[x,A,0],0,1.3,2);
 poli(o,[[L,-.3,0],[L,-.3,.46],[L,.3,.46],[L,.3,0]],0,1.6,false);for(const z of [.12,.23,.34])lin(o,[L,-.3,z],[L,.3,z],0,.6);
 for(const y of [-.36,.36]){lin(o,[-L+.1,y,.66],[L-.1,y,.66],1,1.8,N-1);for(let i=0;i<N-1;i++){const x=(fx(i)+fx(i+1))/2;lin(o,[x,y,.66],[x,y,.58],1,1);lin(o,[x-.08,y,.58],[x+.08,y,.58],1,3)}}
 lin(o,[-L+.1,-.36,.66],[-L+.1,.36,.66],1,1.8);lin(o,[-L+.1,.36,.66],[-L+.1,A-.05,.66],1,1.8);lin(o,[-L+.1,A-.05,.66],[-L+.1,A-.05,.36],1,1.8);caja(o,-L+.03,A-.09,.14,.16,.05,.22,1,1.5);
 lin(o,[-L+.05,0,.84],[L-.08,0,.84],2,2,N-1);for(let i=0;i<N-1;i++){const x=(fx(i)+fx(i+1))/2+.1;lin(o,[x,-.6,.7],[x,0,.84],2,1);lin(o,[x,0,.84],[x,.6,.7],2,1);for(const y of [-.6,.6])lin(o,[x,y,.7],[x,y,.64],2,1.6)}
 lin(o,[-L+.05,0,.84],[-L+.05,-A+.06,.6],2,2);lin(o,[-L+.05,-A+.06,.6],[-L+.05,-A+.06,0],2,2);for(const i of [1,4])caja(o,fx(i)+.12,-A+.02,.2,.14,.05,.16,2,1.5);
 return o}
function siniestro(){const o=[],cae=[0,0,.12,.4,.46,.2,0];
 for(let i=0;i<N;i++){const x=fx(i),d=cae[i];const w=d?.8:1.7;lin(o,[x,-A,0],[x,-A,E],0,w);lin(o,[x,A,0],[x,A,E],0,w);lin(o,[x,-A,E],[x,0,C],0,w,2);lin(o,[x,A,E],[x,0,C],0,w,2);
  if(d){const p=[x+d*.25,d*.35,C-d*1.05],q=[x+d*.12,-A+d*.1,E-d*.1],r=[x+d*.1,A+d*.45,E-d*.45];lin(o,[x,-A,0],q,2,2);lin(o,q,p,2,2.2,2);lin(o,p,r,2,2.2,2);lin(o,[x,A,0],[x+.04,A+d*.38,E*.45],2,2);lin(o,[x+.04,A+d*.38,E*.45],r,2,2)}}
 const cu=(i,s)=>{const x=fx(i),d=cae[i];return s?[x+d*.1,A+d*.45,E-d*.45]:[x+d*.25,d*.35,C-d*1.05]};
 for(let i=1;i<N-1;i++)for(const s of [0,1])lin(o,cu(i,s),cu(i+1,s),2,1.2);
 for(const y of [-A,0,A])lin(o,[-L,y,zt(y)],[L,y,zt(y)],0,.8,N-1);
 for(const s of [-A,A])lin(o,[-L,s,0],[L,s,0],0,1.3,N-1);for(const x of [-L,L])lin(o,[x,-A,0],[x,A,0],0,1.3,2);
 const T=[.25,1.45,.42];for(const a of [0,2.1,4.2])lin(o,[T[0]+.16*Math.cos(a),T[1]+.16*Math.sin(a),0],T,1,2);caja(o,T[0]-.05,T[1]-.05,T[2],.1,.1,.1,1,1.6);
 for(const i of [2,3,4,5])for(const s of [0,1])lin(o,[T[0],T[1],T[2]+.05],cu(i,s),1,1.1,2);
 return o}
function furgo(){const o=[],y=.46,p=[[-1.2,.2],[-1.24,.55],[-1.2,1.02],[-1.1,1.08],[.36,1.08],[.52,1.03],[.86,.66],[1.16,.52],[1.24,.4],[1.24,.2]];
 for(const s of [-y,y])poli(o,p.map(q=>[q[0],s,q[1]]),0,1.7);
 p.forEach(q=>lin(o,[q[0],-y,q[1]],[q[0],y,q[1]],0,1));for(const x of [-.8,-.4,0])lin(o,[x,-y,1.08],[x,y,1.08],0,.6);
 for(const s of [-y,y]){poli(o,[[.42,s,.68],[.42,s,.98],[.53,s,.96],[.8,s,.68]],0,1.2);lin(o,[.36,s,.22],[.36,s,1.08],0,1);lin(o,[-.42,s,.22],[-.42,s,1.08],0,1);poli(o,[[-.34,s,.68],[-.34,s,.94],[.28,s,.94],[.28,s,.68]],0,1);poli(o,[[-1.08,s,.68],[-1.08,s,.94],[-.52,s,.94],[-.52,s,.68]],0,1);lin(o,[-1.24,s,.55],[1.1,s,.55],0,.6,4);lin(o,[.9,s,.24],[.9,s,.62],0,.7);
  for(const cx of [-.72,.82])for(const r of [.21,.12]){const n=18;for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832;lin(o,[cx+r*Math.cos(a),s*1.02,.21+r*Math.sin(a)],[cx+r*Math.cos(b),s*1.02,.21+r*Math.sin(b)],0,r>.2?2:.9)}}}
 poli(o,[[1.24,-.3,.3],[1.24,.3,.3],[1.24,.3,.42],[1.24,-.3,.42]],0,.8);
 const t0=[[-1.08,-.38],[-1.08,.38],[.2,.38],[.2,-.38]],zz=x=>1.1+(.2-x)/1.28*.46;
 poli(o,t0.map(q=>[q[0],q[1],1.1]),1,1.6);poli(o,t0.map(q=>[q[0],q[1],zz(q[0])+.03]),1,2.2);for(let i=0;i<=5;i++){const x=-1.08+i*1.28/5;for(const s of [-.38,.38])lin(o,[x,s,1.1],[x,s,zz(x)+.03],1,.9);lin(o,[x,-.38,zz(x)+.03],[x,.38,zz(x)+.03],1,.9)}
 caja(o,-1.1,-.4,.28,.62,.34,.24,1,1.2);caja(o,-.4,.12,.28,.62,.28,.36,1,1.2);
 lin(o,[-1.2,-.3,.24],[-1.2,.3,.24],2,2.6);lin(o,[-1.2,0,.24],[-1.44,0,.24],2,2.6);lin(o,[-1.44,0,.24],[-1.48,0,.33],2,2.6);for(let i=0;i<8;i++){const a=i/8*6.2832,b=(i+1)/8*6.2832;lin(o,[-1.48+.035*Math.cos(a),0,.365+.035*Math.sin(a)],[-1.48+.035*Math.cos(b),0,.365+.035*Math.sin(b)],2,2.2)}
 return o}
function casa(){const o=[],a=.78,b=.56,h=.46;
 for(const z of [0,h,2*h])poli(o,[[-a,-b,z],[a,-b,z],[a,b,z],[-a,b,z]],0,z?1.3:1.7);
 for(const x of [-a,a])for(const y of [-b,b])lin(o,[x,y,0],[x,y,2*h],0,1.8,2);
 const e=.1,k=2*h-.05,R=1.34;for(const x of [-a-e,0,a+e]){lin(o,[x,-b-e,k],[x,0,R],0,x?1.8:.8);lin(o,[x,b+e,k],[x,0,R],0,x?1.8:.8)}for(const [y,z] of [[-b-e,k],[0,R],[b+e,k]])lin(o,[-a-e,y,z],[a+e,y,z],0,1.8,2);for(const s of [-1,1])for(const t of [.25,.5,.75])lin(o,[-a-e,s*(b+e)*(1-t),k+(R-k)*t],[a+e,s*(b+e)*(1-t),k+(R-k)*t],0,.6,2);
 const ven=(s,x,z)=>{poli(o,[[x,s,z],[x+.26,s,z],[x+.26,s,z+.24],[x,s,z+.24]],0,1.2);lin(o,[x+.13,s,z],[x+.13,s,z+.24],0,.7)};
 for(const s of [-b,b]){for(const x of [-.62,.36]){ven(s,x,.12);ven(s,x,h+.12)}ven(s,-.13,h+.12)}poli(o,[[-.12,b,0],[-.12,b,.34],[.12,b,.34],[.12,b,0]],0,1.6,false);
 for(const z of [0,h]){lin(o,[-.1,-b,z],[-.1,b,z],0,.8);lin(o,[-.1,0,z],[a,0,z],0,.8);for(let i=1;i<14;i++){const t=-a-b+i*(2*(a+b))/14,x0=Math.max(-a,t-b),x1=Math.min(a,t+b);lin(o,[x0,x0-t,z+.01],[x1,x1-t,z+.01],1,1.3)}poli(o,[[-a+.02,-b+.02,z+.01],[a-.02,-b+.02,z+.01],[a-.02,b-.02,z+.01],[-a+.02,b-.02,z+.01]],1,1.8)}
 const P=[[-1.4,-1],[1.35,-1.05],[1.45,1.05],[-1.3,1.12]];for(let i=0;i<4;i++){const p=P[i],q=P[(i+1)%4],n=12;for(let j=0;j<n;j++){const t=j/n,u=t+.6/n;lin(o,[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,0],[p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u,0],2,2.2)}lin(o,[p[0],p[1],0],[p[0],p[1],.16],2,2.6)}
 return o}

/* ---------- Motor: proyección en canvas 2D, sin librerías ---------- */
const creaVisor=({requestAnimationFrame,IntersectionObserver,ResizeObserver})=>function Visor(cv,opts){const g=cv.getContext('2d');let W,H,D,yaw=opts.yaw,vis=false,raf=0,ult=0,arr=null,vel=.1,yawD=null;
 const med=()=>{const r=cv.getBoundingClientRect();D=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=W*D;cv.height=H*D;pinta()};
 function pt(x,y,z){z-=opts.cz;const c=Math.cos(yaw),s=Math.sin(yaw),X=x*c-y*s,Y=x*s+y*c,ps=Math.sin(opts.pitch),pc=Math.cos(opts.pitch),P=Y*pc+z*ps,k=5/(5-P),e=Math.min(W/4.1,H/2.6)*opts.zoom;return[W/2+opts.dx*W+X*k*e,H/2-(z*pc-Y*ps)*k*e,P]}
 function pinta(){if(!W)return;g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H);g.lineCap='round';
  g.lineWidth=1;for(let i=-5;i<=5;i++){const t=i*.4,f=.16*(1-Math.abs(i)/6.5);g.strokeStyle=`rgba(120,150,255,${f})`;for(const q of [[t,-2,t,2],[-2,t,2,t]]){const a=pt(q[0],q[1],0),b=pt(q[2],q[3],0);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}
  opts.dibuja(g,pt)}
 function bucle(t){raf=0;const dt=Math.min(.05,(t-ult)/1000||0);ult=t;if(arr)yawD=null;if(yawD!==null){yaw+=(yawD-yaw)*(RM?1:Math.min(1,dt*4));if(Math.abs(yawD-yaw)<.02)yawD=null}else if(!RM&&!arr){const d=yaw-opts.yaw;if(opts.vaiven&&Math.abs(d)>opts.vaiven)vel=-Math.sign(d)*Math.abs(vel);yaw+=vel*dt}const sigue=opts.paso(dt);pinta();if(vis&&(!RM||sigue||arr))raf=requestAnimationFrame(bucle)}
 const pide=()=>{if(!raf&&vis){ult=performance.now();raf=requestAnimationFrame(bucle)}};
 new ResizeObserver(med).observe(cv);new IntersectionObserver(e=>{vis=e[0].isIntersecting;pide()}).observe(cv);
 if(opts.girar){cv.onpointerdown=e=>{arr=[e.clientX,yaw];cv.setPointerCapture(e.pointerId);pide()};cv.onpointermove=e=>{if(arr)yaw=arr[1]+(e.clientX-arr[0])*.008};cv.onpointerup=cv.onpointercancel=()=>{arr=null}}
 return{pide,gira(a){const v=6.2832,d=((a-yaw)%v+v*1.5)%v-v/2;yawD=yaw+d}}}
const traza=(g,pt,s,col,al)=>{if(al<.01)return;const a=pt(s[0],s[1],s[2]),b=pt(s[3],s[4],s[5]),p=(a[2]+b[2])/2,f=Math.max(.28,Math.min(1,.74+p*.32));g.strokeStyle=`rgba(${col[0]|0},${col[1]|0},${col[2]|0},${al*f})`;g.lineWidth=s[7]*(1.12+p*.16);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()};

function local(){const o=[],a=1.15,b=.72,h=.72;
 for(const z of [0,h])poli(o,[[-a,-b,z],[a,-b,z],[a,b,z],[-a,b,z]],0,1.8);for(const x of [-a,a])for(const y of [-b,b])lin(o,[x,y,0],[x,y,h],0,1.8);
 poli(o,[[-1.03,b,.12],[-1.03,b,.56],[-.36,b,.56],[-.36,b,.12]],0,1.4);lin(o,[-.7,b,.12],[-.7,b,.56],0,.8);poli(o,[[-.24,b,0],[-.24,b,.56],[.12,b,.56],[.12,b,0]],0,1.8,false);poli(o,[[.24,b,.12],[.24,b,.56],[1.03,b,.56],[1.03,b,.12]],0,1.4);lin(o,[.64,b,.12],[.64,b,.56],0,.8);
 poli(o,[[-1.1,b,.6],[1.1,b,.6],[1.1,b+.2,.54],[-1.1,b+.2,.54]],0,1);for(let x=-.88;x<1.1;x+=.22)lin(o,[x,b,.6],[x,b+.2,.54],0,.6);
 lin(o,[.5,-b,0],[.5,-.02,0],0,1);lin(o,[.5,-b,h],[.5,-.02,h],0,1);lin(o,[.5,-.02,0],[.5,-.02,h],0,1);lin(o,[.5,-.02,0],[.72,-.02,0],0,1);lin(o,[.94,-.02,0],[a,-.02,0],0,1);
 caja(o,-.95,-.42,0,1.2,.16,.3,0,1.3);for(let x=-.82;x<.25;x+=.26){caja(o,x,-.16,.18,.08,.08,.02,0,.8);lin(o,[x+.04,-.12,0],[x+.04,-.12,.18],0,.8)}
 for(const [x,y] of [[-.9,.22],[-.5,.34],[.42,.3],[.82,.3]]){caja(o,x,y,.2,.2,.2,.015,0,1);lin(o,[x+.1,y+.1,0],[x+.1,y+.1,.2],0,1)}
 caja(o,.62,-b+.03,0,.42,.2,.28,0,1);
 const r=[[.83,-.3],[.83,.12],[-.06,.12],[-.06,1.12]];for(let i=0;i<3;i++){const p=r[i],q=r[i+1],n=Math.max(3,Math.round(Math.hypot(q[0]-p[0],q[1]-p[1])*7));for(let j=0;j<n;j++){const t=j/n,u=t+.6/n;lin(o,[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,.01],[p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u,.01],1,3)}}
 lin(o,[-.06,1.16,.01],[-.15,1.05,.01],1,3);lin(o,[-.06,1.16,.01],[.03,1.05,.01],1,3);caja(o,-.14,b-.05,.6,.16,.03,.06,1,1.8);caja(o,.76,-.05,.6,.14,.03,.06,1,1.8);
 poli(o,[[.6,-b+.03,.46],[1.06,-b+.03,.46],[1.06,-.42,.46],[.6,-.42,.46]],2,2);for(const p of [[.6,-b+.03],[1.06,-b+.03],[1.06,-.42],[.6,-.42]])lin(o,[p[0],p[1],.46],[p[0]<.8?.77:.89,p[1]<-.5?-.63:-.51,.6],2,1.4);caja(o,.77,-.63,.6,.12,.12,.72,2,1.8);poli(o,[[.73,-.67,1.36],[.93,-.67,1.36],[.93,-.47,1.36],[.73,-.47,1.36]],2,2);
 return o}
function coche(){const o=[],y=.44,p=[[-1.2,.24],[-1.22,.5],[-1.12,.62],[-.78,.66],[-.5,.94],[.2,.96],[.62,.68],[1.08,.58],[1.2,.46],[1.2,.24]],dentro=q=>q[1]>.8?.36:y;
 for(const s of [-1,1]){poli(o,p.map(q=>[q[0],s*dentro(q),q[1]]),0,1.8);
  poli(o,[[-.68,s*.43,.68],[-.45,s*.365,.9],[-.14,s*.365,.91],[-.14,s*.43,.68]],0,1.2);poli(o,[[-.08,s*.43,.68],[-.08,s*.365,.91],[.18,s*.365,.91],[.5,s*.43,.68]],0,1.2);
  lin(o,[-.11,s*y,.26],[-.11,s*y,.66],0,.9);lin(o,[.5,s*y,.26],[.5,s*y,.68],0,.9);lin(o,[-.6,s*y,.3],[-.68,s*y,.66],0,.9);lin(o,[-1.2,s*y,.5],[1.16,s*y,.5],0,.6,4);for(const x of [-.3,.32])lin(o,[x,s*y*1.01,.58],[x+.1,s*y*1.01,.58],0,1.6);
  for(const cx of [-.74,.78])for(const r of [.2,.12]){const n=18;for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832;lin(o,[cx+r*Math.cos(a),s*y*1.02,.2+r*Math.sin(a)],[cx+r*Math.cos(b),s*y*1.02,.2+r*Math.sin(b)],0,r>.15?2:.9)}}
  for(const x of [-1.21,1.2])poli(o,[[x,s*.24,.42],[x,s*.42,.42],[x,s*.42,.52],[x,s*.24,.52]],0,1.1)}
 p.forEach(q=>lin(o,[q[0],-dentro(q),q[1]],[q[0],dentro(q),q[1]],0,1));poli(o,[[1.21,-.16,.3],[1.21,.16,.3],[1.21,.16,.37],[1.21,-.16,.37]],0,1.2);
 const cota=(a,b,t)=>{lin(o,a,b,1,2);for(const m of [a,b])lin(o,m.map((v,i)=>v-t[i]),m.map((v,i)=>v+t[i]),1,2)};
 cota([-1.22,.72,0],[1.2,.72,0],[0,.07,0]);cota([1.5,-.44,0],[1.5,.44,0],[.07,0,0]);cota([-1.5,.44,0],[-1.5,.44,.96],[.07,0,0]);
 for(const x of [-.74,.78]){lin(o,[x,-.44,.2],[x,.44,.2],2,2.6);for(const s of [-.3,.3])caja(o,x-.05,s-.04,.16,.1,.08,.08,2,1.4)}lin(o,[-.74,0,.2],[.78,0,.2],2,2,2);caja(o,.7,-.16,.32,.32,.32,.2,2,1.4);
 return o}
function invernadero(){const o=[],n=3,an=.52,l=1.3,h=.42;
 for(let k=0;k<n;k++){const y0=-.78+k*an;for(let i=0;i<7;i++){const x=-l+i*l/3,w=i%6?1:1.7,arc=Array.from({length:9},(_,j)=>[x,y0+j*an/8,h+.24*Math.sin(j*Math.PI/8)]);poli(o,arc,0,w,false);lin(o,[x,y0,0],[x,y0,h],0,w);if(k===n-1)lin(o,[x,y0+an,0],[x,y0+an,h],0,w)}
  for(const j of [0,2,4,6,8])lin(o,[-l,y0+j*an/8,h+.24*Math.sin(j*Math.PI/8)],[l,y0+j*an/8,h+.24*Math.sin(j*Math.PI/8)],0,j%8?.7:1.4,4);
  for(const d of [.14,.38]){lin(o,[-l+.08,y0+d,.03],[l-.08,y0+d,.03],1,2,4);for(let i=0;i<13;i++){const x=-l+.14+i*.19;lin(o,[x,y0+d,.03],[x,y0+d,.2],0,.8);lin(o,[x-.05,y0+d,.13],[x+.05,y0+d,.21],0,.8)}}}
 lin(o,[-l+.08,-.64,.03],[-l+.08,.64,.03],1,2.4,3);caja(o,-l-.34,-.2,0,.2,.34,.24,1,1.6);lin(o,[-l-.14,-.03,.05],[-l+.08,-.03,.05],1,2.4);
 for(const s of [-.78,.78])lin(o,[-l,s,0],[l,s,0],0,1.4,4);for(const x of [-l,l])lin(o,[x,-.78,0],[x,.78,0],0,1.3,2);poli(o,[[l,-.14,0],[l,-.14,.36],[l,.14,.36],[l,.14,0]],0,1.6,false);
 const P=[[-1.78,-1.02],[1.6,-1.06],[1.66,1.04],[-1.72,1.1]];for(let i=0;i<4;i++){const p=P[i],q=P[(i+1)%4],m=13;for(let j=0;j<m;j++){const t=j/m,u=t+.6/m;lin(o,[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,0],[p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u,0],2,2.2)}lin(o,[p[0],p[1],0],[p[0],p[1],.16],2,2.6)}
 return o}
/* Casa y, a su lado, la escala de siete flechas de la etiqueta energética (verde arriba, rojo abajo). Octavo elemento: color propio. */
const LETRAS=[[0,190,96],[88,206,74],[186,222,52],[255,226,40],[255,178,40],[255,122,44],[255,66,66]];
function certificado(){const o=[],x0=-1.5,x1=-.3,b=.5,h=.62,R=1.06,xm=(x0+x1)/2;
 for(const y of [-b,b]){poli(o,[[x0,y,0],[x1,y,0],[x1,y,h],[x0,y,h]],0,1.8)}
 for(const x of [x0,x1]){for(const z of [0,h])lin(o,[x,-b,z],[x,b,z],0,1.8);lin(o,[x,-b,h],[x,0,R],0,1.8);lin(o,[x,b,h],[x,0,R],0,1.8)}
 lin(o,[x0-.07,0,R],[x1+.07,0,R],0,2);for(const s of [-1,1]){lin(o,[x0-.07,s*(b+.08),h-.07],[x1+.07,s*(b+.08),h-.07],0,1.8);for(const x of [x0-.07,x1+.07])lin(o,[x,s*(b+.08),h-.07],[x,0,R],0,1.6);for(const t of [.33,.66])lin(o,[x0-.07,s*b*(1-t),h+(R-h)*t],[x1+.07,s*b*(1-t),h+(R-h)*t],0,.6)}
 for(const s of [-b,b]){for(const x of [x0+.12,x1-.4]){poli(o,[[x,s,.2],[x+.28,s,.2],[x+.28,s,.46],[x,s,.46]],0,1.4);lin(o,[x+.14,s,.2],[x+.14,s,.46],0,.8)}poli(o,[[xm-.09,s,0],[xm-.09,s,.42],[xm+.09,s,.42],[xm+.09,s,0]],0,1.4,false)}
 caja(o,x0+.2,-.32,.8,.13,.13,.36,0,1.2);
 const f=.08,al=.13;LETRAS.forEach((c,i)=>{const z=1.2-i*.185,l=.5+i*.115,X=.12,p=y=>[[X,y,z],[X+l,y,z],[X+l+.09,y,z+al/2],[X+l,y,z+al],[X,y,z+al]],q=[];
  poli(q,p(-f),1,2.2);poli(q,p(f),1,2.2);p(-f).forEach((v,k)=>lin(q,v,p(f)[k],1,1.4));
  for(const y of [-f,f])for(let k=1;k<6;k++){const u=k/6;lin(q,[X,y,z+al*u],[X+l+.09*(1-Math.abs(2*u-1)),y,z+al*u],1,1.8)}
  q.forEach(v=>{v[8]=c;o.push(v)})});
 const onda=(a,d,n)=>{const P=[];for(let k=0;k<=14;k++){const t=k/14,w=.035*Math.sin(t*12.566);P.push([a[0]+d[0]*t+n[0]*w,a[1]+d[1]*t+n[1]*w,a[2]+d[2]*t+n[2]*w])}poli(o,P,2,2.2,false);const e=P[14];for(const s of [-1,1])lin(o,e,[e[0]-d[0]*.22+n[0]*s*.05,e[1]-d[1]*.22+n[1]*s*.05,e[2]-d[2]*.22+n[2]*s*.05],2,2.2)};
 for(const x of [x0+.5,x0+.8,x0+1.08])for(const s of [-1,1])onda([x,s*.2,.95],[0,s*.1,.36],[1,0,0]);
 for(const s of [-1,1])for(const x of [x0+.26,x1-.26])onda([x,s*(b+.03),.34],[0,s*.38,.04],[1,0,0]);
 onda([x0-.03,0,.4],[-.36,0,.04],[0,1,0]);
 return o}
export { certificado, L, A, E, C, COL, lin, poli, caja, nave, siniestro, furgo, casa, local, coche, invernadero, creaVisor, traza };
