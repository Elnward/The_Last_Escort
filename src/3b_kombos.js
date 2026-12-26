'use strict';
// ===== Tastenkombos: Eingabepuffer, Finisher, zusätzlicher Splatter =====
const KO={metz:{n:"BUTCHER'S WHEEL",dur:.42,m:1.7,rg:62,both:1,kb:150},blank:{n:'POINT BLANK',dur:.34,m:1.5,rg:46},ripper:{n:'RIPPER',dur:.32,m:1,rg:48,up:1},beine:{n:'LEG CUTTER',dur:.34,m:.8,rg:56,low:1},guil:{n:'GUILLOTINE',dur:.32,m:1.25,rg:46,dash:1}};
const KOB={faust:34,saege:62,blitz:70},KOK=new Set(['metz','blank','ripper','beine','guil','schaedel','riss','koerper']);
const GM={saege:'h',blitz:'d',metz:'m',ripper:'v',guil:'k',beine:'b',schaedel:'p',riss:'h'},GP={kugel:.6,stampf:1.3,metz:1.5,blank:1.7,riss:1.2,koerper:1.3};
const koD=(p,m)=>KOB[p.nah]*m*(ORDEN[p.ord].me||1),melDur=m=>m.ko?KO[m.ko].dur:NAH[m.k].dur;
// Tastendrücke merken, auch während der kurzen Trefferpausen
function eingabe(p){const t=G.t;if(TOUCH&&(KP.melee||KP.k1||KP.k2||KP.k3||KP.k4)&&!K.left&&!K.right&&!p.mel&&!p.tear&&!naheVorn(p)){p.face=-p.face;if(!naheVorn(p))p.face=-p.face}if(KP.melee||mouse.rp){if(p.mq>0)p.mn=1;p.mb=t;p.mm=mouse.rp;p.mq=.24}if(KP.fire||mouse.lp){p.fT=t;p.fq=.3}if(KP.use)p.uT=t;for(let i=1;i<5;i++)if(KP['k'+i])p.kq={i,t};if(KP.jump){p.jT=t;if(G.stop>0)p.buf=.12}for(const d of['left','right'])if(KP[d])p.tap={d,n:p.tap&&p.tap.d===d&&t-p.tap.t<.34?2:1,t}}
function kname(n){G.kn={n,l:1.3}}
const reissbar=e=>!e.dead&&!e.tief&&e.stag>0&&!FOE[e.t].boss&&e.t!=='ei'&&(e.staged||!FOE[e.t].big);
function opfer(p){let b=null,bd=99;for(const e of G.foes){if(!reissbar(e))continue;const d=Math.abs(e.x-p.x);if(d<36+e.w/2&&Math.abs(e.y-p.y)<34&&d<bd){bd=d;b=e}}return b}
function schlag(p,ko,ix){p.mel={t:0,k:p.nah,ko,hit:new Map(),i:(p.mi=(p.mi||0)+1)};p.chT=G.t+melDur(p.mel);SND.play(p.nah==='faust'?'schlag':p.nah);if(!ko){if(p.ground&&ix)p.vx=p.face*175;return}
 kname(KO[ko].n);if(ko==='ripper'){p.vy=Math.min(p.vy,-300);SND.play('sprung')}if(ko==='guil'){p.dash=.26;p.inv=Math.max(p.inv,.32);SND.play('jet');smoke(p.x,p.y-4,8,'#6b5f62')}if(ko==='metz')G.shake=Math.max(G.shake,2)}
function packen(p,e){p.uT=-9;p.face=sgn(e.x-p.x)||1;p.tear={e,t:0,n:0};p.slam=false;kname('TEAR APART');SND.play(e.blood==='rot'?'schrei':'kreisch',1.2)}
function sturz(p){p.mq=p.mn=0;p.ch=0;p.mel=null;p.slam=true;p.skull=1;p.vy=470;p.vx=0;kname('SKULL DRIVER');SND.play('blitz')}
// Tasten 1 bis 4 lösen die Kombos direkt aus, je nach Lage. Die Abklingzeit gilt nur hier, nicht für die Schlagfolgen von Hand
const KC={metz:1.8,beine:1.1,blank:1.8,guil:1.3,ripper:1.1};
function naheVorn(p){return G.foes.some(e=>!e.dead&&!e.tief&&e.awake&&(e.x-p.x)*p.face>-6&&Math.abs(e.x-p.x)<34+e.w/2&&Math.abs(e.y-p.y)<40)}
function zifferZiel(p,i){return i===1?'metz':i===2?(opfer(p)?'riss':'beine'):i===3?(naheVorn(p)?'blank':'guil'):p.ground||p.coy>0?'ripper':'schaedel'}
function ziffer(p,ix){const q=p.kq;for(const k in p.kc)p.kc[k]=Math.max(0,p.kc[k]-DT);if(!q)return;if(G.t-q.t>.38){p.kq=null;return}if(p.stun>0||p.slam||p.skull||p.mel&&p.mel.ko)return;
 if(q.i===3||q.i===2){if(ix)p.face=ix;else if(aimMouse)p.face=sgn(mouse.x+G.cam.x-p.x)||p.face}
 const k=zifferZiel(p,q.i);if(p.kc[k]>0)return;p.kq=null;p.mq=p.mn=p.fq=0;p.ch=0;p.tap=null;
 if(k==='riss')return packen(p,opfer(p));if(k==='schaedel')return sturz(p);p.kc[k]=KC[k];if(k==='ripper')p.ground=false;if(k==='blank')p.cd=.36;schlag(p,k,ix)}
function drawTasten(g){const p=G.p;for(let i=1;i<5;i++){const k=zifferZiel(p,i),c=p.kc[k]||0,x=5+(i-1)*16,y=VH-19,heiss=k==='riss'||k==='blank';g.globalAlpha=.7;g.fillStyle='#0a0710';g.fillRect(x,y,15,14);g.globalAlpha=1;g.fillStyle=c>0?'#4a3e44':heiss?'#ff5a4a':'#c9a86a';g.fillRect(x,y,15,1);g.fillRect(x,y+13,15,1);g.fillRect(x,y,1,14);g.fillRect(x+14,y,1,14);if(c>0){g.fillStyle='#5a2a2e';const h=Math.ceil(12*c/KC[k]);g.fillRect(x+1,y+13-h,13,h)}text(g,String(i),x+8,y+3,c>0?'#8a7c78':heiss?'#ff8a6a':'#ffe0a0',{al:'c'})}}
function nahkampf(p,dt,ix){const t=G.t;if(!p.slam)p.skull=0;p.dash-=dt;
 if(p.tear)return reissen(p,dt);
 if(t-p.uT<.14&&!p.mel&&!(p.stun>0)&&!useObj()){const e=opfer(p);if(e){packen(p,e);return}}
 ziffer(p,ix);if(p.tear)return;
 if(!p.mel){p.mq-=dt;p.fq-=dt}const frisch=p.mq>0; // im Schwung gedrückt zählt bis zu dessen Ende
 if(frisch&&!p.ground&&!p.skull&&(K.down||p.slam)&&!(p.stun>0))sturz(p);
 if(p.skull){for(const e of G.foes)if(!e.dead&&!e.tief&&!FOE[e.t].big&&e.t!=='ei'&&e.t!=='wuehler'&&Math.abs(e.x-p.x)<e.w/2+(e.stag>0?26:15)&&e.y>p.y-(e.stag>0?100:46)&&e.y<p.y+16){e.awake=true;if(e.y<p.y-10)e.y=lerp(e.y,p.y-8,.45);e.stag=Math.max(e.stag,.6);e.x=lerp(e.x,p.x+p.face*6,.4);e.vy=p.vy;e.vx=0;e.ground=false}return}
 if(p.slam)return;
 if(p.ch>=2&&p.fq>0&&p.fT>p.mb&&t-p.chT<.45&&!(p.stun>0)&&(!p.mel||!p.mel.ko&&p.mel.t>melDur(p.mel)*.6)){p.ch=0;p.fq=p.mq=p.mn=0;p.cd=.36;schlag(p,'blank',ix)}
 if((K.melee||mouse.r||frisch)&&!p.mel&&p.meCd<=0&&!(p.stun>0)){let ko=null;const tp=p.tap;
  if((mouse.r||frisch&&p.mm)&&aimMouse)p.face=sgn(mouse.x+G.cam.x-p.x);
  if(frisch){if(K.down&&p.ground)ko='beine';else if(tp&&tp.n>1&&p.mb>=tp.t&&p.mb-tp.t<.32&&p.ground){ko='guil';p.face=tp.d==='left'?-1:1;p.tap=null}else if(!p.ground&&p.mb-p.jT<.2)ko='ripper';
   if(ko){p.ch=0;p.mn=0}else{p.ch=t-p.chT<.42?p.ch+1:1;if(p.ch>2){ko='metz';p.ch=0;p.mn=0}}p.mq=p.mn?.24:0;p.mn=0}
  schlag(p,ko,ix)}
 if(p.mel){const m=p.mel,q=(m.t+=dt)/melDur(m);if(m.ko==='blank'){if(q>.3&&!m.did){m.did=1;aufgesetzt(p)}}else if(q>.22&&q<.85)m.ko?koHit(p,m):meleeHit(p,m,NAH[m.k]);
  if(p.dash>0){const nx=p.x+p.face*16;if(groundBelow(nx,p.y-6,3)===null||G.zones.some(z=>z.on&&nx>z.x0-6&&nx<z.x1+6&&Math.abs(z.y-p.y)<60)){p.dash=0;p.vx=0}else if(Math.random()<.7)part({x:p.x-p.face*rnd(20),y:p.y-rnd(4,40),vx:-p.face*rnd(20,90),g:0,l:.25,s:2,c:p.nah==='blitz'?'#69c4ff':'#c8563a',k:'funke'})}
  if(q>=1){p.mel=null;p.meCd=.05;p.chT=G.t}}}
function abwehr(p,x0,y0){for(const s of G.shots)if(s.own==='e'&&Math.abs(s.x-x0)<44&&Math.abs(s.y-y0)<34){s.own='p';s.vx=Math.abs(s.vx)*1.5*p.face+p.face*60;s.vy*=-.3;s.d*=3;s.k='kugel';s.g=0;SND.play('metall');sparks(s.x,s.y,8,'#bfe8ff')}}
function koHit(p,m){const D=KO[m.ko],x0=D.both?p.x:p.x+p.face*(D.rg*.5+4),hw=D.both?D.rg:D.rg*.62,y0=p.y-(D.low?12:D.up?36:24),hh=D.up?46:30,d=koD(p,D.m);
 for(const e of G.foes){if(e.dead||e.tief||m.hit.has(e)||Math.abs(e.x-x0)-e.w/2>=hw||Math.abs(e.y-e.h/2-y0)-e.h/2>=hh)continue;m.hit.set(e,1);hurtFoe(e,d,{k:m.ko,dir:D.both?sgn(e.x-p.x)||1:p.face,kb:D.kb||30});SND.play(m.k==='saege'?'saegebiss':'fleisch');G.stop=Math.max(G.stop,.05);G.shake=Math.max(G.shake,4);
  if(!e.dead&&!FOE[e.t].big&&e.t!=='ei'&&!(D.up&&e.sh>0)){if(D.up){e.stag=Math.max(e.stag,1.2);if(e.t!=='wuehler'){e.vy=-330;e.vx=p.face*25;e.ground=false}}else if(D.low){e.stag=Math.max(e.stag,1.9);e.vx=0}}}
 for(const o of G.objs)if(o.hp>0&&!m.hit.has(o)&&Math.abs(o.x-x0)-o.w/2<hw&&Math.abs(o.y-o.h/2-y0)-o.h/2<hh){m.hit.set(o,1);hurtObj(o,Math.max(60,d))}
 if(m.k==='blitz')abwehr(p,x0,y0)}
// Klinge steckt, Lauf in die Wunde
function aufgesetzt(p){const x=p.x+p.face*30,y=p.y-28,L=G.foes.filter(e=>!e.dead&&!e.tief&&(e.x-p.x)*p.face>-6&&Math.abs(e.x-p.x)<70+e.w/2&&y>e.y-e.h-14&&y<e.y+10).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x));SND.play('schwer');SND.play('boom',.45);G.shake=Math.max(G.shake,7);p.recoil=5;p.muz=[x,y,.09,'schwer'];light(x,y,90,'#ffb45a',1);sparks(x,y,16,'#ffcf8a',1.2);p.vx=-p.face*60;
 L.forEach((e,i)=>{for(let k=0;k<20;k++)part({x:e.x,y:y+rnd(-4,4),vx:p.face*rnd(120,420),vy:rnd(-110,60),l:rnd(.4,1),s:pick([1,2,2]),c:pick(BLUT[e.blood]),k:'blut'});hurtFoe(e,koD(p,KO.blank.m)*(i?.55:1),{k:'blank',dir:p.face,kb:230})});if(L[0])G.stop=Math.max(G.stop,.06);
 for(const o of G.objs)if(o.hp>0&&(o.x-p.x)*p.face>0&&Math.abs(o.x-p.x)<56+o.w/2&&Math.abs(o.y-p.y)<44)hurtObj(o,90)}
// Sturz mit der Klinge voran
function schaedel(p){SND.play('splat');for(const e of G.foes)if(!e.dead&&!e.tief&&Math.abs(e.x-p.x)<30+e.w/2&&Math.abs(e.y-p.y)<44){if(!FOE[e.t].big)e.y=Math.min(e.y,p.y);hurtFoe(e,koD(p,1.9),{k:'schaedel',dir:sgn(e.x-p.x)||p.face,kb:0});G.stop=Math.max(G.stop,.08)}}
function reissen(p,dt){const R=p.tear,e=R.e;if(e.dead||p.stun>0){p.tear=null;return}R.t+=dt;p.inv=Math.max(p.inv,.3);p.mel=null;e.stag=1;e.vx=0;const big=FOE[e.t].big;if(!big&&e.t!=='wuehler')e.x=lerp(e.x,p.x+p.face*21,.3);if(!big)e.vis=-Math.min(16,R.t*70)+rnd(-1.5,1.5);
 if(R.t>R.n*.06){R.n++;blood(e.x,e.y-e.h*.6,7,e.blood,p.face*(R.n%2?1:-1),.5+R.t);G.shake=Math.max(G.shake,2);SND.play(p.nah==='saege'?'saegebiss':'fleisch')}
 if(R.t>.42){p.tear=null;p.meCd=.12;killFoe(e,{k:'riss',dir:p.face});if(!big){const b=G.gibs[G.gibs.length-2];if(b){b.vx=p.face*340;b.vy=-130;b.vr=p.face*9;b.w=2;b.hit=new Set([e])}}else shock(p.x+p.face*30,p.y,60,40,'koerper')}}
function updKombo(dt){if(G.kn&&(G.kn.l-=dt)<=0)G.kn=null;for(let i=G.scr.length-1;i>=0;i--){const s=G.scr[i];s.y+=s.v*dt;s.d+=s.v*dt;if((s.l-=dt)<=0)G.scr.splice(i,1)}const p=G.p;for(const k in p.bl)p.bl[k]=Math.max(0,p.bl[k]-dt*.02);
 // geworfener Oberkörper reißt andere um
 for(const b of G.gibs)if(b.w>0){if(Math.abs(b.vx)<110){b.w=0;continue}for(const e of G.foes)if(!e.dead&&!e.tief&&b.w>0&&!b.hit.has(e)&&Math.abs(e.x-b.x)<e.w/2+12&&b.y>e.y-e.h-10&&b.y<e.y+8){b.hit.add(e);b.w--;hurtFoe(e,48,{k:'koerper',dir:sgn(b.vx),kb:190});SND.play('schlag')}}}
// Sauerei: Knochen, Lachen, Tropfen auf dem Bild
function sauerei(e,dir,k){const y=e.y-e.h*.55,n=FOE[e.t].big?16:9;for(let i=0;i<n;i++)part({x:e.x+rnd(-5,5),y:y+rnd(-8,8),vx:dir*rnd(0,120)+rnd(-90,90),vy:-rnd(60,270),l:rnd(1.2,2.6),s:pick([1,2,2]),c:pick(['#e6dcc6','#cbb99c',BLUT[e.blood][0]]),k:'huelse'});
 for(let i=-26;i<27;i+=2){const g=groundBelow(e.x+i,e.y-6,3);if(g!==null&&Math.random()<1.15-Math.abs(i)/30){decal(e.x+i,g,pick(BLUT[e.blood]),rnd(2,4)|0,rnd(1,3)|0);if(Math.random()<.3)decal(e.x+i,g,BLUT[e.blood][1],1,rnd(4,14)|0)}}
 if(Math.abs(e.x-G.p.x)<150)for(let i=0;i<(k==='riss'||k==='metz'||k==='schaedel'?6:4);i++)G.scr.push({x:rnd(VW),y:rnd(20,VH*.8),s:rnd(2,6)|0,l:rnd(1.2,2.4),v:rnd(2,14),d:0,c:pick(BLUT[e.blood].slice(0,2))});while(G.scr.length>26)G.scr.shift()}
function drawScr(g){for(const s of G.scr){g.globalAlpha=Math.min(.6,s.l*.7);g.fillStyle=s.c;const x=s.x|0,y=s.y|0,r=s.s;g.fillRect(x-r,y-(r>>1),r*2,r);g.fillRect(x-(r>>1),y-r,r,r*2);g.fillRect(x+r+2,y-r,1,1);g.fillRect(x-r-3,y+1,2,1);g.fillRect(x,y-s.d|0,Math.max(1,r>>1),s.d|0)}g.globalAlpha=1}
// Rüstung wird mit jedem Nahkampf blutiger
const BLB={};function blutBild(name,b){const key=name+b;if(BLB[key])return BLB[key];const m=SPR[name],im=IMG[name],[c,x]=mk(im.width,im.height),F=[];for(let i=0;i<60;i++)F.push([m.w*.5+rnd(-19,19)|0,m.h-m.foot-rnd(2,50)|0,rnd(1,5)|0,rnd(1,4)|0,pick(BLUT[b])]);for(let f=0;f<m.n;f++)for(const[a,q,w,h,col]of F){x.fillStyle=col;x.fillRect(f%m.cols*m.w+a,(f/m.cols|0)*m.h+q,w,h)}x.globalCompositeOperation='destination-in';x.drawImage(im,0,0);return BLB[key]=c}
const KOL=[["BUTCHER'S WHEEL",'1','K, K, K','CUTS UP EVERYTHING AROUND YOU'],['LEG CUTTER','2','S + K','STUNS, GOES UNDER SHIELDS'],['TEAR APART','2 AT A STUNNED FOE (!)','E','THE TORSO HITS THE NEXT ONE'],['GUILLOTINE','3','D, D, K','DASH THAT TAKES HEADS OFF'],['POINT BLANK','3 WITH A FOE CLOSE UP','K, K, J','SHOT INTO THE WOUND'],['RIPPER','4','W + K','SLITS A FOE OPEN, THROWS IT UP'],['SKULL DRIVER','4 IN MID-AIR','S + K','DRIVES IT INTO THE GROUND']];
function hilfeKombos(g){text(g,'COMBOS',VW/2,14,'#ffe0a0',{al:'c',z:2});text(g,tt('KEY','FIELD'),112,38,'#9a8c80');if(!TOUCH)text(g,'OR BY HAND',242,38,'#9a8c80');KOL.forEach(([a,b,h,c],i)=>{const y=52+i*16;text(g,a,14,y,'#ff8a6a');text(g,b,112,y,'#ffcf6a');if(!TOUCH)text(g,h,242,y,'#c9b8a8');text(g,c,tt(306,262),y,'#e6dcc6')});text(g,tt('K = RIGHT MOUSE OR SHIFT, J = LEFT MOUSE. BY HAND THERE IS NO COOLDOWN.','PULL THE RIGHT STICK INTO A FIELD. RED MEANS A FINISHER IS READY.'),VW/2,176,'#c9b8a8',{al:'c'});text(g,'CHAIN THEM: 2, THEN 2 AGAIN TEARS THE FOE APART. 4, THEN 4 AGAIN SMASHES IT.',VW/2,190,'#ff8a6a',{al:'c'});text(g,'FINISHING A STUNNED FOE HEALS YOU.',VW/2,204,'#c79bff',{al:'c'})}
