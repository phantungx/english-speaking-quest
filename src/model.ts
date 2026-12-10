// Tải và chạy mô hình nhận diện âm vị mã nguồn mở ngay trong trình duyệt (không gửi giọng nói đi đâu).
export const MODEL_ID = 'kita0811/eigo-phoneme-lite'; // wav2vec2 XLS-R 300M fine-tuned TIMIT, Apache-2.0, lượng tử hóa 4-bit
const TJS = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2';

type Progress = (pct: number, text: string) => void;
let loading: Promise<any> | null = null;
let tjs: any = null;

export function loadModel(onProgress?: Progress): Promise<any> {
  if (loading) return loading;
  loading = (async () => {
    tjs = await import(/* @vite-ignore */ TJS);
    // Khi trang được cách ly (cross-origin isolated) thì dùng nhiều luồng CPU để chấm nhanh hơn
    if (self.crossOriginIsolated) tjs.env.backends.onnx.wasm.numThreads = Math.min(4, navigator.hardwareConcurrency || 2);
    const files: Record<string, { loaded: number; total: number }> = {};
    const model = await tjs.AutoModelForCTC.from_pretrained(MODEL_ID, {
      dtype: 'q4', device: 'wasm',
      progress_callback: (p: any) => {
        if (p.status === 'progress' && p.file) {
          files[p.file] = { loaded: p.loaded, total: p.total };
          const l = Object.values(files).reduce((s, f) => s + f.loaded, 0), t = Object.values(files).reduce((s, f) => s + f.total, 0);
          onProgress?.(t ? (l / t) * 100 : 0, `${(l / 1e6).toFixed(0)} / ${(t / 1e6).toFixed(0)} MB`);
        }
      },
    });
    onProgress?.(100, 'Sẵn sàng');
    return model;
  })();
  loading.catch(() => { loading = null; });
  return loading;
}

/** Trả về log-xác suất từng khung 20 ms (T × V) */
export async function runModel(x: Float32Array): Promise<{ logits: Float32Array; T: number; V: number }> {
  const model = await loadModel();
  let m = 0; for (const v of x) m += v; m /= x.length;
  let s = 0; for (const v of x) s += (v - m) ** 2; s = Math.sqrt(s / x.length + 1e-7);
  const norm = new Float32Array(x.length); for (let i = 0; i < x.length; i++) norm[i] = (x[i] - m) / s;
  const input = new tjs.Tensor('float32', norm, [1, norm.length]);
  const out = await model({ input_values: input });
  const [, T, V] = out.logits.dims as number[];
  return { logits: out.logits.data as Float32Array, T, V };
}
