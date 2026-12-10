import { alignPhones, logSoftmax, assessWords } from '../src/align';
import { parseArpa, VOCAB } from '../src/phonemes';
const V = 44;
function synth(seq: string[], noise = 0.02) { // mỗi âm vị: 2 khung đỉnh + 3 khung blank
  const fr: number[][] = [];
  const blank = () => { const r = new Array(V).fill(-5); r[41] = 5; return r; };
  for (let i = 0; i < 5; i++) fr.push(blank());
  for (const s of seq) { const r = new Array(V).fill(-5); r[VOCAB.indexOf(s)] = 6; fr.push(r, r); fr.push(blank(), blank(), blank()); }
  const T = fr.length, L = new Float32Array(T * V); fr.forEach((r, t) => r.forEach((v, k) => (L[t * V + k] = v + Math.random() * noise)));
  return { lp: logSoftmax(L, T, V), T };
}
const think = parseArpa('TH IH1 NG K');
let { lp, T } = synth(['θ', 'ɪ', 'ŋ', 'k']);
console.log('correct:', alignPhones(lp, V, 0, T, think)!.map((p) => `${p.show}:${p.score.toFixed(2)}${p.heard ? '(' + p.heard + ')' : ''}`).join(' '));
({ lp, T } = synth(['t', 'ɪ', 'ŋ', 'k']));
console.log('t for θ:', alignPhones(lp, V, 0, T, think)!.map((p) => `${p.show}:${p.score.toFixed(2)}${p.heard ? '(' + p.heard + ')' : ''}`).join(' '));
({ lp, T } = synth(['θ', 'ɪ', 'ŋ']));
console.log('dropped k:', alignPhones(lp, V, 0, T, think)!.map((p) => `${p.show}:${p.score.toFixed(2)}`).join(' '));
({ lp, T } = synth(['d', 'ɪ', 's', 'aɪ', 'd', 'ɪ', 'd']));
const w = assessWords(lp, T, V, [{ text: 'decided', variants: ['D IH0 S AY1 D AH0 D', 'D IH0 S AY1 D IH0 D'].map(parseArpa) }]);
console.log('variants:', w![0].score.toFixed(2), w![0].phones.map((p) => p.show).join(''));
