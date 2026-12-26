// Baut aus src/ und assets/ eine einzige HTML-Datei:  node build.js
// Die Seite erkennt Touch-Geräte selbst. Nur dort läuft src/7_touch.js. Zum Ausprobieren am PC: index.html?touch
const fs=require('fs'),p=require('path'),A=p.join(__dirname,'assets'),S=p.join(__dirname,'src');
const assets={};for(const f of fs.readdirSync(A))if(f.endsWith('.png'))assets[f.slice(0,-4)]='data:image/png;base64,'+fs.readFileSync(p.join(A,f)).toString('base64');
const lies=f=>fs.readFileSync(p.join(S,f),'utf8').replace(/^'use strict';/,'');
const js=fs.readdirSync(S).filter(f=>f.endsWith('.js')&&f!=='7_touch.js').sort().map(lies).join('\n');
const html=`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="theme-color" content="#050307"><title>The Last Escort</title><style>html,body{margin:0;height:100%;background:#050307;overflow:hidden}body{display:flex;align-items:center;justify-content:center}canvas{image-rendering:pixelated;image-rendering:crisp-edges;image-rendering:pixelated;display:block}#l{position:fixed;color:#c9a898;font:14px monospace}html.touch,.touch body{position:fixed;inset:0;touch-action:none;overscroll-behavior:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}.t{position:fixed;pointer-events:none;visibility:hidden}.spiel .t{visibility:visible}</style></head><body><canvas id="c"></canvas><div id="l">Donning armour …</div><script>
const TOUCH=/[?&]touch/.test(location.search)||navigator.maxTouchPoints>0&&matchMedia('(pointer:coarse)').matches;
if(TOUCH)document.documentElement.className='touch';
const ASSETS=${JSON.stringify(assets)};
const SPR=${fs.readFileSync(p.join(A,'sprites.json'),'utf8')};
${js}
</script><script type="text/plain" id="touch">
${lies('7_touch.js')}
</script><script>if(TOUCH){const s=document.createElement('script');s.textContent=document.getElementById('touch').textContent;document.body.appendChild(s)}</script></body></html>`;
fs.writeFileSync(p.join(__dirname,'index.html'),html);console.log((html.length/1048576).toFixed(2)+' MB');
