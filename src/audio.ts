// Ghi âm, mã hóa WAV, đo năng lượng và cao độ (pitch) từ tín hiệu âm thanh.
export const SR = 16000;

export class Recorder {
  private ctx?: AudioContext; private stream?: MediaStream; private node?: ScriptProcessorNode; private src?: MediaStreamAudioSourceNode;
  private chunks: Float32Array[] = []; private rate = 48000;
  onLevel?: (rms: number) => void;
  async start() {
    this.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 } });
    this.ctx = new AudioContext(); this.rate = this.ctx.sampleRate; this.chunks = [];
    this.src = this.ctx.createMediaStreamSource(this.stream);
    this.node = this.ctx.createScriptProcessor(4096, 1, 1);
    this.node.onaudioprocess = (e) => {
      const d = new Float32Array(e.inputBuffer.getChannelData(0)); this.chunks.push(d);
      if (this.onLevel) { let s = 0; for (const x of d) s += x * x; this.onLevel(Math.sqrt(s / d.length)); }
    };
    this.src.connect(this.node); this.node.connect(this.ctx.destination);
  }
  async stop(): Promise<Float32Array> {
    this.node?.disconnect(); this.src?.disconnect(); this.stream?.getTracks().forEach((t) => t.stop());
    await this.ctx?.close().catch(() => {});
    const n = this.chunks.reduce((s, c) => s + c.length, 0); const all = new Float32Array(n); let o = 0;
    for (const c of this.chunks) { all.set(c, o); o += c.length; }
    return resample(all, this.rate, SR);
  }
}

export function resample(x: Float32Array, from: number, to: number): Float32Array {
  if (from === to) return x;
  const ratio = from / to, n = Math.floor(x.length / ratio), y = new Float32Array(n);
  for (let i = 0; i < n; i++) { // trung bình cửa sổ (chống răng cưa đơn giản) + nội suy
    const a = i * ratio, b = Math.min(x.length, a + ratio); let s = 0, c = 0;
    for (let j = Math.floor(a); j < b; j++) { s += x[j]; c++; }
    y[i] = c ? s / c : 0;
  }
  return y;
}

/** Giải mã file âm thanh (wav/mp3/webm) do người dùng chọn -> 16 kHz mono */
export async function decodeFile(buf: ArrayBuffer): Promise<Float32Array> {
  const ctx = new AudioContext(); const ab = await ctx.decodeAudioData(buf); await ctx.close().catch(() => {});
  const ch = ab.getChannelData(0); return resample(new Float32Array(ch), ab.sampleRate, SR);
}

export function toWav(x: Float32Array, sr = SR): Blob {
  const b = new ArrayBuffer(44 + x.length * 2), v = new DataView(b);
  const w = (o: number, s: string) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  w(0, 'RIFF'); v.setUint32(4, 36 + x.length * 2, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true);
  v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true);
  v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, x.length * 2, true);
  for (let i = 0; i < x.length; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x[i])) * 0x7fff, true);
  return new Blob([b], { type: 'audio/wav' });
}

export const HOP = 320; // 20 ms, khớp khung của mô hình

/** Năng lượng (dB) mỗi khung 20 ms */
export function frameEnergy(x: Float32Array): Float32Array {
  const n = Math.floor(x.length / HOP), e = new Float32Array(n);
  for (let f = 0; f < n; f++) { let s = 0; for (let i = f * HOP; i < (f + 1) * HOP; i++) s += x[i] * x[i]; e[f] = 10 * Math.log10(s / HOP + 1e-10); }
  return e;
}

/** Phát hiện vùng có tiếng nói: trả về mảng boolean theo khung, cùng ngưỡng sử dụng */
export function voiceActivity(e: Float32Array): { on: boolean[]; floor: number; peak: number } {
  const sorted = [...e].sort((a, b) => a - b);
  const floor = sorted[Math.floor(sorted.length * 0.1)] ?? -100, peak = sorted[Math.floor(sorted.length * 0.95)] ?? -100;
  const th = Math.max(floor + 10, peak - 30, -55);
  return { on: [...e].map((v) => v > th), floor, peak };
}

/** Cắt bớt khoảng lặng hai đầu, giữ lại 0,25 giây đệm */
export function trimSilence(x: Float32Array): Float32Array {
  const { on } = voiceActivity(frameEnergy(x));
  const a = on.indexOf(true), b = on.lastIndexOf(true);
  if (a < 0) return x;
  const pad = 12;
  return x.slice(Math.max(0, a - pad) * HOP, Math.min(on.length, b + pad + 1) * HOP);
}

/** Cao độ (Hz) mỗi khung 20 ms bằng tự tương quan; 0 nếu không phải âm hữu thanh */
export function pitchTrack(x: Float32Array): Float32Array {
  const n = Math.floor(x.length / HOP), out = new Float32Array(n), W = 640; // cửa sổ 40 ms
  const minLag = Math.floor(SR / 400), maxLag = Math.floor(SR / 75);
  const e = frameEnergy(x); const { on } = voiceActivity(e);
  for (let f = 0; f < n; f++) {
    if (!on[f]) continue;
    const c = f * HOP + HOP / 2, s0 = Math.max(0, c - W / 2); if (s0 + W + maxLag > x.length) continue;
    let r0 = 0; for (let i = 0; i < W; i++) r0 += x[s0 + i] * x[s0 + i];
    let best = 0, lag = 0;
    for (let L = minLag; L <= maxLag; L++) {
      let r = 0, e2 = 0;
      for (let i = 0; i < W; i++) { r += x[s0 + i] * x[s0 + i + L]; e2 += x[s0 + i + L] * x[s0 + i + L]; }
      const nr = r / Math.sqrt(r0 * e2 + 1e-12);
      if (nr > best) { best = nr; lag = L; }
    }
    if (best > 0.5 && lag) out[f] = SR / lag;
  }
  // lọc trung vị 5 khung để bỏ lỗi nhảy quãng tám
  const sm = new Float32Array(n);
  for (let f = 0; f < n; f++) { const w = [...out.slice(Math.max(0, f - 2), f + 3)].filter((v) => v > 0).sort((a, b) => a - b); sm[f] = out[f] > 0 && w.length ? w[Math.floor(w.length / 2)] : 0; }
  return sm;
}
export const semitone = (hz: number, ref: number) => 12 * Math.log2(hz / ref);
