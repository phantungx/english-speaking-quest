// Tạo src/lexicon.json (phiên âm chuẩn ARPAbet từ CMU Pronouncing Dictionary) cho mọi từ trong nội dung.
import { dictionary as cmu } from 'cmu-pronouncing-dictionary';
import { writeFileSync } from 'node:fs';
import { WORLDS, PLACEMENT, tokenize } from '../src/content.ts';
import { ALL_TOPICS } from '../src/speaking.ts';

const OVERRIDES = {
  organise: ['AO1 R G AH0 N AY2 Z'],
  ecofriendly: ['IY1 K OW0 F R EH1 N D L IY0', 'EH1 K OW0 F R EH1 N D L IY0'],
  maths: ['M AE1 TH S'],
  ai: ['EY1 AY1'],
  "isn't": ['IH1 Z AH0 N T', 'IH1 Z AH0 N'],
  "it's": ['IH1 T S'],
  "everyone's": ['EH1 V R IY0 W AH2 N Z'],
  // Tên riêng và từ viết theo kiểu Anh trong đề cương
  tri: ['T R IY1'],
  anh: ['AA1 N', 'AE1 N'],
  sseayp: ['EH1 S EH1 S IY1 EY1 W AY1 P IY1', 'S IY1 Y AE2 P'],
  urbanisation: ['ER2 B AH0 N AH0 Z EY1 SH AH0 N'],
  downtown: ['D AW1 N T AW1 N', 'D AW2 N T AW1 N'],
};

const items = [];
for (const w of Object.values(WORLDS)) for (const z of w.zones) for (const l of z) items.push(...l.items);
for (const p of PLACEMENT) items.push(...p.items);
for (const t of ALL_TOPICS) items.push(...t.items);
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
