import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const f = readdirSync('/input').find((n) => n.endsWith('.in'));
let s = readFileSync('/input/' + f, 'latin1');
if (s.includes('_')) s = s.replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]');
if (s.includes('@')) s = s.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]');
s = s.replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');
writeFileSync('/output/' + f.slice(0, -3) + '.out', s, 'latin1');
