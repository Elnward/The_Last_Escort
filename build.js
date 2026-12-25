// Baut aus src/ und assets/ eine einzige HTML-Datei:  node build.js
const fs=require('fs'),p=require('path'),A=p.join(__dirname,'assets'),S=p.join(__dirname,'src');
const assets={};for(const f of fs.readdirSync(A))if(f.endsWith('.png'))assets[f.slice(0,-4)]='data:image/png;base64,'+fs.readFileSync(p.join(A,f)).toString('base64');
const js=fs.readdirSync(S).filter(f=>f.endsWith('.js')).sort().map(f=>fs.readFileSync(p.join(S,f),'utf8').replace(/^'use strict';/,'')).join('\n');
const html=`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>The Last Escort</title><style>html,body{margin:0;height:100%;background:#050307;overflow:hidden}body{display:flex;align-items:center;justify-content:center}canvas{image-rendering:pixelated;image-rendering:crisp-edges;image-rendering:pixelated;display:block}#l{position:fixed;color:#c9a898;font:14px monospace}</style></head><body><canvas id="c"></canvas><div id="l">Donning armour …</div><script>
const ASSETS=${JSON.stringify(assets)};
const SPR=${fs.readFileSync(p.join(A,'sprites.json'),'utf8')};
${js}
</script></body></html>`;
fs.writeFileSync(p.join(__dirname,'index.html'),html);console.log((html.length/1048576).toFixed(2)+' MB');
