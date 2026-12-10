// Chấm phát âm theo phương pháp GOP-CTC: căn chỉnh cưỡng bức (forced alignment) chuỗi âm vị chuẩn
// với đầu ra của mô hình nhận diện âm vị, rồi đo xác suất mô hình "nghe thấy" đúng âm vị chuẩn tại vị trí đó.
import { BLANK, SILENT_IDS, VOCAB, type Phone } from './phonemes';

export const FRAME_SEC = 0.02; // wav2vec2: 320 mẫu / 16 kHz

export function logSoftmax(logits: Float32Array, T: number, V: number): Float32Array {
  const out = new Float32Array(T * V);
  for (let t = 0; t < T; t++) {
    let m = -Infinity; for (let v = 0; v < V; v++) m = Math.max(m, logits[t * V + v]);
    let s = 0; for (let v = 0; v < V; v++) s += Math.exp(logits[t * V + v] - m);
    const l = m + Math.log(s);
    for (let v = 0; v < V; v++) out[t * V + v] = logits[t * V + v] - l;
  }
  return out;
}

const lse = (a: number[]) => { const m = Math.max(...a); return m === -Infinity ? m : m + Math.log(a.reduce((s, x) => s + Math.exp(x - m), 0)); };

export interface PhoneScore { show: string; arpa: string; stress: number; p: number; score: number; heard?: string; first: number; last: number; r0: number; r1: number }

/** Viterbi CTC alignment of phones inside frames [t0, t1). Returns null if too short. */
export function alignPhones(lp: Float32Array, V: number, t0: number, t1: number, phones: Phone[]): PhoneScore[] | null {
  const T = t1 - t0, N = phones.length, S = 2 * N + 1;
  if (N === 0 || T < N) return null;
  const blankE = new Float32Array(T);
  for (let t = 0; t < T; t++) blankE[t] = lse(SILENT_IDS.map((i) => lp[(t0 + t) * V + i]));
  const em = (t: number, k: number) => { const ph = phones[k]; let e = lp[(t0 + t) * V + ph.tok]; for (const a of ph.alts) e = Math.max(e, lp[(t0 + t) * V + a]); return e; };
  let prev = new Float64Array(S).fill(-Infinity), cur = new Float64Array(S);
  const bp = new Int8Array(T * S);
  prev[0] = blankE[0]; prev[1] = em(0, 0);
  for (let t = 1; t < T; t++) {
    for (let s = 0; s < S; s++) {
      let best = prev[s], b = 0;
      if (s >= 1 && prev[s - 1] > best) { best = prev[s - 1]; b = 1; }
      if (s >= 2 && s % 2 === 1 && phones[(s - 1) / 2].tok !== phones[(s - 3) / 2].tok && prev[s - 2] > best) { best = prev[s - 2]; b = 2; }
      cur[s] = best + (s % 2 === 0 ? blankE[t] : em(t, (s - 1) / 2));
      bp[t * S + s] = b;
    }
    [prev, cur] = [cur, prev];
  }
  let s = prev[S - 1] >= prev[S - 2] ? S - 1 : S - 2;
  if (!isFinite(prev[s])) return null;
  const state = new Int32Array(T);
  for (let t = T - 1; t >= 0; t--) { state[t] = s; s -= bp[t * S + s]; }
  const first = new Array(N).fill(-1), last = new Array(N).fill(-1);
  for (let t = 0; t < T; t++) if (state[t] % 2 === 1) { const k = (state[t] - 1) / 2; if (first[k] < 0) first[k] = t; last[k] = t; }
  return phones.map((ph, k) => {
    const r0 = k === 0 ? 0 : last[k - 1] + 1, r1 = k === N - 1 ? T - 1 : first[k + 1] - 1;
    let p = 0, heardTok = -1, heardP = 0;
    for (let t = Math.max(0, r0); t <= Math.min(T - 1, r1); t++) {
      p = Math.max(p, Math.exp(em(t, k)));
      for (let v = 0; v < VOCAB.length; v++) {
        if (SILENT_IDS.includes(v) || v === 40 || v === BLANK) continue;
        const q = Math.exp(lp[(t0 + t) * V + v]);
        if (q > heardP) { heardP = q; heardTok = v; }
      }
    }
    // Điểm âm vị: căn bậc hai của xác suất hậu nghiệm cao nhất (giảm độ "khắt khe" của đầu ra CTC vốn rất nhọn)
    const score = Math.sqrt(p);
    const heard = heardTok >= 0 && heardTok !== ph.tok && !ph.alts.includes(heardTok) && heardP > 0.5 ? VOCAB[heardTok] : undefined;
    return { show: ph.show, arpa: ph.arpa, stress: ph.stress, p, score, heard, first: t0 + first[k], last: t0 + last[k], r0: t0 + Math.max(0, r0), r1: t0 + Math.min(T - 1, r1) };
  });
}

export interface WordResult { text: string; phones: PhoneScore[]; score: number; start: number; end: number }

/** Align the whole utterance, then re-check words that have several dictionary pronunciations. */
export function assessWords(lp: Float32Array, T: number, V: number, words: { text: string; variants: Phone[][] }[]): WordResult[] | null {
  const all = words.flatMap((w) => w.variants[0]);
  const res = alignPhones(lp, V, 0, T, all);
  if (!res) return null;
  const out: WordResult[] = []; let i = 0;
  for (let w = 0; w < words.length; w++) {
    const n = words[w].variants[0].length;
    let ps = res.slice(i, i + n);
    if (words[w].variants.length > 1) {
      const a = w === 0 ? 0 : out[w - 1].end + 1;
      const b = i + n < res.length ? res[i + n].first : T;
      for (const v of words[w].variants.slice(1)) {
        const alt = alignPhones(lp, V, a, b, v);
        if (alt && mean(alt.map((x) => x.score)) > mean(ps.map((x) => x.score))) ps = alt;
      }
    }
    out.push({ text: words[w].text, phones: ps, score: mean(ps.map((x) => x.score)), start: ps[0].first, end: ps[ps.length - 1].last });
    i += n;
  }
  return out;
}
export const mean = (a: number[]) => (a.length ? a.reduce((s, x) => s + x, 0) / a.length : 0);
