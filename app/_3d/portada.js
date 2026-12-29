/* eslint-disable */
// @ts-nocheck
// Portada: ciudad 3D (WebGL2, sin librerías), servicios en 3D y método de trabajo.
import { RM, entorno, resolucion, sin3d, vigila } from "./comun";

export function portada(){
const {addEventListener,requestAnimationFrame,IntersectionObserver,ResizeObserver,parar}=entorno();
const res=resolucion(),ritmo=res.ritmo;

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
function Visor(cv,opts){const g=cv.getContext('2d');let W,H,D,yaw=opts.yaw,vis=false,raf=0,ult=0,arr=null,vel=.1,yawD=null;
 const med=()=>{const r=cv.getBoundingClientRect();D=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=W*D;cv.height=H*D;pinta()};
 function pt(x,y,z){z-=opts.cz;const c=Math.cos(yaw),s=Math.sin(yaw),X=x*c-y*s,Y=x*s+y*c,ps=Math.sin(opts.pitch),pc=Math.cos(opts.pitch),P=Y*pc+z*ps,k=5/(5-P),e=Math.min(W/4.1,H/2.6)*opts.zoom;return[W/2+opts.dx*W+X*k*e,H/2-(z*pc-Y*ps)*k*e,P]}
 function pinta(){if(!W)return;g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H);g.lineCap='round';
  g.lineWidth=1;for(let i=-5;i<=5;i++){const t=i*.4,f=.16*(1-Math.abs(i)/6.5);g.strokeStyle=`rgba(120,150,255,${f})`;for(const q of [[t,-2,t,2],[-2,t,2,t]]){const a=pt(q[0],q[1],0),b=pt(q[2],q[3],0);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}
  opts.dibuja(g,pt)}
 function bucle(t){raf=0;const dt=Math.min(.05,(t-ult)/1000||0);ult=t;if(arr)yawD=null;if(yawD!==null){yaw+=(yawD-yaw)*(RM?1:Math.min(1,dt*4));if(Math.abs(yawD-yaw)<.02)yawD=null}else if(!RM&&!arr)yaw+=vel*dt;const sigue=opts.paso(dt);pinta();if(vis&&(!RM||sigue||arr))raf=requestAnimationFrame(bucle)}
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
const S0={nave:nave(),sin:siniestro(),furgo:furgo(),casa:casa(),local:local()};
/* ---------- Portada: el modelo se transforma con cada servicio ---------- */
const S=[
 {m:local(),c:['Local','Evacuación','Salida de humos'],y:-.62,wa:'34687465486',q:'Hola, necesito información sobre una licencia de apertura.',v:['Ver licencias','licencia-de-actividad']},
 {m:siniestro(),c:['Estado original','Mediciones','Daños'],y:-1.02,wa:'34687465486',q:'Hola, necesito un perito para un informe pericial.',v:['Ver peritaciones','peritaciones-judiciales']},
 {m:furgo(),c:['Vehículo','Reforma camper','Enganche'],y:-.5,wa:'34620070349',q:'Hola, os escribo por un trámite de mi vehículo.',v:['Ver vehículos','fichas-tecnicas']},
 {m:casa(),c:['Edificio','Superficie','Linderos'],y:-.55,wa:'34687465486',q:'Hola, quería información sobre una tasación.',v:['Ver tasaciones','tasaciones']}];
const M=Math.max(...S.map(s=>s.m.length));
S.forEach(s=>{const n=s.m.length;s.m=Array.from({length:M},(_,i)=>i<n?[...s.m[i],1]:[...s.m[(i*7)%n],0])});
let act=0,T=0;
let de=S[0].m.map(s=>[s[0],s[1],0,s[3],s[4],0,s[6],s[7],s[8]]),colDe=S[0].m.map(s=>COL[s[6]]),ahora=de,colA=colDe;
const capaV=[1,1,1],capaOn=[1,1,1];
const ease=t=>t<0?0:t>1?1:t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const visor=Visor(document.getElementById('modelo'),{yaw:-.62,pitch:.36,cz:.5,zoom:1.16,dx:0,girar:true,
 paso(dt){T=RM?9:T+dt;const B=S[act].m;ahora=B.map((b,i)=>{const t=ease((T-(i%60)/60*.55)/.95),a=de[i],r=[];for(let k=0;k<6;k++)r[k]=a[k]+(b[k]-a[k])*t;r[6]=b[6];r[7]=a[7]+(b[7]-a[7])*t;r[8]=a[8]+(b[8]-a[8])*t;return r});
  colA=B.map((b,i)=>{const t=ease((T-(i%60)/60*.55)/.95),a=colDe[i],q=COL[b[6]];return[a[0]+(q[0]-a[0])*t,a[1]+(q[1]-a[1])*t,a[2]+(q[2]-a[2])*t]});
  let mv=false;for(let i=0;i<3;i++){const d=capaOn[i]-capaV[i];if(Math.abs(d)>.005){capaV[i]+=d*(RM?1:Math.min(1,dt*9));mv=true}}return T<1.6||mv},
 dibuja(g,pt){ahora.forEach((s,i)=>traza(g,pt,s,colA[i],s[8]*(.06+.94*capaV[s[6]])))}});
const $=i=>document.getElementById(i),tabs=[...$('tabs').children];
function capas(){const c=$('capas');c.innerHTML='';S[act].c.forEach((n,i)=>{capaOn[i]=1;const b=document.createElement('button');b.type='button';b.className='capa';b.style.setProperty('--c',`rgb(${COL[i]})`);b.setAttribute('aria-pressed','true');b.append(document.createElement('i'),n);b.onclick=()=>{capaOn[i]=capaOn[i]?0:1;b.setAttribute('aria-pressed',String(!!capaOn[i]));visor.pide()};c.append(b)})}
function elige(i,foco){if(i!==act){visor.gira(S[i].y);de=ahora.map(s=>[...s]);colDe=colA;act=i;T=0}
 tabs.forEach((t,k)=>{t.setAttribute('aria-selected',String(k===i));t.tabIndex=k===i?0:-1});if(foco)tabs[i].focus();
 for(const id of ['h1v','det'])[...$(id).children].forEach((e,k)=>e.classList.toggle('on',k===i));
 $('wa').href=`https://wa.me/${S[i].wa}?text=${encodeURIComponent(S[i].q)}`;$('ver').textContent=S[i].v[0];$('ver').href='/'+S[i].v[1];capas();visor.pide()}
tabs.forEach((t,i)=>{t.onclick=()=>elige(i);t.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();elige((i+d+4)%4,true)}}});elige(0);


/* ---------- Presentación: ciudad en WebGL2, sin librerías ---------- */
(()=>{const cv=$('ciudad'),gl=cv.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:true});if(!gl){sin3d();return}vigila(cv);
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const caras=[];
class Malla{constructor(){this.d=[]}
 l(a,b,c=3,w=1,r=null,g=0,p=0,q=0){if(r===null)r=.4+Math.hypot((a[0]+b[0])/2,(a[1]+b[1])/2)*.13;this.d.push(...a,...b,c,w,r,g,p,q)}
 poli(P,c,w,r,g){P.forEach((p,i)=>this.l(p,P[(i+1)%P.length],c,w,r,g))}
 pon(m,e,rot,x,y,g,col,k=1,pul=[]){const C=Math.cos(rot),Z=Math.sin(rot),f=(a,b,z)=>[x+(a*C-b*Z)*e,y+(a*Z+b*C)*e,z*e],r=.5+Math.hypot(x,y)*.13;m.forEach(s=>{const q=pul.includes(s[6]);this.l(f(s[0],s[1],s[2]),f(s[3],s[4],s[5]),col[s[6]],s[7]*k,r+(s[6]?.9:0)+rnd()*.5,g,q?20+s[0]*1.3+s[1]:0,q?20+s[3]*1.3+s[4]:0)})}
 caja(x,y,z,a,b,h,c,w,r=null,g=0,car=.5){const q=k=>[[x,y,k],[x+a,y,k],[x+a,y+b,k],[x,y+b,k]],B=q(z),H=q(z+h);if(r===null)r=.4+Math.hypot(x+a/2,y+b/2)*.13;this.poli(B,c,w,r,g);this.poli(H,c,w,r,g);B.forEach((p,i)=>this.l(p,H[i],c,w,r,g));
  if(car){for(let i=0;i<4;i++)cara([B[i],B[(i+1)%4],H[(i+1)%4],H[i]],r,car*(i%2?.8:.55));cara(H,r,car)}}}
const cara=(p,r,t)=>{for(const i of [0,1,2,0,2,3])caras.push(...p[i],r,t)};
const E=new Malla();
/* manzanas y calles */
const X=[[-13.5,-4.85],[-3.95,3.95],[4.85,13.5]],Y=[[-8.6,-3.45],[-2.55,2.75],[3.65,9]];
const redo=(x0,x1,y0,y1,r,z=0)=>{const P=[];for(const [cx,cy,a] of [[x1-r,y1-r,0],[x0+r,y1-r,1],[x0+r,y0+r,2],[x1-r,y0+r,3]])for(let i=0;i<=4;i++){const t=(a+i/4)*Math.PI/2;P.push([cx+r*Math.cos(t),cy+r*Math.sin(t),z])}return P};
for(const x of X)for(const y of Y){E.poli(redo(x[0],x[1],y[0],y[1],.45),0,1.1);E.poli(redo(x[0]+.13,x[1]-.13,y[0]+.13,y[1]-.13,.36),3,.8)}
for(const y of [-3,3.2])for(let x=-13.4;x<13.4;x+=.62)if(Math.abs(Math.abs(x+.15)-4.4)>.6&&true)E.l([x,y,0],[x+.32,y,0],4,1);
for(const x of [-4.4,4.4])for(let y=-8.4;y<9;y+=.62)if(Math.abs(y+3)>.6&&Math.abs(y-3.2)>.6)E.l([x,y,0],[x,y+.32,0],4,1);
for(let i=-13;i<=13;i++)E.l([i,-8.6,-.001],[i,9,-.001],3,.5);for(let j=-8;j<=9;j++)E.l([-13.5,j,-.001],[13.5,j,-.001],3,.5);
/* protagonistas */
E.pon(S0.nave,1.5,0,-1.45,.1,1,[4,1,2],1.05,[1]);
E.pon(S0.local,.98,Math.PI,2.55,-.35,2,[4,1,2],1,[1]);
E.pon(S0.sin,1.35,Math.PI,-7.5,.35,3,[4,1,2],1.05,[1]);
E.pon(S0.casa,1.25,Math.PI,8.1,-.45,5,[4,1,2],1.05);
/* edificios de fondo */
const edif=(x,y,a,b,h)=>{const r=.7+Math.hypot(x,y)*.13;E.caja(x,y,0,a,b,h,0,1.1,r);E.caja(x+a*.3,y+b*.3,h,a*.35,b*.35,.16,3,1,r+.4);const n=Math.floor(h/.3);for(let k=0;k<n;k++){const z=.18+k*.3;for(let i=.16;i<a-.14;i+=.24)E.l([x+i,y-.005,z],[x+i+.13,y-.005,z],rnd()<.2?1:3,rnd()<.3?3:2.2,r+k*.08+rnd()*.6);for(const xx of [x-.005,x+a+.005])for(let j=.16;j<b-.14;j+=.26)E.l([xx,y+j,z],[xx,y+j+.13,z],rnd()<.14?1:3,2.2,r+k*.08+rnd()*.6)}};
[[-3.5,4.1,1.5,1.3,2.5],[-1.6,4.3,1.2,1.2,1.5],[0,4.1,1.6,1.5,3.3],[2,4.2,1.5,1.1,1.9],[-3.3,6.3,1.9,1.4,1.4],[-.9,6.5,1.4,1.4,3.9],[1.1,6.4,2.2,1.5,2.3],[8.7,4.2,1.5,1.4,2.1],[11,4.3,1.9,1.3,1.5],[5.5,6.4,2.2,1.6,3.4],[8.6,6.6,1.8,1.5,1.7],[-6.7,6.6,1.3,1.5,2.9],[-12.6,6.3,2,1.6,1.8],[11,-1.6,1.5,1.2,1.1],[11.2,.6,1.4,1.5,1.7],[-13.1,-1.8,1.4,1.4,1.3]].forEach(q=>edif(...q));
/* edificio tasado: superficies por planta y cotas */
{const [x,y,a,b,h]=[5.35,4.1,2.7,1.5,2.52],g=6,n=4;E.caja(x,y,0,a,b,h,4,1.4,1.7,g,0);for(let k=0;k<n;k++){const z=k*h/n,r=2+k*.3,sw=20+z*1.1;E.poli([[x,y,z],[x+a,y,z],[x+a,y+b,z],[x,y+b,z]],4,1.1,r,g);for(let q=.25;q<a+b;q+=.25){const x0=Math.max(0,q-b),x1=Math.min(a,q);E.l([x+x0,y+q-x0,z+.02],[x+x1,y+q-x1,z+.02],1,1.1,r+.5,g,sw,sw)}for(let i=.3;i<a-.2;i+=.48)E.poli([[x+i,y,z+.17],[x+i+.26,y,z+.17],[x+i+.26,y,z+.46],[x+i,y,z+.46]],4,.8,r,g)}
const c=(p,q,t)=>{E.l(p,q,2,1.4,3,g);for(const m of [p,q])E.l(m.map((v,i)=>v-t[i]),m.map((v,i)=>v+t[i]),2,1.4,3,g)};c([x-.22,y,0],[x-.22,y,h],[.09,0,.05]);c([x,y-.22,.01],[x+a,y-.22,.01],[.05,.09,0])}
/* obra y grúa */
const ob=[-10,4.4];for(let k=0;k<=3;k++){const z=k*.62,c=k===3?1:4;if(k)E.poli([[ob[0],ob[1],z],[ob[0]+2.7,ob[1],z],[ob[0]+2.7,ob[1]+1.5,z],[ob[0],ob[1]+1.5,z]],c,1.3,1.6+k*.35);for(let i=0;i<4;i++)for(let j=0;j<3;j++)if(k<3||i<2)E.l([ob[0]+i*.9,ob[1]+j*.75,z],[ob[0]+i*.9,ob[1]+j*.75,z+(k<3?.62:.35)],4,1.2,1.6+k*.35)}
const gr=[-6.5,5.2],gh=4.3;for(const a of [-.09,.09])for(const b of [-.09,.09])E.l([gr[0]+a,gr[1]+b,0],[gr[0]+a,gr[1]+b,gh],1,1.2,2);for(let z=0;z<gh-.1;z+=.22){E.l([gr[0]-.09,gr[1]-.09,z],[gr[0]+.09,gr[1]-.09,z+.22],1,.8,2);E.l([gr[0]+.09,gr[1]-.09,z],[gr[0]+.09,gr[1]+.09,z+.22],1,.8,2)}
const J=new Malla();{const d=2.2,n=14,l=3.6;for(const y of [-.08,.08])J.l([-1.2,y,0],[l,y,0],1,1.2,d);J.l([0,0,.2],[l,0,.14],1,1.2,d);for(let i=0;i<n;i++){const x=i*l/n,u=(i+1)*l/n;J.l([x,-.08,0],[(x+u)/2,0,.18],1,.8,d);J.l([(x+u)/2,0,.18],[u,.08,0],1,.8,d)}J.l([0,0,0],[0,0,.65],1,1.4,d);J.l([0,0,.65],[l*.8,0,.16],4,.9,d);J.l([0,0,.65],[-1.15,0,.02],4,.9,d);J.caja(-1.25,-.12,-.22,.35,.24,.22,1,1.3,d,0,0);J.l([2.7,0,0],[2.7,0,-1.5],4,.9,d);J.caja(2.2,-.05,-1.62,1,.1,.1,2,1.8,d,0,0)}
/* línea eléctrica con pulsos */
const ty=10.4,tz=3.3,Tw=[-20,-13.4,-6.8,-.2,6.4,13,19.6];Tw.forEach(x=>{const r=2;for(const a of [-1,1])for(const b of [-1,1])E.l([x+a*.32,ty+b*.32,0],[x+a*.06,ty+b*.06,tz],0,1.2,r);for(let k=0;k<6;k++){const z=k*tz/6,u=(k+1)*tz/6,w=.32-.26*k/6,v=.32-.26*(k+1)/6;E.l([x-w,ty-w,z],[x+v,ty-v,u],0,.8,r);E.l([x+w,ty-w,z],[x-v,ty-v,u],0,.8,r)}for(const z of [tz-.55,tz-.05])E.l([x,ty-.85,z],[x,ty+.85,z],0,1.3,r)});
let ps=20;for(let i=0;i<Tw.length-1;i++){const n=12;for(const [y,z] of [[-.8,tz-.62],[.8,tz-.62],[-.8,tz-.12],[.8,tz-.12]])for(let j=0;j<n;j++){const f=k=>{const u=k/n;return[Tw[i]+(Tw[i+1]-Tw[i])*u,ty+y,z-.55*4*u*(1-u)]};E.l(f(j),f(j+1),1,1.1,2.6,0,ps+(i*n+j)*.5,ps+(i*n+j+1)*.5)}}
E.caja(3.1,1.7,0,.5,.55,.5,1,1.5,1.6,0,.5);
const red=(P,r=2.8)=>{let q=20;for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],L0=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L0*2));for(let j=0;j<n;j++){const m=k=>[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n,.012];E.l(m(j),m(j+1),1,2,r,0,q+L0*j/n,q+L0*(j+1)/n)}q+=L0}};
red([[4.4,10.4],[4.4,2.95],[3.6,2.2]]);red([[3.1,2],[1.3,2],[.62,1.4]]);red([[3.35,1.7],[3.35,-.4]]);red([[3.6,1.9],[4.4,1.9],[4.4,.5],[6.9,.5]]);red([[3.1,2.3],[-4.4,2.3],[-4.4,1.2],[-6.4,1.2]]);
/* árboles y primer término */
const arb=(x,y,h)=>{const r=1.4+rnd();E.l([x,y,0],[x,y,h*.35],0,1.2,r);const an=[[.3,.1],[.5,.3],[.78,.3],[1,.12]].map(([z,w])=>[0,1,2,3,4,5].map(i=>[x+w*h*Math.cos(i*1.0472),y+w*h*Math.sin(i*1.0472),z*h]));an.forEach((P,k)=>{E.poli(P,0,.7,r);if(k)P.forEach((p,i)=>E.l(an[k-1][i],p,0,.7,r))})};
for(let i=0;i<13;i++)if(i<5||i>7)arb(-12.6+i*2.05+(Math.abs(-12.6+i*2.05)>3.6&&Math.abs(-12.6+i*2.05)<5.2?.9:0),-3.95,.55+rnd()*.3);for(const x of [-12.4,-11.6,5.4,10.6,-5.4])arb(x,2.25,.6+rnd()*.3);for(const x of [5.4,10.7])arb(x,-2.1,.7);
for(let i=0;i<9;i++)E.l([5.6+i*.75,-6.4,0],[5.6+i*.75,-5.3,0],0,1);E.l([5.6,-5.3,0],[11.6,-5.3,0],0,1);
/* montes */
const nx=46,ny=15,alt=(x,y)=>{const b=Math.min(1,Math.max(0,(Math.hypot(x*.62,y)-12.5)/9)),n=Math.sin(x*.31+1.3)*Math.cos(y*.27)+.55*Math.sin(x*.73+y*.41)+.3*Math.cos(x*1.3-y*.9);return b*b*(3.1+1.7*n)},P=(i,j)=>{const x=-40+i*80/nx,y=11.8+j*2;return[x,y,Math.max(0,alt(x,y))]};
for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const r=2.2+j*.12+Math.abs(i-nx/2)*.02;E.l(P(i,j),P(i+1,j),3,1,r);E.l(P(i,j),P(i,j+1),3,.8,r);cara([P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1)],r,.28)}
/* vehículos */
const Fu=new Malla();Fu.pon(S0.furgo,.5,0,0,0,4,[4,1,2],.62);Fu.d.forEach((_,i)=>{if(i%12===8)Fu.d[i]=2.4});
const Co=new Malla();Co.caja(-.36,-.17,.06,.72,.34,.13,0,1.2,2.6,0,0);Co.poli([[-.22,-.15,.19],[.16,-.15,.19],[.06,-.13,.31],[-.16,-.13,.31]],0,1.1,2.6);Co.poli([[-.22,.15,.19],[.16,.15,.19],[.06,.13,.31],[-.16,.13,.31]],0,1.1,2.6);for(const y of [-.12,.12]){Co.l([.36,y-.03,.14],[.36,y+.03,.14],4,4,2.6);Co.l([.4,y,.03],[1.1,y*2.2,.01],1,1.2,2.6);Co.l([-.36,y-.03,.14],[-.36,y+.03,.14],2,4,2.6)}
const pista=(hx,hy,r,cw)=>{let p=redo(-hx,hx,.1-hy,.1+hy,r);if(cw)p=p.reverse();const a=[0];for(let i=0;i<p.length;i++){const q=p[(i+1)%p.length];a.push(a[i]+Math.hypot(q[0]-p[i][0],q[1]-p[i][1]))}const L=a[p.length],pt=s=>{s=((s%L)+L)%L;let i=0;while(a[i+1]<s)i++;const q=p[(i+1)%p.length],u=(s-a[i])/(a[i+1]-a[i]||1);return[p[i][0]+(q[0]-p[i][0])*u,p[i][1]+(q[1]-p[i][1])*u]};return s=>{const m=pt(s),b=pt(s+.32),c=pt(s-.32);return[m[0],m[1],0,Math.atan2(b[1]-c[1],b[0]-c[0])]}};
const out=pista(4.62,3.32,.9,false);
/* sombreadores */
const pr=(v,f)=>{const p=gl.createProgram();for(const [k,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(k);gl.shaderSource(h,'#version 300 es\nprecision highp float;\n'+s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.linkProgram(p);const u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name;u[n.replace('[0]','')]=gl.getUniformLocation(p,n)}return[p,u]};
const [PL,UL]=pr(`layout(location=0)in vec2 q;layout(location=1)in vec3 A;layout(location=2)in vec3 B;layout(location=3)in vec4 C;layout(location=4)in vec2 S;
uniform mat4 V;uniform vec4 M;uniform vec4 G[10];uniform vec2 R;uniform float T,K;uniform float F[10];uniform vec3 Q[9];out float y,c,s,al;flat out float pu;out vec3 co;
vec3 m(vec3 p){vec4 g=G[int(C.w)];p=vec3(g.xy+(p.xy-g.xy)*g.z,p.z*g.z+g.w);float a=cos(M.w),b=sin(M.w);return vec3(p.x*a-p.y*b,p.x*b+p.y*a,p.z)+M.xyz;}
void main(){float e=clamp((T-C.z)/1.2,0.,1.);e=1.-pow(1.-e,3.);vec3 a=A,b=B;a.z*=e;b.z*=e;b=mix(a,b,e);vec4 p=V*vec4(m(a),1.),r=V*vec4(m(b),1.);
if(p.w<.4&&r.w<.4){gl_Position=vec4(2.,2.,2.,1.);return;}if(p.w<.4)p=mix(p,r,(.4-p.w)/(r.w-p.w));else if(r.w<.4)r=mix(r,p,(.4-r.w)/(p.w-r.w));
vec2 d=(r.xy/r.w-p.xy/p.w)*R;float l=length(d);d=l>1e-4?d/l:vec2(1.,0.);vec4 o=mix(p,r,q.x);c=C.y*K*clamp(19./o.w,.5,2.4)*.52;float h=c+3.4*K;y=q.y*h;o.xy+=vec2(-d.y,d.x)*y*2./R*o.w;o.z-=.0007*o.w;gl_Position=o;
s=mix(S.x,S.y,q.x);pu=S.y;co=Q[int(C.x)];al=step(.001,e)*F[int(C.w)]*(1.-smoothstep(24.,50.,o.w))*(1.+1.2*(1.-e));}`,
`in float y,c,s,al;flat in float pu;in vec3 co;uniform float T,K;out vec4 o;void main(){float d=abs(y),k=(1.-smoothstep(c-.6*K,c+.6*K,d))*min(1.,c/(.42*K));k+=exp(-max(d-c,0.)/(1.15*K))*.2;if(pu>0.){float f=fract(s*.16-T*.3);k*=.42+2.4*smoothstep(.78,1.,f);}o=vec4(co*k*al,0.);}`);
const [PC,UC]=pr(`layout(location=0)in vec3 A;layout(location=1)in vec2 C;uniform mat4 V;uniform float T;out float t,f;void main(){float e=clamp((T-C.x)/1.2,0.,1.);e=1.-pow(1.-e,3.);vec4 o=V*vec4(A.xy,A.z*e,1.);t=C.y;f=(1.-smoothstep(24.,50.,o.w))*step(.001,e);gl_Position=o;}`,
`in float t,f;out vec4 o;void main(){if(f<.02)discard;float a=min(1.,f*1.6);o=vec4(mix(vec3(.027,.05,.157),vec3(.07,.12,.33),t)*a,a);}`);
const quad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,-1,1,-1,0,1,1,1]),gl.STATIC_DRAW);
const sube=m=>{const v=gl.createVertexArray();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(m.d),gl.STATIC_DRAW);[[1,3,0],[2,3,3],[3,4,6],[4,2,10]].forEach(([l,n,o])=>{gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,gl.FLOAT,false,48,o*4);gl.vertexAttribDivisor(l,1)});return[v,m.d.length/12]};
const vE=sube(E),vJ=sube(J),vF=sube(Fu),vC=sube(Co);const vK=gl.createVertexArray();gl.bindVertexArray(vK);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(caras),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,20,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,2,gl.FLOAT,false,20,12);
cv.dataset.lineas=vE[1]+vJ[1]+vF[1]+vC[1];
const PAL=new Float32Array([.30,.43,.98, 1,.76,.2, 1,.33,.36, .15,.24,.62, .60,.71,1, 0,0,0, 0,0,0, 0,0,0, 0,0,0]);
const G={sin:[-7.5,.35,.6],van:[0,-3.2,.3],nave:[-1.45,.1,.6],local:[2.55,-.35,.5],casa:[8.1,-.45,.7],edif:[6.7,4.85,1.2]},GI={nave:1,local:2,sin:3,van:4,casa:5,edif:6},KS=Object.keys(G),NB={nave:'Ver naves',local:'Ver licencias',sin:'Ver peritaciones',van:'Ver vehículos',casa:'Ver tasaciones',edif:'Ver tasaciones'};
/* cada edificio pulsable: escala con muelle, y onda en el suelo */
const est={},gs=new Float32Array(40);for(let i=0;i<10;i++)gs[i*4+2]=1;for(const [k,hx,hy] of [['sin',1.95,1.2],['van',.75,.38],['nave',2.2,1.35],['local',1.25,.9],['casa',1.35,1],['edif',1.5,.9]]){const m=new Malla(),P=redo(-hx,hx,-hy,hy,Math.min(.3,hy*.6),.012);m.poli(P,4,2.2,0,7);est[k]={e:1,v:0,z:0,b:0,u:-1,m:sube(m)};if(k!=='van'){gs[GI[k]*4]=G[k][0];gs[GI[k]*4+1]=G[k][1]}}
const Zn=[['nave',-3.6,.7,-1.1,1.3,1.5],['local',1.35,3.75,-1.25,.4,1],['sin',-9.4,-5.6,-1.8,1.5,1.4],['casa',6.9,9.3,-1.35,.35,1.75],['van',0,0,0,0,0],['edif',5.3,8.1,4.1,5.6,2.6]],zs=[...document.querySelectorAll('.zn')];let foco=null,pa0=[0,0],mov=false;
zs.forEach((a,i)=>{a.onfocus=()=>{if(a.matches(':focus-visible'))foco=Zn[i][0]};a.onblur=()=>foco=null;a.addEventListener('click',e=>{if(mov){e.preventDefault();return}if(a.dataset.t==='n'){e.preventDefault();viaje()}else elige(+a.dataset.t)})});
const viaje=()=>{const y0=scrollY,y1=$('nave').getBoundingClientRect().top+y0,t0=performance.now(),d=2300;let para=false;const fin=()=>{para=true};for(const e of ['wheel','touchstart','keydown'])addEventListener(e,fin,{once:true,passive:true});$('nave').dispatchEvent(new Event('entrar'));if(RM){scrollTo({top:y1,behavior:'instant'});return}const p=()=>{if(para)return;const u=Math.min(1,(performance.now()-t0)/d),k=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;scrollTo({top:y0+(y1-y0)*k,behavior:'instant'});if(u<1)requestAnimationFrame(p)};p()};
let W,H,D,t0=0,T=RM?30:0,vis=false,raf=0,ult=0,ar=null,gi=0,giD=0,mx=0,my=0,px=0,py=0;const f5=Array(10).fill(1),tg=[0,0,.7];const secI=$('inicio');let RC=1;const pieI=document.querySelector('.ini .pie');let cer=0,auto=null,vt=0,bot='';const bv=$('botser');bv.addEventListener('click',e=>{const k=foco||auto;if(k==='nave'){e.preventDefault();viaje()}else if(k){bv.hash='#explora';elige({local:0,sin:1,van:2,casa:3,edif:3}[k])}else bv.hash='#servicios'});
const med=()=>{const r=cv.getBoundingClientRect();D=Math.min(devicePixelRatio||1,res.cal);W=r.width;H=r.height;RC=Math.max(1,secI.parentElement.offsetHeight-H);cv.width=W*D;cv.height=H*D;pinta(0)};
const n3=a=>{const l=Math.hypot(...a);return a.map(v=>v/l)},cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dt3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
function pinta(dt){if(!W)return;const k=Math.min(1,dt*3.2),asp=W/H,it=1-Math.pow(1-Math.min(1,T/5),3),sc=Math.min(1,Math.max(0,scrollY/RC)),ss=sc*sc*(3-2*sc);pieI.style.opacity=Math.max(0,1-sc*2.4);pieI.style.visibility=sc>.42?'hidden':'';secI.style.opacity=1-Math.max(0,(sc-.76)/.24);secI.style.visibility=sc>.995?'hidden':'';if(sc>.995)return;
 const ln=15,van=[((vt*.75+ln*.62)%(2*ln))-ln,-3.24,0,0],c1=out(T*.8+14),c2=out(T*.8+20);if(asp<1&&!RM&&T>7){const o=['nave','sin','van','casa','edif','local'];auto=o[Math.floor((T-7)/4.5)%6]}else auto=null;const fo=sc>.06?'nave':foco||auto;if(fo!=='van')vt+=dt;G.van[0]=van[0];G.van[1]=van[1];Zn[4]=['van',van[0]-.75,van[0]+.8,van[1]-.35,van[1]+.35,.85];
 KS.forEach((q,i)=>{const o=est[q],ph=(((T-4.2-i*.75)%7)+7)%7,on=q===fo;o.b=!fo&&T>4.2+i*.75&&ph<1.7?Math.sin(Math.PI*ph/1.7)**2:0;o.u=!fo&&T>4.2+i*.75&&ph<2.1?ph/2.1:-1;const me=on?(q==='van'?1.55:q==='edif'?1.2:1.28):1+.07*o.b,mz=on?.16:.14*o.b;if(!dt||RM){o.e=me;o.z=mz}else{o.v+=((me-o.e)*52-o.v*12.5)*dt;o.e+=o.v*dt;o.z+=(mz-o.z)*Math.min(1,dt*6)}const g=GI[q]*4;gs[g+2]=o.e;gs[g+3]=o.z});
 const tb=fo?NB[fo]:'Ver servicios';if(tb!==bot){bot=tb;bv.textContent=tb}
 const o=fo&&G[fo],des=o?asp<1?[o[0],o[1],.6]:[o[0]*.3,o[1]*.3,.72]:[asp<1?-.4:.1,.1,.75];for(let i=0;i<3;i++)tg[i]+=(des[i]-tg[i])*(dt?k:1);cer+=((o?1:0)-cer)*k;px+=(mx-px)*k;py+=(my-py)*k;gi+=(giD-gi)*Math.min(1,dt*8);
 for(let i=0;i<10;i++){const q=KS.find(n=>GI[n]===i),d=fo?(i===GI[fo]?1.35:i?.55:.46):q?1.02+.55*est[q].b:.8;f5[i]+=(d-f5[i])*k}
 const base=asp<1?22:Math.max(19.5,34.5/Math.max(asp,1.2)),tk=Math.min(1,ss*1.5),tv=[tg[0]+(-1.45-tg[0])*tk,tg[1]+(.1-tg[1])*tk,tg[2]+(.62-tg[2])*tk],R=(base*(.42+.58*it))*(1-(asp<1?.12:.1)*cer)*(1-.955*ss),el=(.12+.235*it)-ss*.27-py*.05*(1-ss),az=-1.2-.75*(1-it)+(RM?0:Math.sin(T*.11)*.16)-px*.1*(1-ss)+gi*(1-ss)+ss*1.1;
 const C=[tv[0]+R*Math.cos(el)*Math.cos(az),tv[1]+R*Math.cos(el)*Math.sin(az),tv[2]+R*Math.sin(el)],F=n3([tv[0]-C[0],tv[1]-C[1],tv[2]-C[2]]),Rr=n3(cr(F,[0,0,1])),U=cr(Rr,F),fy=1/Math.tan(.3),fx=fy/asp,oy=(asp<1?.2:.03)*(1-ss),n=.3,f=90,A=(f+n)/(f-n),B=-2*f*n/(f-n);
 const e=[-dt3(Rr,C),-dt3(U,C),-dt3(F,C)],V=new Float32Array(16);for(let i=0;i<3;i++){V[i*4]=fx*Rr[i];V[i*4+1]=fy*U[i]+oy*F[i];V[i*4+2]=A*F[i];V[i*4+3]=F[i]}V[12]=fx*e[0];V[13]=fy*e[1]+oy*e[2];V[14]=A*e[2]+B;V[15]=e[2];
 gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
 gl.disable(gl.BLEND);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1,1);gl.useProgram(PC);gl.uniformMatrix4fv(UC.V,false,V);gl.uniform1f(UC.T,T);gl.bindVertexArray(vK);gl.drawArrays(gl.TRIANGLES,0,caras.length/5);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);gl.useProgram(PL);gl.uniformMatrix4fv(UL.V,false,V);gl.uniform1f(UL.T,T);gl.uniform1f(UL.K,D);gl.uniform2f(UL.R,cv.width,cv.height);gl.uniform1fv(UL.F,f5);gl.uniform3fv(UL.Q,PAL);
 const dib=(v,m)=>{gl.bindVertexArray(v[0]);gl.uniform4f(UL.M,...m);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,v[1])};gl.uniform4fv(UL.G,gs);dib(vE,[0,0,0,0]);
 {const f=[...f5];for(const q of KS){const o=est[q],on=q===fo,M=q==='van'?van:[G[q][0],G[q][1],0,0],ond=on?[[(T*.55)%1,1.25,.6],[0,1.2,0]]:o.u>=0?[[o.u,1,.5]]:[];for(const [u,b,a] of ond){gs[30]=b+a*u;f[7]=a?(1-u)*1.1:1;gl.uniform4fv(UL.G,gs);gl.uniform1fv(UL.F,f);dib(o.m,M)}}gs[30]=1;gl.uniform4fv(UL.G,gs);gl.uniform1fv(UL.F,f5)}dib(vJ,[gr[0],gr[1],gh,Math.PI+.5+Math.sin(T*.16)*.7]);dib(vF,van);dib(vC,c1);dib(vC,c2);
 zs.forEach((e,j)=>{const z=Zn[j];let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const x of [z[1],z[2]])for(const y of [z[3],z[4]])for(const h of [0,z[5]]){const w=V[3]*x+V[7]*y+V[11]*h+V[15],a=((V[0]*x+V[4]*y+V[8]*h+V[12])/w*.5+.5)*W,b=(.5-(V[1]*x+V[5]*y+V[9]*h+V[13])/w*.5)*H;x0=Math.min(x0,a);x1=Math.max(x1,a);y0=Math.min(y0,b);y1=Math.max(y1,b)}e.style.cssText=(z[0]==='van'?'z-index:3;':'')+(sc<.06&&T>3?`transform:translate(${x0.toFixed(1)}px,${y0.toFixed(1)}px);width:${(x1-x0).toFixed(1)}px;height:${(y1-y0).toFixed(1)}px`:'visibility:hidden')})}
function bucle(t){raf=0;const dt=Math.min(.05,(t-ult)/1000||0);ult=t;if(!RM)T+=dt;ritmo(dt,med);pinta(dt||.016);if(vis&&!RM)raf=requestAnimationFrame(bucle)}
const pide=()=>{if(!raf&&vis){ult=performance.now();raf=requestAnimationFrame(bucle)}};
new ResizeObserver(med).observe(cv);new IntersectionObserver(e=>{vis=e[0].isIntersecting;pide()}).observe(cv);
const sec=$('inicio');sec.addEventListener('pointerdown',e=>{if(e.target===cv||e.target.classList.contains('zn')){ar=[e.clientX,giD];mov=false}});addEventListener('pointermove',e=>{if(ar&&Math.abs(e.clientX-ar[0])>6){mov=true;giD=Math.max(-.9,Math.min(.9,ar[1]-(e.clientX-ar[0])*.004))}});addEventListener('pointerup',()=>ar=null);addEventListener('pointercancel',()=>ar=null);
sec.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;mx=e.clientX/W*2-1;my=e.clientY/H*2-1;const i=zs.indexOf(e.target);if(i>=0){if(foco!==Zn[i][0]){foco=Zn[i][0];pa0=[e.clientX,e.clientY]}}else if(foco&&Math.hypot(e.clientX-pa0[0],e.clientY-pa0[1])>50)foco=null});sec.addEventListener('pointerleave',()=>foco=null);})();

/* ---------- Método: el plano se levanta con el scroll ---------- */
const Nv=nave(),meta=[{h:0,c:[1,0,0],f:0},{h:1,c:[1,0,0],f:0},{h:1,c:[.55,1,1],f:0},{h:1,c:[1,.5,.5],f:1}];let pa=0;const es={h:0,c:[1,0,0],f:0};
const v2=Visor($('proceso'),{yaw:-.7,pitch:.42,cz:.42,zoom:1.12,dx:0,girar:false,
 paso(dt){const k=RM?1:Math.min(1,dt*3.6),m=meta[pa];let d=Math.abs(m.h-es.h)+Math.abs(m.f-es.f);es.h+=(m.h-es.h)*k;es.f+=(m.f-es.f)*k;for(let i=0;i<3;i++){d+=Math.abs(m.c[i]-es.c[i]);es.c[i]+=(m.c[i]-es.c[i])*k}return d>.01},
 dibuja(g,pt){const h=es.h;if(es.f>.01){const K=[[[-L,-A,0],[L,-A,0],[L,-A,E],[-L,-A,E]],[[-L,A,0],[L,A,0],[L,A,E],[-L,A,E]],[[-L,-A,E],[L,-A,E],[L,0,C],[-L,0,C]],[[-L,A,E],[L,A,E],[L,0,C],[-L,0,C]],[[L,-A,0],[L,A,0],[L,A,E],[L,0,C],[L,-A,E]],[[-L,-A,0],[-L,A,0],[-L,A,E],[-L,0,C],[-L,-A,E]]];
   K.map(p=>p.map(q=>pt(...q))).sort((a,b)=>a.reduce((s,q)=>s+q[2],0)/a.length-b.reduce((s,q)=>s+q[2],0)/b.length).forEach((p,i)=>{g.fillStyle=`rgba(${i>2?'70,105,255':'60,85,200'},${es.f*(i>2?.34:.2)})`;g.beginPath();p.forEach((q,j)=>j?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill()})}
  Nv.forEach(s=>traza(g,pt,[s[0],s[1],s[2]*h,s[3],s[4],s[5]*h,s[6],s[7]],COL[s[6]],es.c[s[6]]))}});
const pasos=[...$('pasos').children];
const mq=matchMedia('(max-width:900px)');let ob;const observa=()=>{ob?.disconnect();ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){pa=pasos.indexOf(e.target);pasos.forEach((p,i)=>p.classList.toggle('on',i===pa));v2.pide()}}),{rootMargin:mq.matches?'-62% 0px -37% 0px':'-50% 0px -49% 0px'});pasos.forEach(p=>ob.observe(p))};observa();mq.onchange=observa;
return parar;
}
