// Lõi chạy mô hình nhận diện âm vị. Được dùng trong Web Worker (để giao diện không bị đứng khi tải và chấm),
// hoặc chạy thẳng trên trang nếu trình duyệt không hỗ trợ Worker.
export const MODEL_ID = 'kita0811/eigo-phoneme-lite'; // wav2vec2 XLS-R 300M fine-tuned TIMIT, Apache-2.0, lượng tử hóa 4-bit
const TJS = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2';

export type Progress = (pct: number, text: string) => void;
let loading: Promise<any> | null = null;
let tjs: any = null;
export let backend: 'webgpu' | 'wasm' = 'wasm';

/** Điện thoại, máy tính bảng: không thử WebGPU, vì phải tải và dựng mô hình hai lần nếu WebGPU lỗi, rất chậm trên máy yếu */
const isMobile = () => {
  const n: any = navigator;
  return n.userAgentData?.mobile === true || /Android|iPhone|iPad|iPod|Mobile/i.test(n.userAgent || '');
};

export function engineLoad(onProgress?: Progress): Promise<any> {
  if (loading) return loading;
  loading = (async () => {
    tjs = await import(/* @vite-ignore */ TJS);
    tjs.env.allowLocalModels = false;
    if ((self as any).crossOriginIsolated) tjs.env.backends.onnx.wasm.numThreads = Math.min(4, navigator.hardwareConcurrency || 2);
    const files: Record<string, { loaded: number; total: number }> = {};
    const opts = (device: string) => ({
      dtype: 'q4', device,
      progress_callback: (p: any) => {
        if (p.status === 'progress' && p.file) {
          files[p.file] = { loaded: p.loaded, total: p.total };
          const l = Object.values(files).reduce((s, f) => s + f.loaded, 0), t = Object.values(files).reduce((s, f) => s + f.total, 0);
          onProgress?.(t ? Math.min(98, (l / t) * 100) : 0, `${(l / 1e6).toFixed(0)} / ${(t / 1e6).toFixed(0)} MB`);
        }
      },
    });
    let model: any = null;
    if (!isMobile() && (navigator as any).gpu) {
      try {
        const adapter = await (navigator as any).gpu.requestAdapter();
        if (adapter) {
          const m = await tjs.AutoModelForCTC.from_pretrained(MODEL_ID, opts('webgpu'));
          if (await warmUp(m)) { model = m; backend = 'webgpu'; } else m.dispose?.();
        }
      } catch { model = null; }
    }
    if (!model) {
      model = await tjs.AutoModelForCTC.from_pretrained(MODEL_ID, opts('wasm'));
      backend = 'wasm';
      onProgress?.(99, 'Đang khởi động bộ chấm…');
      await warmUp(model);
    }
    onProgress?.(100, 'Sẵn sàng');
    return model;
  })();
  loading.catch(() => { loading = null; });
  return loading;
}

async function warmUp(model: any): Promise<boolean> {
  const x = new Float32Array(16000); for (let i = 0; i < x.length; i++) x[i] = Math.sin(i / 7) * 0.1 + (Math.random() - 0.5) * 0.01;
  const out = await model({ input_values: new tjs.Tensor('float32', x, [1, x.length]) });
  const d = out.logits.data as Float32Array;
  for (let i = 0; i < d.length; i += 97) if (!Number.isFinite(d[i])) return false;
  return d.length > 0;
}

/** Trả về logits từng khung 20 ms (T × V) */
export async function engineRun(x: Float32Array): Promise<{ logits: Float32Array; T: number; V: number }> {
  const model = await engineLoad();
  let m = 0; for (const v of x) m += v; m /= x.length;
  let s = 0; for (const v of x) s += (v - m) ** 2; s = Math.sqrt(s / x.length + 1e-7);
  const norm = new Float32Array(x.length); for (let i = 0; i < x.length; i++) norm[i] = (x[i] - m) / s;
  const out = await model({ input_values: new tjs.Tensor('float32', norm, [1, norm.length]) });
  const [, T, V] = out.logits.dims as number[];
  return { logits: new Float32Array(out.logits.data as Float32Array), T, V };
}
