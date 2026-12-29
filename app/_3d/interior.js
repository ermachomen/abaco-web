/* eslint-disable */
// @ts-nocheck
// Recorrido por el interior de una nave industrial (WebGL2, sin librerías).
import { RM, entorno, resolucion, sin3d, vigila } from "./comun";

export function interior(){
const {addEventListener,requestAnimationFrame,IntersectionObserver,ResizeObserver,parar}=entorno();
const res=resolucion(),ritmo=res.ritmo;
const $=i=>document.getElementById(i);
/* ---------- Interior de la nave: se prepara cuando el navegador está libre ---------- */
{let hecho=false;const monta=()=>{if(hecho)return;hecho=true;(()=>{const cv=$('nave3d'),gl=cv.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:true});if(!gl){sin3d();return}vigila(cv);
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const caras=[];
class Malla{constructor(){this.d=[]}
 l(a,b,c=3,w=1,r=null,g=0,p=0,q=0){if(r===null)r=.4+Math.hypot((a[0]+b[0])/2,(a[1]+b[1])/2)*.13;this.d.push(...a,...b,c,w,r,g,p,q)}
 poli(P,c,w,r,g){P.forEach((p,i)=>this.l(p,P[(i+1)%P.length],c,w,r,g))}
 pon(m,e,rot,x,y,g,col,k=1,pul=[]){const C=Math.cos(rot),Z=Math.sin(rot),f=(a,b,z)=>[x+(a*C-b*Z)*e,y+(a*Z+b*C)*e,z*e],r=.5+Math.hypot(x,y)*.13;m.forEach(s=>{const q=pul.includes(s[6]);this.l(f(s[0],s[1],s[2]),f(s[3],s[4],s[5]),col[s[6]],s[7]*k,r+(s[6]?.9:0)+rnd()*.5,g,q?20+s[0]*1.3+s[1]:0,q?20+s[3]*1.3+s[4]:0)})}
 caja(x,y,z,a,b,h,c,w,r=null,g=0,car=.5){const q=k=>[[x,y,k],[x+a,y,k],[x+a,y+b,k],[x,y+b,k]],B=q(z),H=q(z+h);if(r===null)r=.4+Math.hypot(x+a/2,y+b/2)*.13;this.poli(B,c,w,r,g);this.poli(H,c,w,r,g);B.forEach((p,i)=>this.l(p,H[i],c,w,r,g));
  if(car){for(let i=0;i<4;i++)cara([B[i],B[(i+1)%4],H[(i+1)%4],H[i]],r,car*(i%2?.8:.55));cara(H,r,car)}}}
const cara=(p,r,t)=>{for(const i of [0,1,2,0,2,3])caras.push(...p[i],r,t)};
const redo=(x0,x1,y0,y1,r,z=0)=>{const P=[];for(const [cx,cy,a] of [[x1-r,y1-r,0],[x0+r,y1-r,1],[x0+r,y0+r,2],[x1-r,y0+r,3]])for(let i=0;i<=4;i++){const t=(a+i/4)*Math.PI/2;P.push([cx+r*Math.cos(t),cy+r*Math.sin(t),z])}return P};
const N=new Malla();
/* grupos: 0 contexto, 1 estructura, 2 clima, 3 producción, 4 electricidad, 5 aire, 6 incendios, 7 evacuación */
/* colores: 0 azul, 1 ámbar, 2 rojo, 3 azul tenue, 4 claro, 5 turquesa, 6 verde, 7 lila */
const RT=[.3,.5,2.9,1.9,3.2,3.6,3.4,4],de=(g,a,b)=>RT[g]+Math.abs((a[0]+b[0])/2-13)*.07;
const l=(a,b,g,c,w=1,p=0)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]),n=Math.ceil(L/1.25)||1,m=k=>a.map((v,i)=>v+(b[i]-v)*k/n);for(let k=0;k<n;k++)N.l(m(k),m(k+1),c,w*.72,de(g,a,b),g,p&&20+p+L*k/n,p&&20+p+L*(k+1)/n)};
const via=(P,g,c,w=1,pul=true)=>{let q=.01;for(let i=0;i<P.length-1;i++){l(P[i],P[i+1],g,c,w,pul?q:0);q+=Math.hypot(...P[i].map((v,k)=>v-P[i+1][k]))}};
const caja=(x,y,z,a,b,h,g,c,w=1,car=0)=>N.caja(x,y,z,a,b,h,c,w*.72,de(g,[x,0,0],[x+a,0,0]),g,car);
const aro=(C,u,v,R,g,c,w=1,n=12)=>{for(let i=0;i<n;i++){const f=k=>{const t=k/n*6.2832;return C.map((p,j)=>p+R*(Math.cos(t)*u[j]+Math.sin(t)*v[j]))};l(f(i),f(i+1),g,c,w)}};
const tubo=(A,B,R,g,c,w=.8,paso=.55,m=6)=>{const d=B.map((v,i)=>v-A[i]),L=Math.hypot(...d),e=d.map(v=>v/L),u=Math.abs(e[2])>.9?[1,0,0]:[-e[1],e[0],0],v=[e[1]*u[2]-e[2]*u[1],e[2]*u[0]-e[0]*u[2],e[0]*u[1]-e[1]*u[0]],n=Math.max(1,Math.round(L/paso));for(let i=0;i<=n;i++)aro(A.map((p,k)=>p+d[k]*i/n),u,v,R,g,c,w,10);for(let i=0;i<m;i++){const t=i/m*6.2832,o=k=>R*(Math.cos(t)*u[k]+Math.sin(t)*v[k]);l(A.map((p,k)=>p+o(k)),B.map((p,k)=>p+o(k)),g,c,w)}};
const cil=(x,y,z,R,h,g,c,w=1,n=16,k=4)=>{for(let i=0;i<=k;i++)aro([x,y,z+h*i/k],[1,0,0],[0,1,0],R,g,c,w,n);for(let i=0;i<n;i+=2){const t=i/n*6.2832;l([x+R*Math.cos(t),y+R*Math.sin(t),z],[x+R*Math.cos(t),y+R*Math.sin(t),z+h],g,c,w*.8)}};
const X0=-12,X1=12,B=5.2,HE=3.2,HR=4.3,zt=y=>HR-(HR-HE)*Math.abs(y)/B,ZB=3.02;
/* estructura */
for(let i=0;i<=10;i++){const x=X0+i*2.4;for(const s of [-1,1]){const y=s*B;for(const d of [0,-.16*s]){l([x,y+d,0],[x,y+d,HE],1,4,1.7)}for(let z=.4;z<HE;z+=.4)l([x,y,z],[x,y-.16*s,z],1,0,.7);caja(x-.16,Math.min(y+.06*s,y-.24*s),0,.32,.3,.05,1,0,1);l([x,y-.16*s,2.5],[x,y-.5*s,2.5],1,4,1.6);l([x,y-.16*s,2.25],[x,y-.5*s,2.5],1,4,1.2)}
 l([x,-B,HE],[x,0,HR],1,4,1.8);l([x,B,HE],[x,0,HR],1,4,1.8);l([x,-B,ZB],[x,B,ZB],1,4,1.5);const n=16;for(let k=0;k<n;k++){const a=-B+k*2*B/n,b=a+2*B/n;l([x,a,k%2?zt(a):ZB],[x,b,k%2?ZB:zt(b)],1,0,.9);l([x,b,ZB],[x,b,zt(b)],1,0,.8)}}
for(let k=-4;k<=4;k++){const y=k*B/4;l([X0,y,zt(y)+.03],[X1,y,zt(y)+.03],1,0,k%4?.8:1.5)}
for(const s of [-1,1]){for(const z of [2.5,2.62])l([X0,s*(B-.5),z],[X1,s*(B-.5),z],1,4,1.6);for(let x=X0;x<X1;x+=.6)l([x,s*(B-.5),2.5],[x+.3,s*(B-.5),2.62],1,0,.6);
 for(const i of [0,9]){const x=X0+i*2.4;l([x,s*B,0],[x+2.4,s*B,HE],1,0,1);l([x+2.4,s*B,0],[x,s*B,HE],1,0,1);l([x,s*B,HE],[x+2.4,0,HR],1,0,1);l([x+2.4,s*B,HE],[x,0,HR],1,0,1)}
 for(const z of [0,.8,1.6,2.9])l([X0,s*B,z],[X1,s*B,z],0,z?3:0,z?.8:1.5);for(let i=0;i<10;i++)for(let j=0;j<4;j++){const x=X0+i*2.4+.22+j*.5;N.poli([[x,s*B,1.95],[x+.42,s*B,1.95],[x+.42,s*B,2.4],[x,s*B,2.4]],0,.55,de(0,[x,0,0],[x,0,0]),0)}}
for(const x of [X0,X1]){for(const y of [-3.4,-1.5,1.5,3.4])l([x,y,0],[x,y,zt(y)],1,0,1.4);for(const z of [.8,1.6])for(const [a,b] of [[-B,-1.5],[1.5,B]])l([x,a,z],[x,b,z],0,3,.8);l([x,-B,2.4],[x,B,2.4],1,0,1.1);tubo([x-.12*Math.sign(x),-1.5,2.52],[x-.12*Math.sign(x),1.5,2.52],.13,1,0,.6,.5,6);for(const z of [2.1,2.2,2.3])l([x,-1.5,z],[x,1.5,z],1,0,.8)}
for(let i=1;i<9;i++)for(const s of [-1,1]){const x=X0+i*2.4+.5,q=[1.5,2.7].map(y=>[s*y,zt(y)+.05]);N.poli([[x,...q[0]],[x+1.4,...q[0]],[x+1.4,...q[1]],[x,...q[1]]],4,.6,de(0,[x,0,0],[x,0,0]),0)}
/* solera y exterior */
for(let x=X0;x<=X1;x+=1.2)l([x,-B,0],[x,B,0],0,3,.55);for(let y=-B;y<=B+.01;y+=1.3)l([X0,y,0],[X1,y,0],0,3,.55);
for(let k=-14;k<=14;k++){l([k*2,-16,-.02],[k*2,-B-.4,-.02],0,3,.5);l([k*2,B+.4,-.02],[k*2,16,-.02],0,3,.5)}for(const y of [-16,-13,-10,-7.4,7.4,10,13,16])l([-28,y,-.02],[28,y,-.02],0,3,.5);
for(const s of [-1,1])l([X0+4.5,s*1.45,.004],[X1,s*1.45,.004],0,1,1.6);
/* clima */
for(const y of [-3.05,3.05]){tubo([-7,y,3.36],[9.6,y,3.36],.23,2,5,.75);for(let x=-5.8;x<9.6;x+=2.4){tubo([x,y,3.14],[x,y,2.84],.1,2,5,.7,.3,4);aro([x,y,2.84],[1,0,0],[0,1,0],.17,2,5,1.1)}tubo([-7,y,3.36],[-7,y,4.35],.23,2,5,.75,.4);
 caja(-7.9,y-.6,4.3,1.8,1.2,.62,2,5,1.3,.5);for(const d of [-.42,.42]){aro([-7+d,y,4.93],[1,0,0],[0,1,0],.32,2,5,1);aro([-7+d,y,4.93],[1,0,0],[0,1,0],.08,2,5,1,6)}for(let z=4.4;z<4.9;z+=.1)l([-7.9,y-.6,z],[-6.1,y-.6,z],2,5,.5)}
for(const x of [-2.4,2.4,7.2]){cil(x,0,HR-.02,.3,.36,2,5,.9,12,2);aro([x,0,HR+.42],[1,0,0],[0,1,0],.42,2,5,1.1)}
/* mecanizado */
const MX=[-3.9,-1.5,.9,3.3];MX.forEach((x,i)=>{caja(x,-4.25,0,1.7,1.15,1.05,3,4,1.3,.55);N.poli([[x+.15,-3.095,.32],[x+1.1,-3.095,.32],[x+1.1,-3.095,.92],[x+.15,-3.095,.92]],4,.9,de(3,[x,0,0],[x,0,0]),3);l([x+.62,-3.095,.32],[x+.62,-3.095,.92],3,0,.8);caja(x+1.25,-3.1,.5,.34,.06,.42,3,1,1.1);for(let k=0;k<3;k++)l([x+1.3,-3.03,.6+k*.1],[x+1.52,-3.03,.6+k*.1],3,1,.9);caja(x+.2,-4.2,1.05,.6,.5,.22,3,4,.9,.5);
 l([x-.1,-2.95,.005],[x+1.8,-2.95,.005],3,1,1.2);
 const cx=x+.62;N.poli([[cx-.36,-4,1.62],[cx+.36,-4,1.62],[cx+.36,-3.3,1.62],[cx-.36,-3.3,1.62]],5,1.1,de(2,[x,0,0],[x,0,0]),2);for(const [a,b] of [[-.36,-4],[.36,-4],[.36,-3.3],[-.36,-3.3]])l([cx+a,b,1.62],[cx+a*.3,-3.65+(b+3.65)*.3,1.86],2,5,1);tubo([cx,-3.65,1.86],[cx,-3.65,2.95],.1,2,5,.65,.4,4)});
tubo([MX[0]+.62,-3.65,2.95],[MX[3]+.62,-3.65,2.95],.13,2,5,.65,.6,4);
/* transporte y robots */
for(const y of [1.85,2.45])for(const z of [.36,.44])l([-5.4,y,z],[5.6,y,z],3,4,1.2);for(let x=-5.4;x<=5.61;x+=.2)l([x,1.85,.44],[x,2.45,.44],3,0,.8);for(let x=-5.2;x<5.6;x+=1.35)for(const y of [1.88,2.42])l([x,y,0],[x,y,.36],3,4,1.1);
const RX=[-3.6,-.3,3];RX.forEach(x=>{cil(x,3.35,0,.26,.16,3,1,1.1,12,1);cil(x,3.35,.16,.18,.22,3,1,1,12,2);for(const [a,b] of [[-1,2.75],[1,2.75],[1,4.3],[-1,4.3]])l([x+a,b,0],[x+a,b,.62],3,1,1.1);for(const z of [.3,.6])via([[x-1,2.75,z],[x-1,4.3,z],[x+1,4.3,z],[x+1,2.75,z]],3,1,.8,false)});
/* estanterías */
for(const [y,x0,x1] of [[2.5,6.9,11.2],[4.15,6.9,11.2],[-4.95,6.2,11.2],[-3.2,6.9,11.2]]){const n=Math.round((x1-x0)/1.07),d=(x1-x0)/n;for(let i=0;i<=n;i++){const x=x0+i*d;for(const yy of [y,y+.62])l([x,yy,0],[x,yy,2.15],3,0,1.3);for(let z=0;z<2;z+=.4)l([x,y,z],[x,y+.62,z+.4],3,3,.8)}for(const z of [.72,1.42,2.1])for(const yy of [y,y+.62])l([x0,yy,z],[x1,yy,z],3,1,1.2);for(let i=0;i<n;i++)for(const z of [.02,.76,1.46])if(rnd()<.8){const h=.28+rnd()*.24;caja(x0+i*d+.12,y+.08,z,d-.24,.46,.06,3,3,.7);caja(x0+i*d+.14,y+.1,z+.06,d-.28,.42,h,3,rnd()<.25?4:0,.8,.45)}}
/* oficinas en altillo y escalera */
caja(-11.9,1.7,0,3.9,3.4,1.35,0,0,1.2,.35);caja(-11.9,1.7,1.4,3.9,3.4,1.15,0,0,1.2,0);for(let x=-11.5;x<-8.2;x+=.62)for(const z of [.45,1.7])N.poli([[x,1.69,z],[x+.5,1.69,z],[x+.5,1.69,z+.6],[x,1.69,z+.6]],4,.7,de(0,[x,0,0],[x,0,0]),0);for(let x=-11.3;x<-8.4;x+=1.1)caja(x,3.6,1.4,.7,.36,.3,0,3,.8);
for(let i=0;i<9;i++){const x=-6.4-i*.18,z=(i+1)*.155;N.poli([[x,3.4,z],[x-.18,3.4,z],[x-.18,4.2,z],[x,4.2,z]],0,.9,de(0,[x,0,0],[x,0,0]),0)}for(const y of [3.4,4.2]){l([-6.4,y,0],[-8,y,1.4],0,0,1.2);l([-6.4,y,.4],[-8,y,1.8],0,4,1)}
/* electricidad */
const BY=-4.98;for(const s of [-1,1]){const y=s*4.98;for(const d of [0,.2])l([-7.6,y-d*s,2.08],[11,y-d*s,2.08],4,1,1.3,(s+3)*2);for(let x=-7.6;x<11;x+=.3)l([x,y,2.08],[x,y-.2*s,2.08],4,1,.6)}
l([-7.6,-4.98,2.08],[-7.6,-4.98,2.86],4,1,1.3);l([-7.6,-4.98,2.86],[-7.6,4.98,2.86],4,1,1.3,4);l([-7.6,-4.78,2.86],[-7.6,4.78,2.86],4,1,1);l([-7.6,4.98,2.86],[-7.6,4.98,2.08],4,1,1.3);
for(let i=0;i<5;i++){caja(-7.1+i*.46,-5.12,0,.46,.4,1.45,4,1,1.4,.5);const x=-7.1+i*.46;l([x+.06,-4.71,.1],[x+.06,-4.71,1.35],4,1,.7);for(let k=0;k<4;k++)l([x+.14,-4.71,.45+k*.2],[x+.36,-4.71,.45+k*.2],4,k%2?2:4,1.2);l([x+.23,-4.95,1.45],[x+.23,-4.95,2.08],4,1,1.2,1+i)}
caja(-11.7,-1.35,0,1.5,1.1,1.1,4,1,1.5,.5);for(let k=0;k<9;k++)l([-11.55+k*.15,-1.355,.15],[-11.55+k*.15,-1.355,.85],4,1,.8);for(let k=0;k<3;k++){cil(-11.4+k*.45,-.8,1.1,.05,.26,4,1,1,8,3);l([-11.4+k*.45,-.8,1.36],[-11.4+k*.45,-.8,2.75],4,1,1.2,2)}via([[-11.4,-.8,2.75],[-7.6,-.8,2.75],[-7.6,-.8,2.86]],4,1,2);
MX.forEach(x=>{via([[x+.9,-4.98,2.08],[x+.9,-4.98,1.5],[x+.9,-4.6,1.2],[x+.9,-4.3,1.05]],4,1,1.6);caja(x+.8,-5.1,1.2,.22,.1,.3,4,1,1.1)});RX.forEach(x=>{caja(x-.3,4.72,0,.6,.36,1.1,4,1,1.3,.5);l([x,4.9,1.1],[x,4.9,2.08],4,1,1.5,1);via([[x,4.72,.01],[x,3.6,.01]],4,1,1.8)});
for(let i=1;i<10;i++)for(const y of [-1.7,1.7]){const x=X0+i*2.4+1.2;l([x,y,ZB+.1],[x,y,2.92],4,1,.7);aro([x,y,2.88],[1,0,0],[0,1,0],.2,4,1,1.7,10);aro([x,y,2.94],[1,0,0],[0,1,0],.1,4,1,1,8);for(let k=0;k<5;k++){const t=k*1.2566;l([x+.2*Math.cos(t),y+.2*Math.sin(t),2.88],[x+.42*Math.cos(t),y+.42*Math.sin(t),2.45],4,1,.35)}}
/* aire comprimido */
cil(-9.35,-4.35,.12,.36,1.35,5,7,1.2,16,5);caja(-8.75,-4.75,0,.95,.75,.85,5,7,1.4,.5);for(let k=0;k<6;k++)l([-8.65+k*.09,-3.995,.18],[-8.65+k*.09,-3.995,.65],5,7,.9);aro([-8.05,-3.99,.45],[1,0,0],[0,0,1],.16,5,7,1);via([[-8.4,-4.4,.85],[-8.4,-4.4,1.75],[-9.35,-4.4,1.75],[-9.35,-4.35,1.47]],5,7,1.8);
via([[-9.1,-4.35,1.2],[-9.1,-4.9,1.2],[-9.1,-4.9,1.78],[6,-4.9,1.78],[6,-4.9,2.72],[6,4.9,2.72],[6,4.9,1.78],[-7.5,4.9,1.78],[-7.5,4.9,2.72],[-7.5,-4.9,2.72],[-7.5,-4.9,1.78]],5,7,2);
for(let x=-6.4;x<6;x+=1.2)for(const y of [-4.9,4.9])aro([x,y,1.78],[0,1,0],[0,0,1],.06,5,7,.9,6);
MX.forEach(x=>{via([[x+1.45,-4.9,1.78],[x+1.45,-4.9,1.25],[x+1.45,-4.3,1.0]],5,7,1.6);aro([x+1.45,-4.9,1.4],[1,0,0],[0,1,0],.08,5,7,1,8)});RX.forEach(x=>via([[x+.5,4.9,1.78],[x+.5,4.9,.5],[x+.5,4.1,.02],[x+.1,3.6,.02]],5,7,1.5));
/* contra incendios */
cil(-10.9,-3.75,0,.95,1.75,6,2,1.3,20,6);for(let i=0;i<10;i++)l([-9.95,-3.85,.15+i*.17],[-9.95,-3.65,.15+i*.17],6,2,.8);for(const y of [-3.85,-3.65])l([-9.95,y,0],[-9.95,y,1.85],6,2,1);
for(const [x,y] of [[-10.6,-2.25],[-10,-2.25]]){caja(x-.2,y-.2,0,.4,.5,.1,6,2,1);tubo([x,y-.15,.3],[x,y+.25,.3],.13,6,2,.9,.14,6)}caja(-9.55,-2.45,.0,.3,.25,.95,6,2,1.2,.5);
via([[-10.6,-2.8,.3],[-10.6,-2.4,.3]],6,2,2.6);via([[-10,-2.8,.3],[-10,-2.4,.3]],6,2,2.6);l([-10.6,-2.8,.3],[-10,-2.8,.3],6,2,2.4);via([[-10.6,-2,.3],[-10.6,-1.75,.3],[-9,-1.75,.3],[-9,-1.75,2.92],[-9,0,2.92],[11.4,0,2.92]],6,2,2.8);
for(let x=-8.4;x<11.4;x+=1.2){l([x,-4.7,2.92],[x,4.7,2.92],6,2,1.2);for(let y=-4.5;y<=4.6;y+=1.5){l([x,y,2.92],[x,y,2.78],6,2,1);l([x-.05,y,2.78],[x+.05,y,2.78],6,2,1.6);for(const d of [-.13,.13])l([x,y,2.78],[x+d,y,2.6],6,2,.45)}}
for(const [x,y] of [[-4.8,-5.05],[4.8,-5.05],[-4.8,5.05],[4.8,5.05]]){const s=Math.sign(y);caja(x-.62,Math.min(y,y-.16*s),.55,.42,.16,.5,6,2,1.4,.5);aro([x-.41,y-.17*s,.8],[1,0,0],[0,0,1],.14,6,2,1.2);aro([x-.41,y-.17*s,.8],[1,0,0],[0,0,1],.07,6,2,1,8);via([[x-.41,y,1.05],[x-.41,y,2.92]],6,2,1.6)}
/* evacuación */
const fle=(P)=>{for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L];for(let s=.2;s<L;s+=.62){const c=[a[0]+u[0]*s,a[1]+u[1]*s];for(const k of [-1,1])l([c[0],c[1],.012],[c[0]-u[0]*.2-u[1]*k*.17,c[1]-u[1]*.2+u[0]*k*.17,.012],7,6,2.3,(i*20+s)+.01)}l([...a,.01],[...b,.01],7,6,.8)}};
fle([[0,.75],[11.8,.75]]);fle([[-1,.75],[-7,.75],[-7,.4],[-11.8,.4]]);fle([[5.8,-2.6],[5.8,.55]]);fle([[5.9,2.7],[5.9,.95]]);fle([[-6.1,2.9],[-6.1,.95]]);
for(const x of [11.9,-11.95]){caja(x-.05,-.42,2.5+.2,.06,.84,.24,7,6,1.5);l([x-.06,-.25,2.82],[x-.06,.1,2.82],7,6,1.6);l([x-.06,.1,2.82],[x-.06,0,2.9],7,6,1.6);l([x-.06,.1,2.82],[x-.06,0,2.74],7,6,1.6)}for(let i=1;i<10;i+=2)for(const s of [-1,1])caja(X0+i*2.4-.16,s>0?B-.24:-B+.17,2.12-.35,.32,.07,.12,7,6,1.2);
/* móviles */
const mv=()=>{const m=new Malla();m.b=(x,y,z,a,b,h,c,w,g=3)=>m.caja(x,y,z,a,b,h,c,w*.72,2.4,g,0);m.v=(A,B2,s,c,w=1,g=3)=>{const d=B2.map((v,i)=>v-A[i]),L=Math.hypot(...d),e=d.map(v=>v/L),u=[0,1,0],v=[e[1]*0-e[2]*1,0,e[0]];const P=[[1,1],[1,-1],[-1,-1],[-1,1]].map(([p,q])=>u.map((k,i)=>(k*p+v[i]*q)*s));P.forEach((o,i)=>{const n=P[(i+1)%4],f=(C,o)=>C.map((k,j)=>k+o[j]);m.l(f(A,o),f(B2,o),c,w*.72,2.4,g);m.l(f(A,o),f(A,n),c,w*.72,2.4,g);m.l(f(B2,o),f(B2,n),c,w*.72,2.4,g)})};return m};
const Ro=mv();Ro.b(-.16,-.16,.38,.32,.32,.14,1,1.2);Ro.v([0,0,.55],[-.28,0,1.12],.08,1,1.3);Ro.v([-.28,0,1.12],[.62,0,1.22],.065,1,1.3);Ro.v([.62,0,1.22],[.9,0,.86],.045,1,1.2);for(const d of [-.07,.07])Ro.l([.9,d,.86],[.93,d,.7],4,1.4,2.4,3);Ro.l([.9,-.07,.86],[.9,.07,.86],4,1.4,2.4,3);
const Pu=mv();for(const x of [-.28,.28]){for(const z of [2.64,2.86])Pu.l([x,-4.7,z],[x,4.7,z],1,1.5,2.4,3);for(let y=-4.7;y<4.6;y+=.4)Pu.l([x,y,2.64],[x,y+.4,2.86],1,.6,2.4,3)}for(const y of [-4.7,4.7])Pu.b(-.5,y-.1,2.62,1,.2,.16,1,1.4);
const Ca=mv();Ca.b(-.3,-.25,2.86,.6,.5,.14,1,1.4);for(const d of [-.05,.05])Ca.l([d,0,2.86],[d,0,1.75],4,.8,2.4,3);Ca.b(-.09,-.06,1.6,.18,.12,.15,1,1.3);for(const x of [-.5,.5])Ca.l([0,0,1.6],[x,0,1.3],4,.8,2.4,3);Ca.b(-.6,-.12,1.14,1.2,.24,.16,4,1.4);
const Cj=mv();Cj.b(-.17,-.17,.45,.34,.34,.26,4,1.2);Cj.l([-.17,0,.71],[.17,0,.71],1,1,2.4,3);
const Fk=mv();Fk.b(-.42,-.2,.1,.62,.4,.3,1,1.4);for(const y of [-.18,.18]){Fk.l([-.3,y,.4],[-.24,y,.88],4,1.2,2.4,3);Fk.l([.12,y,.4],[.06,y,.88],4,1.2,2.4,3);Fk.l([.24,y,0],[.24,y,1.05],4,1.5,2.4,3);Fk.l([.24,y*.6,.14],[.72,y*.6,.14],4,1.6,2.4,3);for(const x of [-.28,.12])for(let i=0;i<8;i++){const a=i*.7854,b=a+.7854;Fk.l([x+.1*Math.cos(a),y*1.12,.1+.1*Math.sin(a)],[x+.1*Math.cos(b),y*1.12,.1+.1*Math.sin(b)],4,1,2.4,3)}}Fk.b(-.26,-.18,.88,.34,.36,.02,4,1);Fk.b(.3,-.2,.18,.42,.4,.34,0,1.1);for(const z of [.35,1.03])Fk.l([.24,-.18,z],[.24,.18,z],4,1.2,2.4,3);
const pista=(cx,cy,hx,hy,r)=>{const p=redo(cx-hx,cx+hx,cy-hy,cy+hy,r),a=[0];for(let i=0;i<p.length;i++){const q=p[(i+1)%p.length];a.push(a[i]+Math.hypot(q[0]-p[i][0],q[1]-p[i][1]))}const L=a[p.length],pt=s=>{s=((s%L)+L)%L;let i=0;while(a[i+1]<s)i++;const q=p[(i+1)%p.length],u=(s-a[i])/(a[i+1]-a[i]||1);return[p[i][0]+(q[0]-p[i][0])*u,p[i][1]+(q[1]-p[i][1])*u]};return s=>{const m=pt(s),b=pt(s+.3),c=pt(s-.3);return[m[0],m[1],0,Math.atan2(b[1]-c[1],b[0]-c[0])]}},rf=pista(2.6,-.35,7,.72,.6);
/* sombreadores */
const pr=(v,f)=>{const p=gl.createProgram();for(const [k,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(k);gl.shaderSource(h,'#version 300 es\nprecision highp float;\n'+s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.linkProgram(p);const u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name;u[n.replace('[0]','')]=gl.getUniformLocation(p,n)}return[p,u]};
const [PL,UL]=pr(`layout(location=0)in vec2 q;layout(location=1)in vec3 A;layout(location=2)in vec3 B;layout(location=3)in vec4 C;layout(location=4)in vec2 S;
uniform mat4 V;uniform vec4 M;uniform vec2 R;uniform float T,K;uniform float F[10];uniform vec3 Q[9];out float y,c,s,al;flat out float pu;out vec3 co;
vec3 m(vec3 p){float a=cos(M.w),b=sin(M.w);return vec3(p.x*a-p.y*b,p.x*b+p.y*a,p.z)+M.xyz;}
void main(){float e=clamp((T-C.z)/1.2,0.,1.);e=1.-pow(1.-e,3.);vec3 a=A,b=B;a.z*=e;b.z*=e;b=mix(a,b,e);vec4 p=V*vec4(m(a),1.),r=V*vec4(m(b),1.);
if(p.w<.4&&r.w<.4){gl_Position=vec4(2.,2.,2.,1.);return;}if(p.w<.4)p=mix(p,r,(.4-p.w)/(r.w-p.w));else if(r.w<.4)r=mix(r,p,(.4-r.w)/(p.w-r.w));
vec2 d=(r.xy/r.w-p.xy/p.w)*R;float l=length(d);d=l>1e-4?d/l:vec2(1.,0.);vec4 o=mix(p,r,q.x);c=C.y*K*clamp(19./o.w,.5,2.4)*.52;float h=c+3.4*K;y=q.y*h;o.xy+=vec2(-d.y,d.x)*y*2./R*o.w;o.z-=.0007*o.w;gl_Position=o;
s=mix(S.x,S.y,q.x);pu=S.y;co=Q[int(C.x)];al=step(.001,e)*F[int(C.w)]*(1.-smoothstep(32.,54.,o.w))*(1.+1.2*(1.-e));}`,
`in float y,c,s,al;flat in float pu;in vec3 co;uniform float T,K;out vec4 o;void main(){float d=abs(y),k=(1.-smoothstep(c-.6*K,c+.6*K,d))*min(1.,c/(.42*K));k+=exp(-max(d-c,0.)/(1.15*K))*.2;if(pu>0.){float f=fract(s*.16-T*.3);k*=.42+2.4*smoothstep(.78,1.,f);}o=vec4(co*k*al,0.);}`);
const [PC,UC]=pr(`layout(location=0)in vec3 A;layout(location=1)in vec2 C;uniform mat4 V;uniform float T;out float t,f;void main(){float e=clamp((T-C.x)/1.2,0.,1.);e=1.-pow(1.-e,3.);vec4 o=V*vec4(A.xy,A.z*e,1.);t=C.y;f=(1.-smoothstep(32.,54.,o.w))*step(.001,e);gl_Position=o;}`,
`in float t,f;out vec4 o;void main(){if(f<.02)discard;float a=min(1.,f*1.6);o=vec4(mix(vec3(.027,.05,.157),vec3(.07,.12,.33),t)*a,a);}`);
const quad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,-1,1,-1,0,1,1,1]),gl.STATIC_DRAW);
const sube=m=>{const v=gl.createVertexArray();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(m.d),gl.STATIC_DRAW);[[1,3,0],[2,3,3],[3,4,6],[4,2,10]].forEach(([l,n,o])=>{gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,gl.FLOAT,false,48,o*4);gl.vertexAttribDivisor(l,1)});return[v,m.d.length/12]};
const vN=sube(N),vRo=sube(Ro),vPu=sube(Pu),vCa=sube(Ca),vCj=sube(Cj),vFk=sube(Fk);const vK=gl.createVertexArray();gl.bindVertexArray(vK);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(caras),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,20,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,2,gl.FLOAT,false,20,12);cv.dataset.lineas=vN[1]+vRo[1]*3+vPu[1]+vCa[1]+vCj[1]*8+vFk[1];
const PAL=new Float32Array([.30,.43,.98, 1,.76,.2, 1,.33,.36, .15,.24,.62, .60,.71,1, .2,.85,.92, .3,.92,.55, .72,.55,1, 0,0,0]);
/* recorrido: posición, objetivo, apertura */
const C=[[[23,-17.5,10.8],[1.6,.2,.9],.27],[[10.8,-.3,1.25],[-3,.1,2.75],.5],[[5.4,.7,1.35],[-3,3,3.05],.52],[[6,-1,1.95],[-.6,1.75,.75],.5],[[-1.6,-.7,1.55],[-6.6,-4.95,1.15],.52],[[-5.2,-1.35,1.35],[-9,-4.5,1],.46],[[-6.3,-.4,1.75],[-10.9,-3.2,1.75],.58],[[-7.2,.75,1.95],[4,.7,.2],.52]].map(([p,o,f])=>{const d=o.map((v,i)=>v-p[i]);return{p,y:Math.atan2(d[1],d[0]),e:Math.atan2(d[2],Math.hypot(d[0],d[1])),f}});
const TX=[["Vista general", "Una nave industrial, por dentro", "Todo lo que lleva una nave antes de empezar a trabajar: estructura, instalaciones, maquinaria y seguridad."], ["Estructura", "Estructura", "Pórticos, celosías, correas y arriostramientos, con los carriles del puente grúa."], ["Climatización", "Ventilación y climatización", "Conductos, difusores, unidades de cubierta y extracción de humos sobre las máquinas."], ["Maquinaria", "Maquinaria y producción", "Robots, línea de transporte, mecanizado y puente grúa, cada uno con su alimentación y su espacio de trabajo."], ["Electricidad", "Instalación eléctrica", "Transformador, cuadro general, bandejas, alumbrado y una línea para cada máquina."], ["Aire comprimido", "Aire comprimido", "Compresor, depósito y red en anillo hasta cada puesto de trabajo."], ["Contra incendios", "Protección contra incendios", "Depósito, grupo de presión, red de rociadores y bocas de incendio equipadas."], ["Evacuación", "Evacuación", "Recorridos marcados en el suelo, alumbrado de emergencia y salidas a los dos lados."]],CO=['#93a9ff','#93a9ff','#33d9eb','#ffc83d','#ffc83d','#b88cff','#ff5b61','#4deb8c'],DUR=[7.5,7,7,8,7,6.5,7.5,7];
const tapa=document.querySelector('.iw');let W,H,D,T=RM?30:0,vis=false,raf=0,ult=0,ar=null,gy=0,ge=0,gyD=0,geD=0,act=0,ta=1,de0=null,pos=0,der=0,cam={...C[0]},quieto=0,yA=-1;const f5=Array(10).fill(1),NP=C.length;
const bs=[...$('pasosn').children].map(e=>e.firstElementChild),tx=$('txn'),nv=cv.parentElement,sx=$('nave');
/* el deslizamiento manda: cada parada ocupa un tramo igual de la sección; en la mitad central la cámara está parada en ella */
const tramo=()=>Math.max(1,(sx.offsetHeight-nv.offsetHeight)/NP),avance=()=>Math.min(NP,Math.max(0,-sx.getBoundingClientRect().top/tramo()));
const sitio=u=>{const v=Math.min(NP-1,Math.max(0,u-.5)),i=Math.floor(v),f=Math.min(1,Math.max(0,(v-i-.25)/.5));return i+f*f*(3-2*f)};
let tm=0,estado=()=>[false,false],espera=false;const marca=i=>{if(i===act)return;act=i;gyD=geD=0;tx.classList.add('sal');clearTimeout(tm);tm=setTimeout(()=>{tx.firstElementChild.textContent=TX[act][1];tx.lastElementChild.textContent=TX[act][2];tx.classList.remove('sal')},RM?0:260);bs.forEach((b,k)=>k===i?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'))};
/* ir a una parada: la página salta a su tramo (no se nota, la nave está fija) y la cámara vuela directa */
const ve=i=>{i=Math.min(NP-1,Math.max(0,i));scrollTo({top:scrollY+sx.getBoundingClientRect().top+(i+.5)*tramo(),behavior:'instant'});if(i!==act){de0={...cam,p:[...cam.p],o:Math.round(pos)};ta=RM?1:0}pos=i;marca(i);pide()};
bs.forEach((b,i)=>b.onclick=()=>ve(i));bs[0].setAttribute('aria-current','step');$('saltan').onclick=e=>{e.preventDefault();$('finnave').scrollIntoView({behavior:'instant'});$('finnave').focus({preventScroll:true})};
nv.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();ve(act+d);if(bs.includes(document.activeElement))bs[act].focus({preventScroll:true})}});addEventListener('scroll',()=>pide(),{passive:true});
const giro=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a)),mez=(a,b,s,via)=>({p:a.p.map((v,i)=>via?(1-s)*(1-s)*v+2*s*(1-s)*via[i]+s*s*b.p[i]:v+(b.p[i]-v)*s),y:a.y+giro(a.y,b.y)*s,e:a.e+(b.e-a.e)*s,f:a.f+(b.f-a.f)*s});
const med=()=>{const r=cv.getBoundingClientRect();D=Math.min(devicePixelRatio||1,res.cal);W=r.width;H=r.height;cv.width=W*D;cv.height=H*D;pinta(0)};
function pinta(dt){if(!W||(tapa&&dt&&tapa.getBoundingClientRect().bottom>innerHeight*1.2))return;const k=dt?Math.min(1,dt*3.5):1,asp=W/H;
 {const ini=(asp<1?1.25:1)*(RM?1:1.5-.5*(1-Math.pow(1-Math.min(1,T/6),3))),c0={...C[0],p:C[0].p.map(v=>v*ini)},i=Math.min(NP-2,Math.floor(pos)),s=pos-i;cam=mez(i?C[i]:c0,C[i+1],s,i?null:[14.6,-1.2,2]);
 if(ta<1){ta=Math.min(1,ta+dt/(de0.o===0||act===0?3.6:2.6));const q=ta<.5?4*ta*ta*ta:1-Math.pow(-2*ta+2,3)/2;cam=mez(de0,cam,q,de0.o===0&&act?[14.6,-1.2,2]:act===0&&de0.o?[13,-7,5.5]:null)}}
 const anda=ta<1||Math.abs(pos-act)>.02;der+=((RM||anda||!act?0:.7)-der)*Math.min(1,dt*(anda?2.5:.35));gy+=(gyD-gy)*Math.min(1,dt*8||1);ge+=(geD-ge)*Math.min(1,dt*8||1);const yy=cam.y+gy+(RM?0:Math.sin(T*.28)*.05),ee=Math.max(-1.2,Math.min(1.2,cam.e+ge)),P=[...cam.p];P[0]+=Math.cos(cam.y)*der;P[1]+=Math.sin(cam.y)*der;
 const F=[Math.cos(ee)*Math.cos(yy),Math.cos(ee)*Math.sin(yy),Math.sin(ee)],Rr=[Math.sin(yy),-Math.cos(yy),0],U=[Rr[1]*F[2]-0,-Rr[0]*F[2],Rr[0]*F[1]-Rr[1]*F[0]],fo=cam.f*(asp<1?1.32:1),fy=1/Math.tan(fo),fx=fy/asp,oy=asp<1?.24:.16,n=.12,f=70,A=(f+n)/(f-n),B=-2*f*n/(f-n),dt3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],e=[-dt3(Rr,P),-dt3(U,P),-dt3(F,P)],V=new Float32Array(16);for(let i=0;i<3;i++){V[i*4]=fx*Rr[i];V[i*4+1]=fy*U[i]+oy*F[i];V[i*4+2]=A*F[i];V[i*4+3]=F[i]}V[12]=fx*e[0];V[13]=fy*e[1]+oy*e[2];V[14]=A*e[2]+B;V[15]=e[2];
 for(let i=0;i<8;i++){const t=act===0?1:i===act?1.3:i===0?.42:i===1?.4:.24;f5[i]+=(t-f5[i])*k*(dt?.8:1)}
 gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.disable(gl.BLEND);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1,1);gl.useProgram(PC);gl.uniformMatrix4fv(UC.V,false,V);gl.uniform1f(UC.T,T);gl.bindVertexArray(vK);gl.drawArrays(gl.TRIANGLES,0,caras.length/5);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);gl.useProgram(PL);gl.uniformMatrix4fv(UL.V,false,V);gl.uniform1f(UL.T,T);gl.uniform1f(UL.K,D);gl.uniform2f(UL.R,cv.width,cv.height);gl.uniform1fv(UL.F,f5);gl.uniform3fv(UL.Q,PAL);
 const dib=(v,m)=>{gl.bindVertexArray(v[0]);gl.uniform4f(UL.M,...m);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,v[1])};dib(vN,[0,0,0,0]);RX.forEach((x,i)=>dib(vRo,[x,3.35,0,-1.57+Math.sin(T*.9+i*2.1)*.75]));const px=-.6+Math.sin(T*.13)*3.6,py=-.6+Math.sin(T*.21+1)*1.7;dib(vPu,[px,0,0,0]);dib(vCa,[px,py,0,0]);for(let i=0;i<8;i++)dib(vCj,[-5.2+((T*.42+i*1.32)%10.56),2.15,0,0]);dib(vFk,rf(T*.9));
}
function bucle(t){raf=0;let dt=Math.min(.05,(t-ult)/1000||0);ult=t;const [en,ini]=estado();if(en)ritmo(dt,med);if(!RM&&ini)T+=dt;if(!en)dt=0;
 quieto=scrollY===yA?quieto+dt:0;yA=scrollY;if(espera&&quieto>.12&&sx.getBoundingClientRect().top<=1){espera=false;if(avance()<.5)ve(1)}
 const u=avance();let m=sitio(u);if(RM||quieto>.3)m=Math.round(m);if(RM)pos=m;else pos+=(m-pos)*(1-Math.exp(-dt*5.5));if(Math.abs(m-pos)<.001)pos=m;marca(Math.round(pos));
 bs.forEach((b,i)=>b.lastElementChild.style.scale=Math.min(1,Math.max(0,u-i)).toFixed(3)+' 1');pinta(dt||.016);if(vis&&(!RM||espera))raf=requestAnimationFrame(bucle)}
function pide(){if(!raf&&vis){ult=performance.now();raf=requestAnimationFrame(bucle)}}
new ResizeObserver(med).observe(cv);new IntersectionObserver(e=>{vis=e[0].isIntersecting;pide()}).observe(cv);
cv.onpointerdown=e=>{ar=[e.clientX,e.clientY,gyD,geD];cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(ar){gyD=ar[2]+(e.clientX-ar[0])*.0032;geD=Math.max(-.7,Math.min(.7,ar[3]+(e.clientY-ar[1])*.0026));pide()}};cv.onpointerup=cv.onpointercancel=()=>ar=null;
let ini=RM;estado=()=>{const r=sx.getBoundingClientRect(),h=innerHeight;if(r.top<h*.13&&!ini){ini=true;T=Math.max(T,.8)}return[r.top<h*.35&&r.bottom>h*.4,ini]};const entra=()=>{ini=true;T=Math.max(T,9);pos=0;ta=1;marca(0);espera=true;pide()};sx.addEventListener('entrar',entra);if(sx.dataset.e)entra()})();};const sx=$('nave');new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();monta()}},{rootMargin:'120% 0px'}).observe(sx);sx.addEventListener('entrar',()=>{if(!hecho){sx.dataset.e=1;monta()}})}
return parar;
}
