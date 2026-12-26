'use strict';
// ===== Nur Handy-Fassung: zwei Daumen-Sticks (links laufen und fliegen, rechts schießen), Kombo-Flächen am rechten Rand, Anordnung für Hoch- und Querformat =====
const TP={b:{},z:[],zx:0,T:new Map(),Z:new Map(),held:{},st:null,sr:null,hist:[],rep:0,hoch:false,s:1,u:1,eng:false,R:52,ende:0};
const TK={melee:'melee',use:'use',vial:'heal',seer:'halt',gun:'next',blade:'swap',pause:'pause'};
const TNAME={metz:'SPIN',riss:'TEAR',beine:'LEGS',blank:'BLAST',guil:'DASH',ripper:'RIP',schaedel:'SMASH'};
const tEl=(w,h)=>{const[c,x]=mk(w,h);c.className='t';document.body.appendChild(c);return[c,x]};
const tRand=document.createElement('div');tRand.style.cssText='position:fixed;visibility:hidden;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';document.body.appendChild(tRand);
layoutTouch=()=>{const w=innerWidth,h=innerHeight,q=getComputedStyle(tRand),[st,sr,sb,sl]=['Top','Right','Bottom','Left'].map(k=>parseFloat(q['padding'+k])||0),hoch=TP.hoch=h>w;
 const s=TP.s=hoch?Math.min(w/VW,h*.5/VH):Math.min(w/VW,h/VH),cw=VW*s,ch=VH*s,x0=(w-cw)/2,y0=hoch?st:(h-ch)/2,cb=y0+ch;
 cv.style.cssText=`position:fixed;left:${x0}px;top:${y0}px;width:${cw}px;height:${ch}px`;
 const P={};let u;
 if(hoch){u=clamp(Math.min(w/390,(h-cb)/372),.6,1.7);const b=h-Math.max(14*u,sb),y=cb+34*u,zx=TP.zx=w-60*u;
  TP.home=[80*u,b-88*u];TP.hr=[zx-76*u,b-88*u];P.melee=[zx-104*u,b-190*u,34];P.use=[zx-190*u,b-196*u,28];TP.zr=[zx,b-290*u,w-4-zx,292*u];['vial','gun','blade','seer','pause'].forEach((n,i)=>P[n]=[w*(i+.5)/5,y,24]);TP.eng=false}
 else{u=clamp(Math.min(h/390,w/760),.7,1.7);const b=h-Math.max(8*u,sb*.6),zx=TP.zx=w-Math.max(66*u,sr*.6+44*u),lx=Math.max(sl,8*u);
  TP.home=[lx+66*u,b-68*u];TP.hr=[zx-80*u,b-72*u];P.melee=[TP.hr[0]-98*u,b-35*u,33];P.use=[TP.hr[0]-168*u,b-31*u,28];const zy=Math.max(h*.27,50*u+st);TP.zr=[zx,zy,w-Math.max(4*u,sr*.35)-zx,b+2*u-zy];
  const y=b-(68+52+30)*u,x=lx+24*u;P.vial=[x,y,24];P.seer=[x,y-51*u,24];P.gun=[x+52*u,y,24];P.blade=[x+52*u,y-51*u,24];
  P.pause=[w-Math.max(24*u,sr*.5),24*u+st,20];TP.eng=x0+cw>w-48*u}
 TP.u=u;TP.R=52*u;
 for(const n in P){const[x,y,r]=P[n],f=n==='gun'||n==='blade'||n==='seer'||n==='vial'?1.25:1.5,d=Math.round(2*r/f),o=TP.b[n]=TP.b[n]||{};if(!o.c)[o.c,o.g]=tEl(d,d);o.c.width=o.c.height=d;o.g.imageSmoothingEnabled=false;Object.assign(o,{x,y,r:r*u,d,key:''});o.c.style.cssText+=`;left:${x-r*u}px;top:${y-r*u}px;width:${2*r*u}px;height:${2*r*u}px`}
 {const[zx,zy,zw,zh]=TP.zr,q=zh/4;for(let i=0;i<4;i++){const o=TP.z[i]=TP.z[i]||{};if(!o.c)[o.c,o.g]=tEl(9,9);o.d=Math.round(zw/1.5/u);o.e=Math.round((q-4*u)/1.5/u);o.c.width=o.d;o.c.height=o.e;o.g.imageSmoothingEnabled=false;o.key='';o.c.style.cssText+=`;left:${zx}px;top:${zy+i*q}px;width:${zw}px;height:${q-4*u}px`}}
 if(!TP.dreh){const d=TP.dreh=document.createElement('div');d.textContent='Turn your phone sideways for a bigger picture';d.style.cssText='position:fixed;left:0;right:0;text-align:center;color:#9a8c80;font:13px monospace;pointer-events:none';document.body.appendChild(d)}TP.dreh.style.display=hoch&&h-cb>330*u?'block':'none';TP.dreh.style.top=cb+74*u+'px';
 if(!TP.ring){TP.ring=tEl(70,70);TP.kn=tEl(34,34);TP.ring2=tEl(70,70);TP.kn2=tEl(34,34);TP.sk=''}
 for(const[c,d]of[[TP.ring[0],TP.R*2],[TP.kn[0],TP.R],[TP.ring2[0],TP.R*2],[TP.kn2[0],TP.R]]){c.style.width=c.style.height=d+'px';c.style.left=c.style.top=-d/2+'px'}
 frei();TP.sicht=null};
function frei(){TP.st=TP.sr=null;TP.T.clear();TP.Z.clear();anwenden()}
// --- Zeichnen der Tasten, nur wenn sich ihr Zustand ändert ---
function scheibe(g,d,rim,an,fill){const r=d/2;g.clearRect(0,0,d,d);for(let y=0;y<d;y++)for(let x=0;x<d;x++){const q=hyp(x+.5-r,y+.5-r);if(q>r)continue;const e=d>44?3:2;g.fillStyle=q>r-1?'#0a0710':q>r-1-e?rim:an?rim:fill||'#140d16';g.globalAlpha=q>r-1-e?.95:an?.55:.62;g.fillRect(x,y,1,1)}g.globalAlpha=1;for(let i=0;i<4;i++){const a=.785+i*1.571;g.fillStyle='#0a0710';g.fillRect(Math.round(r+Math.cos(a)*(r-2.5))-1,Math.round(r+Math.sin(a)*(r-2.5))-1,2,2)}}
function tTaste(n,o){const p=G.p,s=G.s,g=o.g,m=o.d/2|0,an=!!TP.held[TK[n]]||[...TP.T.values()].some(t=>t.b===n),oc=ORDEN[G.ord].c;let da=true,k='';
 if(n==='melee')k=p.nah;else if(n==='vial')k=p.ser+(p.hp<p.max*.45&&p.ser?'!':'');else if(n==='seer')k=s.mode;
 else if(n==='gun'){da=WO.filter(w=>p.have[w]).length>1;k=p.wp}else if(n==='blade'){da=!!(p.klingen.saege&&p.klingen.blitz);k=p.nah}else if(n==='use')da=!!G.use;
 k+=an+G.ord+da;if(k===o.key)return;o.key=k;o.da=da;o.c.style.display=da?'block':'none';if(!da)return;const L=(t,y,c='#ffe9c0')=>text(g,t,m+.5,y,c,{al:'c'}),bild=(w,y)=>{g.save();g.beginPath();g.arc(m,m,m-3,0,7);g.clip();g.drawImage(IMG[w],m-24,y);g.restore()};
 if(n==='melee'){scheibe(g,o.d,oc,an);g.fillStyle='#ffe9c0';for(let i=0;i<14;i++){const w=i<3||i>10?1:3;g.fillRect(m-9+i,m-14+Math.round(i*i/15),w,2)}L('STRIKE',m+4)}
 else if(n==='vial'){const h=k.includes('!');scheibe(g,o.d,p.ser?h?'#ff5a4a':'#c8707e':'#4a3e44',an);g.globalAlpha=p.ser?1:.35;g.drawImage(IMG.serum,m-15,m-12);g.globalAlpha=1;text(g,'×'+p.ser,m+8,m-4,p.ser?'#ffe9c0':'#8a7c78',{al:'c'})}
 else if(n==='seer'){const w=s.mode==='halt';scheibe(g,o.d,w?'#ffcf6a':'#a86aff',an);g.save();g.beginPath();g.arc(m,m,m-3,0,7);g.clip();const f=frameOf('seherin',w?'halt':'idle',0),S=SPR.seherin;g.drawImage(IMG.seherin,(f%S.cols)*S.w,(f/S.cols|0)*S.h,S.w,S.h,m-28,w?m-38:m-22,S.w,S.h);g.restore();g.fillStyle='#0a0710';g.globalAlpha=.7;g.fillRect(m-13,o.d-14,27,9);g.globalAlpha=1;L(w?'COME':'WAIT',o.d-15,w?'#ffcf6a':'#d9b8ff')}
 else if(n==='gun'){scheibe(g,o.d,'#c9a86a',an);let i=WO.indexOf(p.wp);do i=(i+1)%4;while(!p.have[WO[i]]);bild('w_'+WO[i],m-15);L('GUN',m+5)}
 else if(n==='blade'){scheibe(g,o.d,'#c9a86a',an);bild('w_'+(p.nah==='saege'?'blitz':'saege'),m-15);L('BLADE',m+5)}
 else if(n==='use'){scheibe(g,o.d,'#ffcf6a',an,'#4a3414');L('USE',m-4,'#fff0c8')}
 else{scheibe(g,o.d,'#9a8c80',an);g.fillStyle='#ffe9c0';g.fillRect(m-4,m-5,3,10);g.fillRect(m+2,m-5,3,10)}}
// Kombo-Fläche: eckig, damit man sie blind trifft
function tFlaeche(i,o){const p=G.p,z=zifferZiel(p,i+1),c=p.kc[z]||0,an=!!TP.held['k'+(i+1)],h=z==='riss'||z==='blank',k=z+Math.ceil(c/KC[z]*10||0)+an;if(k===o.key)return;o.key=k;const g=o.g,W=o.d,H=o.e,m=W/2|0,y=(H>>1)-13,rim=c>0?'#4a3e44':h?'#ff5a4a':'#c9a86a';g.clearRect(0,0,W,H);
 g.globalAlpha=an?.6:.62;g.fillStyle=an?rim:'#140d16';g.fillRect(1,1,W-2,H-2);if(c>0){g.fillStyle='#5a2a2e';const q=Math.round((H-6)*c/KC[z]);g.fillRect(3,H-3-q,W-6,q)}g.globalAlpha=.95;g.fillStyle=rim;g.fillRect(1,0,W-2,2);g.fillRect(1,H-2,W-2,2);g.fillRect(0,1,2,H-2);g.fillRect(W-2,1,2,H-2);g.globalAlpha=1;for(const[a,b]of[[4,4],[W-6,4],[4,H-6],[W-6,H-6]]){g.fillStyle=rim;g.fillRect(a,b,2,2)}
 text(g,i+1,m+1,y,c>0?'#8a7c78':h?'#ff8a6a':'#ffe0a0',{al:'c',z:2});text(g,TNAME[z],m+.5,y+18,c>0?'#8a7c78':h?'#ff8a6a':'#e6dcc6',{al:'c'})}
// Eine Fläche zählt erst nach kurzem Verweilen, damit Drüberwischen nichts auslöst. Danach gilt die Blickrichtung von vor dem Rüberziehen
function flaecheAn(s){s.zak=true;TP.rep=performance.now();const a=TP.hist.find(q=>q.t>=G.t-.24);if(a&&G.p&&!G.p.mel&&!G.p.tear)G.p.face=a.f;if(navigator.vibrate)try{navigator.vibrate(12)}catch(_){}anwenden()}
function touchBild(){const an=G.mode==='play'&&!G.won;if(an!==TP.sicht){TP.sicht=an;document.body.classList.toggle('spiel',an);if(!an)frei()}if(!an)return;
 const jetzt=performance.now(),r=TP.sr;TP.hist.push({t:G.t,f:G.p.face});while(TP.hist.length&&(TP.hist[0].t<G.t-.3||TP.hist[0].t>G.t))TP.hist.shift();if(r&&r.z&&!r.zak&&jetzt-r.zt>45)flaecheAn(r);
 if(jetzt-TP.rep>480){TP.rep=jetzt;for(let i=1;i<5;i++)if(TP.held['k'+i])KP['k'+i]=1}
 TP.z.forEach((o,i)=>tFlaeche(i,o));
 for(const n in TP.b)tTaste(n,TP.b[n]);
 const oc=ORDEN[G.ord].c;if(TP.sk!==oc){TP.sk=oc;scheibe(TP.ring[1],70,oc,false);const g=TP.ring[1];g.fillStyle=oc;for(const[a,b]of[[0,-1],[0,1],[-1,0],[1,0]])for(let i=0;i<4;i++){const w=i*2+1;if(a)g.fillRect(35+a*(28-i),35-i,1,w);else g.fillRect(35-i,35+b*(28-i),w,1)}scheibe(TP.kn[1],34,oc,true);const c2='#e0763a',h=TP.ring2[1];scheibe(h,70,c2,false);h.fillStyle=c2;for(const[a,b]of[[0,-1],[0,1],[-1,0],[1,0]])for(let i=0;i<4;i++){const w=i*2+1;if(a)h.fillRect(35+a*(28-i),35-i,1,w);else h.fillRect(35-i,35+b*(28-i),w,1)}scheibe(TP.kn2[1],34,c2,true);text(TP.kn2[1],'FIRE',17.5,12,'#fff0c8',{al:'c'})}
 for(const[t,hm,rg,kn]of[[TP.st,TP.home,TP.ring,TP.kn],[TP.sr,TP.hr,TP.ring2,TP.kn2]]){const[x,y]=t?[t.x0,t.y0]:hm;rg[0].style.transform=`translate(${x}px,${y}px)`;kn[0].style.transform=t?`translate(${x+t.kx}px,${y+t.ky}px)`:`translate(${x}px,${y}px)`}}
// --- Finger auswerten: Aus allen Berührungen entsteht der Tastenzustand ---
function anwenden(){const w={};for(const t of TP.T.values())w[TK[t.b]]=1;for(const z of TP.Z.values())w['k'+z]=1;const s=TP.st,r=TP.sr;if(s){if(s.l)w.left=1;if(s.r)w.right=1;if(s.u)w.jump=1;if(s.d)w.down=1}
 zielZug=null;if(r){if(r.z){if(r.zak)w['k'+r.z]=1}else{w.fire=1;zielZug=r.zug}}
 for(const k in w)if(!TP.held[k]){TP.held[k]=1;if(!K[k])KP[k]=1;K[k]=1}for(const k in TP.held)if(!w[k]){delete TP.held[k];K[k]=0}}
function tTreffer(x,y,rand){let b=null,bd=1e9;for(const n in TP.b){const o=TP.b[n];if(!o.da)continue;const d=hyp(x-o.x,y-o.y)-o.r;if(d<rand&&d<bd){bd=d;b=n}}return b}
const flaeche=y=>clamp(Math.floor((y-TP.zr[1])/(TP.zr[3]/4)),0,3)+1;
function knauf(t,dx,dy,d){const R=TP.R,q=d>R*.62?R*.62/d:1;t.kx=dx*q;t.ky=dy*q}
// Linker Stick: laufen, hoch = springen und fliegen, runter = fallen und stampfen
function stick(t,x,y){const R=TP.R;let dx=x-t.x0,dy=y-t.y0,d=hyp(dx,dy);if(d>R*1.2){const q=(d-R*1.2)/d;t.x0+=dx*q;t.y0+=dy*q;dx=x-t.x0;dy=y-t.y0;d=R*1.2}knauf(t,dx,dy,d);const a=Math.abs(dx),v=Math.abs(dy);
 t.r=dx>R*(t.r?.16:.26)&&a>v*.3;t.l=-dx>R*(t.l?.16:.26)&&a>v*.3;t.u=-dy>R*(t.u?.32:.5)&&a<v*(t.u?2.6:1.7);t.d=dy>R*(t.d?.4:.62)&&a<v*(t.d?1.3:.9)}
// Rechter Stick: in der Mitte zielt der Ritter selbst, gedrückt schießt er in die Richtung, am rechten Rand liegen die Kombos
function schuss(t,x,y){const dx=x-t.x0,dy=y-t.y0,d=hyp(dx,dy),R=TP.R;knauf(t,dx,dy,d);t.zug=d>R*(t.zug?.2:.3)?[dx/d,dy/d]:null;const z=x>TP.zx-(t.z?8*TP.u:0)?flaeche(y):0;if(z!==t.z){t.z=z;t.zak=false;t.zt=performance.now()}}
const tStop=e=>{if(e.cancelable)e.preventDefault()};
addEventListener('touchstart',e=>{tStop(e);finger=true;aimMouse=false;SND.init();
 for(const t of e.changedTouches){const x=t.clientX,y=t.clientY;
  if(G.mode!=='play'){mp(t);mouse.lp=1;continue}
  const R=TP.R,u=TP.u,b=tTreffer(x,y,9*u);if(b){TP.T.set(t.identifier,{b});continue}
  if(x>TP.zx&&y>TP.zr[1]-6*u){TP.Z.set(t.identifier,flaeche(y));TP.rep=performance.now();continue}
  if(y<(TP.hoch?TP.home[1]-R*2:innerHeight*.28))continue;
  if(x<innerWidth*(TP.hoch?.46:.44)){if(!TP.st){TP.st={id:t.identifier,x0:Math.max(x,R*.8),y0:Math.min(y,innerHeight-R*.7)};stick(TP.st,x,y)}}
  else if(!TP.sr){TP.sr={id:t.identifier,x0:Math.min(x,TP.zx-R-12*u),y0:Math.min(y,innerHeight-R*.7),z:0,zug:null};schuss(TP.sr,x,y)}}
 anwenden()},{passive:false});
addEventListener('touchmove',e=>{tStop(e);for(const t of e.changedTouches){const x=t.clientX,y=t.clientY;if(TP.st&&TP.st.id===t.identifier){stick(TP.st,x,y);continue}
  if(TP.sr&&TP.sr.id===t.identifier)schuss(TP.sr,x,y);else if(TP.Z.has(t.identifier)&&x>TP.zx-8*TP.u)TP.Z.set(t.identifier,flaeche(y))}
 anwenden()},{passive:false});
const tEnde=e=>{tStop(e);SND.init();if(e.type==='touchend'&&G.mode!=='play')vollbild();for(const t of e.changedTouches){if(TP.st&&TP.st.id===t.identifier)TP.st=null;const r=TP.sr;if(r&&r.id===t.identifier){if(r.z&&!r.zak)flaecheAn(r);TP.sr=null}TP.T.delete(t.identifier);TP.Z.delete(t.identifier)}anwenden()};
addEventListener('touchend',tEnde,{passive:false});addEventListener('touchcancel',tEnde,{passive:false});
for(const n of['gesturestart','dblclick','selectstart'])addEventListener(n,tStop,{passive:false});
document.addEventListener('visibilitychange',()=>{if(document.hidden){frei();if(G.mode==='play')G.mode='pause';if(SND.ac)SND.ac.suspend()}else if(SND.ac)SND.ac.resume()});
// Android: Vollbild und Querformat. iPhones bieten das Webseiten nicht an, dort bleibt es beim normalen Fenster
function vollbild(){const d=document.documentElement;if(document.fullscreenElement||!d.requestFullscreen)return;try{const q=d.requestFullscreen({navigationUI:'hide'});if(q&&q.then)q.then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})).catch(()=>{})}catch(_){}}
addEventListener('orientationchange',()=>setTimeout(fit,250));if(window.visualViewport)visualViewport.addEventListener('resize',fit);fit();
// --- Menüs zum Antippen ---
function knopf(g,x,y,w,h,s,c='#ffe0a0'){g.globalAlpha=.8;g.fillStyle='#140d16';g.fillRect(x,y,w,h);g.globalAlpha=1;g.fillStyle='#6b5648';g.fillRect(x,y,w,1);g.fillRect(x,y+h-1,w,1);g.fillRect(x,y,1,h);g.fillRect(x+w-1,y,1,h);text(g,s,x+w/2,y+h/2-5,c,{al:'c'})}
const PZ=()=>['RESUME','CONTROLS','COMBOS',SND.mute?'SOUND ON':'MUTE SOUND',TP.ende?'TAP AGAIN TO END THE RUN':'END RUN AND RECORD SCORE'];
function pauseBild(g){text(g,'PAUSED',VW/2,26,'#ffe0a0',{al:'c',z:3});PZ().forEach((s,i)=>knopf(g,130,66+i*36,220,31,s,i===4&&TP.ende?'#ff8a6a':undefined))}
function pauseTipp(){const i=Math.floor((mouse.y-64)/36);if(!mouse.lp||mouse.x<120||mouse.x>360||i<0||i>4)return;SND.play('piep',.6);if(i===4&&!TP.ende){TP.ende=1;return}TP.ende=0;if(i===0)G.mode='play';if(i===1)KP.help=1;if(i===2)KP.combo=1;if(i===3)SND.mute=!SND.mute;if(i===4)KP.next=1}
const titelBild=g=>['CONTROLS','COMBOS',SND.mute?'SOUND ON':'MUTE SOUND'].forEach((s,i)=>knopf(g,78+i*110,247,104,20,s));
function titelTipp(){if(mouse.y<243)return;const i=clamp(Math.floor((mouse.x-75)/110),0,2);SND.play('piep',.6);if(i===2)SND.mute=!SND.mute;else{G.mode='hilfe';G.hs=i}}
