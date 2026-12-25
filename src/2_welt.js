'use strict';
// ===== Welt: Raster, Kollision, Gelände, Parallaxe, Blut, Licht =====
const H=52; // Zeilen
const THEME={stadt:{st:['#5b4a4c','#4a3b40','#3a2e36','#2b222c'],cap:'#8d7468',cap2:'#6b5652',dk:'#140e16',amb:'#b8a5a8',mist:[190,90,60],back:'#2c2029'},
 dom:{st:['#4b5759','#3c474b','#2f393f','#222a31'],cap:'#7f918c',cap2:'#5a6a69',dk:'#0c1115',amb:'#93a5ac',mist:[80,130,120],back:'#1e272d'},
 nest:{st:['#4d3750','#3d2b43','#2f2137','#21172a'],cap:'#b98ac4',cap2:'#74408a',dk:'#0e0814',amb:'#9a86b4',mist:[120,60,140],back:'#241730'}};
let W=0,grid,bw,chunks={},decals={};
const tile=(c,r)=>c<0||c>=W?1:r<0?0:r>=H?0:grid[r*W+c];
const setT=(c,r,v)=>{if(c>=0&&c<W&&r>=0&&r<H)grid[r*W+c]=v};
// 0 leer, 1 Stein, 2 Steg (einseitig), 5 Brücke (einseitig), 6 unsichtbar fest
const isSolid=v=>v===1||v===6;
function boxHit(x,y,w,h,e){const x0=Math.floor((x-w/2)/T),x1=Math.floor((x+w/2-.01)/T),y0=Math.floor((y-h)/T),y1=Math.floor((y-.01)/T);for(let r=y0;r<=y1;r++)for(let c=x0;c<=x1;c++)if(isSolid(tile(c,r)))return true;
 for(const s of G.solids)if(s!==e&&Math.abs(x-s.x)<(w+s.w)/2-.01&&y>s.y-s.h+.01&&y-h<s.y-.01)return s;return false}
function floorAt(x,y,w,y2){ // oberste einseitige Fläche zwischen y und y2
 let best=null;const c0=Math.floor((x-w/2)/T),c1=Math.floor((x+w/2-.01)/T);for(let r=Math.ceil((y-.01)/T);r*T<=y2;r++){for(let c=c0;c<=c1;c++){const v=tile(c,r);if(v===2||v===5){best=r*T;break}}if(best!==null)break}
 for(const l of G.lifts)if(Math.abs(x-l.x)<(w+l.w)/2&&l.y>=y-3&&l.y<=y2&&(best===null||l.y<best))best=l.y;return best}
function move(e,dx,dy,step=16){e.wall=0;let n=Math.ceil(Math.abs(dx)/6)||0,s=n?dx/n:0;for(let i=0;i<n;i++){const nx=e.x+s;if(!boxHit(nx,e.y,e.w,e.h,e)){e.x=nx;continue}let up=0;if(e.ground&&step)for(let u=2;u<=step;u+=2)if(!boxHit(nx,e.y-u,e.w,e.h,e)){up=u;break}if(up){e.y-=up;e.vis=(e.vis||0)+up;e.x=nx}else{e.wall=sgn(dx);break}}
 const was=e.ground;e.ground=false;if(dy>=0){n=Math.max(1,Math.ceil(dy/6));s=dy/n;for(let i=0;i<n;i++){const ny=e.y+s;if(!e.drop){const f=floorAt(e.x,e.y-.5,e.w,ny+.01);if(f!==null&&f>=e.y-.6){e.y=f;e.ground=true;e.vy=0;return}}if(boxHit(e.x,ny,e.w,e.h,e)){e.y=Math.round(e.y);while(boxHit(e.x,e.y,e.w,e.h,e))e.y-=1;for(let k=0;k<8&&!boxHit(e.x,e.y+1,e.w,e.h,e);k++)e.y+=1;e.ground=true;e.vy=0;return}e.y=ny}
  if(was&&step&&!e.drop&&dy<4)for(let u=1;u<=step+1;u++){const f=floorAt(e.x,e.y-.5,e.w,e.y+u);if(f!==null||boxHit(e.x,e.y+u,e.w,e.h,e)){const ny=f!==null?f:e.y+u-1;e.vis=(e.vis||0)-(ny-e.y);e.y=ny;e.ground=true;e.vy=0;return}}}
 else{n=Math.ceil(-dy/6);s=dy/n;for(let i=0;i<n;i++){if(boxHit(e.x,e.y+s,e.w,e.h,e)){e.vy=0;break}e.y+=s}}}
function los(x0,y0,x1,y1){const d=hyp(x1-x0,y1-y0),n=Math.ceil(d/10);for(let i=1;i<n;i++){if(isSolid(tile(Math.floor(lerp(x0,x1,i/n)/T),Math.floor(lerp(y0,y1,i/n)/T))))return false}return true}
function groundBelow(x,y,max=30){let c=Math.floor(x/T);for(let r=Math.floor(y/T);r<Math.min(H,y/T+max);r++){const v=tile(c,r);if((isSolid(v)||v===2||v===5)&&!isSolid(tile(c,r-1)))return r*T}return null}
const themeAt=x=>{let t=G.level.chapters[0];for(const c of G.level.chapters)if(x>=c.x)t=c;return t.th};
// --- Gelände in Streifen vorzeichnen ---
const CW=16;
function chunk(i){if(chunks[i])return chunks[i];const[c,g]=mk(CW*T,H*T),x0=i*CW;
 for(let r=0;r<H;r++)for(let k=0;k<CW;k++){const cx=x0+k,v=tile(cx,r),th=THEME[themeAt(cx*T+8)],px=k*T,py=r*T;if(cx>=W)continue;
  if(v!==1){const b=bw[r*W+cx];if(b){g.fillStyle=th.back;g.fillRect(px,py,T,T);for(let q=0;q<2;q++){g.fillStyle=hash(cx+q*9,r*3+q)<.5?'rgba(255,255,255,.025)':'rgba(0,0,0,.14)';g.fillRect(px+(r+q&1?0:8),py+q*8,8,7)}g.fillStyle='rgba(0,0,0,.3)';g.fillRect(px,py+7,T,1);g.fillRect(px,py+15,T,1);
    const m=cx%9;if(m===0){g.fillStyle='rgba(0,0,0,.35)';g.fillRect(px+3,py,10,T);g.fillStyle='rgba(255,255,255,.09)';g.fillRect(px+4,py,2,T);g.fillRect(px+8,py,1,T)}}}
  if(v===2){const e0=tile(cx-1,r)!==2,e1=tile(cx+1,r)!==2;g.fillStyle=th.dk;g.fillRect(px,py,T,8);g.fillStyle=th.cap;g.fillRect(px,py,T,2);g.fillStyle=th.cap2;g.fillRect(px,py+2,T,3);g.fillStyle=th.dk;for(let q=2;q<T;q+=5)g.fillRect(px+q,py+3,2,2);if((cx&1)===0){g.fillStyle=th.st[2];g.fillRect(px+6,py+7,3,5)}if(e0||e1){g.fillStyle=th.cap2;g.fillRect(e0?px:px+12,py+5,4,5)}}
  if(v!==1)continue;let d=9;for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)if(tile(cx+a,r+b)!==1&&r+b<H)d=Math.min(d,Math.max(Math.abs(a),Math.abs(b)));const lv=Math.min(3,Math.max(0,d-1));
  for(let q=0;q<2;q++){const off=(r*2+q)&1?0:8;for(let s=-1;s<2;s++){const bx=px+s*16+off,n=hash(cx*2+s*2+(off?1:0),r*2+q);const a=Math.max(px,bx),b=Math.min(px+T,bx+16);if(b<=a)continue;g.fillStyle=th.st[clamp(lv+(n<.25?1:0),0,3)];g.fillRect(a,py+q*8,b-a,8);if(n>.8&&lv<2){g.fillStyle='rgba(255,235,220,.06)';g.fillRect(a,py+q*8,b-a,7)}g.fillStyle=th.dk;g.globalAlpha=lv>2?.35:.6;if(bx>=px&&bx<px+T)g.fillRect(bx,py+q*8,1,8);g.fillRect(a,py+q*8+7,b-a,1);g.globalAlpha=1;g.fillStyle='rgba(255,255,255,.07)';if(lv<2)g.fillRect(a+1,py+q*8,b-a-1,1)}}
  if(lv<2)for(let q=0;q<3;q++){const n=hash(cx*7+q,r*5+q);if(n<.4){g.fillStyle=th.dk;g.globalAlpha=.4;g.fillRect(px+(n*97%14|0),py+(n*61%14|0),2,1);g.globalAlpha=1}}
  if(lv===2&&hash(cx,r)>.93){g.fillStyle=th.dk;g.fillRect(px+3,py+3,10,10);g.fillStyle=th.st[1];g.fillRect(px+5,py+5,6,4);g.fillRect(px+6,py+9,4,2);g.fillStyle=th.dk;g.fillRect(px+6,py+6,1,2);g.fillRect(px+9,py+6,1,2)}
  const up=tile(cx,r-1)!==1&&tile(cx,r-1)!==6||r===0,l=tile(cx-1,r)!==1,ri=tile(cx+1,r)!==1,dn=tile(cx,r+1)!==1&&r<H-1,ns=themeAt(cx*T+8)==='nest';
  if(l){g.fillStyle=th.cap2;g.fillRect(px,py,2,T);g.fillStyle=th.dk;g.fillRect(px+2,py,1,T)}if(ri){g.fillStyle=th.dk;g.fillRect(px+T-2,py,2,T)}if(dn){g.fillStyle=th.dk;g.fillRect(px,py+T-3,T,3)}
  if(up){g.fillStyle=th.cap;g.fillRect(px,py,T,3);g.fillStyle=th.cap2;g.fillRect(px,py+3,T,3);g.fillStyle=th.dk;g.fillRect(px,py+6,T,1);if(hash(cx,3)<.5)g.fillRect(px+(hash(cx,4)*14|0),py+1,1,4);
   if(ns){for(let q=0;q<T;q+=2){const h=2+hash(cx*8+q,r)*7;g.fillStyle=q%4?'#8a4a9e':'#5e2f7a';g.fillRect(px+q,py+3,2,h)}if(hash(cx,9)<.22){g.fillStyle='#ffb443';g.fillRect(px+5,py+7,2,2)}}
   else for(let q=0;q<4;q++){const n=hash(cx*5+q,r+77);if(n<.45){const w=1+n*8|0;g.fillStyle=th.st[1];g.fillRect(px+(n*41%12|0),py-2,w,2);g.fillStyle=th.cap2;g.fillRect(px+(n*41%12|0),py-2,w,1)}}}}
 return chunks[i]=c}
const dirty=(c0,c1)=>{for(let i=Math.floor((c0-3)/CW);i<=Math.floor((c1+3)/CW);i++)delete chunks[i]};
// --- Parallaxe: Himmel, drei Tiefenebenen, dunkler Vordergrund ---
function parallax(g,cx,cy,th,a){if(a<=0)return;g.globalAlpha=a;const vy=clamp((cy-(H*T-VH)*.5)*.1,-24,24);g.drawImage(IMG['bg_'+th+'_sky'],0,0);const m=THEME[th].mist;
 [[.1,26,.25],[.24,16,.6],[.46,8,1]].forEach(([f,o,v],i)=>{const im=IMG['bg_'+th+'_'+i],x=-((cx*f)%960+960)%960;const y=Math.round(o-vy*v);g.drawImage(im,Math.round(x),y);if(x<VW-960)g.drawImage(im,Math.round(x)+960,y);
  const gr=g.createLinearGradient(0,60,0,VH);gr.addColorStop(0,`rgba(${m},0)`);gr.addColorStop(1,`rgba(${m},${[.42,.26,.1][i]})`);g.fillStyle=gr;g.fillRect(0,0,VW,VH);
  // treibende Rauchschwaden
  g.fillStyle=`rgba(${m},.05)`;for(let k=0;k<4;k++){const w=150+k*40,sx=((k*211+G.t*(6+i*7)-cx*f)%(VW+w*2)+VW+w*2)%(VW+w*2)-w;for(let q=0;q<5;q++)g.fillRect(Math.round(sx+q*13),150+i*24+k*9-q*4,w-q*26,5)}});g.globalAlpha=1}
function front(g,cx,cy,th,a){if(a<=0)return;const im=IMG['bg_'+th+'_v'],x=-((cx*1.45)%1400+1400)%1400;g.globalAlpha=a*.94;const y=74;for(const o of[0,1400])if(x+o<VW&&x+o>-960)g.drawImage(im,0,60,960,210,Math.round(x+o),y+60,960,210);g.globalAlpha=1}
// --- Blut bleibt als Abdruck am Gelände haften ---
function decal(x,y,col,w=1,h=1){const i=Math.floor(x/(CW*T));if(i<0)return;let d=decals[i];if(!d){d=decals[i]=mk(CW*T,H*T)}d[1].fillStyle=col;d[1].fillRect(Math.round(x-i*CW*T),Math.round(y),w,h)}
// --- Licht ---
const[lc,lg]=mk(VW,VH);const lightTex={};
function lightImg(col){if(!lightTex[col]){const[c,g]=mk(128,128);for(let i=8;i>0;i--){g.globalAlpha=.16;g.fillStyle=col;g.beginPath();g.arc(64,64,64*i/8,0,7);g.fill()}lightTex[col]=c}return lightTex[col]}
let lights=[],taktLicht=[],imTakt=false;const light=(x,y,r,col,a=1)=>(imTakt?taktLicht:lights).push([x,y,r,col,a]); // Lichter aus dem Spieltakt bleiben bis zum nächsten Takt stehen
function applyLight(g,cx,cy,amb){lg.globalCompositeOperation='source-over';lg.globalAlpha=1;lg.fillStyle=amb;lg.fillRect(0,0,VW,VH);lights=lights.concat(taktLicht);lg.globalCompositeOperation='lighter';for(const[x,y,r,c,a]of lights){const sx=x-cx,sy=y-cy;if(sx<-r||sy<-r||sx>VW+r||sy>VH+r)continue;lg.globalAlpha=clamp(a,0,1);lg.drawImage(lightImg(c),sx-r,sy-r,r*2,r*2)}g.globalCompositeOperation='multiply';g.drawImage(lc,0,0);g.globalCompositeOperation='source-over';
 g.globalCompositeOperation='lighter';for(const[x,y,r,c,a]of lights){const sx=x-cx,sy=y-cy;if(sx<-r||sy<-r||sx>VW+r||sy>VH+r)continue;g.globalAlpha=clamp(a,0,1)*.16;g.drawImage(lightImg(c),sx-r*.7,sy-r*.7,r*1.4,r*1.4)}g.globalAlpha=1;g.globalCompositeOperation='source-over';lights=[]}
// --- Partikel und Körperteile ---
const BLUT={rot:['#c01822','#8e0f1a','#5e0a14'],pink:['#ffb443','#b28035','#70501f']};
function part(o){if(G.parts.length>1400)G.parts.shift();G.parts.push(Object.assign({x:0,y:0,vx:0,vy:0,g:500,l:1,m:1,s:1,c:'#fff',k:''},o))}
function blood(x,y,n,b,dir=0,f=1){for(let i=0;i<n;i++){const a=rnd(-Math.PI,0),s=rnd(20,190)*f;part({x,y,vx:Math.cos(a)*s+dir*rnd(20,170)*f,vy:Math.sin(a)*s,l:rnd(.5,1.3),s:Math.random()<.3?2:1,c:pick(BLUT[b]),k:'blut'})}}
function sparks(x,y,n,c='#ffcf6a',f=1){for(let i=0;i<n;i++){const a=rnd(7),s=rnd(30,190)*f;part({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-30,l:rnd(.12,.45),c,k:'funke',g:300})}}
function smoke(x,y,n,c='#4a4048',r=1){for(let i=0;i<n;i++)part({x:x+rnd(-6,6)*r,y:y+rnd(-6,6)*r,vx:rnd(-26,26)*r,vy:rnd(-50,-8),g:-20,l:rnd(.4,1.1),s:rnd(3,7)*r,c,k:'rauch'})}
function gib(e,mode,dir,pow=1){ // zerlegt das aktuelle Sprite-Bild in Stücke
 const m=SPR[e.spr],f=e.frame||0,sx=(f%m.cols)*m.w,sy=(f/m.cols|0)*m.h,cut=(poly,vx,vy,vr)=>{const[c,g]=mk(m.w,m.h);g.beginPath();poly.forEach((p,i)=>i?g.lineTo(p[0]*m.w,p[1]*m.h):g.moveTo(p[0]*m.w,p[1]*m.h));g.closePath();g.clip();if(e.face<0){g.translate(m.w,0);g.scale(-1,1)}g.drawImage(IMG[e.spr],sx,sy,m.w,m.h,0,0,m.w,m.h);
  let ax=0,ay=0;poly.forEach(p=>{ax+=p[0];ay+=p[1]});ax=ax/poly.length*m.w;ay=ay/poly.length*m.h;const top=e.y-(m.h-m.foot);G.gibs.push({c,ax,ay,x:e.x-m.w/2+ax,y:top+ay,vx,vy,r:0,vr,l:rnd(6,10),b:e.blood,dr:.6})};
 const mid=1-(m.foot+e.h*.55)/m.h,top=1-(m.foot+e.h)/m.h-.12;
 if(mode==='h'){cut([[0,0],[1,0],[1,mid-.03],[0,mid+.03]],dir*rnd(60,120)*pow,-rnd(170,240),dir*rnd(3,7));cut([[0,mid+.03],[1,mid-.03],[1,1],[0,1]],dir*rnd(5,30),-40,0);sprudel(1.1)}
 else if(mode==='d'){cut([[0,0],[1,0],[1,mid-.18],[0,mid+.2]],-dir*rnd(10,50),-rnd(130,190),-dir*rnd(2,5));cut([[0,mid+.2],[1,mid-.18],[1,1],[0,1]],dir*rnd(40,80),-60,dir*rnd(1,3));sprudel(1.1)}
 else if(mode==='v'){for(const q of[-1,1]){cut(q<0?[[0,0],[.52,0],[.48,1],[0,1]]:[[.52,0],[1,0],[1,1],[.48,1]],q*rnd(45,90)+dir*20,-rnd(150,240),q*rnd(1.5,3.5));sprudel(1)}}
 else if(mode==='k'){const n=1-(m.foot+e.h*.74)/m.h;cut([[0,0],[1,0],[1,n],[0,n]],dir*rnd(50,120),-rnd(280,360),dir*rnd(8,13));sprudel(.6);cut([[0,n],[1,n],[1,1],[0,1]],dir*rnd(10,30),-30,-dir*rnd(.6,1.3));sprudel(2.4)}
 else if(mode==='b'){const n=1-(m.foot+e.h*.3)/m.h;cut([[0,0],[1,0],[1,n],[0,n]],-dir*rnd(20,50),-rnd(90,140),-dir*rnd(3,5));sprudel(1.6);cut([[0,n],[1,n],[1,1],[0,1]],dir*rnd(70,130),-rnd(60,120),dir*rnd(4,8));sprudel(1.2)}
 else if(mode==='m'||mode==='p'){const X=3,Y=4,t0=Math.max(0,top),fl=mode==='p';for(let i=0;i<X;i++)for(let j=0;j<Y;j++){const x0=.2+.6*i/X,x1=.2+.6*(i+1)/X,y0=t0+(1-t0)*j/Y,y1=t0+(1-t0)*(j+1)/Y,k=rnd(-.03,.03);cut([[x0+k,y0],[x1+k,y0],[x1-k,y1],[x0-k,y1]],((i-1)*rnd(60,150)+rnd(-60,60)+dir*30)*pow*(fl?1.5:1),-rnd(fl?30:110,fl?130:330)*pow,rnd(-13,13));if(j===1)sprudel(.7)}}
 else{const xs=[.2,.5,.8],ys=[Math.max(0,top),mid-.06,1-(m.foot+e.h*.28)/m.h,1];for(let i=0;i<2;i++)for(let j=0;j<3;j++){const j1=rnd(-.05,.05);cut([[i?xs[1]+j1:0,j?ys[j]:0],[i?1:xs[1]+j1,j?ys[j]:0],[i?1:xs[1]-j1,ys[j+1]],[i?xs[1]-j1:0,ys[j+1]]],(dir*60+(i?1:-1)*rnd(30,130))*pow,-rnd(90,290)*pow,rnd(-11,11))}}
 while(G.gibs.length>110)G.gibs.shift()}
function sprudel(f){G.gibs[G.gibs.length-1].f=f} // Stück blutet noch eine Weile nach
function updParts(dt){const P=G.parts;for(let i=P.length-1;i>=0;i--){const p=P[i];p.l-=dt;if(p.l<=0){P[i]=P[P.length-1];P.pop();continue}p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.k==='blut'){const c=Math.floor(p.x/T),r=Math.floor(p.y/T),v=tile(c,r);if(v===1||v===2){const top=r*T;if(p.vy>0&&!isSolid(tile(c,r-1))){for(let q=0,n=1+rnd(3);q<n;q++)decal(p.x+rnd(-3,3),top+rnd(0,2),p.c,rnd(1,4)|0,1);if(Math.random()<.35)decal(p.x,top,p.c,1,rnd(2,9)|0)}else decal(p.x,p.y,p.c,2,rnd(1,6)|0);p.l=0}}else if(p.k==='huelse'&&p.vy>0&&isSolid(tile(Math.floor(p.x/T),Math.floor(p.y/T)))){p.vy*=-.4;p.vx*=.5;p.y-=2}}
 for(let i=G.gibs.length-1;i>=0;i--){const b=G.gibs[i];b.l-=dt;if(b.l<=0){G.gibs.splice(i,1);continue}if(b.f>0){b.f-=dt;if(Math.random()<.75){const q=Math.min(1,b.f+.25)*(.6+.4*Math.sin(G.t*22));part({x:b.x+rnd(-2,2),y:b.y-3,vx:rnd(-32,32)+b.vx*.3,vy:-rnd(70,220)*q,l:1.2,s:Math.random()<.4?2:1,c:pick(BLUT[b.b]),k:'blut'})}}b.vy+=620*dt;b.x+=b.vx*dt;const hx=isSolid(tile(Math.floor(b.x/T),Math.floor(b.y/T)));if(hx){b.x-=b.vx*dt;b.vx*=-.4}b.y+=b.vy*dt;const r=Math.floor((b.y+5)/T),v=tile(Math.floor(b.x/T),r);if((isSolid(v)||(v===2||v===5)&&b.vy>0)&&b.y+5-r*T<14){if(b.vy>70){b.vy*=-.32;b.vr*=.5;for(let q=0;q<5;q++)decal(b.x+rnd(-7,7),r*T+rnd(0,2),pick(BLUT[b.b]),rnd(1,4)|0,1)}else{b.vy=0;b.vx*=.8;b.vr*=.7}b.y=r*T-5}else if((b.dr-=dt)<0&&hyp(b.vx,b.vy)>50){b.dr=.05;part({x:b.x,y:b.y,vx:b.vx*.2,vy:b.vy*.2,l:.8,c:pick(BLUT[b.b]),k:'blut'})}b.r+=b.vr*dt}}
function drawParts(g,cx,cy){for(const b of G.gibs){const x=b.x-cx,y=b.y-cy;if(x<-60||x>VW+60)continue;g.save();g.globalAlpha=Math.min(1,b.l);g.translate(Math.round(x),Math.round(y));g.rotate(Math.round(b.r*5)/5);g.drawImage(b.c,-Math.round(b.ax),-Math.round(b.ay));g.restore()}
 for(const p of G.parts){const x=p.x-cx,y=p.y-cy;if(x<-9||y<-9||x>VW+9||y>VH+9)continue;g.fillStyle=p.c;if(p.k==='rauch'){g.globalAlpha=Math.min(.5,p.l*.6);const s=Math.round(p.s*(1.6-p.l*.5));g.fillRect(Math.round(x-s/2),Math.round(y-s/2),s,s)}else{g.globalAlpha=1;g.fillRect(Math.round(x),Math.round(y),p.s,p.s)}}g.globalAlpha=1}
