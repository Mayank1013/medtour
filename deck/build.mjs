// Builds ../index.html. Run: npm install && npm run build
import fs from 'node:fs';
process.chdir(new URL('.',import.meta.url).pathname);
import {geoContains} from 'd3-geo';
import {feature} from 'topojson-client';
const topo=JSON.parse(fs.readFileSync('node_modules/world-atlas/land-110m.json'));
const land=feature(topo,topo.objects.land);
const N=13000,pts=[],ga=Math.PI*(3-Math.sqrt(5));
for(let i=0;i<N;i++){
  const lat=Math.asin(1-2*(i+.5)/N)*180/Math.PI, lon=((i*ga*180/Math.PI)%360+540)%360-180;
  if(lat>-60 && geoContains(land,[lon,lat])) pts.push([+lon.toFixed(1),+lat.toFixed(1)]);
}
pts.push([57.55,-20.3]);
const range={latin:'U+0000-00FF,U+2013-2014,U+2018-201D,U+2022,U+2212',"latin-ext":'U+0100-02AF,U+20A0-20CF'};
const faces=[['Newsreader','newsreader','opsz','200 800'],['Geist','geist','wght','100 900'],['Geist Mono','geist-mono','wght','100 900']];
let css='';
for(const[fam,pkg,axis,w]of faces)for(const sub of Object.keys(range)){
  const b=fs.readFileSync(`node_modules/@fontsource-variable/${pkg}/files/${pkg}-${sub}-${axis}-normal.woff2`).toString('base64');
  css+=`@font-face{font-family:'${fam}';font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${b}) format('woff2');unicode-range:${range[sub]}}\n`;
}
const icon=n=>fs.readFileSync(`node_modules/lucide-static/icons/${n}.svg`,'utf8').replace(/<!--[\s\S]*?-->/g,'').replace(/\sclass="[^"]*"/,'').replace('<svg','<svg class="i" aria-hidden="true"').replace(/\s*\n\s*/g,' ').trim();
const img=f=>`data:image/${f.endsWith('webp')?'webp':'jpeg'};base64,`+fs.readFileSync('img/'+f).toString('base64');
let out=fs.readFileSync('template.html','utf8')
  .replace(/\{\{i:([a-z-]+)\}\}/g,(_,n)=>icon(n))
  .replace(/\{\{img:([a-z.]+)\}\}/g,(_,f)=>img(f))
  .replace('/*FONTS*/',()=>css).replace('/*LAND*/',()=>JSON.stringify(pts));
fs.writeFileSync('../index.html',out);
console.log('size KB',(out.length/1024|0));
