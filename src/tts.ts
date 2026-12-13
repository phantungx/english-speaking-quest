import { plain } from './content';

/* Đọc mẫu câu tiếng Anh.
   Cách 1: giọng đọc có sẵn của máy (Web Speech). Trên điện thoại hay gặp: danh sách giọng nạp chậm,
   gọi cancel() rồi speak() liền nhau làm Chrome Android bỏ mất câu, câu dài bị cắt giữa chừng,
   trình duyệt trong Zalo/Facebook không có giọng đọc. Ở đây xử lý từng trường hợp đó.
   Không đọc được thì báo lỗi rõ cho học sinh, không im lặng. */

export type SpeakFail = (msg: string) => void;

const syn = typeof window !== 'undefined' ? window.speechSynthesis : undefined;
let voices: SpeechSynthesisVoice[] = [];
const loadVoices = () => { try { voices = syn?.getVoices() ?? []; } catch { voices = []; } };
if (syn) { loadVoices(); syn.addEventListener?.('voiceschanged', loadVoices); }

export const inAppBrowser = () => typeof navigator !== 'undefined' && /Zalo|FBAN|FBAV|FB_IAB|Messenger|Instagram|Line\//i.test(navigator.userAgent);

function pickVoice(): SpeechSynthesisVoice | null {
  if (!voices.length) loadVoices();
  const en = voices.filter((v) => v.lang.replace('_', '-').toLowerCase().startsWith('en'));
  const us = en.filter((v) => /en-us/i.test(v.lang.replace('_', '-')));
  const pool = us.length ? us : en;
  return pool.find((v) => /Google|Samantha|Aria|Jenny|Natural|Siri/i.test(v.name)) ?? pool.find((v) => v.localService) ?? pool[0] ?? null;
}

/* Chia câu dài thành đoạn ngắn (Chrome Android cắt câu đọc quá khoảng 15 giây) */
function chunks(text: string, max = 160): string[] {
  const parts = plain(text).match(/[^.!?]+[.!?]*/g)?.map((x) => x.trim()).filter(Boolean) ?? [plain(text)];
  const out: string[] = [];
  for (const p of parts) {
    if (p.length <= max) { out.push(p); continue; }
    let cur = '';
    for (const w of p.split(/(?<=,)\s+|\s+/)) { if ((cur + ' ' + w).trim().length > max) { out.push(cur.trim()); cur = w; } else cur += ' ' + w; }
    if (cur.trim()) out.push(cur.trim());
  }
  return out;
}

let keep: SpeechSynthesisUtterance[] = []; // giữ tham chiếu để trình duyệt không thu hồi giữa chừng
let token = 0;

function stopAll() {
  token++;
  try { if (syn && (syn.speaking || syn.pending)) syn.cancel(); } catch { /* bỏ qua */ }
}

function failMsg() {
  return (inAppBrowser() ? 'Em đang mở trang trong Zalo hoặc Facebook nên không có giọng đọc. Bấm ⋮ hoặc ··· rồi chọn "Mở bằng trình duyệt" (Chrome, Safari) để nghe mẫu. '
    : 'Máy chưa phát được giọng đọc mẫu. Em kiểm tra âm lượng, tắt chế độ im lặng, rồi bấm nghe lại. ')
    + 'Nếu vẫn không nghe được, em cài giọng đọc tiếng Anh trong Cài đặt của máy (Android: Chuyển văn bản thành giọng nói, chọn Google; iPhone: Trợ năng, Nội dung được đọc, Giọng nói, Tiếng Anh).';
}

export function speak(text: string, slow = false, onFail: SpeakFail = () => {}) {
  stopAll();
  const my = token, list = chunks(text);
  if (!syn || typeof SpeechSynthesisUtterance === 'undefined') { onFail(failMsg()); return; }
  const go = () => {
    if (my !== token) return;
    let started = false, failed = false;
    const fallback = () => { if (failed || my !== token) return; failed = true; try { syn.cancel(); } catch { /* bỏ qua */ } onFail(failMsg()); };
    const v = pickVoice();
    keep = list.map((c) => {
      const u = new SpeechSynthesisUtterance(c);
      if (v) u.voice = v;
      u.lang = (v?.lang ?? 'en-US').replace('_', '-'); u.rate = slow ? 0.6 : 0.9;
      u.onstart = () => { started = true; };
      u.onerror = (e) => { if (e.error !== 'interrupted' && e.error !== 'canceled') fallback(); };
      return u;
    });
    try { syn.resume(); keep.forEach((u) => syn.speak(u)); } catch { fallback(); return; }
    // Máy không bắt đầu đọc sau 2 giây (không có giọng, trình duyệt chặn) thì báo lỗi
    setTimeout(() => { if (!started && !syn.speaking && my === token) fallback(); }, 2000);
  };
  // Chrome Android bỏ mất câu nếu speak() ngay sau cancel(), nên chờ một chút
  if (syn.speaking || syn.pending) { try { syn.cancel(); } catch { /* bỏ qua */ } setTimeout(go, 150); } else go();
}
