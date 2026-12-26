'use strict';
// ===== Levelaufbau und bewegliche Welt =====
function buildLevel(){
 W=800;grid=new Uint8Array(W*H);bw=new Uint8Array(W*H);const L={chapters:[],spawns:[],texts:[],arenas:[],cps:[]};G.level=L;G.objs=[];G.solids=[];G.lifts=[];G.zones=[];G.foes=[];G.items=[];G.deko=[];
 let c=0,r=39;const px=n=>n*T,Y=()=>r*T;
 const g=n=>{for(let i=0;i<n;i++,c++)for(let y=r;y<H;y++)setT(c,y,1);return c};
 const up=(k,w=2)=>{for(let i=0;i<k;i++){r--;g(w)}},dn=(k,w=2)=>{for(let i=0;i<k;i++){r++;g(w)}};
 const plat=(a,b,h)=>{for(let x=a;x<=b;x++)setT(x,r-h,2)};
 const wall=(a,b,h0,h1)=>{for(let x=a;x<=b;x++)for(let y=r-h1;y<=r-h0;y++)setT(x,y,1)};
 const back=(a,b,h,d=0)=>{for(let x=a;x<b;x++)for(let y=r-h;y<r+d;y++)if(y>=0)bw[y*W+x]=1};
 const pit=(n,dp,k)=>{const x0=c;for(let i=0;i<n;i++,c++)for(let y=r+dp;y<H;y++)setT(c,y,1);const z={x0:px(x0),x1:px(c),y:Y()+dp*T,h:dp*T,k,on:true,id:null};G.zones.push(z);return z};
 const ob=(t,x,o={})=>{const e=Object.assign({t,x:px(x),y:Y(),w:16,h:24},o);G.objs.push(e);return e};
 const deko=(s,x,o={})=>G.deko.push(Object.assign({s,x:px(x),y:Y(),f:0},o));
 const it=(k,x,h=0)=>item(k,px(x),Y()-h*T-4,true);
 const foe=(t,x,h=0,o)=>spawnFoe(t,px(x),Y()-h*T,o);
 const sp=(x,l)=>L.spawns.push({x:px(x),l,y:Y()});
 const tx=(x,w,s)=>L.texts.push({x:px(x),w,s});
 const cp=x=>{ob('schrein',x,{w:40,h:60,cp:L.cps.length});L.cps.push([px(x),Y()])};
 const kap=(n,s,th)=>L.chapters.push({x:px(c),n,s,th});
 const tor=(x,id,o={})=>{const e=ob('tor',x+.5,Object.assign({c:x,r,h:80,w:20,id,off:0,open:false,need:1,got:0},o));if(!o.offen)for(let y=1;y<=5;y++)setT(x,r-y,6);for(let y=6;y<=(o.hoch||12);y++)setT(x,r-y,1);return e};
 const barr=(x,s='barrikade',hp=110)=>{ob(s,x+1,{w:36,h:48,hp,mh:hp,c:x,r,bar:1});for(let y=1;y<=3;y++){setT(x,r-y,6);setT(x+1,r-y,6)}};
 const kiste=x=>{G.solids.push({t:'kiste',x:px(x),y:Y(),w:30,h:30,vy:0,ground:true,x0:px(x),y0:Y()})};
 // ----- Kapitel 1 -----
 kap('CHAPTER I','THE FALLEN CITY','stadt');
 wall(0,1,1,20);g(26);L.wandY=Y();deko('statue',32);deko('laterne',35);deko('truemmer',17);cp(8);
 tx(9,'SEER','THE LANDING FIELD LIES BEYOND THE NEST. TAKE ME THERE, KNIGHT. I WILL NOT GET FAR ALONE.');
 foe('schuetze',23);g(12);foe('schuetze',33);deko('wrack',30);foe('eiferer',36);
 g(6);barr(41);tx(36,'SEER','I CANNOT CLIMB THAT BARRICADE. SMASH IT.');foe('eiferer',46);foe('eiferer',48);g(12);deko('fass',50);
 up(3);const p1=c;g(12);plat(p1+3,p1+8,4);foe('schuetze',p1+6,4);it('serum',p1+4,4.2);foe('schuetze',p1+10);deko('laterne',p1+1);
 // Zugbrücke
 tx(p1+6,'ORDERS',tt('Q: THE SEER WAITS OR FOLLOWS. YOU MUST BE NEXT TO HER TO PICK HER UP AGAIN. E: PULL LEVERS.','WAIT: THE SEER STAYS. STAND NEXT TO HER AND TAP COME TO PICK HER UP. THE USE BUTTON APPEARS AT LEVERS.'));
 {const a=c;const z=pit(7,5,'stachel');z.id='b1';for(let x=a+2;x<=a+4;x++)setT(x,r-2,2);ob('bruecke',a,{id:'b1',c0:a,c1:a+6,r,n:0});g(5);wall(c-2,c-1,1,2);ob('hebel',c-1,{id:'b1',y:Y()-2*T});foe('schuetze',a+10);g(4);
  /* Wall vor dem Hebel ist eine Stufe für die Seherin */ for(let y=1;y<=2;y++){setT(a+10,r-y,0);setT(a+11,r-y,0)}for(let x=a+9;x<=a+11;x++)setT(x,r-3,2);const h=G.objs[G.objs.length-1];h.y=Y()-3*T;h.x=px(a+10.5)}
 g(8);dn(2);
 // erster Hinterhalt
 {const a=c;g(26);tor(a+24,'a1');L.arenas.push({id:'a1',x0:px(a),x1:px(a+24),y:Y(),auto:1,wl:[['eiferer','eiferer','schuetze'],['bombe','eiferer','schuetze','schuetze'],['bombe','bombe','eiferer','eiferer','bollwerk']]});it('nagler',a+10);tx(a+9,'ORDERS',tt('NEW WEAPON. SWITCH WITH R OR THE MOUSE WHEEL. GUARD THE SEER ON BOTH SIDES!','NEW WEAPON. THE GUN BUTTON SWITCHES. GUARD THE SEER ON BOTH SIDES!'));deko('saeule',a+4);deko('stumpf',a+16);deko('kaefig',a+12,{y:Y()-58});plat(a+7,a+11,4);plat(a+15,a+19,4)}
 g(5);cp(c-1);g(8);
 // Kistenrätsel
 {const a=c;tx(a-4,'SEER','A TRENCH. PUSH SOMETHING INTO IT SO I CAN CROSS.');g(5);kiste(a+2);const z=pit(2,2,'stachel');z.kiste=1;g(8);foe('schuetze',a+13);foe('bollwerk',a+11);tx(a+6,'SEER','A DOOR BEARER! BULLETS BARELY SCRATCH THAT SHIELD. CUT IT DOWN OR GET BEHIND HIM.');sp(a+9,[['eiferer','L',0],['eiferer','L',.8]])}
 it('saege',c-2);tx(c-5,'ORDERS','THE SAWBLADE. MELEE KILLS SCORE THE MOST, AND EXECUTIONS (!) HEAL YOU.');tx(c,'ORDERS',tt('COMBOS ARE ON 1, 2, 3 AND 4. PRESS 2 TO CUT THE LEGS, THEN 2 AGAIN TO TEAR THE STUNNED FOE APART. C SHOWS THEM ALL.','COMBOS ARE ON 1, 2, 3 AND 4. PULL THE FIRE STICK INTO 2 TO CUT THE LEGS, THEN AGAIN TO TEAR THE FOE APART.'));g(5);
 sp(c-1,[['eiferer','R',0],['eiferer','R',.4],['eiferer','R',.8],['schuetze','R',1.4]]);
 // Flammen und Ventil
 {const a=c;g(20);tx(a+2,'SEER','FIRE FROM THE PIPES! FIND THE VALVE.');deko('rohr',a+6);deko('rohr',a+10);for(const q of[7,10]){G.zones.push({x0:px(a+q)-8,x1:px(a+q)+8,y:Y(),h:52,k:'flamme',on:true,id:'f1',fl:1})}plat(a+4,a+6,3);plat(a+9,a+13,5);ob('ventil',a+12,{id:'f1',y:Y()-5*T,h:26});foe('schuetze',a+10,5);foe('schuetze',a+17);foe('bombe',a+18)}
 g(6);sp(c-4,[['bombe','L',.3],['bombe','R',0],['eiferer','L',1]]);
 // Aufzug nach oben
 {const a=c;g(5);tx(a-2,'ORDERS','THE LIFT MOVES ONCE YOU ARE BOTH STANDING ON IT.');for(let i=0;i<4;i++,c++)for(let y=r+1;y<H;y++)setT(c,y,1);G.lifts.push({x:px(a+7),y:Y(),w:64,y0:Y(),y1:Y()-10*T,mode:'beide',id:'l1',cx:px(a+7)});back(a+4,a+10,22);r-=10;g(14);deko('banner',a+12,{y:Y()-40});foe('huene',a+17);foe('schuetze',a+20);tx(a+10,'SEER','A BELL BRUTE! STAY CLEAR OF HIS HAMMER.')}
 g(8);cp(c-3);
 // ----- Kapitel 2 -----
 kap('CHAPTER II','CATHEDRAL OF A THOUSAND BELLS','dom');
 {const a=c;g(30);back(a,a+46,16);plat(a+4,a+9,4);plat(a+12,a+18,7);plat(a+20,a+26,4);foe('schuetze',a+7,4);foe('schuetze',a+15,7);foe('schuetze',a+23,4);foe('eiferer',a+16);foe('bollwerk',a+22);foe('bombe',a+27);it('plasma',a+16,7.2);for(const q of[2,11,20,29])deko('saeule',a+q);deko('kerzen',a+6);deko('kerzen',a+18);deko('statue',a+25,{f:1});tx(a+12,'ORDERS','A PLASMA PISTOL. SLOW, BUT DEVASTATING.');tx(a+15,'ORDERS','3 IS A DASH THAT TAKES HEADS OFF. 4 THROWS A FOE UP, 4 AGAIN DRIVES IT INTO THE GROUND.');sp(a+20,[['eiferer','L',0],['bombe','L',.7],['eiferer','L',1.2]])}
 // Zwei Hebel: Empore und Gruft
 {const a=c;g(6);tx(a+1,'SEER','THE GATE HAS TWO LOCKS. ONE ABOVE, ONE IN THE CRYPT. I HAD BETTER WAIT HERE.');const z0=c;for(let i=0;i<8;i++,c++){for(let y=r+6;y<H;y++)setT(c,y,1);setT(c,r,2)}for(let y=r+1;y<r+6;y++)for(let x=z0;x<z0+8;x++)bw[y*W+x]=1;
  for(let x=z0+5;x<z0+8;x++)setT(x,r+3,2);setT(z0,r+3,2);setT(z0+1,r+3,2);ob('hebel',z0+6.5,{id:'t2',y:Y()+6*T});spawnFoe('eiferer',px(z0+2),Y()+6*T);spawnFoe('schuetze',px(z0+4),Y()+6*T);item('serum',px(z0+1),Y()+6*T-4,true);
  g(10);plat(z0+1,z0+4,4);plat(z0+6,z0+12,7);ob('hebel',z0+11,{id:'t2',y:Y()-7*T});foe('schuetze',z0+9,7);foe('schuetze',z0+13);foe('bollwerk',z0+11);back(a+16,c+2,16);tor(c-2,'t2',{need:2});sp(z0+8,[['eiferer','L',.5]])}
 g(9);cp(c-5);deko('statue',c-2);tx(c-7,'SEER','DO YOU HEAR THE TOLLING? THERE HE IS. THE BELL RINGER.');
 {const a=c;g(34);back(a-9,a+36,18);tor(a,'b0',{offen:true,zu:'boss1'});tor(a+31,'boss1');L.arenas.push({id:'boss1',x0:px(a+1),x1:px(a+31),y:Y(),boss:'gloeckner',bx:px(a+23)});for(const q of[5,13,21,28])deko('saeule',a+q);deko('kaefig',a+9,{y:Y()-62});deko('kaefig',a+25,{y:Y()-62});plat(a+4,a+8,4);plat(a+23,a+27,4);deko('kerzen',a+15);deko('schaedel',a+19)}
 g(8);cp(c-4);
 // ----- Kapitel 3 -----
 kap('CHAPTER III','THE DROWNED WORKS','dom');
 {const a=c;g(16);tx(a-3,'ORDERS',tt('TURBINES: JUMP AGAIN IN MID-AIR, HOLD TO FLY. PRESS S IN THE AIR FOR A GROUND SLAM.','TURBINES: HOLD THE LEFT STICK UP TO FLY. PULL IT DOWN IN THE AIR FOR A GROUND SLAM.'));foe('ei',a+8);foe('ei',a+11);foe('welpe',a+12);foe('welpe',a+13);foe('welpe',a+14);deko('rohr',a+4);deko('wuchs',a+10)
  // hohe Mauer mit Tor unten
  tor(a+15,'t3',{hoch:9});g(10);ob('hebel',a+20,{id:'t3'});foe('welpe',a+19);foe('welpe',a+20);foe('reisser',a+22);foe('stachler',a+24);tx(a+9,'SEER','THE GATE ONLY OPENS FROM INSIDE. FLY OVER THE WALL.')}
 foe('wuehler',c-3);tx(c-9,'SEER','THE FLOOR IS MOVING. SOMETHING IS DIGGING TOWARDS US. WATCH THE DIRT!');sp(c-2,[['sichler','L',0],['welpe','L',.5],['welpe','L',.7],['sichler','R',.3]]);g(8);tx(c-6,'SEER','SCYTHE HOUNDS! THEY LEAP RIGHT OVER YOU. CATCH THEM IN THE AIR!');
 // Säurebecken
 {const a=c;tx(a-5,'SEER','ACID. THERE IS A DRAIN VALVE UP THERE.');for(let i=0;i<14;i++,c++)for(let y=r+1;y<H;y++)setT(c,y,1);G.zones.push({x0:px(a),x1:px(a+14),y:Y()+T,h:14,k:'saeure',on:true,id:'s1',fl:1});plat(a+3,a+5,3);plat(a+9,a+11,5);plat(a+5,a+7,8);ob('ventil',a+6,{id:'s1',y:Y()-8*T,h:26});foe('schwinge',a+6,5);foe('schwinge',a+10,8);g(8);foe('wuehler',a+17);foe('stachler',a+19);foe('speier',a+21);deko('rohr',a+16)}
 g(4);cp(c-2);
 // Lastenaufzug mit Fernhebel
 {const a=c;g(6);tx(a,'ORDERS','THE LEVER FOR THIS LIFT IS AT THE TOP. LEAVE THE SEER ON IT WITH '+tt('Q','WAIT')+' AND FLY AHEAD.');for(let i=0;i<4;i++,c++)for(let y=r+1;y<H;y++)setT(c,y,1);G.lifts.push({x:px(a+8),y:Y(),w:64,y0:Y(),y1:Y()-9*T,mode:'hebel',id:'l2',cx:px(a+8)});back(a+4,a+11,20);foe('sichler',a+3);for(let x=a+2;x<=a+4;x++)setT(x,r-5,2);r-=9;g(12);ob('hebel',a+12,{id:'l2',mehr:1});foe('bollwerk',a+16);foe('schuetze',a+18);foe('schuetze',a+20);sp(a+11,[['schwinge','L',.4],['schwinge','R',.8]])}
 it('schwer',c-1);tx(c-4,'ORDERS','THE HEAVY NAILER. IT SLOWS YOU WHILE FIRING, BUT NOTHING STAYS STANDING.');g(6);
 // Siegeltor: Seherin arbeitet, Ritter hält die Stellung
 {const a=c;g(32);back(a+6,a+34,17);tor(a+30,'sg');ob('siegel',a+26,{id:'sg',w:30,h:10,need:30,p:0});tx(a+12,'SEER','A SEALED GATE. I CAN BREAK IT, BUT I NEED TIME ON THE RUNE. KEEP THEM OFF ME!');plat(a+9,a+13,4);plat(a+18,a+22,5);deko('statue',a+4);deko('saeule',a+15);deko('saeule',a+24);foe('symbiont',a+15);tx(a+3,'SEER','A PALE STALKER! IT CHARGES IN A STRAIGHT LINE. DODGE, AND IT CRASHES INTO THE WALL.');foe('huene',a+20);foe('speier',a+21,5);it('munition',a+11,4.2);it('serum',a+20,5.2)}
 g(4);cp(c-1);it('serum',c-2);it('munition',c-3);g(3);
 // Belagerer: dritter Boss
 {const a=c;tx(a-4,'SEER','THE GROUND SHAKES WITH EVERY STEP IT TAKES. IT CARRIES A CANNON THAT IS ALIVE.');g(47);back(a-2,a+47,18);tor(a,'c0',{offen:true,zu:'boss3'});tor(a+44,'boss3');L.arenas.push({id:'boss3',x0:px(a+1),x1:px(a+44),y:Y(),boss:'belagerer',bx:px(a+33)});plat(a+6,a+10,4);plat(a+18,a+25,5);plat(a+34,a+38,4);for(const q of[4,14,29,41])deko('saeule',a+q);deko('wuchs',a+12);deko('wuchs',a+31);deko('schaedel',a+21)}
 g(6);cp(c-3);g(3);
 // ----- Kapitel 4 -----
 kap('CHAPTER IV','THE NEST','nest');
 {const a=c;g(26);tx(a+1,'SEER','THE CITY IS NOTHING BUT FLESH HERE. STAY CLOSE.');deko('wuchs',a+3);deko('wuchs',a+14);foe('ei',a+8);foe('ei',a+10);foe('schnitter',a+17);foe('welpe',a+12);foe('welpe',a+13);foe('stachler',a+14);foe('wuehler',a+20);barr(a+23,'geschwuer',180);sp(a+15,[['sichler','L',0],['welpe','L',.4],['welpe','L',.6],['schwinge','L',1.2]])}
 // Geysire
 {const a=c;up(2);g(18);for(const q of[8,11,14])G.zones.push({x0:px(a+q)-9,x1:px(a+q)+9,y:Y(),h:60,k:'geysir',on:true,id:'f2',fl:1});plat(a+6,a+8,5);plat(a+11,a+14,9);ob('ventil',a+13,{id:'f2',y:Y()-9*T,h:26});foe('schwinge',a+10,6);foe('schwinge',a+15,8);foe('symbiont',a+18);foe('stachler',a+20);tx(a+3,'SEER','THE NEST BREATHES ACID. THERE MUST BE A VEIN UP THERE WE CAN SHUT.')}
 g(4);dn(2);
 // Abgrund mit zwei Brückenteilen
 {const a=c;g(3);const z=pit(14,7,'stachel');z.id='b2x';ob('bruecke',a+3,{id:'b2',c0:a+3,c1:a+16,r,n:0,need:2});for(let x=a+5;x<=a+7;x++)setT(x,r-4,2);for(let x=a+10;x<=a+13;x++)setT(x,r-6,2);ob('hebel',a+12,{id:'b2',y:Y()-6*T});spawnFoe('schwinge',px(a+10),Y()-90);spawnFoe('schwinge',px(a+17),Y()-120);g(9);ob('hebel',a+18,{id:'b2'});foe('schnitter',a+24);foe('wuehler',a+21);tx(a,'SEER','THE BRIDGE NEEDS BOTH LEVERS. I WILL HOLD OUT HERE, BUT HURRY.');sp(a+20,[['sichler','L',0],['reisser','L',1.5],['symbiont','L',3]])}
 g(5);barr(c-3,'geschwuer',200);sp(c-6,[['welpe','R',0],['welpe','R',.2],['welpe','R',.4],['bombe','R',.9],['bollwerk','R',1.2],['stachler','R',1.6]]);g(12);foe('schnitter',c-4);foe('symbiont',c-2);g(6);cp(c-2);it('munition',c-5);it('munition',c-4);it('serum',c-6);it('serum',c-7);tx(c-6,'SEER','THE LANDING FIELD IS JUST AHEAD. AND SHE IS SITTING ON IT.');g(4);
 {const a=c;g(46);tor(a,'e0',{offen:true,zu:'boss2'});wall(a+42,a+45,1,22);L.arenas.push({id:'boss2',x0:px(a+1),x1:px(a+42),y:Y(),boss:'mutter',bx:px(a+35)});plat(a+5,a+9,4);plat(a+13,a+17,7);plat(a+21,a+25,4);ob('siegel',a+15,{id:'boss2s',w:34,h:10,need:7,p:0,nurboss:1});deko('wuchs',a+4);deko('wuchs',a+28);deko('wuchs',a+39);L.end=c}
 if(c>800)throw Error('Level zu breit');W=c;const ng=new Uint8Array(W*H),nb=new Uint8Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++){ng[y*W+x]=grid[y*800+x];nb[y*W+x]=bw[y*800+x]}grid=ng;bw=nb;chunks={}}
// setT rechnet mit W: während des Baus gilt 800
// ----- Signale (Hebel, Ventile, Arenen) -----
function signal(id,quiet){for(const o of G.objs){if(o.id!==id)continue;if(o.t==='tor'&&!o.offen){o.got++;if(o.got>=o.need&&!o.open){o.open=true;for(let y=1;y<=5;y++)setT(o.c,o.r-y,0);if(!quiet)SND.play('tor')}else if(!quiet)pop(o.x,o.y-90,o.got+'/'+o.need,'#ffcf8a')}
  if(o.t==='bruecke'){o.got=(o.got||0)+1;if(o.got>=(o.need||1)){o.go=true;if(!quiet)SND.play('tor')}else if(!quiet)pop(G.p.x,G.p.y-70,o.got+'/'+o.need,'#ffcf8a')}}
 for(const z of G.zones)if(z.id===id&&z.fl){z.on=false;if(!quiet)SND.play('jet')}
 for(const l of G.lifts)if(l.id===id){l.to=l.y===l.y0?l.y1:l.y0;if(l.dirn)l.to=l.dirn>0?l.y0:l.y1;if(!quiet)SND.play('tor')}}
function closeGate(id){for(const o of G.objs)if(o.t==='tor'&&o.zu===id&&o.offen){o.offen=false;o.need=99;o.open=false;for(let y=1;y<=5;y++)setT(o.c,o.r-y,6);SND.play('tor')}}
function hurtObj(o,d){if(!(o.hp>0))return;o.hp-=d;o.fl=.07;const org=o.t==='geschwuer';if(org)blood(o.x,o.y-24,5,'pink');else sparks(o.x,o.y-rnd(8,40),4,'#c99a45');SND.play(org?'fleisch':'schlag',.7);if(o.hp<=0){for(let y=1;y<=3;y++){setT(o.c,o.r-y,0);setT(o.c+1,o.r-y,0)}SND.play(org?'splat':'boom',.7);G.shake=5;smoke(o.x,o.y-20,14,org?'#e0d5ca':'#6b5f62',1.4);if(org)blood(o.x,o.y-20,50,'pink',0,1.3);for(let i=0;i<22;i++)part({x:o.x+rnd(-16,16),y:o.y-rnd(44),vx:rnd(-150,150),vy:rnd(-220,-40),c:pick(org?['#e9dfd3','#ffc46b','#e0d5ca']:['#5c3d22','#6b6a6e','#7a4a2c']),s:pick([2,3,4]),l:rnd(.6,1.4),k:'huelse'});G.score+=20;G.objs=G.objs.filter(q=>q!==o)}}
function useObj(){const p=G.p;let b=null,bd=34;for(const o of G.objs)if((o.t==='hebel'||o.t==='ventil')&&(!o.on||o.mehr)){const d=hyp(o.x-p.x,o.y-p.y);if(d<bd){bd=d;b=o}}return b}
function updWorld(dt){const p=G.p,s=G.s;G.use=useObj();if(G.use&&KP.use){const o=G.use;if(!(o.mehr&&G.lifts.some(l=>l.id===o.id&&l.to!==undefined))){o.on=o.mehr?!o.on:true;SND.play('hebel');signal(o.id)}}
 for(const k of G.solids){if(!boxHit(k.x,k.y+1,k.w,k.h,k)){k.vy=Math.min(k.vy+GR*dt,340);let d=k.vy*dt;while(d>0&&!boxHit(k.x,k.y+1,k.w,k.h,k)){k.y+=1;d-=1}k.ground=false;for(const e of G.foes)if(!e.dead&&Math.abs(e.x-k.x)<20&&Math.abs(e.y-e.h-k.y)<8)hurtFoe(e,99,{k:'faust'})}else{if(!k.ground){SND.play('stampf',.6);G.shake=4;smoke(k.x,k.y,8);for(const z of G.zones)if(z.kiste&&k.x>z.x0-4&&k.x<z.x1+4&&k.y>z.y-8){z.on=false;k.x=(z.x0+z.x1)/2;k.w=32;k.h=32;k.fest=1}}k.ground=true;k.vy=0}}
 for(const o of G.objs){o.fl=(o.fl||0)-dt;if(o.t==='tor')o.off=lerp(o.off,o.open||o.offen?80:0,o.open?.05:.25);if(o.t==='bruecke'&&o.go&&o.n<=o.c1-o.c0){o.tt=(o.tt||0)+dt;if(o.tt>.07){o.tt=0;setT(o.c0+o.n,o.r,5);o.n++;SND.play('metall',.5);if(o.n>o.c1-o.c0)for(const z of G.zones)if(z.id===o.id)z.zu=1}}
  if(o.t==='schrein'&&o.cp>G.cp&&Math.abs(p.x-o.x)<50&&Math.abs(p.y-o.y)<50){if(Math.abs(s.x-o.x)<74&&Math.abs(s.y-o.y)<50)checkpoint(o);else if(!o.hint){o.hint=1;pop(o.x,o.y-70,'THE SEER MUST BE HERE','#d9b8ff')}}
  if(o.t==='siegel'&&!o.done){const an=o.nurboss?G.siegel&&G.boss&&G.boss.schild:true;o.an=an;if(an&&Math.abs(s.x-o.x)<24&&Math.abs(s.y-o.y)<12&&!s.dead){if(!o.p&&!o.nurboss)radio('SEER','IT BEGINS. LET NOTHING REACH ME!');const was=o.p;o.p+=dt*(s.atk>0?.4:1);o.akt=1;s.sieg=.2;if(!o.nurboss&&Math.floor(o.p/3.6)!==Math.floor(was/3.6)&&o.p<o.need-3){const n=Math.floor(o.p/3.6),A=[['welpe','welpe','welpe'],['schuetze','eiferer'],['schwinge','sichler','welpe'],['wuehler','bollwerk'],['bombe','stachler','reisser'],['symbiont','welpe'],['schnitter'],['sichler','sichler','stachler']][n%8];A.forEach((q,i)=>G.later.push({t:i*.35,f:()=>spawnSide(q,(n+i)%3===0?'R':'L')}))}
     if(o.p>=o.need){o.done=1;SND.play('glocke');SND.play('boom');G.shake=10;G.rings.push({x:s.x,y:s.y-20,r:10,m:300,l:.8,c:'#c79bff'});if(o.nurboss){const b=G.boss;if(b){b.schild=0;b.banned=1;b.stun=5;b.cd=.6;radio('SEER','NOW! HER SHIELD IS GONE!')}for(const e of G.foes)if(!e.dead&&!FOE[e.t].boss)killFoe(e,{k:'plasma',dir:0})}else{signal(o.id);radio('SEER','THE SEAL IS BROKEN. MOVE ON.');for(const e of G.foes)if(!e.dead&&Math.abs(e.x-s.x)<330)hurtFoe(e,60,{k:'plasma',dir:sgn(e.x-s.x)})}}}else o.akt=0}}
 for(const l of G.lifts){const on=q=>q.ground&&Math.abs(q.x-l.x)<l.w/2-2&&Math.abs(q.y-l.y)<3;const pb=on(p),sb=on(s);if(l.mode==='beide'&&l.to===undefined&&l.y===l.y0&&pb&&sb){l.wt=(l.wt||0)+dt;if(l.wt>.5){l.to=l.y1;SND.play('tor')}}else l.wt=0;if(l.mode==='beide'&&l.y===l.y1&&l.to===undefined&&p.y>l.y0-20&&!pb)l.to=l.y0;
  if(l.to!==undefined){const d=sgn(l.to-l.y)*Math.min(46*dt,Math.abs(l.to-l.y));const R=[p,s,...G.foes].filter(on);l.y+=d;for(const q of R){q.y=l.y}if(Math.abs(l.y-l.to)<.05){l.y=l.to;l.to=undefined;SND.play('hebel');if(l.y===l.y0)for(const q of[p,s])if(Math.abs(q.x-l.x)<l.w/2&&q.y>l.y&&q.y<l.y+20){q.y=l.y;q.vy=0}}}}
 for(const z of G.zones){if(!z.on)continue;for(const q of[p,s]){if(q.dead)continue;if(z.fl){if(q.x>z.x0-4&&q.x<z.x1+4&&q.y>z.y-z.h&&q.y<=z.y+3){if(q===p)hurtP(z.k==='saeure'?9:8,p.x<(z.x0+z.x1)/2?-1:1,z.k==='saeure'?0:50);else if(z.k!=='saeure')hurtS(5)}}else if(q===p&&q.x>z.x0&&q.x<z.x1&&q.y>z.y-5){p.inv=0;hurtP(15);blood(p.x,p.y,14,'rot');if(!p.dead&&p.safe){p.x=p.safe[0];p.y=p.safe[1];p.vx=p.vy=0;p.inv=1;p.slam=false;G.rings.push({x:p.x,y:p.y-20,r:4,m:40,l:.3,c:'#ffcf8a'})}}}
   if(z.k==='flamme'){for(let i=0;i<2;i++)part({x:(z.x0+z.x1)/2+rnd(-5,5),y:z.y-2,vx:rnd(-16,16),vy:-rnd(110,190),g:0,l:rnd(.15,.36),c:pick(['#fff0b0','#ffb13b','#ff6a22','#c0301a']),s:pick([2,3,4]),k:'funke'});for(const e of G.foes)if(!e.dead&&!FOE[e.t].fly&&Math.abs(e.x-(z.x0+z.x1)/2)<9&&Math.abs(e.y-z.y)<30&&G.t%.2<dt)hurtFoe(e,6,{k:'flamme',dir:0})}
   if(z.k==='geysir'&&Math.random()<.9)for(let i=0;i<2;i++)part({x:(z.x0+z.x1)/2+rnd(-4,4),y:z.y-2,vx:rnd(-24,24),vy:-rnd(160,250),g:330,l:rnd(.3,.7),c:pick(['#ffb443','#b28035','#ffd9a0']),s:pick([2,2,3]),k:'funke'})}
 for(let i=G.pud.length-1;i>=0;i--){const d=G.pud[i];d.l-=dt;d.t-=dt;if(d.t<=0){for(const q of[p,s])if(Math.abs(q.x-d.x)<15&&Math.abs(q.y-d.y)<8){d.t=.5;q===p?hurtP(4):hurtS(3)}}if(d.l<=0)G.pud.splice(i,1)}
 for(let i=G.items.length-1;i>=0;i--){const t=G.items[i];t.t+=dt;t.l-=dt;if(!t.fix){t.vy=Math.min(t.vy+500*dt,250);t.x+=t.vx*dt;const f=groundBelow(t.x,t.y,3);if(t.vy>0&&f!==null&&t.y+t.vy*dt>=f-4){t.y=f-4;t.vy=0;t.vx=0}else t.y+=t.vy*dt}if(!p.dead&&Math.abs(t.x-p.x)<20&&t.y>p.y-48&&t.y<p.y+12&&(t.fix||t.vy>=0)&&pickup(t.k))G.items.splice(i,1);else if(t.l<0||t.y>H*T)G.items.splice(i,1)}
 // Auslöser
 for(const q of G.level.spawns)if(!q.done&&p.x>q.x){q.done=1;for(const[t,sd,d]of q.l)G.later.push({t:d,f:()=>spawnSide(t,sd)})}
 for(const q of G.level.texts)if(!q.done&&p.x>q.x){q.done=1;radio(q.w,q.s)}
 for(const a of G.level.arenas){if(a.done||a.on)continue;if(p.x>a.x0+(a.boss?70:60)&&s.x>a.x0+24&&p.x<a.x1&&Math.abs(p.y-a.y)<120&&!p.dead){a.on=1;G.arena=a;a.w=0;a.tw=.8;if(a.boss){closeGate(a.id);const b=spawnFoe(a.boss,a.bx,a.y-1,{awake:true,cd:2.2});G.boss=b;SND.play(a.boss==='gloeckner'?'grossglocke':'bruell');G.shake=8;G.ban={a:FOE[a.boss].boss,b:{mutter:'HEART OF THE SWARM',gloeckner:'VOICE OF THE HOLLOW CHOIR',belagerer:'THE GUN THAT WALKS'}[a.boss],l:3}}else radio('SEER','AN AMBUSH! STAY WITH ME!')}}
 if(G.arena){const a=G.arena;if(a.boss){if(!G.boss&&!a.done&&(a.id==='boss2'||p.pack)){a.done=1;if(a.id!=='boss2'){signal(a.id);G.arena=null}}}else{const al=G.foes.filter(e=>!e.dead&&e.ar).length;a.tw-=dt;if(a.tw<=0&&al<=(a.w<a.wl.length?1:0)){if(a.w<a.wl.length){a.wl[a.w].forEach((t,i)=>G.later.push({t:i*.4,f:()=>{const L=i%2===(a.w%2);const e=spawnFoe(t,L?a.x0+16:a.x1-18,a.y-1,{awake:true,ar:1});smoke(e.x,e.y-14,12,'#3a3036',1.3)}}));a.w++;a.tw=2.2}else{a.done=1;G.arena=null;signal(a.id);G.score+=500;pop(p.x,p.y-80,'AMBUSH REPELLED','#ffcf8a',500)}}}}}
function spawnSide(t,sd){const p=G.p,fly=FOE[t].fly,x0=sd==='L'?G.cam.x-26:G.cam.x+VW+26;let x=clamp(x0,40,W*T-40);if(G.arena)x=clamp(x,G.arena.x0+16,G.arena.x1-16);if(fly){spawnFoe(t,x,p.y-120,{awake:true});return}
 for(let k=0;k<14;k++){const xx=x+(sd==='L'?1:-1)*k*16;for(const q of[-40,-90,10,-150]){const g=groundBelow(xx,p.y+q,9);if(g!==null&&g>p.y-150&&!boxHit(xx,g-1,FOE[t].w,FOE[t].h)&&!G.zones.some(z=>z.on&&xx>z.x0-10&&xx<z.x1+10)){spawnFoe(t,xx,g-1,{awake:true});if(k)smoke(xx,g-10,10);return}}}}
function pickup(k){const p=G.p;if(k==='serum'){if(p.ser>=3&&p.hp>=p.max)return false;if(p.ser<3)p.ser++;else p.hp=Math.min(p.max,p.hp+55);SND.play('item');pop(p.x,p.y-60,'GENE VIAL','#ff7a90');return true}
 if(k==='munition'){const w=WO.filter(w=>WAF[w].max&&p.have[w]);if(w.length&&w.every(q=>p.am[q]>=ammoMax(q)))return false;for(const q of w)p.am[q]=Math.min(ammoMax(q),p.am[q]+Math.ceil(ammoMax(q)*.3));SND.play('item');pop(p.x,p.y-60,'AMMO','#c9d08a');return true}
 if(k==='turbine'){p.pack=true;p.fuel=1;SND.play('waffe');G.ban={a:'JUMP TURBINES',b:'JUMP IN MID-AIR, HOLD TO FLY',l:4};return true}
 if(WAF[k]){p.have[k]=1;p.am[k]=ammoMax(k);setWp(p,k);SND.play('waffe');G.ban={a:WAF[k].n,b:tt('SWITCH WITH R OR THE MOUSE WHEEL','THE GUN BUTTON SWITCHES WEAPONS'),l:3};return true}
 if(NAH[k]){p.klingen[k]=1;p.nah=k;SND.play('waffe');G.ban={a:NAH[k].n,b:p.klingen.saege&&p.klingen.blitz?tt('X SWAPS BLADES','THE BLADE BUTTON SWAPS BLADES'):tt('RIGHT MOUSE OR K','STRIKE BUTTON'),l:3};return true}return true}
// ----- Zeichnen der Welt -----
function drawWorld(g,cx,cy){const vis=(x,m=120)=>x>cx-m&&x<cx+VW+m;
 for(const d of G.deko)if(vis(d.x)){spr(g,d.s,d.f,d.x-cx,d.y-cy,false);if(d.s==='laterne')light(d.x+8,d.y-56,80,'#ffb45a',.75+.1*Math.sin(G.t*9+d.x));if(d.s==='kerzen')light(d.x,d.y-16,46,'#ffb45a',.6+.12*Math.sin(G.t*11+d.x));if(d.s==='wuchs')light(d.x,d.y-24,50,'#ffb443',.35)}
 for(const z of G.zones){const x0=Math.round(z.x0-cx),w=z.x1-z.x0;if(x0>VW+40||x0+w<-40)continue;const y=Math.round(z.y-cy);if(z.k==='stachel'){if(z.on)for(let x=0;x<w;x+=8){const h=9+(x*7%5);g.fillStyle='#1a1418';g.fillRect(x0+x+1,y-h,6,h);g.fillStyle='#8b8790';g.fillRect(x0+x+3,y-h-4,2,h+2);g.fillStyle='#c9c4c8';g.fillRect(x0+x+3,y-h-4,1,h);if(x%24===0){g.fillStyle='#6a1018';g.fillRect(x0+x+3,y-h-3,2,5)}}}
   else if(z.k==='saeure'){const q=z.on?0:Math.min(14,z.dr=(z.dr||0)+.12);if(q<14){for(let x=0;x<w;x+=2){const o=Math.sin(x*.15+G.t*3)*1.2+q;g.fillStyle='#0e5f58';g.fillRect(x0+x,y-14+o|0,2,15-o);g.fillStyle='#3cf0cf';g.fillRect(x0+x,y-14+o|0,2,2)}for(let x=30;x<w;x+=60)light(z.x0+x,z.y-10,50,'#3cf0cf',.5)}}
   else{g.fillStyle='#26262e';g.fillRect(x0-1,y-5,w+2,5);g.fillStyle=z.k==='flamme'?'#7a4a2c':'#8a4a9e';g.fillRect(x0+1,y-7,w-2,3);if(z.on)light((z.x0+z.x1)/2,z.y-24,64,z.k==='flamme'?'#ff8a3a':'#ffb443',.8)}}
 for(const o of G.objs){if(!vis(o.x))continue;const x=o.x-cx,y=o.y-cy,f=o.fl>0?{white:1}:null;
  if(o.t==='schrein'){const on=o.cp<=G.cp;spr(g,'schrein',on?1:0,x,y,false);if(on)light(o.x,o.y-32,90,'#ffcf6a',.9)}else if(o.t==='hebel'||o.t==='ventil'){spr(g,o.t,o.on?1:0,x,y,false);light(o.x,o.y-16,26,o.on?'#4fe07a':'#ff4a2a',.5)}else if(o.bar)spr(g,o.t==='geschwuer'?'ei':'barrikade',0,x,y,false,Object.assign({sc:o.t==='geschwuer'?1.4:1},f));
  else if(o.t==='tor'){g.save();g.beginPath();g.rect(x-20,y-80,40,80);g.clip();spr(g,'tor',0,x,y-o.off+1,false);g.restore()}
  else if(o.t==='bruecke'){for(let i=0;i<o.n;i++)spr(g,'bruecke',0,(o.c0+i)*T+8-cx,o.r*T+12-cy,false);if(!o.go){for(const q of[o.c0*T,(o.c1+1)*T]){g.fillStyle='#a8742e';g.fillRect(Math.round(q-cx)-2,y-2,4,6)}}}
  else if(o.t==='siegel'&&(!o.nurboss||o.an||o.done)){const a=o.akt?1:.55+.25*Math.sin(G.t*3);g.globalAlpha=o.done?.3:a;g.strokeStyle='#c79bff';g.lineWidth=1;for(const rr of[24,16]){g.beginPath();g.ellipse(x,y-1,rr,rr*.2,0,0,7);g.stroke()}g.globalAlpha=1;if(!o.done){for(let i=0;i<3;i++){const q=(G.t*.6+i/3)%1;g.globalAlpha=(1-q)*a;g.fillStyle='#e2ccff';g.fillRect(Math.round(x+Math.sin(i*2.4+G.t)*20),Math.round(y-q*40),1,3)}g.globalAlpha=1;light(o.x,o.y-10,o.akt?90:50,'#a86aff',.8)}}}
 for(const k of G.solids)if(vis(k.x))spr(g,'kiste',0,k.x-cx,k.y-cy+1,false);
 for(const l of G.lifts)if(vis(l.x)){const x=Math.round(l.x-cx),y=Math.round(l.y-cy);g.fillStyle='#1a161c';for(const q of[-26,24]){g.fillRect(x+q,y-260,2,260)}spr(g,'aufzug',0,x,y+13,false);light(l.x,l.y-4,46,'#ffb45a',.5)}
 for(const d of G.pud){const x=Math.round(d.x-cx),y=Math.round(d.y-cy);g.globalAlpha=Math.min(1,d.l);g.fillStyle='#b28035';g.fillRect(x-14,y-1,28,2);g.fillStyle='#ffb443';g.fillRect(x-10,y-2,20,1);g.globalAlpha=1;light(d.x,d.y,28,'#ffb443',.4)}
 for(const t of G.items)if(vis(t.x)&&(t.l>4||(t.l*8|0)%2)){const y=t.y-cy-3+Math.sin(t.t*3)*2,n=WAF[t.k]||NAH[t.k]?'w_'+t.k:t.k==='turbine'?'turbine_'+G.ord:t.k;if(t.fix||t.k==='blitz'||t.k==='turbine'){g.globalAlpha=.25+.1*Math.sin(t.t*4);g.fillStyle='#ffe0a0';g.fillRect(Math.round(t.x-cx)-9,Math.round(t.y-cy)-46,18,50);g.globalAlpha=1}spr(g,n,0,t.x-cx,y,false);light(t.x,t.y-8,40,t.k==='serum'?'#ff5a70':'#ffd890',.7)}}
