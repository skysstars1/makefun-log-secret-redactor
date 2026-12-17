import * as fs from 'fs';
import * as path from 'path';
const inDir='/input', outDir='/output';
fs.mkdirSync(outDir,{recursive:true});
for(const f of fs.readdirSync(inDir)){
  if(!f.endsWith('.in')) continue;
  let s=fs.readFileSync(path.join(inDir,f),'utf8');
  s=s.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g,'[EMAIL]');
  s=s.replace(/\b(?:\d[ -]?){13,19}\b/g,(m)=>{const d=m.replace(/\D/g,'');return d.length>=13&&d.length<=19?'[CARD]':m;});
  s=s.replace(/\b(?:sk|pk|api|key|token|secret)[-_][A-Za-z0-9\-_]{8,}\b/gi,'[KEY]');
  s=s.replace(/\b[A-Za-z0-9]{32,}\b/g,'[KEY]');
  fs.writeFileSync(path.join(outDir,f.replace(/\.in$/,'.out')),s);
}
