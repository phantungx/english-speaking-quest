// Ghép các chỉ số đo được thành thang 100: Pronunciation 40, Fluency 30, Intonation & Prosody 30.
// Chỉ tính những chỉ số thực sự đo được; chỉ số nào không đo được thì ghi rõ và không tự tạo điểm.
import { tokenize, type Item } from './content';
import lexicon from './lexicon.json';
import { parseArpa, showPhone, VOWELS, id, VOCAB, type Phone } from './phonemes';
import { assessWords, logSoftmax, mean, FRAME_SEC, type WordResult } from './align';
import { frameEnergy, pitchTrack, semitone, trimSilence, voiceActivity } from './audio';
import { runModel } from './model';

const LEX = lexicon as Record<string, string[]>;
/** Bổ sung phiên âm (ARPAbet) cho từ mới, ví dụ khi giáo viên thêm học liệu. */
export const addLexicon = (word: string, arpa: string[]) => { LEX[word.toLowerCase()] = arpa; };
export interface Metric { key: 'pron' | 'flu' | 'pro'; label: string; max: number; value: number | null; detail: string }
export interface WordView { shown: string; score: number; phones: { show: string; score: number; heard?: string }[]; stressOk?: boolean }
export interface Result { total: number; stars: number; metrics: Metric[]; words: WordView[]; tips: string[]; weak: string[]; seconds: number }

export const starsFor = (s: number) => (s >= 90 ? 3 : s >= 80 ? 2 : s >= 60 ? 1 : 0);
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));

export class NoSpeechError extends Error {}

export async function scoreItem(item: Item, raw: Float32Array): Promise<Result> {
  const x = trimSilence(raw);
  const e = frameEnergy(x), vad = voiceActivity(e);
  const voiced = vad.on.filter(Boolean).length;
  if (vad.peak - vad.floor < 12 || voiced < 8) throw new NoSpeechError('Máy chưa nghe thấy giọng nói rõ ràng. Hãy nói to hơn và gần micro hơn.');
  const toks = tokenize(item.text);
  const words = toks.map((t) => ({ text: t.shown, variants: (LEX[t.word] ?? []).map(parseArpa) }));
  if (words.some((w) => !w.variants.length)) throw new Error('Thiếu phiên âm chuẩn cho một số từ trong bài này.');
  const { logits, T, V } = await runModel(x);
  const lp = logSoftmax(logits, T, V);
  const res = assessWords(lp, T, V, words);
  if (!res) throw new NoSpeechError('Bản ghi quá ngắn so với nội dung cần đọc. Hãy đọc hết câu nhé.');

  // --- Pronunciation (40): điểm GOP trung bình của mọi âm vị chuẩn
  const allPh = res.flatMap((w) => w.phones);
  const pron = mean(allPh.map((p) => p.score));
  const metrics: Metric[] = [{ key: 'pron', label: 'Phát âm (Pronunciation)', max: 40, value: 40 * pron,
    detail: `Mô hình nhận ra đúng ${allPh.filter((p) => p.score >= 0.55).length}/${allPh.length} âm vị chuẩn.` }];

  // --- Fluency (30): chỉ đo khi có từ 3 từ trở lên
  const pitch = pitchTrack(x);
  const nFrames = Math.min(T, e.length);
  if (res.length >= 3) {
    const span = (res[res.length - 1].end - res[0].start + 1) * FRAME_SEC;
    const rate = allPh.length / Math.max(span, 0.3); // âm vị / giây
    const rateScore = rate < 3 ? 0.3 : rate < 6 ? 0.3 + ((rate - 3) / 3) * 0.7 : rate <= 15 ? 1 : clamp(1 - (rate - 15) / 10, 0.5);
    let pauses = 0, long = 0;
    for (let i = 0; i < res.length - 1; i++) {
      const gap = (res[i + 1].start - res[i].end) * FRAME_SEC;
      let silent = 0; for (let f = res[i].end; f < Math.min(res[i + 1].start, nFrames); f++) if (!vad.on[f]) silent++;
      if (!toks[i].punct && gap > 0.45 && silent * FRAME_SEC > 0.3) { pauses++; if (gap > 1) long++; }
    }
    const said = res.filter((w) => w.score >= 0.45).length / res.length; // tỷ lệ từ được đọc
    // Trôi chảy chỉ có nghĩa khi đọc đúng nội dung: nhân hệ số theo điểm phát âm và tỷ lệ từ đọc được
    const flu = clamp(rateScore - 0.12 * pauses - 0.13 * long) * clamp(said / 0.85) * clamp(pron / 0.75);
    metrics.push({ key: 'flu', label: 'Trôi chảy (Fluency)', max: 30, value: 30 * flu,
      detail: `Tốc độ ${rate.toFixed(1)} âm/giây, ${pauses} lần ngập ngừng giữa câu${long ? ` (${long} lần dài hơn 1 giây)` : ''}.` });
  } else metrics.push({ key: 'flu', label: 'Trôi chảy (Fluency)', max: 30, value: null, detail: 'Không chấm với từ hoặc cụm 1–2 từ.' });

  // --- Intonation & Prosody (30): trọng âm từ, ngữ điệu cuối câu, độ biến thiên cao độ
  const parts: { name: string; v: number }[] = [];
  const stressInfo = new Map<number, boolean>();
  res.forEach((w, wi) => {
    const vows = w.phones.filter((p) => VOWELS.has(p.arpa));
    if (vows.length < 2 || !vows.some((v) => v.stress === 1) || w.score < 0.45) return;
    const prom = vows.map((v) => {
      const a = Math.max(0, v.first - 1), b = Math.min(nFrames - 1, Math.max(v.last + 2, Math.min(v.r1, v.first + 8)));
      const en = mean([...e.slice(a, b + 1)]); const pv = [...pitch.slice(a, b + 1)].filter((h) => h > 0);
      return en + (pv.length ? 0.6 * semitone(mean(pv), 100) : 0) + 4 * Math.log(b - a + 1);
    });
    const top = prom.indexOf(Math.max(...prom));
    stressInfo.set(wi, vows[top].stress === 1);
  });
  if (stressInfo.size) {
    const ok = [...stressInfo.values()].filter(Boolean).length;
    parts.push({ name: `Trọng âm từ đúng ${ok}/${stressInfo.size} từ`, v: ok / stressInfo.size });
  }
  const voicedPitch = [...pitch.slice(res[0].start, res[res.length - 1].end + 1)].filter((h) => h > 0);
  if (item.tune && res.length >= 3) {
    const lw = res[res.length - 1];
    const seg = [...pitch.slice(Math.max(res[0].start, lw.start - 15), lw.end + 3)].filter((h) => h > 0);
    if (seg.length >= 6) {
      const k = Math.max(2, Math.floor(seg.length * 0.3));
      const med = (a: number[]) => [...a].sort((p, q) => p - q)[Math.floor(a.length / 2)];
      const d = semitone(med(seg.slice(-k)), med(seg.slice(0, seg.length - k)));
      const dir = d > 1.5 ? 'rise' : d < -1 ? 'fall' : 'flat';
      const v = dir === item.tune ? 1 : dir === 'flat' ? 0.5 : 0.1;
      parts.push({ name: `Cuối câu ${dir === 'rise' ? 'lên giọng ↗' : dir === 'fall' ? 'xuống giọng ↘' : 'giọng đi ngang'} (cần ${item.tune === 'rise' ? '↗' : '↘'})`, v });
    }
  }
  if (res.length >= 4 && voicedPitch.length >= 15) {
    const st = voicedPitch.map((h) => semitone(h, 100)).sort((a, b) => a - b);
    const range = st[Math.floor(st.length * 0.9)] - st[Math.floor(st.length * 0.1)];
    parts.push({ name: `Biên độ cao độ ${range.toFixed(1)} nửa cung${range < 2.5 ? ' (hơi đều đều)' : ''}`, v: range < 1.5 ? 0.3 : range < 2.5 ? 0.6 : range < 4 ? 0.85 : 1 });
  }
  metrics.push(parts.length
    ? { key: 'pro', label: 'Ngữ điệu (Intonation & Prosody)', max: 30, value: 30 * mean(parts.map((p) => p.v)) * clamp(pron / 0.75), detail: parts.map((p) => p.name).join('; ') + '. (Ước lượng từ cao độ và độ mạnh của giọng.)' }
    : { key: 'pro', label: 'Ngữ điệu (Intonation & Prosody)', max: 30, value: null, detail: 'Không có tiêu chí ngữ điệu đo được cho nội dung này (ví dụ từ một âm tiết).' });

  const got = metrics.filter((m) => m.value !== null);
  const total = Math.round((got.reduce((s, m) => s + (m.value as number), 0) / got.reduce((s, m) => s + m.max, 0)) * 100);

  // --- Phản hồi
  const weak: string[] = []; const tips: string[] = [];
  for (const w of res) for (const p of w.phones) if (p.score < 0.55) {
    const label = `/${p.show}/`;
    if (!weak.includes(label)) weak.push(label);
    if (tips.length < 4) tips.push(p.heard ? `Âm /${p.show}/ trong "${clean(w.text)}" nghe giống /${showPhone(id(p.heard))}/.` : `Âm /${p.show}/ trong "${clean(w.text)}" chưa rõ.`);
  }
  for (const [wi, ok] of stressInfo) if (!ok && tips.length < 6) tips.push(`Trọng âm từ "${clean(res[wi].text)}" có thể đặt sai vị trí.`);
  const view: WordView[] = res.map((w, wi) => ({ shown: w.text, score: w.score, stressOk: stressInfo.get(wi),
    phones: w.phones.map((p) => ({ show: p.show, score: p.score, heard: p.heard ? showPhone(id(p.heard)) : undefined })) }));
  return { total, stars: starsFor(total), metrics, words: view, tips, weak, seconds: x.length / 16000 };
}
const clean = (s: string) => s.replace(/[^A-Za-z'’ -]/g, '');
export type { WordResult, Phone };
export const _vocab = VOCAB;
