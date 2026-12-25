'use strict';
// ===== Soundtrack: verzerrte Industrial-Riffs, Doppelbass, Sägezahn-Sequenzer. Alles wird live erzeugt. =====
// Stufe 0 Menü, 1 Erkunden, 2 Kampf, 3 Boss. Zahl = Halbton über dem Grundton, "o" = ausklingend, "." = Pause
const RIFF={
 0:['0o . . . . . . . . . . . 1o . . .','0o . . . . . . . -2o . . . . . . .'],
 1:['0 . 0 . . 0 . 0 . . 0 . 3 . 1 .','0 . 0 . . 0 . 0 . . 0 . 6o . . .','0 . 0 . . 0 . 0 . . 0 . 3 . 1 .','-2o . . . . . 1o . . . . . 0 0 0 0'],
 2:['0 0 . 0 0 . 0 0 . 0 1o . . 0 6o .','0 0 . 0 0 . 0 0 . 0 3o . . 0 1o .','0 0 0 . 0 0 0 . 8o . . . 7o . . .','0 . 0 0 . 0 0 . 6o . 5o . 3o . 1o .','0 0 . 0 0 . 0 0 . 0 1o . . 0 6o .','0 0 . 0 0 . 0 0 . 0 3o . . 0 1o .','-2 -2 . -2 -2 . -2 . 1o . . . 6o . . .','0 0 0 0 1 1 1 1 3 3 3 3 6o . . .'],
 3:['0 0 0 0 1o . 0 0 0 0 6o . 0 0 5o .','0 0 0 0 1o . 0 0 8o . 7o . 6o . 3o .','0 0 0 0 1o . 0 0 0 0 6o . 0 0 5o .','-2 -2 -2 -2 1 1 1 1 3o . . . 6o . . .','0o . . . 1o . . . 6o . . . 5o . . .','0 0 0 0 0 0 0 0 8o . . . 7o . . .','0o . . . 1o . . . 9o . . . 8o . . .','0 0 1 1 3 3 6 6 7 7 8 8 11o . . .']};
for(const k in RIFF)RIFF[k]=RIFF[k].map(z=>z.split(' '));
const KICK={1:['x.....x...x.....','x.....x...x..x..'],2:['x.xx..x.x.xx..xx','x.xx..x.xxx.x.xx'],3:['xxxxxxxxxxxxxxxx','x.xxx.xxx.xxx.xx']};
const SEQ=[0,12,1,13,6,12,0,18,0,12,3,15,6,13,1,12],TAKT=[.125,.1,.0925,.082];
Object.assign(SND,{stufe:0,
 band(a){const kurve=(k,n=2048)=>{const c=new Float32Array(n);for(let i=0;i<n;i++){const x=i/(n-1)*2-1;c[i]=Math.tanh(k*x+.12*k*x*x)}return c},F=(type,f,q=.7,gain=0)=>{const n=a.createBiquadFilter();n.type=type;n.frequency.value=f;n.Q.value=q;n.gain.value=gain;return n},kette=(...n)=>{n.reduce((x,y)=>(x.connect(y),y))};
  // Doppelt eingespielte Gitarre links und rechts: Vorverstärker, Verzerrer, Boxenklang
  this.git=[-.8,.8].map((p,i)=>{const e=a.createGain(),w=a.createWaveShaper(),g=a.createGain(),pan=a.createStereoPanner();w.curve=kurve(i?26:21);w.oversample='2x';g.gain.value=.17;pan.pan.value=p;kette(e,F('highpass',190,.6),F('peaking',900,.8,7),w,F('highpass',115),F('peaking',300,.9,-7),F('peaking',i?1900:1550,.8,9),F('peaking',3100,1,6),F('lowpass',5200,.9),g,pan,this.mg);return e});
  const bw=a.createWaveShaper();bw.curve=kurve(4);this.bas=a.createGain();const bg=a.createGain();bg.gain.value=.17;kette(this.bas,bw,F('peaking',800,1,6),F('lowpass',1300),bg,this.mg);
  // Fläche und Sequenzer ducken sich bei jedem Schlag der Basstrommel weg
  this.pumpe=a.createGain();this.pumpe.connect(this.mg);this.fil=F('lowpass',900,9);const sw=a.createWaveShaper();sw.curve=kurve(3);const sg=a.createGain();sg.gain.value=.17;kette(this.fil,sw,sg,this.pumpe);sg.connect(this.rv);this.bd=a},
 ton(ziel,t,d,f,v,type='sawtooth',f1){const a=this.ac,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.setValueAtTime(v,t+Math.max(.005,d*.75));g.gain.linearRampToValueAtTime(0,t+d);o.connect(g);g.connect(ziel);o.start(t);o.stop(t+d+.02)},
 riff(t,n,d,offen,v){const f=61.74*Math.pow(2,n/12);this.git.forEach((z,i)=>{const s=i?1.004:.997;for(const[m,w]of offen?[[1,.5],[1.4983,.42],[2,.3]]:[[1,.55],[1.4983,.4]])this.ton(z,t+i*.006,d,f*m*s,w*v)});if(!offen)this.dn(t,.02,2600,.09*v,'bandpass');this.ton(this.bas,t,d,f,.8*v)},
 bass(t,v){this.osc(t,.17,170,38,.95*v,'sine',this.mg);this.osc(t,.02,1800,300,.22*v,'square',this.mg);const g=this.pumpe.gain;g.setValueAtTime(.35,t);g.linearRampToValueAtTime(1,t+.12)},
 snare(t,v){this.dn(t,.17,1900,.75*v);this.dn(t,.1,5200,.34*v,'highpass');this.osc(t,.1,240,130,.4*v,'triangle',this.mg)},
 blech(t,v){for(const f of[311,467,713,1129])this.osc(t,.16,f,f*.985,.05*v,'square',this.mg);this.dn(t,.05,4200,.2*v)},
 music(stufe,bis){if(!this.ac)return;const a=this.ac;if(this.bd!==a)this.band(a);if(bis===undefined)this.mg.gain.setTargetAtTime(this.mute?0:.36,a.currentTime,.1);if(this.nt<a.currentTime-.5)this.nt=a.currentTime+.05;const ende=bis===undefined?a.currentTime+.25:bis;
  while(this.nt<ende){const t=this.nt;let st=this.bar%16;
   if(stufe!==this.stufe&&(st===0||stufe>this.stufe&&st%4===0)){this.stufe=stufe;this.bar=0;st=0;if(stufe>1){this.dn(t,1.6,5200,.5,'highpass');this.osc(t,.9,95,26,.8,'sine',this.mg)}}
   const L=this.stufe,bar=this.bar>>4,q=TAKT[L],R=RIFF[L],Z=R[bar%R.length],w=Z[st];
   if(w!=='.'){const offen=w.endsWith('o');let n=1;while(st+n<16&&Z[st+n]==='.')n++;this.riff(t,parseInt(w),offen?q*n*.96:q*(L===1?.8:.62),offen,[.5,.62,1,1][L])}
   if(L){const k=KICK[L],v=L===1?.75:1;if(k[bar%k.length][st]==='x')this.bass(t,v*(L===3&&st%2?.72:1));const fill=bar%4===3&&st>11;
    if(L===1?st===8:st===4||st===12)this.snare(t,v);else if(fill&&L>1)this.snare(t,.45+.14*(st-11));
    if(st%2===0)this.dn(t,st%4===2?.09:.03,7400,L===1?.07:.12,'highpass');if(st===0&&bar%(L===3?2:4)===0)this.dn(t,1.3,5600,.34,'highpass');if(st===14&&bar%2||L===3&&st===6)this.blech(t,v)}else{if(st===0)this.bass(t,.9);if(st===8&&bar%2)this.blech(t,.8)}
   // Sequenzer: kalter Sägezahn mit fahrendem Filter
   {const x=(this.bar%128)/128;this.fil.frequency.setTargetAtTime((L>1?700:380)+(L>1?3000:1500)*Math.pow(Math.sin(x*Math.PI),2)+(st%4===0?500:0),t,.02);if(L||st%2===0)this.ton(this.fil,t,q*.7,123.47*Math.pow(2,SEQ[(st+(bar%4===3?5:0))%16]/12),L>1?.5:.42)}
   if(st===0&&bar%2===0)for(const[n,p]of[[0,.05],[1,.028],[6,.035]])this.ton(this.pumpe,t,q*31,123.47*Math.pow(2,n/12)*(1+p*.05),p*(L?1:1.4));
   if(L===3&&bar%4===2&&st===0)this.ton(this.rv,t,q*30,494,.075,'sawtooth',1397);if(L===2&&bar%8===7&&st===0)this.ton(this.rv,t,q*15,247,.07,'square',988);
   this.nt+=q;this.bar++}}});
