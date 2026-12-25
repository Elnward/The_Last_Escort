'use strict';
// ===== Zweite Schwarmwelle: Welpe, Stachler, Sichler, Symbiont und der Belagerer =====
// Jede Funktion liefert die gewünschte Laufrichtung zurück; Bewegung und Sprünge macht updFoe.
const SCHWARM={
 // Welpe: schwach, aber im Rudel; kurze Hüpfer mit Biss
 welpe(e,dt,{t,ad,dy,dir,go}){if(e.st==='lauf'){e.face=dir;if(ad<60&&Math.abs(dy)<50&&e.ground&&e.cd<=0)go('duck');return dir}
  if(e.st==='duck'){e.vx*=.7;if(e.tm>.17){go('sprung');e.vx=e.face*185;e.vy=-135;e.ground=false;e.did=0;if(Math.random()<.4)SND.play('kreisch',.5)}}
  else{if(!e.did&&ad<19&&Math.abs(dy)<30){e.did=1;hitT(t,6,e.face,30);SND.play('fleisch',.6);e.vx*=.2}if(e.ground&&e.tm>.12){go('lauf');e.cd=rnd(.5,1.1)}}},
 // Stachler: hält Abstand und schießt Doppelsalven
 stachler(e,dt,{t,ad,dy,dir,go}){if(e.st==='lauf'){e.face=dir;const see=los(e.x,e.y-20,t.x,t.y-20);if(ad<240&&Math.abs(dy)<150&&see&&e.cd<=0&&e.ground)go('ziel');return ad>185||!see&&ad>50?dir:ad<95&&Math.abs(dy)<60?-dir:0}
  if(e.st==='ziel'){e.face=dir;if(e.tm>.34){go('feuer');e.n=3;e.tm=1}}
  else{if(e.n>0&&e.tm>.13){e.n--;e.tm=0;const mx=e.x+e.face*24,my=e.y-23,a=Math.atan2(t.y-(t.typ==='p'?24:18)-my,t.x-mx)+rnd(-.06,.06);G.shots.push({own:'e',x:mx,y:my,vx:Math.cos(a)*235,vy:Math.sin(a)*235,d:6,k:'stachel',l:1.6,r:2});SND.play('spuck',.6);light(mx,my,30,'#ffb443',.8)}if(e.n<=0&&e.tm>.35){go('lauf');e.cd=rnd(1.1,2)}}},
 // Sichler: weite Sätze, danach ein Nachhieb
 sichler(e,dt,{t,ad,dy,dir,go}){if(e.st==='lauf'){e.face=dir;if(e.cd<=0&&e.ground&&Math.abs(dy)<80){if(ad<170&&ad>44)go('duck');else if(ad<=34&&Math.abs(dy)<36){go('nach');e.did=0}}return dir}
  if(e.st==='duck'){e.vx*=.7;if(e.tm>.28){go('sprung');e.vx=e.face*clamp(ad*2.1,170,340);e.vy=-235;e.ground=false;e.did=0;SND.play('kreisch',.8)}}
  else if(e.st==='sprung'){if(!e.did&&ad<28&&Math.abs(dy)<40){e.did=1;hitT(t,13,e.face,90);SND.play('blitz',.6)}if(e.ground&&e.tm>.15){go('nach');e.did=0;e.face=dir}}
  else{if(e.tm>.1&&!e.did){e.did=1;SND.play('schlag',.5);if(ad<40&&Math.abs(dy)<38)hitT(t,8,e.face,60)}if(e.tm>.36){go('lauf');e.cd=rnd(.7,1.4)}}},
 // Symbiont: duckt sich, stürmt geradeaus und benommen, wenn er gegen eine Wand läuft
 symbiont(e,dt,{t,ad,dy,dir,go,D}){if(e.st==='lauf'){e.face=dir;if(e.cd<=0&&e.ground&&Math.abs(dy)<46){if(ad<=36){go('klaue');e.did=0}else if(ad<250&&ad>64&&los(e.x,e.y-20,t.x,t.y-18)){go('hol');SND.play('kreisch',1.1)}}return ad>26?dir:0}
  if(e.st==='hol'){e.vx=-e.face*24;light(e.x+e.face*12,e.y-34,46,'#ffa217',1);if(Math.random()<.5)part({x:e.x-e.face*8,y:e.y-1,vx:-e.face*rnd(30,110),vy:-rnd(20,70),c:'#8d7468',s:2,l:.35});if(e.tm>.42){go('sturm');e.did=0;SND.play('bruell',.35)}}
  else if(e.st==='sturm'){e.vx=e.face*350;if(e.ground){smoke(e.x-e.face*8,e.y-2,1,'#6b5f62',.6);const nx=e.x+e.face*22;if(floorAt(nx,e.y-1,2,e.y+40)===null&&!boxHit(nx,e.y+30,8,34,e)||G.zones.some(z=>z.on&&nx>z.x0-4&&nx<z.x1&&z.y>e.y-20&&z.y<e.y+90)){e.vy=-285;e.ground=false}}
   if(ad<26&&Math.abs(dy)<40){go('klaue');e.did=1;hitT(t,17,e.face,210);SND.play('fleisch');G.shake=Math.max(G.shake,4);e.vx*=.25}
   else if(e.wall===e.face&&e.tm>.05){go('lauf');e.stag=1.5;e.vx=-e.face*70;e.cd=1;SND.play('stampf',.7);G.shake=Math.max(G.shake,4);smoke(e.x+e.face*10,e.y-16,10);pop(e.x,e.y-54,'STUNNED','#ffcf8a')}
   else if(e.tm>.95&&e.ground){go('klaue');e.did=1;e.tm=-.25}}
  else{e.vx*=.86;if(e.tm>.16&&!e.did){e.did=1;SND.play('schlag',.7);if(ad<44&&Math.abs(dy)<40)hitT(t,13,e.face,90)}if(e.tm>.46){go('lauf');e.cd=rnd(.9,1.7)}}}};
const SCHWARMBILD={welpe:e=>e.st==='duck'?0:1,stachler:e=>e.st==='feuer'&&e.tm<.07?1:0,sichler:e=>e.st==='duck'?0:e.st==='sprung'?1:2,symbiont:e=>e.st==='hol'?0:e.st==='sturm'?1+(e.tm*20|0)%4:e.tm<.13?5:6};
// Einschlag der lebenden Kanone
function bioBoom(x,y){SND.play('boom',.8);SND.play('splat');G.shake=Math.max(G.shake,8);G.rings.push({x,y,r:8,m:52,l:.28,c:'#ffca79'});G.fl.push({x,y,r:110,l:.2});light(x,y,120,'#ffb443',1);blood(x,y,34,'pink',0,1.3);smoke(x,y,12,'#74408a',1.4);
 for(const q of[G.p,G.s])if(hyp(q.x-x,q.y-18-y)<48)hitT(q,q.typ==='s'?7:19,sgn(q.x-x),150);const g=groundBelow(x,y-10,4);if(g!==null)G.pud.push({x,y:g,l:3,t:.4})}
// Der Belagerer: Kanone, Säurestrahl, Stampfer, Brutkapseln, Sturmlauf
const BOSS_NEU={belagerer(e,dt){const L=G.arena,p=G.p,q0=e.hp/e.max,wut=q0<.45,sp=wut?1.3:1;e.tm+=dt*(sp-1);const dx=p.x-e.x,ad=Math.abs(dx),dir=sgn(dx)||1,go=s=>{e.st=s;e.tm=0;e.did=0;e.hit=0};const A=(n,i)=>e.frame=frameOf(e.t,n,i),vorn=dir===e.face;let run=0,v=0;e.offen=0;if(!L)return;
 const treff=(r,d,ds,kb)=>{for(const[q,b]of[[p,1],[G.s,2]])if(!(e.hit&b)&&r(q)){e.hit|=b;hitT(q,q===p?d:ds,sgn(q.x-e.x)||1,kb)}};
 light(e.x+e.face*70,e.y-58,60,'#ffb443',.6);light(e.x-e.face*20,e.y-104,60,'#ffb443',.5);
 if(e.st==='lauf'){if(!vorn){e.dreh=(e.dreh||0)+dt*sp;if(e.dreh>.55){e.face=dir;e.dreh=0}}else e.dreh=0;run=vorn&&ad>120?e.face:0;e.an+=dt*7*sp;A(run?'walk':'idle',(run?e.an:e.an*.6|0)%(run?8:4)|0);
  if(run&&(e.an|0)%4===0&&e.sch!==(e.an|0)){e.sch=e.an|0;SND.play('stampf',.3);G.shake=Math.max(G.shake,2)}
  if(e.cd<=0){const r=Math.random(),n=G.foes.filter(f=>!f.dead).length;if(ad<100&&r<.6||!vorn&&ad<130)go('stampf');else if(vorn&&ad<175&&r<.42&&e.letzt!=='spei')go('spei');else if(n<6&&r<.62&&e.letzt!=='brut')go('brut');else if(q0<.8&&vorn&&ad>110&&r<.8&&e.letzt!=='sturm')go('sturm');else go('kan');e.letzt=e.st;e.n=wut?3:q0<.75?2:1;e.cd=9}}
 else if(e.st==='kan'){if(e.tm<.5&&!e.did){A('kan',0);if(!vorn)e.face=dir;e.zx=clamp(p.x+p.vx*.3,L.x0+14,L.x1-14);e.zy=p.y<e.y-40?p.y-16:e.y-6}
  else if(e.tm<.92&&!e.did)A('kan',(e.tm*16|0)%2);
  if(!e.did){G.warn={x0:e.zx-44,x1:e.zx+44,y:e.zy>e.y-20?e.y:e.zy+16};const mx=e.x+e.face*64,my=e.y-104;light(mx,my,40+e.tm*70,'#ffb443',1);if(Math.random()<.7)part({x:mx+rnd(-26,26),y:my+rnd(-26,26),g:0,vx:0,vy:0,l:.2,c:'#ffca79',k:'funke'})
   if(e.tm>.92){e.did=1;e.n--;const tt=clamp(Math.abs(e.zx-mx)/420,.28,.7);G.shots.push({own:'e',x:mx,y:my,vx:(e.zx-mx)/tt,vy:(e.zy-my)/tt-.5*300*tt,g:300,d:20,k:'bio',l:3,r:6});SND.play('boom');SND.play('spuck');G.shake=9;e.vx=-e.face*90;smoke(mx,my,10,'#74408a',1.2);G.fl.push({x:mx,y:my,r:120,l:.14})}}
  else{A('kan',e.tm<1.08?2:3);if(e.n>0&&e.tm>1.25){e.did=0;e.tm=.3}else if(e.n<=0){e.offen=1;if(Math.random()<.4)smoke(e.x-e.face*rnd(-10,50),e.y-100,1,'#c4b0c0');if(e.tm>2.1){go('lauf');e.cd=rnd(.6,1.2)/sp}}}}
 else if(e.st==='spei'){const mx=e.x+e.face*88,on=e.tm>.5&&e.tm<1.7;e.offen=e.tm>.5?1:0;A('spei',on?1+(e.tm*12|0)%2:0);if(e.tm<.5)G.warn={x0:Math.min(mx,mx+e.face*112),x1:Math.max(mx,mx+e.face*112),y:e.y};
  if(on){for(let i=0;i<4;i++)part({x:mx+rnd(-4,4),y:e.y-42+rnd(-4,4),vx:e.face*rnd(190,330),vy:rnd(-50,70),g:190,l:rnd(.25,.5),c:pick(['#ffb443','#b28035','#ffd9a0','#ffe9c8']),s:pick([2,3,4]),k:'funke'});light(mx+e.face*50,e.y-30,100,'#ffb443',1);if(e.tm%.14<dt)SND.play('jet',.6);if(e.tm%.4<dt*1.4)e.hit=0;treff(q=>(q.x-mx)*e.face>-22&&(q.x-mx)*e.face<112&&q.y>e.y-54,8,3,90)}
  if(e.tm>1.7&&!e.did){e.did=1;for(const d of[40,85])if(mx+e.face*d>L.x0&&mx+e.face*d<L.x1)G.pud.push({x:mx+e.face*d,y:e.y,l:3.2,t:0})}if(e.tm>2.2){go('lauf');e.cd=rnd(.6,1.2)/sp}}
 else if(e.st==='stampf'){A('stampf',e.tm<.28?0:e.tm<.78?1:2);if(e.tm<.78)G.warn={x0:e.x-100,x1:e.x+100,y:e.y};if(e.tm>.78&&!e.did){e.did=1;SND.play('stampf');SND.play('boom',.6);G.shake=13;for(let i=-3;i<4;i++)smoke(e.x+i*28,e.y,5,'#6b5f62',1.2);treff(q=>Math.abs(q.x-e.x)<102&&q.y>e.y-34,25,8,270);for(const d of[-1,1])G.wellen.push({x:e.x+d*90,y:e.y,d,v:wut?205:165,l:1.6,hit:0,pink:1})}if(e.tm>.95)e.offen=1;if(e.tm>1.7){go('lauf');e.cd=rnd(.6,1.1)/sp}}
 else if(e.st==='brut'){A('idle',(e.tm*12|0)%4);e.offen=1;const n=wut?5:q0<.75?4:3;if(e.did<n&&e.tm>.45+e.did*.2){const i=e.did++;SND.play('spuck');for(let k=0;k<8;k++)part({x:e.x-e.face*20+rnd(-20,20),y:e.y-112,vx:rnd(-30,30),vy:-rnd(150,300),c:pick(['#ffb443','#c4b0c0']),l:.5,s:2});G.marks.push({x:clamp(p.x+(i-(n-1)/2)*58+rnd(-14,14),L.x0+26,L.x1-26),y:e.y,t:1.05,k:'kapsel',f:wut&&i===2?'sichler':'welpe',n:1})}if(e.tm>1.9){go('lauf');e.cd=rnd(1,1.7)/sp}}
 else if(e.st==='sturm'){if(e.tm<.75){A('stampf',0);G.warn={x0:e.face>0?e.x+50:L.x0,x1:e.face>0?L.x1:e.x-50,y:e.y};if(e.tm%.2<dt)SND.play('stampf',.5);smoke(e.x-e.face*50,e.y-2,1,'#6b5f62')}else{if(!e.did){e.did=1;SND.play('bruell')}v=e.face*(wut?330:275);e.an+=dt*22;A('walk',(e.an|0)%8);G.shake=Math.max(G.shake,4);smoke(e.x-e.face*50,e.y-2,1,'#6b5f62');treff(q=>Math.abs(q.x-e.x)<72&&q.y>e.y-86,24,8,290);
   const x1=e.x+e.face*62;if(e.wall===e.face||x1>L.x1-4||x1<L.x0+4){go('benommen');v=0;e.vx=-e.face*60;SND.play('boom');G.shake=15;pop(e.x,e.y-120,'STUNNED','#ffcf8a');for(let i=0;i<4;i++)G.marks.push({x:clamp(p.x+rnd(-90,90),L.x0+20,L.x1-20),y:e.y,t:.6+i*.16,k:'glut'})}}}
 else if(e.st==='benommen'){A('hurt',0);e.offen=1;if(e.tm>2.6){go('lauf');e.cd=.5}}
 e.vx=v||lerp(e.vx,run*40*sp,.1);e.vy=Math.min(e.vy+GR*dt,300);move(e,e.vx*dt,e.vy*dt);e.x=clamp(e.x,L.x0+58,L.x1-58)}};
