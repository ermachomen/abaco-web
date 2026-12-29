/* eslint-disable */
// @ts-nocheck
// Portada: ciudad 3D (WebGL2, sin librerías), servicios en 3D y método de trabajo.
import { RM, TACTIL, entorno, paso, resolucion, seguidor, sin3d, vigila } from "./comun";
import { L, A, E, C, COL, poli, caja, nave, siniestro, furgo, casa, coche, local, traza, creaVisor } from "./modelos";

export function portada(){
const {addEventListener,requestAnimationFrame,IntersectionObserver,ResizeObserver,parar}=entorno();
const res=resolucion(),ritmo=res.ritmo;

const Visor=creaVisor({requestAnimationFrame,IntersectionObserver,ResizeObserver});
const S0={nave:nave(),sin:siniestro(),furgo:furgo(),casa:casa(),local:local()};
/* ---------- Portada: el modelo se transforma con cada servicio ---------- */
const S=[
 {m:local(),c:['Local','Evacuación','Salida de humos'],y:-.62,wa:'34687465486',q:'Hola, necesito información sobre una licencia de apertura.',v:['Ver licencias','licencia-de-actividad']},
 {m:siniestro(),c:['Estado original','Mediciones','Daños'],y:-1.02,wa:'34687465486',q:'Hola, necesito un perito para un informe pericial.',v:['Ver peritaciones','informes-periciales']},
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
(()=>{const cv=$('ciudad'),gl=cv.getContext('webgl2',{antialias:!TACTIL,alpha:true,premultipliedAlpha:true});if(!gl){sin3d();return}vigila(cv);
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
[[-3.5,4.1,1.5,1.3,2.5],[-1.6,4.3,1.2,1.2,1.5],[2,4.2,1.5,1.1,1.9],[-3.3,6.3,1.9,1.4,1.4],[-.9,6.5,1.4,1.4,3.9],[1.1,6.4,2.2,1.5,2.3],[8.7,4.2,1.5,1.4,2.1],[11,4.3,1.9,1.3,1.5],[5.5,6.4,2.2,1.6,3.4],[8.6,6.6,1.8,1.5,1.7],[-6.7,6.6,1.3,1.5,2.9],[-12.6,6.3,2,1.6,1.8],[11,-1.6,1.5,1.2,1.1],[11.2,.6,1.4,1.5,1.7],[-13.1,-1.8,1.4,1.4,1.3]].forEach(q=>edif(...q));
/* edificio tasado: superficies por planta y cotas */
{const [x,y,a,b,h]=[5.35,4.1,2.7,1.5,2.52],g=6,n=4;E.caja(x,y,0,a,b,h,4,1.4,1.7,g,0);for(let k=0;k<n;k++){const z=k*h/n,r=2+k*.3,sw=20+z*1.1;E.poli([[x,y,z],[x+a,y,z],[x+a,y+b,z],[x,y+b,z]],4,1.1,r,g);for(let q=.25;q<a+b;q+=.25){const x0=Math.max(0,q-b),x1=Math.min(a,q);E.l([x+x0,y+q-x0,z+.02],[x+x1,y+q-x1,z+.02],1,1.1,r+.5,g,sw,sw)}for(let i=.3;i<a-.2;i+=.48)E.poli([[x+i,y,z+.17],[x+i+.26,y,z+.17],[x+i+.26,y,z+.46],[x+i,y,z+.46]],4,.8,r,g)}
const c=(p,q,t)=>{E.l(p,q,2,1.4,3,g);for(const m of [p,q])E.l(m.map((v,i)=>v-t[i]),m.map((v,i)=>v+t[i]),2,1.4,3,g)};c([x-.22,y,0],[x-.22,y,h],[.09,0,.05]);c([x,y-.22,.01],[x+a,y-.22,.01],[.05,.09,0])}
/* edificio del certificado energético: calor que se escapa por las ventanas, cubierta con climatización */
const CX=-.05,CY=4.1,CA=1.75,CB=1.45,CH=3,FN=5,Asp=new Malla();
{const g=8,r0=1.6,hf=CH/FN;E.caja(CX,CY,0,CA,CB,CH,4,1.5,r0,g,0);for(let k=1;k<FN;k++)E.poli([[CX,CY,k*hf],[CX+CA,CY,k*hf],[CX+CA,CY+CB,k*hf],[CX,CY+CB,k*hf]],0,.8,r0+k*.2,g);
const onda=(x,y,z,dx,dy,c,al,f,w=1.7)=>{const n=9,q=k=>{const t=k/n,s=Math.sin(t*8+f)*.045*(.4+t);return[x+dx*t+(dy?s:0),y+dy*t+(dx?s:0),z+al*Math.pow(t,1.5)]};for(let k=0;k<n;k++)E.l(q(k),q(k+1),c,w*(1-.5*k/n),r0+1.2,g,20+f*3+k*.75,20+f*3+(k+1)*.75)};
const vent=(P,c,lleno,r)=>{E.poli(P,c,1.3,r,g);if(lleno)for(let i=1;i<6;i++){const m=(a,b)=>a.map((v,j)=>v+(b[j]-v)*i/6);E.l(m(P[0],P[3]),m(P[1],P[2]),c,1.5,r+.3,g)}};
/* fachada principal: abajo y a la izquierda, ventanas viejas en rojo; a la derecha, ya cambiadas */
for(let k=0;k<FN;k++)for(let i=0;i<4;i++){const x=CX+.13+i*.4,z=k*hf+.14,mala=i<2||(i===2&&k<3),c=mala?(k+i)%3===0?1:(k+i)%3===1?2:7:5;vent([[x,CY-.01,z],[x+.28,CY-.01,z],[x+.28,CY-.01,z+.34],[x,CY-.01,z+.34]],c,mala,r0+k*.2);if(mala&&(k+i)%2===0)for(const d of [.05,.14,.23])onda(x+d,CY-.03,z+.2,0,-.85,(k+i)%3===1?2:7,.62,i*1.7+k,2.2)}
for(let k=0;k<FN;k++)for(let j=0;j<3;j++){const y=CY+.15+j*.42,z=k*hf+.14,mala=k===1||k===3;vent([[CX+CA+.01,y,z],[CX+CA+.01,y+.28,z],[CX+CA+.01,y+.28,z+.34],[CX+CA+.01,y,z+.34]],mala?7:5,mala,r0+k*.2);if(mala&&j<2)for(const d of [.07,.2])onda(CX+CA+.03,y+d,z+.2,.8,0,2,.6,j*2+k,2.2)}
/* cubierta: máquina de climatización con dos ventiladores, conductos y aire frío; al otro lado, calor por el tejado */
const mz=CH+.08;E.caja(CX+.72,CY+.3,mz,.94,.62,.42,5,1.7,r0+1,g,0);for(let i=1;i<8;i++)E.l([CX+.72,CY+.299,mz+i*.05],[CX+1.66,CY+.299,mz+i*.05],5,.7,r0+1,g);for(const vx of [CX+.96,CX+1.42])for(const R of [.2,.05])for(let i=0;i<14;i++){const a=i*.4488,b=a+.4488;E.l([vx+R*Math.cos(a),CY+.61+R*Math.sin(a),mz+.43],[vx+R*Math.cos(b),CY+.61+R*Math.sin(b),mz+.43],5,1.4,r0+1.2,g)}
for(const o of [0,.1]){const y=CY-.05-o*.3,x=CX+CA-.07-o;[[[x,CY+.4,mz+.12],[x,y,mz+.12]],[[x,y,mz+.12],[x,y,.15]]].reduce((q,[a,b])=>{const L0=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]);E.l(a,b,5,1.5,r0+1.2,g,20+q*2,20+(q+L0)*2);return q+L0},o*8)}
for(const [x,f] of [[.12,0],[.28,2],[.44,4],[.58,1]])for(const y of [.3,.75])onda(CX+x,CY+y,CH+.03,.1,0,x<.3?2:7,1,f+y*3,2.3);
for(let i=0;i<4;i++){const a=i*Math.PI/2,b=a+.7;Asp.poli([[0,0,0],[.19*Math.cos(a),.19*Math.sin(a),.015],[.19*Math.cos(b),.19*Math.sin(b),-.015]],4,1.5,r0+1.2,9)}}
/* barrido que mide el edificio tasado */
const Bar=new Malla();{const [x,y,a,b]=[5.25,4,2.9,1.7],e=[[x,y,0],[x+a,y,0],[x+a,y+b,0],[x,y+b,0]];Bar.poli(e,5,2.4,3.4,6);for(let i=1;i<9;i++)Bar.l([x+a*i/9,y,0],[x+a*i/9,y+b,0],5,.5,3.4,6)}
/* accidente entre dos coches: choque, huellas y reconstrucción marcha atrás. Medidas desde el punto G.acc */
const suave=t=>1-Math.pow(1-Math.min(1,Math.max(0,t)),2.4),CHO=1.5,FIN=2.7;
const poseA=t=>{const k=suave((t-CHO)/(FIN-CHO));return t<CHO?[.17,-1.6+.9*t,Math.PI/2]:[.17+.2*k,-.25-.42*k,Math.PI/2-1.05*k]};
const poseB=t=>{const u=Math.min(1,t/CHO),v=u*u*(3-2*u),k=suave((t-CHO)/(FIN-CHO));return t<CHO?[-.2+.24*v,3.35-2.88*u,-Math.PI/2+.32*Math.sin(u*Math.PI)]:[.04-.3*k,.47+.3*k,-Math.PI/2+1.75*k]};
const auto2=(c,roto)=>{const m=new Malla();coche().forEach(q=>{if(q[6])return;const f=(x,y,z)=>{if(roto&&x>.45){const h=Math.sin(x*37+y*11+z*23);x=.45+(x-.45)*(y>0?.35:.62)+h*.05;z+=.1*(1+h)*(z>.4?1:0);y+=h*.05}return[x*.39,y*.41,z*.43]};m.l(f(q[0],q[1],q[2]),f(q[3],q[4],q[5]),c,q[7]*.85,2.2,10)});return m};
const Hue=new Malla();{const g=11,r=2.2,rot=(p,x,y)=>[p[0]+x*Math.cos(p[2])-y*Math.sin(p[2]),p[1]+x*Math.sin(p[2])+y*Math.cos(p[2]),.014],n=30;
for(const [f,t0,c] of [[poseA,.7,1],[poseB,.75,2]]){for(let i=0;i<n;i++){const a=t0+(FIN-t0)*i/n,b=t0+(FIN-t0)*(i+.62)/n;for(const y of [-.12,.12])Hue.l(rot(f(a),-.26,y),rot(f(b),-.26,y),c,2.2,r,g)}for(const t of [t0,CHO])Hue.poli([[-.47,-.18],[.47,-.18],[.47,.18],[-.47,.18]].map(q=>rot(f(t),...q)),4,.9,r,g)}
const cota=(a,b)=>{const L0=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[1]-a[1])/L0*.08,-(b[0]-a[0])/L0*.08];Hue.l([...a,.02],[...b,.02],5,1.6,r,g);for(const m of [a,b])Hue.l([m[0]-u[0],m[1]-u[1],.02],[m[0]+u[0],m[1]+u[1],.02],5,1.6,r,g)};cota([.62,-1.2],[.62,-.25]);cota([.62,-.25],[.62,.8]);cota([-.52,.8],[-.52,2]);
for(const [x,y] of [[.62,-1.2],[-.52,2],[.5,1.15],[-.5,-1.1]]){for(let i=0;i<4;i++){const a=i*1.5708;Hue.l([x+.07*Math.cos(a),y+.07*Math.sin(a),0],[x,y,.22],1,1.5,r,g)}}}
const Imp=new Malla();for(let i=0;i<22;i++){const a=i*.2856,z=.12+.3*Math.abs(Math.sin(i*2.3)),q=1+.45*Math.sin(i*5.1);Imp.l([.3*Math.cos(a),.3*Math.sin(a),.12+z*.25],[q*Math.cos(a),q*Math.sin(a),.12+z],i%3?1:2,2.4,2.2,11)}
const Ani=new Malla();Ani.poli(Array.from({length:28},(_,i)=>[Math.cos(i*.2244),Math.sin(i*.2244),.02]),5,2.2,2.2,11);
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
/* sombreadores */
const pr=(v,f)=>{const p=gl.createProgram();for(const [k,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(k);gl.shaderSource(h,'#version 300 es\nprecision highp float;\n'+s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.linkProgram(p);const u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name;u[n.replace('[0]','')]=gl.getUniformLocation(p,n)}return[p,u]};
const [PL,UL]=pr(`layout(location=0)in vec2 q;layout(location=1)in vec3 A;layout(location=2)in vec3 B;layout(location=3)in vec4 C;layout(location=4)in vec2 S;
uniform mat4 V;uniform vec4 M;uniform vec4 G[12];uniform vec2 R;uniform float T,K;uniform float F[12];uniform vec3 Q[9];out float y,c,s,al;flat out float pu;out vec3 co;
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
const vE=sube(E),vJ=sube(J),vF=sube(Fu),vC=sube(Co),vAsp=sube(Asp),vBar=sube(Bar),vHue=sube(Hue),vImp=sube(Imp),vAni=sube(Ani),vA=sube(auto2(1)),vAr=sube(auto2(1,1)),vB=sube(auto2(2)),vBr=sube(auto2(2,1));const vK=gl.createVertexArray();gl.bindVertexArray(vK);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(caras),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,20,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,2,gl.FLOAT,false,20,12);
cv.dataset.lineas=vE[1]+vJ[1]+vF[1]+vC[1];
const PAL=new Float32Array([.30,.43,.98, 1,.76,.2, 1,.33,.36, .15,.24,.62, .60,.71,1, .2,.85,.92, .3,.92,.55, 1,.52,.16, 0,0,0]);
const G={sin:[-7.5,.35,.6],van:[0,-3.2,.3],nave:[-1.45,.1,.6],local:[2.55,-.35,.5],casa:[8.1,-.45,.7],edif:[6.7,4.85,1.2],cert:[CX+CA/2,CY+CB/2,1.4],acc:[4.4,-.95,.3]},GI={nave:1,local:2,sin:3,van:4,casa:5,edif:6,cert:8,acc:10},KS=Object.keys(G),NB={nave:'Ver naves',local:'Ver licencias',sin:'Ver peritaciones',van:'Ver vehículos',casa:'Ver tasaciones',edif:'Ver tasaciones',cert:'Ver certificados',acc:'Ver peritaciones'};
/* cada edificio pulsable: escala con muelle, y onda en el suelo */
const est={},gs=new Float32Array(48);for(let i=0;i<12;i++)gs[i*4+2]=1;for(const [k,hx,hy] of [['sin',1.95,1.2],['van',.75,.38],['nave',2.2,1.35],['local',1.25,.9],['casa',1.35,1],['edif',1.5,.9],['cert',1.05,.9],['acc',.62,1.35]]){const m=new Malla(),P=redo(-hx,hx,-hy,hy,Math.min(.3,hy*.6),.012);m.poli(P,4,2.2,0,7);est[k]={e:1,v:0,z:0,b:0,u:-1,m:sube(m)};if(k!=='van'&&k!=='acc'){gs[GI[k]*4]=G[k][0];gs[GI[k]*4+1]=G[k][1]}}
const Zn=[['nave',-3.6,.7,-1.1,1.3,1.5],['local',1.35,3.75,-1.25,.4,1],['sin',-9.4,-5.6,-1.8,1.5,1.4],['casa',6.9,9.3,-1.35,.35,1.75],['van',0,0,0,0,0],['edif',5.3,8.1,4.1,5.6,2.6],['cert',CX,CX+CA,CY,CY+CB,3.5],['acc',3.85,4.95,-2.2,.3,.5]],zs=[...document.querySelectorAll('.zn')];let foco=null,pa0=[0,0],mov=false;
zs.forEach((a,i)=>{a.onfocus=()=>{if(a.matches(':focus-visible'))foco=Zn[i][0]};a.onblur=()=>foco=null;a.addEventListener('click',e=>{if(mov){e.preventDefault();return}if(a.dataset.t==='c')return;if(a.dataset.t==='n'){e.preventDefault();viaje()}else elige(+a.dataset.t)})});
const viaje=()=>{const y0=scrollY,y1=secI.parentElement.getBoundingClientRect().bottom-innerHeight*.88+y0,t0=performance.now(),d=2300;let para=false;const fin=()=>{para=true};for(const e of ['wheel','touchstart','keydown'])addEventListener(e,fin,{once:true,passive:true});$('nave').dispatchEvent(new Event('entrar'));if(RM){scrollTo({top:y1,behavior:'instant'});return}const p=()=>{if(para)return;const u=Math.min(1,(performance.now()-t0)/d),k=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;scrollTo({top:y0+(y1-y0)*k,behavior:'instant'});if(u<1)requestAnimationFrame(p)};p()};
let W,H,D,t0=0,T=RM?30:0,vis=false,raf=0,ult=0,ar=null,gi=0,giD=0,mx=0,my=0,px=0,py=0;const f5=Array(12).fill(1),tg=[0,0,.7];const secI=$('inicio');let RC=1;const pieI=document.querySelector('.ini .pie');let cer=0,auto=null,vt=0,bot='';const bv=$('botser');bv.addEventListener('click',e=>{const k=foco||auto;if(k==='nave'){e.preventDefault();viaje()}else if(k==='cert'){e.preventDefault();zs[6].click()}else if(k){bv.hash='#explora';elige({local:0,sin:1,van:2,casa:3,edif:3,acc:1}[k])}else bv.hash='#servicios'});
const med=()=>{const r=cv.getBoundingClientRect();D=Math.min(devicePixelRatio||1,res.cal);W=r.width;H=r.height;RC=Math.max(1,secI.parentElement.offsetHeight-H);cv.width=W*D;cv.height=H*D;pinta(0)};
const n3=a=>{const l=Math.hypot(...a);return a.map(v=>v/l)},cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dt3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const sigue=seguidor(),ya=new Map();let cruza=false;const pon=(e,p,v)=>{let m=ya.get(e);if(!m)ya.set(e,m={});if(m[p]!==v){m[p]=v;e.style[p]=v}},ponc=(e,v)=>{if(ya.get(e)!==v){ya.set(e,v);e.style.cssText=v}};
function pinta(dt){if(!W)return;const k=Math.min(1,dt*3.2),asp=W/H,it=1-Math.pow(1-Math.min(1,T/5),3),sr=Math.min(1,Math.max(0,scrollY/RC)),sc=sigue(sr,dt),ss=sc*sc*(3-2*sc);cruza=sr>.01&&sr<1;pon(pieI,'opacity',Math.max(0,1-sc*2.4).toFixed(3));pon(pieI,'visibility',sc>.42?'hidden':'visible');pon(secI,'opacity',Math.max(0,1-Math.max(0,(sc-.78)/.12)).toFixed(3));pon(secI,'visibility',sc>=.9?'hidden':'');if(sc>=1)return;
 const ln=15,van=[((vt*.75+ln*.62)%(2*ln))-ln,-3.24,0,0],c1=[ln-((T*.95+13)%(2*ln)),-2.76,0,Math.PI],c2=[((T*.8+19)%(2*ln))-ln,3.02,0,0];if(asp<1&&!RM&&T>7){const o=['nave','acc','cert','van','casa','edif','local','sin'];auto=o[Math.floor((T-7)/4.5)%8]}else auto=null;const fo=sc>.06?'nave':foco||auto;if(fo!=='van')vt+=dt;G.van[0]=van[0];G.van[1]=van[1];Zn[4]=['van',van[0]-.75,van[0]+.8,van[1]-.35,van[1]+.35,.85];
 KS.forEach((q,i)=>{const o=est[q],ph=(((T-4.2-i*.75)%7)+7)%7,on=q===fo;o.b=!fo&&T>4.2+i*.75&&ph<1.7?Math.sin(Math.PI*ph/1.7)**2:0;o.u=!fo&&T>4.2+i*.75&&ph<2.1?ph/2.1:-1;const me=on?(q==='van'?1.55:q==='edif'||q==='cert'?1.16:q==='acc'?1.45:1.28):1+.07*o.b,mz=on?.16:.14*o.b;if(!dt||RM){o.e=me;o.z=mz}else{o.v+=((me-o.e)*52-o.v*12.5)*dt;o.e+=o.v*dt;o.z+=(mz-o.z)*Math.min(1,dt*6)}const g=GI[q]*4;gs[g+2]=o.e;gs[g+3]=o.z});
 const tb=fo?NB[fo]:'Ver servicios';if(tb!==bot){bot=tb;bv.textContent=tb}
 const o=fo&&G[fo],des=o?asp<1?[o[0],o[1],.6]:[o[0]*.3,o[1]*.3,.72]:[asp<1?-.4:.1,.1,.75];for(let i=0;i<3;i++)tg[i]+=(des[i]-tg[i])*(dt?k:1);cer+=((o?1:0)-cer)*k;px+=(mx-px)*k;py+=(my-py)*k;gi+=(giD-gi)*Math.min(1,dt*8);
 for(let i=0;i<12;i++){const q=KS.find(n=>GI[n]===i),d=fo?(i===GI[fo]?1.35:i?.55:.46):q?1.02+.55*est[q].b:.8;f5[i]+=(d-f5[i])*k}f5[9]=f5[8];gs[38]=gs[34];
 const base=asp<1?22:Math.max(19.5,34.5/Math.max(asp,1.2)),tk=Math.min(1,ss*1.5),tv=[tg[0]+(-1.45-tg[0])*tk,tg[1]+(.1-tg[1])*tk,tg[2]+(.62-tg[2])*tk],R=(base*(.42+.58*it))*(1-(asp<1?.12:.1)*cer)*(1-ss)+1.3*ss,el=(.12+.235*it)-ss*.27-py*.05*(1-ss),az=-1.2-.75*(1-it)+(RM?0:Math.sin(T*.11)*.16)-px*.1*(1-ss)+gi*(1-ss)+ss*1.1;
 const C=[tv[0]+R*Math.cos(el)*Math.cos(az),tv[1]+R*Math.cos(el)*Math.sin(az),tv[2]+R*Math.sin(el)],F=n3([tv[0]-C[0],tv[1]-C[1],tv[2]-C[2]]),q0=(paso.p=[12+3.47*(C[0]-1.14),3.47*(C[1]-.1),2.3*(C[2]-.16)],paso.y=Math.atan2(F[1],F[0]),paso.e=Math.asin(F[2])),Rr=n3(cr(F,[0,0,1])),U=cr(Rr,F),fy=1/Math.tan(.3),fx=fy/asp,oy=(asp<1?.2:.03)*(1-ss),n=.3,f=90,A=(f+n)/(f-n),B=-2*f*n/(f-n);
 if(sc>=.9)return; /* ya no se ve: solo sigue moviendo la cámara que hereda el interior */
 const e=[-dt3(Rr,C),-dt3(U,C),-dt3(F,C)],V=new Float32Array(16);for(let i=0;i<3;i++){V[i*4]=fx*Rr[i];V[i*4+1]=fy*U[i]+oy*F[i];V[i*4+2]=A*F[i];V[i*4+3]=F[i]}V[12]=fx*e[0];V[13]=fy*e[1]+oy*e[2];V[14]=A*e[2]+B;V[15]=e[2];
 gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
 gl.disable(gl.BLEND);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1,1);gl.useProgram(PC);gl.uniformMatrix4fv(UC.V,false,V);gl.uniform1f(UC.T,T);gl.bindVertexArray(vK);gl.drawArrays(gl.TRIANGLES,0,caras.length/5);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);gl.useProgram(PL);gl.uniformMatrix4fv(UL.V,false,V);gl.uniform1f(UL.T,T);gl.uniform1f(UL.K,D);gl.uniform2f(UL.R,cv.width,cv.height);gl.uniform1fv(UL.F,f5);gl.uniform3fv(UL.Q,PAL);
 const dib=(v,m)=>{gl.bindVertexArray(v[0]);gl.uniform4f(UL.M,...m);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,v[1])};gl.uniform4fv(UL.G,gs);dib(vE,[0,0,0,0]);
 {const f=[...f5];for(const q of KS){const o=est[q],on=q===fo,M=q==='van'?van:[G[q][0],G[q][1],0,0],ond=on?[[(T*.55)%1,1.25,.6],[0,1.2,0]]:o.u>=0?[[o.u,1,.5]]:[];for(const [u,b,a] of ond){gs[30]=b+a*u;f[7]=a?(1-u)*1.1:1;gl.uniform4fv(UL.G,gs);gl.uniform1fv(UL.F,f);dib(o.m,M)}}gs[30]=1;gl.uniform4fv(UL.G,gs);gl.uniform1fv(UL.F,f5)}dib(vJ,[gr[0],gr[1],gh,Math.PI+.5+Math.sin(T*.16)*.7]);
 /* ventiladores, barrido de medición y accidente */
 {const e=gs[34],[gx,gy]=G.cert;for(const [x,d] of [[CX+.96,1],[CX+1.42,-1]])dib(vAsp,[gx+(x-gx)*e,gy+(CY+.61-gy)*e,(CH+.52)*e+gs[35],T*5*d]);dib(vBar,[0,0,1.26-1.24*Math.cos(T*.9),0]);
 const u=(((T-5)%10)+10)%10,t=u<7.9?u:FIN*(1-Math.min(1,(u-7.9)/1.8)),q=gs[42],[ax,ay]=G.acc,en=p=>[ax+p[0]*q,ay+p[1]*q,0,p[2]],roto=t>=CHO,f=[...f5],F11=(m,z,b)=>{gs[46]=z;f[11]=b*f5[10];gl.uniform4fv(UL.G,gs);gl.uniform1fv(UL.F,f);dib(m,[ax,ay,0,0])};
 dib(roto?vAr:vA,en(poseA(t)));dib(roto?vBr:vB,en(poseB(t)));
 const h=Math.min(1,Math.max(0,(u-FIN)/.5))*(1-Math.min(1,Math.max(0,(u-9.2)/.7)));if(h>0)F11(vHue,q,h);const c=u-CHO;if(c>0&&c<.75)F11(vImp,q*(.25+.75*suave(c/.5)),1.7*(1-c/.75));for(const o of [0,.9,1.8]){const w=(u-FIN-.3-o)/1.5;if(w>0&&w<1)F11(vAni,q*(.2+1.5*w),1-w)}
 gs[46]=1;gl.uniform4fv(UL.G,gs);gl.uniform1fv(UL.F,f5)}
 dib(vF,van);dib(vC,c1);dib(vC,c2);
 zs.forEach((e,j)=>{const z=Zn[j];let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const x of [z[1],z[2]])for(const y of [z[3],z[4]])for(const h of [0,z[5]]){const w=V[3]*x+V[7]*y+V[11]*h+V[15],a=((V[0]*x+V[4]*y+V[8]*h+V[12])/w*.5+.5)*W,b=(.5-(V[1]*x+V[5]*y+V[9]*h+V[13])/w*.5)*H;x0=Math.min(x0,a);x1=Math.max(x1,a);y0=Math.min(y0,b);y1=Math.max(y1,b)}ponc(e,(z[0]==='van'?'z-index:3;':'')+(sc<.06&&T>3?`transform:translate(${x0.toFixed(1)}px,${y0.toFixed(1)}px);width:${(x1-x0).toFixed(1)}px;height:${(y1-y0).toFixed(1)}px`:'visibility:hidden'))})}
function bucle(t){raf=0;const dt=Math.min(.05,(t-ult)/1000||0);ult=t;if(!RM)T+=dt;ritmo(dt,med,cruza);pinta(dt||.016);if(vis&&!RM)raf=requestAnimationFrame(bucle)}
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
