// Bộ chấm chạy trong Web Worker nên trang vẫn mượt khi đang tải 175 MB hoặc đang chấm.
// Nếu trình duyệt không tạo được Worker thì chạy thẳng trên trang như trước.
import ScoreWorker from './model.worker.ts?worker&inline';
import { engineLoad, engineRun, type Progress } from './engine';

export let backend: 'webgpu' | 'wasm' = 'wasm';
let worker: Worker | null = null;
let failed = false;
let loading: Promise<void> | null = null;
const listeners = new Set<Progress>();
const pending = new Map<number, { ok: (r: any) => void; no: (e: Error) => void }>();
let seq = 0;

/** Đã từng tải mô hình trên máy này chưa */
export async function modelCached(): Promise<boolean> {
  try { return 'caches' in self && (await caches.has('transformers-cache')); } catch { return false; }
}

function getWorker(): Worker | null {
  if (worker || failed) return worker;
  try { worker = new ScoreWorker(); } catch { failed = true; return null; }
  return worker;
}

export function loadModel(onProgress?: Progress): Promise<void> {
  if (onProgress) listeners.add(onProgress);
  if (loading) return loading;
  const w = getWorker();
  if (!w) { loading = engineLoad((p, t) => listeners.forEach((f) => f(p, t))).then(() => {}); loading.catch(() => { loading = null; }); return loading; }
  loading = new Promise<void>((ok, no) => {
    w.onmessage = (e) => {
      const m = e.data;
      if (m.type === 'progress') listeners.forEach((f) => f(m.pct, m.text));
      else if (m.type === 'ready') { backend = m.backend; ok(); }
      else if (m.type === 'result') { pending.get(m.id)?.ok(m); pending.delete(m.id); }
      else if (m.type === 'error') {
        if (m.id !== undefined && pending.has(m.id)) { pending.get(m.id)!.no(new Error(m.message)); pending.delete(m.id); }
        else no(new Error(m.message));
      }
    };
    w.onerror = (e) => no(new Error(e.message || 'Lỗi bộ chấm'));
    w.postMessage({ type: 'load' });
  });
  // Worker không chạy được (trình duyệt cũ, bị chặn tải thư viện trong Worker): chuyển sang chạy thẳng trên trang
  loading = loading.catch(() => {
    worker?.terminate(); worker = null; failed = true;
    return engineLoad((p, t) => listeners.forEach((f) => f(p, t))).then(() => {});
  });
  loading.catch(() => { loading = null; });
  return loading;
}

/** Trả về logits từng khung 20 ms (T × V) */
export async function runModel(x: Float32Array): Promise<{ logits: Float32Array; T: number; V: number }> {
  await loadModel();
  const w = getWorker();
  if (!w) return engineRun(x);
  const id = ++seq;
  return new Promise((ok, no) => {
    pending.set(id, { ok, no });
    const copy = new Float32Array(x);
    w.postMessage({ type: 'run', id, x: copy }, [copy.buffer]);
  });
}
