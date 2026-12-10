// Bộ âm vị của mô hình (TIMIT rút gọn, ký hiệu IPA) và ánh xạ từ ARPAbet (CMU Dict).
export const VOCAB = ['|', 'ɑ', 'æ', 'ə', 'aʊ', 'aɪ', 'b', 'ʧ', 'd', 'ð', 'ɾ', 'ɛ', 'ɝ', 'eɪ', 'f', 'g', ' ', 'h', 'ɪ', 'i', 'ʤ', 'k', 'l', 'm', 'n', 'ŋ', 'oʊ', 'ɔɪ', 'p', 'ɹ', 's', 'ʃ', 't', 'θ', 'ʊ', 'u', 'v', 'w', 'j', 'z', '[UNK]', '[PAD]'];
export const BLANK = 41;
export const SILENT_IDS = [0, 16, 41]; // |, khoảng trắng, blank
export const id = (tok: string) => { const i = VOCAB.indexOf(tok); if (i < 0) throw new Error('unknown phone ' + tok); return i; };

const ARPA: Record<string, string> = {
  AA: 'ɑ', AE: 'æ', AH: 'ə', AO: 'ɑ', AW: 'aʊ', AY: 'aɪ', B: 'b', CH: 'ʧ', D: 'd', DH: 'ð', EH: 'ɛ', ER: 'ɝ', EY: 'eɪ',
  F: 'f', G: 'g', HH: 'h', IH: 'ɪ', IY: 'i', JH: 'ʤ', K: 'k', L: 'l', M: 'm', N: 'n', NG: 'ŋ', OW: 'oʊ', OY: 'ɔɪ', P: 'p',
  R: 'ɹ', S: 's', SH: 'ʃ', T: 't', TH: 'θ', UH: 'ʊ', UW: 'u', V: 'v', W: 'w', Y: 'j', Z: 'z', ZH: 'ʃ',
};
// Ký hiệu hiển thị cho học sinh (IPA quen thuộc trong sách giáo khoa)
const SHOW: Record<string, string> = { AA: 'ɑː', AE: 'æ', AO: 'ɔː', AW: 'aʊ', AY: 'aɪ', CH: 'tʃ', DH: 'ð', EH: 'e', ER: 'ɜːr', EY: 'eɪ', G: 'ɡ', HH: 'h', IH: 'ɪ', IY: 'iː', JH: 'dʒ', NG: 'ŋ', OW: 'oʊ', OY: 'ɔɪ', R: 'r', SH: 'ʃ', TH: 'θ', UH: 'ʊ', UW: 'uː', Y: 'j', ZH: 'ʒ' };
export const VOWELS = new Set(['AA', 'AE', 'AH', 'AO', 'AW', 'AY', 'EH', 'ER', 'EY', 'IH', 'IY', 'OW', 'OY', 'UH', 'UW']);

export interface Phone { arpa: string; stress: number; tok: number; show: string; alts: number[] }

/** "IH0 N V AY1 R" -> Phone[] */
export function parseArpa(s: string): Phone[] {
  return s.split(' ').map((p) => {
    const base = p.replace(/\d/, ''); const stress = /\d/.test(p) ? Number(p.replace(/\D/g, '')) : -1;
    let show = SHOW[base] ?? base.toLowerCase();
    if (base === 'AH') show = stress === 1 ? 'ʌ' : 'ə';
    if (base === 'ER' && stress === 0) show = 'ər';
    const tok = id(ARPA[base]);
    const alts: number[] = [];
    if (base === 'T' || base === 'D') alts.push(id('ɾ'));             // âm vỗ kiểu Mỹ (water, better)
    if (VOWELS.has(base) && stress === 0) alts.push(id('ə'), id('ɪ')); // nguyên âm không nhấn có thể nhược hóa
    if (base === 'ER' && stress === 0) alts.push(id('ə'));
    if (base === 'IY' && stress === 0) alts.push(id('ɪ'));
    return { arpa: base, stress, tok, show, alts };
  });
}
export const showPhone = (tok: number) => ({ 'ɑ': 'ɑː', 'i': 'iː', 'u': 'uː', 'ɛ': 'e', 'ɝ': 'ɜːr', 'ʧ': 'tʃ', 'ʤ': 'dʒ', 'g': 'ɡ', 'ɹ': 'r', 'ɾ': 't/d nhẹ' } as Record<string, string>)[VOCAB[tok]] ?? VOCAB[tok];
