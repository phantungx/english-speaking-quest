// Tạo src/lexicon.json (phiên âm chuẩn ARPAbet từ CMU Pronouncing Dictionary) cho mọi từ trong nội dung.
import { dictionary as cmu } from 'cmu-pronouncing-dictionary';
import { writeFileSync } from 'node:fs';
import { WORLDS, PLACEMENT, tokenize } from '../src/content.ts';

const OVERRIDES = {
  ai: ['EY1 AY1'],
  "isn't": ['IH1 Z AH0 N T', 'IH1 Z AH0 N'],
  "it's": ['IH1 T S'],
  "everyone's": ['EH1 V R IY0 W AH2 N Z'],
  downtown: ['D AW1 N T AW1 N', 'D AW2 N T AW1 N'],
};

const items = [];
for (const w of Object.values(WORLDS)) for (const z of w.zones) for (const l of z) items.push(...l.items);
for (const p of PLACEMENT) items.push(...p.items);
const lex = {}; const missing = new Set();
for (const it of items) for (const { word: w } of tokenize(it.text)) {
  if (lex[w]) continue;
  if (OVERRIDES[w]) { lex[w] = OVERRIDES[w]; continue; }
  const v = [];
  for (const k of [w, `${w}(1)`, `${w}(2)`, `${w}(3)`]) if (cmu[k]) v.push(cmu[k]);
  if (!v.length) missing.add(w); else lex[w] = v;
}
if (missing.size) { console.error('Thiếu phiên âm:', [...missing].join(', ')); process.exit(1); }
writeFileSync(new URL('../src/lexicon.json', import.meta.url), JSON.stringify(lex));
console.log('lexicon words:', Object.keys(lex).length);
