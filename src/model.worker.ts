// Web Worker: tải và chạy mô hình ngoài luồng giao diện, để trang không bị đứng trên điện thoại.
import { engineLoad, engineRun, backend } from './engine';
self.onmessage = async (e: MessageEvent) => {
  const m = e.data;
  try {
    if (m.type === 'load') {
      await engineLoad((pct, text) => (self as any).postMessage({ type: 'progress', pct, text }));
      (self as any).postMessage({ type: 'ready', backend });
    } else if (m.type === 'run') {
      const r = await engineRun(m.x);
      (self as any).postMessage({ type: 'result', id: m.id, ...r }, [r.logits.buffer]);
    }
  } catch (err: any) {
    (self as any).postMessage({ type: 'error', id: m.id, message: String(err?.message ?? err) });
  }
};
