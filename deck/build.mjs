// Builds ../index.html. Run: npm install && npm run build
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
const here=path.dirname(new URL(import.meta.url).pathname);
const require=createRequire(path.join(process.env.DEPS||here,'package.json'));
const {geoContains}=await import(require.resolve('d3-geo'));
const {feature}=await import(require.resolve('topojson-client'));
const mod=p=>path.join(process.env.DEPS||here,'node_modules',p);
const topo=JSON.parse(fs.readFileSync(mod('world-atlas/land-110m.json')));
const land=feature(topo,topo.objects.land);
const N=13000,pts=[],ga=Math.PI*(3-Math.sqrt(5));
for(let i=0;i<N;i++){
  const lat=Math.asin(1-2*(i+.5)/N)*180/Math.PI, lon=((i*ga*180/Math.PI)%360+540)%360-180;
  if(lat>-60 && geoContains(land,[lon,lat])) pts.push([+lon.toFixed(1),+lat.toFixed(1)]);
}
pts.push([57.55,-20.3]);
const range={latin:'U+0000-00FF,U+2013-2014,U+2018-201D,U+2022,U+2212',"latin-ext":'U+0100-02AF,U+20A0-20CF'};
const faces=[['Newsreader','newsreader','opsz','200 800'],['Geist','geist','wght','100 900'],['Geist Mono','geist-mono','wght','100 900']];
let fonts='';
for(const[fam,pkg,axis,w]of faces)for(const sub of Object.keys(range)){
  const b=fs.readFileSync(mod(`@fontsource-variable/${pkg}/files/${pkg}-${sub}-${axis}-normal.woff2`)).toString('base64');
  fonts+=`@font-face{font-family:'${fam}';font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${b}) format('woff2');unicode-range:${range[sub]}}\n`;
}
const icon=n=>fs.readFileSync(mod(`lucide-static/icons/${n}.svg`),'utf8').replace(/<!--[\s\S]*?-->/g,'').replace(/\sclass="[^"]*"/,'').replace('<svg','<svg class="i" aria-hidden="true"').replace(/\s*\n\s*/g,' ').trim();
const img=f=>`data:image/${f.endsWith('webp')?'webp':'jpeg'};base64,`+fs.readFileSync(path.join(here,'img',f)).toString('base64');
const read=f=>fs.readFileSync(path.join(here,f),'utf8');
let out=read('template.html')
  .replace(/\{\{inc:([a-z.]+)\}\}/g,(_,f)=>read(f).trimEnd())
  .replace(/\{\{i:([a-z0-9-]+)\}\}/g,(_,n)=>icon(n))
  .replace(/\{\{img:([a-z.]+)\}\}/g,(_,f)=>img(f))
  .replace('/*FONTS*/',()=>fonts).replace('/*LAND*/',()=>JSON.stringify(pts));
const left=out.match(/\{\{[^}]{0,40}\}\}/);if(left)throw new Error('unfilled '+left[0]);
const dest=process.env.OUT||path.join(here,'..','index.html');
fs.writeFileSync(dest,out);
console.log('size KB',(out.length/1024|0),'->',dest);
