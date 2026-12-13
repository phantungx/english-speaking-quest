import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { WORLDS, ZONES, PLACEMENT, plain, type Item, type Level } from './content';
import { load, save, newProfile, touchStreak, toCSV, type DB, type Grade, type Profile } from './store';
import { Recorder, toWav, decodeFile } from './audio';
import { scoreItem, starsFor, NoSpeechError, type Result } from './scoring';
import { loadModel, modelCached } from './model';
import { SPEAKING, type Topic, type Track } from './speaking';

type Screen = 'welcome' | 'placement' | 'map' | 'speak' | 'level' | 'profile' | 'about';

/* ---------- tiện ích ---------- */
function speak(text: string, slow = false) {
  try {
    const s = window.speechSynthesis; if (!s) return false;
    s.cancel();
    const u = new SpeechSynthesisUtterance(plain(text));
    const v = s.getVoices().filter((x) => x.lang.replace('_', '-').startsWith('en-US'));
    u.voice = v.find((x) => /Google|Samantha|Aria|Jenny|Natural/i.test(x.name)) ?? v[0] ?? null;
    u.lang = 'en-US'; u.rate = slow ? 0.6 : 0.9; s.speak(u); return true;
  } catch { return false; }
}
function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*[^*]+\*)/g);
  return <>{parts.map((p, i) => p.startsWith('*') ? <b key={i} className="stress">{p.slice(1, -1)}</b> : <span key={i}>{p.split('‿').map((q, j) => <span key={j}>{j > 0 && <i className="link">‿</i>}{q}</span>)}</span>)}</>;
}
const Stars = ({ n, size = 22 }: { n: number; size?: number }) => (
  <span className="stars" aria-label={`${n} sao`}>{[0, 1, 2].map((i) => (
    <svg key={i} width={size} height={size} viewBox="0 0 24 24"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.2l7.1-.6z" fill={i < n ? 'var(--gold)' : 'none'} stroke="var(--gold)" strokeWidth="1.6" /></svg>))}</span>
);
function Owl({ mood = 'happy' }: { mood?: 'happy' | 'think' }) {
  return (
    <svg className="owl" viewBox="0 0 80 80" aria-hidden="true">
      <ellipse cx="40" cy="74" rx="22" ry="4" fill="rgba(0,0,0,.18)" />
      <path d="M14 30c0-14 12-24 26-24s26 10 26 24v20c0 14-12 22-26 22S14 64 14 50z" fill="#6b4a2f" />
      <path d="M22 48c0-6 8-10 18-10s18 4 18 10v6c0 9-8 14-18 14s-18-5-18-14z" fill="#f2d4a7" />
      <path d="M14 14l10 10M66 14L56 24" stroke="#6b4a2f" strokeWidth="6" strokeLinecap="round" />
      <circle cx="29" cy="32" r="10" fill="#fff" /><circle cx="51" cy="32" r="10" fill="#fff" />
      <circle cx={mood === 'think' ? 31 : 29} cy={mood === 'think' ? 29 : 33} r="4.5" fill="#1d1d1d" />
      <circle cx={mood === 'think' ? 53 : 51} cy={mood === 'think' ? 29 : 33} r="4.5" fill="#1d1d1d" />
      <path d="M36 40l4 6 4-6z" fill="#ff9f1c" />
      <path d="M18 66c6 4 14 6 22 6s16-2 22-6" stroke="#4a3220" strokeWidth="3" fill="none" />
    </svg>
  );
}
const Buddy = ({ text, mood }: { text: string; mood?: 'happy' | 'think' }) => (
  <div className="buddy"><Owl mood={mood} /><p><b>Cú Echo:</b> {text}</p></div>
);

/* ---------- mô hình chấm ---------- */
function useModel() {
  const [st, setSt] = useState<{ state: 'idle' | 'loading' | 'ready' | 'error'; pct: number; text: string }>({ state: 'idle', pct: 0, text: '' });
  const start = () => {
    if (st.state === 'loading' || st.state === 'ready') return;
    setSt({ state: 'loading', pct: 0, text: 'Đang kết nối…' });
    loadModel((pct, text) => setSt({ state: pct >= 100 ? 'ready' : 'loading', pct, text }))
      .then(() => setSt({ state: 'ready', pct: 100, text: 'Sẵn sàng' }))
      .catch((e) => setSt({ state: 'error', pct: 0, text: String(e?.message ?? e) }));
  };
  return { ...st, start };
}
type ModelState = ReturnType<typeof useModel>;
function ModelBar({ m }: { m: ModelState }) {
  if (m.state === 'ready') return null;
  return (
    <div className="modelbar" role="status">
      {m.state === 'idle' && <><span>Bộ chấm phát âm chạy ngay trên máy này. Lần đầu cần tải khoảng 175 MB (nên dùng Wi-Fi), các lần sau dùng lại.</span><button className="btn small" onClick={m.start}>Tải bộ chấm</button></>}
      {m.state === 'loading' && <><span>Đang tải bộ chấm… {m.text}</span><div className="bar"><i style={{ width: `${m.pct}%` }} /></div></>}
      {m.state === 'error' && <><span>Không tải được bộ chấm: {m.text}. Kiểm tra mạng rồi thử lại.</span><button className="btn small" onClick={m.start}>Thử lại</button></>}
    </div>
  );
}

/* ---------- thẻ luyện một câu: nghe mẫu, ghi âm, nghe lại, chấm ---------- */
function PracticeCard({ item, model, onResult, compact, maxSecs = 30, hideable }: { item: Item; model: ModelState; onResult: (r: Result) => void; compact?: boolean; maxSecs?: number; hideable?: boolean }) {
  const [hidden, setHidden] = useState(false);
  const [phase, setPhase] = useState<'idle' | 'rec' | 'scoring' | 'done'>('idle');
  const [level, setLevel] = useState(0);
  const [secs, setSecs] = useState(0);
  const [audio, setAudio] = useState<{ url: string; data: Float32Array } | null>(null);
  const [res, setRes] = useState<Result | null>(null);
  const [err, setErr] = useState('');
  const rec = useRef<Recorder | null>(null);
  const timer = useRef<number>(0);
  useEffect(() => { setPhase('idle'); setRes(null); setErr(''); setAudio(null); }, [item]);
  useEffect(() => () => { clearInterval(timer.current); rec.current?.stop().catch(() => {}); }, []);

  async function startRec() {
    setErr(''); setRes(null); model.start();
    try {
      const r = new Recorder();
      // Tự dừng khi em đọc xong: đã có tiếng nói, rồi im lặng một quãng thì dừng và chấm ngay
      const t0 = Date.now(), quiet = plain(item.text).length > 60 ? 1800 : 1200;
      let floor = 1, spoke = 0, lastLoud = 0;
      r.onLevel = (v) => {
        setLevel(Math.min(1, v * 8));
        const now = Date.now() - t0;
        if (now < 400) { floor = Math.min(floor, v); return; }
        if (v > Math.max(floor * 4, 0.015)) { if (!spoke) spoke = now; lastLoud = now; }
        if (spoke && lastLoud - spoke > 300 && now - lastLoud > quiet) stopRec();
      };
      await r.start(); rec.current = r; setPhase('rec'); setSecs(0);
      timer.current = window.setInterval(() => { const s = (Date.now() - t0) / 1000; setSecs(s); if (s >= maxSecs) stopRec(); }, 200);
    } catch (e: any) {
      setErr(e?.name === 'NotAllowedError' ? 'Trình duyệt chưa cho phép dùng micro. Bấm vào biểu tượng ổ khóa cạnh địa chỉ web và cho phép Micro.'
        : e?.name === 'NotFoundError' ? 'Máy chưa có micro hoặc micro chưa được cắm. Em có thể chọn file ghi âm có sẵn bên dưới.'
        : 'Không mở được micro. Em hãy kiểm tra lại micro rồi thử lại.');
    }
  }
  async function stopRec() {
    clearInterval(timer.current);
    const r = rec.current; rec.current = null; if (!r) return;
    const data = await r.stop(); setLevel(0);
    await finish(data);
  }
  async function finish(data: Float32Array) {
    setAudio((old) => { if (old) URL.revokeObjectURL(old.url); return { url: URL.createObjectURL(toWav(data)), data }; });
    setPhase('scoring');
    try { const r = await scoreItem(item, data); setRes(r); setPhase('done'); onResult(r); }
    catch (e: any) { setErr(e instanceof NoSpeechError ? e.message : 'Chưa chấm được: ' + (e?.message ?? e)); setPhase('idle'); }
  }
  async function fromFile(f?: File) { if (!f) return; setErr(''); model.start(); try { await finish(await decodeFile(await f.arrayBuffer())); } catch (e: any) { setErr('Không đọc được file âm thanh: ' + (e?.message ?? e)); } }

  return (
    <div className="card practice">
      {hideable && <label className="hidetoggle"><input type="checkbox" checked={hidden} onChange={(e) => setHidden(e.target.checked)} /> Che bài mẫu để nói theo trí nhớ</label>}
      <div className={`target ${hidden ? 'hid' : ''}`}>
        {hidden ? <p className="say">🙈 Bài mẫu đang được che. Em nói theo trí nhớ nhé!</p> : <p className={`say ${plain(item.text).length > 60 ? 'long' : ''}`}><Rich text={item.text} /></p>}
        {item.ipa && <p className="ipa">{item.ipa}</p>}
        {!hidden && <p className="vi">{item.vi}{item.tune && <span className="tune"> · Cuối câu {item.tune === 'rise' ? 'lên giọng ↗' : 'xuống giọng ↘'}</span>}</p>}
      </div>
      <div className="controls">
        <button className="btn ghost" onClick={() => speak(item.text) || setErr('Máy này chưa có giọng đọc tiếng Anh.')}>🔊 Nghe mẫu</button>
        <button className="btn ghost" onClick={() => speak(item.text, true)}>🐢 Nghe chậm</button>
        {phase !== 'rec'
          ? <button className="btn rec" onClick={startRec} disabled={phase === 'scoring'}>🎙️ {res ? 'Ghi âm lại' : 'Ghi âm'}</button>
          : <button className="btn rec on" onClick={stopRec}>⏹ Dừng ({secs.toFixed(0)}s)</button>}
        {audio && phase !== 'rec' && <button className="btn ghost" onClick={() => new Audio(audio.url).play()}>▶️ Nghe lại giọng em</button>}
      </div>
      {phase === 'rec' && <div className="meter" aria-hidden="true"><i style={{ width: `${level * 100}%` }} /></div>}
      {phase === 'rec' && <p className="note">Đọc xong em cứ im lặng, máy sẽ tự dừng và chấm.</p>}
      {phase === 'scoring' && <p className="note">{model.state === 'ready' ? 'Đang chấm…' : `Đang chờ bộ chấm tải xong (${model.pct.toFixed(0)}%)…`}</p>}
      {err && <p className="err">{err}</p>}
      {!compact && <label className="filepick">Hoặc chọn file ghi âm có sẵn <input type="file" accept="audio/*" onChange={(e) => fromFile(e.target.files?.[0])} /></label>}
      {res && <ResultView r={res} />}
    </div>
  );
}

function ResultView({ r }: { r: Result }) {
  return (
    <div className="result">
      <div className="score">
        <strong>{r.total}</strong><span>/100</span><Stars n={r.stars} />
        <em>{r.total < 60 ? 'Chưa đạt, thử lại nhé!' : r.total < 80 ? 'Đạt!' : r.total < 90 ? 'Tốt lắm!' : 'Xuất sắc!'}</em>
      </div>
      <div className="metrics">
        {r.metrics.map((m) => (
          <div key={m.key} className="metric">
            <div className="mh"><span>{m.label}</span><b>{m.value === null ? 'Không chấm' : `${m.value.toFixed(0)}/${m.max}`}</b></div>
            {m.value !== null && <div className="bar"><i style={{ width: `${(m.value / m.max) * 100}%` }} /></div>}
            <small>{m.detail}</small>
          </div>
        ))}
      </div>
      {r.metrics.some((m) => m.value === null) && <p className="note">Điểm tổng được quy đổi về thang 100 chỉ từ các tiêu chí chấm được.</p>}
      <div className="words">
        {r.words.map((w, i) => (
          <span key={i} className={`w ${w.score >= 0.75 ? 'good' : w.score >= 0.55 ? 'ok' : 'bad'}`} title={`${Math.round(w.score * 100)}%`}>
            {w.shown}
            <small>{w.phones.map((p, j) => <i key={j} className={p.score >= 0.55 ? '' : 'miss'}>{p.show}</i>)}</small>
            {w.stressOk === false && <small className="sx">trọng âm?</small>}
          </span>
        ))}
      </div>
      {r.tips.length > 0 ? <ul className="tips">{r.tips.map((t, i) => <li key={i}>{t}</li>)}</ul> : <p className="note">Không phát hiện lỗi âm vị đáng kể.</p>}
    </div>
  );
}

/* ---------- màn chào / đăng nhập trên máy ---------- */
function Welcome({ db, onPick, onCreate }: { db: DB; onPick: (id: string) => void; onCreate: (name: string, cls: string, g: Grade) => void }) {
  const [name, setName] = useState(''); const [cls, setCls] = useState(''); const [g, setG] = useState<Grade | null>(null);
  return (
    <main className="welcome">
      <section className="hero">
        <div>
          <h1>English Speaking Quest</h1>
          <p className="sub">Hành trình chinh phục tiếng Anh THPT: luyện phát âm, trọng âm và ngữ điệu qua ba thế giới phiêu lưu.</p>
          <Buddy text="Chào em! Tớ là Cú Echo. Tạo hồ sơ, chọn khối lớp, rồi cùng nhau mở khóa từng Level nhé." />
        </div>
        <svg className="isles" viewBox="0 0 400 220" aria-hidden="true">
          {([10, 11, 12] as Grade[]).map((gr, i) => { const t = WORLDS[gr].theme; const x = 70 + i * 130, y = 150 - i * 40; return (
            <g key={gr}><ellipse cx={x} cy={y + 18} rx="62" ry="14" fill="rgba(0,0,0,.15)" /><path d={`M${x - 60} ${y + 10}q20-48 60-52q44 4 60 52z`} fill={t.land} /><path d={`M${x - 60} ${y + 10}h120q-10 14-60 16q-50-2-60-16z`} fill={t.sea} />
              <text x={x} y={y - 2} textAnchor="middle" className="isle-t">{gr}</text></g>); })}
        </svg>
      </section>
      {db.profiles.length > 0 && (
        <section className="band"><h2>Tiếp tục hành trình</h2>
          <div className="profiles">{db.profiles.map((p) => <button key={p.id} className="card pbtn" onClick={() => onPick(p.id)}><b>{p.name}</b><span>Lớp {p.className} · Khối {p.grade} · {p.xp} XP</span></button>)}</div>
        </section>)}
      <section className="band">
        <h2>Tạo hồ sơ mới</h2>
        <form className="form" onSubmit={(e) => { e.preventDefault(); if (name.trim() && g) onCreate(name.trim(), cls.trim() || '—', g); }}>
          <label>Họ và tên<input value={name} onChange={(e) => setName(e.target.value)} required maxLength={60} placeholder="Nguyễn Văn An" /></label>
          <label>Lớp<input value={cls} onChange={(e) => setCls(e.target.value)} maxLength={20} placeholder="10A1" /></label>
          <fieldset><legend>Chọn khối lớp</legend>
            <div className="grades">{([10, 11, 12] as Grade[]).map((gr) => { const w = WORLDS[gr]; return (
              <button type="button" key={gr} className={`grade ${g === gr ? 'sel' : ''}`} style={{ ['--c' as any]: w.theme.sea }} onClick={() => setG(gr)} aria-pressed={g === gr}>
                <b>Khối {gr}</b><span>{w.name}</span><small>{w.nameVi}: {w.goal}</small></button>); })}</div>
          </fieldset>
          <p className="note">Sau này em có thể đổi sang khối khác để luyện ngay trên bản đồ, kết quả từng khối được giữ nguyên.</p>
          <button className="btn big" disabled={!name.trim() || !g}>Bắt đầu hành trình</button>
          <p className="note">Hồ sơ và kết quả chỉ lưu trên máy này. Giọng nói được chấm ngay trên máy, không gửi lên mạng và không công khai.</p>
        </form>
      </section>
    </main>
  );
}

/* ---------- kiểm tra đầu vào ---------- */
function Placement({ profile, model, onDone, onSkip }: { profile: Profile; model: ModelState; onDone: (scores: { item: Item; r: Result }[]) => void; onSkip: () => void }) {
  const items = useMemo(() => PLACEMENT.flatMap((p) => p.items.map((it) => ({ it, part: p }))), []);
  const [i, setI] = useState(-1);
  const [done, setDone] = useState<{ item: Item; r: Result }[]>([]);
  const [cur, setCur] = useState<Result | null>(null);
  useEffect(() => { model.start(); }, []);
  if (i < 0) return (
    <main className="band narrow">
      <h1>Kiểm tra đầu vào</h1>
      <p>Chào {profile.name}! Bài kiểm tra gồm 4 phần: đọc từ, đọc cụm từ, đọc câu và đọc một đoạn văn ngắn ({items.length} lượt, khoảng 5 phút). Kết quả giúp xác định mức xuất phát, những âm cần luyện và Level nên bắt đầu.</p>
      <Buddy text="Không sao nếu em chưa đọc tốt. Bài này chỉ để tìm điểm xuất phát phù hợp, và thầy cô vẫn là người đánh giá cuối cùng." />
      <ModelBar m={model} />
      <div className="row"><button className="btn big" onClick={() => setI(0)}>Bắt đầu kiểm tra</button><button className="btn ghost" onClick={onSkip}>Bỏ qua, vào Level 1</button></div>
    </main>
  );
  const { it, part } = items[i];
  return (
    <main className="band narrow">
      <p className="crumb">Kiểm tra đầu vào · Phần “{part.title} ({part.titleEn})” · {i + 1}/{items.length}</p>
      <div className="bar steps"><i style={{ width: `${(i / items.length) * 100}%` }} /></div>
      <ModelBar m={model} />
      <PracticeCard item={it} model={model} onResult={setCur} />
      <div className="row">
        <button className="btn big" disabled={!cur} onClick={() => { const all = [...done, { item: it, r: cur! }]; setDone(all); setCur(null); if (i + 1 < items.length) setI(i + 1); else onDone(all); }}>
          {i + 1 < items.length ? 'Lượt tiếp theo' : 'Xem kết quả'}</button>
      </div>
    </main>
  );
}

/* ---------- bản đồ thế giới ---------- */
function MapView({ profile, onLevel, model, onGrade, onSpeak }: { profile: Profile; onLevel: (l: Level) => void; model: ModelState; onGrade: (g: Grade) => void; onSpeak: () => void }) {
  const w = WORLDS[profile.grade];
  // Kết quả kiểm tra đầu vào chỉ áp dụng cho khối đã làm bài kiểm tra
  const placed = profile.placement && (profile.placement.grade ?? profile.grade) === profile.grade ? profile.placement : undefined;
  const gradeInfo = (g: Grade) => { const all = WORLDS[g].zones.flat(); return { stars: all.reduce((s, l) => s + (profile.levels[l.id]?.stars ?? 0), 0), passed: all.filter((l) => (profile.levels[l.id]?.best ?? 0) >= 60).length, total: all.length }; };
  const passed = (id: string) => (profile.levels[id]?.best ?? 0) >= 60;
  // Khu vực z mở khi đã qua Boss (Level cuối) của khu vực trước.
  const zoneOpen = (z: number) => z === 0 || (z < w.zones.length && passed(w.zones[z - 1][w.zones[z - 1].length - 1].id));
  const lastOpen = w.zones.reduce((a, _, z) => (zoneOpen(z) ? z : a), 0);
  const [zone, setZone] = useState(lastOpen);
  const levels = w.zones[zone] ?? w.levels;
  const unlocked = (i: number) => i === 0 || (zone === 0 && placed && i < placed.startLevel) || passed(levels[i - 1].id);
  const pts = levels.map((_, i) => { const row = Math.floor(i / 5), col = row % 2 === 0 ? i % 5 : 4 - (i % 5); return { x: 70 + col * 140, y: 80 + row * 150 + (col % 2) * 30 }; });
  const path = pts.map((p, i) => (i === 0 ? `M${p.x} ${p.y}` : `Q${(pts[i - 1].x + p.x) / 2} ${Math.min(pts[i - 1].y, p.y) - 40} ${p.x} ${p.y}`)).join(' ');
  const totalStars = levels.reduce((s, l) => s + (profile.levels[l.id]?.stars ?? 0), 0);
  const hint = zone > 0 && !profile.levels[levels[0].id]
    ? `Chào mừng em đến Khu vực ${zone + 1}: ${ZONES[zone]}! Bài khó hơn, bám sát nội dung học kỳ 1. Cố lên!`
    : zone === 0 && placed && !profile.levels[levels[0].id] ? `Theo bài kiểm tra đầu vào, em nên bắt đầu từ Level ${placed.startLevel}. Cố lên!`
    : 'Chạm vào Level đang sáng để bắt đầu. Đạt từ 60 điểm sẽ mở khóa Level tiếp theo.';
  return (
    <main style={{ ['--sea' as any]: w.theme.sea, ['--land' as any]: w.theme.land, ['--acc' as any]: w.theme.accent, ['--deep' as any]: w.theme.deep }}>
      <section className="worldhead">
        <div><p className="crumb">Khối {w.grade} · {w.nameVi}</p><h1>{w.name}</h1><p>Khu vực {zone + 1}: <b>{ZONES[zone]}</b> · {totalStars}/{levels.length * 3} sao</p></div>
        <Buddy text={hint} />
      </section>
      <div className="padx gradepick" role="tablist" aria-label="Chọn khối lớp để luyện">
        {([10, 11, 12] as Grade[]).map((g) => { const W = WORLDS[g], inf = gradeInfo(g); return (
          <button key={g} role="tab" aria-selected={g === profile.grade} className={`gtab ${g === profile.grade ? 'on' : ''}`} style={{ ['--c' as any]: W.theme.sea }} onClick={() => g !== profile.grade && onGrade(g)}>
            <b>Khối {g}</b><span>{W.name}</span><small>{inf.passed}/{inf.total} Level · {inf.stars} sao</small></button>); })}
      </div>
      <div className="padx"><button className="card speakcta" onClick={onSpeak}><b>🎤 Luyện nói theo đề cương cuối kỳ I</b><span>{SPEAKING[w.grade].tracks.a.title.replace('Phần 2, chủ đề 1: ', '')} · {SPEAKING[w.grade].tracks.b.title.replace('Phần 2, chủ đề 2: ', '')} · Giới thiệu bản thân. Mở sẵn, không cần qua Level.</span></button></div>
      <div className="padx"><ModelBar m={model} /></div>
      <div className="padx zonetabs" role="tablist" aria-label="Chọn khu vực">
        {w.zones.map((_, z) => { const ok = zoneOpen(z); return (
          <button key={z} role="tab" aria-selected={z === zone} className={`ztab ${z === zone ? 'on' : ''}`} disabled={!ok} onClick={() => setZone(z)}>
            {ok ? '' : '🔒 '}Khu vực {z + 1}<small>{ZONES[z]}</small></button>); })}
      </div>
      <section className="mapwrap">
        <svg className="map" viewBox="0 0 700 400" role="img" aria-label={`Bản đồ ${levels.length} Level`}>
          <defs><pattern id="waves" width="40" height="16" patternUnits="userSpaceOnUse"><path d="M0 8q10-8 20 0t20 0" stroke="rgba(255,255,255,.18)" fill="none" strokeWidth="2" /></pattern></defs>
          <rect width="700" height="400" fill="var(--sea)" /><rect width="700" height="400" fill="url(#waves)" />
          <path d="M20 120q60-100 220-70q120 20 200-20q160-40 240 50v120q-20 120-200 150q-140 20-260-10q-170-20-200-100z" fill="var(--land)" />
          <path d="M20 120q60-100 220-70q120 20 200-20q160-40 240 50" fill="none" stroke="rgba(255,255,255,.6)" strokeWidth="4" />
          <path d={path} fill="none" stroke="var(--deep)" strokeWidth="5" strokeDasharray="2 12" strokeLinecap="round" opacity=".55" />
        </svg>
        <div className="nodes">
          {levels.map((l, i) => { const ok = unlocked(i), pr = profile.levels[l.id]; return (
            <button key={l.id} className={`node ${ok ? '' : 'locked'} ${l.boss ? 'boss' : ''} ${pr && pr.best >= 60 ? 'cleared' : ''}`} style={{ left: `${(pts[i].x / 700) * 100}%`, top: `${(pts[i].y / 400) * 100}%` }}
              disabled={!ok} onClick={() => onLevel(l)} aria-label={`Level ${i + 1}: ${l.title}${ok ? '' : ' (đang khóa)'}`}>
              <b>{ok ? (l.boss ? '★' : i + 1) : '🔒'}</b>{pr && <Stars n={pr.stars} size={13} />}
            </button>); })}
        </div>
      </section>
      <section className="band levels">
        {levels.map((l, i) => { const ok = unlocked(i), pr = profile.levels[l.id]; return (
          <button key={l.id} className="card lrow" disabled={!ok} onClick={() => onLevel(l)}>
            <span className="code">{l.id}</span><span className="lt"><b>{l.title}</b><small>{l.titleEn} · {l.skill}</small></span>
            <span className="lr">{ok ? (pr ? <><Stars n={pr.stars} size={16} /><small>{pr.best} điểm</small></> : <small>Chưa luyện</small>) : <small>🔒 Cần ≥ 60 điểm ở Level trước</small>}</span>
          </button>); })}
        <div className="zones">{ZONES.map((z, i) => i < w.zones.length ? (
          <div key={z} className="zone"><b>Khu vực {i + 1}</b><span>{z}</span><small>{zoneOpen(i) ? 'Đã mở' : `🔒 Qua Boss Khu vực ${i} để mở`}</small></div>
        ) : <div key={z} className="zone"><b>Khu vực {i + 1}</b><span>{z}</span><small>Sắp mở</small></div>)}</div>
      </section>
    </main>
  );
}

/* ---------- màn luyện một Level ---------- */
function LevelView({ level, profile, model, onFinish, onBack, after, backLabel = 'Bản đồ', unit = 'Level' }: { level: Level; profile: Profile; model: ModelState; onFinish: (score: number, results: Result[]) => void; onBack: () => void; after?: ReactNode; backLabel?: string; unit?: string }) {
  const [i, setI] = useState(0);
  const [best, setBest] = useState<(Result | null)[]>(() => level.items.map(() => null));
  const [end, setEnd] = useState<number | null>(null);
  const [auto, setAuto] = useState(false);
  const autoT = useRef(0);
  useEffect(() => () => clearTimeout(autoT.current), []);
  useEffect(() => { clearTimeout(autoT.current); setAuto(false); }, [i]);
  const r = best[i];
  const finish = () => { const s = Math.round(best.reduce((a, b) => a + (b?.total ?? 0), 0) / level.items.length); setEnd(s); onFinish(s, best.filter(Boolean) as Result[]); };
  if (end !== null) {
    const st = starsFor(end); const weak = [...new Set(best.flatMap((b) => b?.weak ?? []))].slice(0, 6);
    return (
      <main className="band narrow">
        <div className="card finish">
          <p className="crumb">{level.id} · {level.title}</p>
          <h1>{end >= 60 ? (unit === 'Level' ? 'Hoàn thành nhiệm vụ!' : 'Đạt chủ đề này!') : 'Chưa đạt, luyện thêm chút nữa nhé'}</h1>
          <div className="score big"><strong>{end}</strong><span>/100</span><Stars n={st} size={34} /></div>
          {weak.length > 0 && <p>Âm cần luyện thêm: <b>{weak.join(', ')}</b></p>}
          <Buddy text={unit !== 'Level'
            ? (end >= 60 ? (level.boss ? 'Em đã nói trọn chủ đề này! Giờ hãy tự nói cả bài bằng lời của em ở phần Tự nói nhé.' : 'Chủ đề tiếp theo đã mở. Trước khi đi tiếp, em thử tự trả lời câu hỏi ở phần Tự nói nhé.') : 'Cần 60 điểm để mở chủ đề tiếp theo. Nghe mẫu chậm rồi thử lại từng câu nhé.')
            : end >= 60 ? (level.boss ? 'Em đã vượt qua Boss của khu vực! Thật tuyệt vời.' : 'Level tiếp theo đã mở khóa. Em có thể luyện lại bất cứ lúc nào để nâng điểm.') : 'Cần 60 điểm để mở Level tiếp theo. Nghe mẫu chậm rồi thử lại từng câu nhé.'} />
          <div className="row"><button className="btn big" onClick={onBack}>Về {backLabel.toLowerCase()}</button><button className="btn ghost" onClick={() => { setEnd(null); setI(0); setBest(level.items.map(() => null)); }}>Luyện lại {unit === 'Level' ? 'Level' : 'chủ đề'} này</button></div>
        </div>
        {after}
      </main>
    );
  }
  return (
    <main className="band narrow">
      <button className="btn ghost small" onClick={onBack}>← {backLabel}</button>
      <p className="crumb">{level.id} · {level.skill} · Câu {i + 1}/{level.items.length}</p>
      <h1>{level.title}</h1>
      <details className="guide" open={i === 0}><summary>Hướng dẫn phát âm</summary><p>{level.guide}</p></details>
      <Buddy text={level.tip} mood="think" />
      <ModelBar m={model} />
      <div className="dots">{level.items.map((_, k) => <button key={k} className={`dot ${k === i ? 'cur' : ''} ${best[k] ? (best[k]!.total >= 60 ? 'pass' : 'fail') : ''}`} onClick={() => setI(k)} aria-label={`Câu ${k + 1}`}>{k + 1}</button>)}</div>
      <PracticeCard item={level.items[i]} model={model} onResult={(res) => {
        setBest((b) => { const c = [...b]; if (!c[i] || res.total >= c[i]!.total) c[i] = res; return c; });
        // Đạt thì tự chuyển sang câu chưa làm tiếp theo sau 2 giây
        const next = level.items.findIndex((_, k) => k > i && !best[k]);
        if (res.total >= 60 && next > 0) { setAuto(true); autoT.current = window.setTimeout(() => setI(next), 2000); }
      }} />
      {auto && <p className="note good">Đạt! Đang chuyển sang câu tiếp theo… <button className="btn ghost small" onClick={() => { clearTimeout(autoT.current); setAuto(false); }}>Ở lại câu này</button></p>}
      {r && !auto && <p className="note">Điểm cao nhất của câu này: {r.total}. Em có thể ghi âm lại không giới hạn.</p>}
      <div className="row">
        {i > 0 && <button className="btn ghost" onClick={() => setI(i - 1)}>← Câu trước</button>}
        {i + 1 < level.items.length
          ? <button className="btn big" disabled={!r} onClick={() => setI(i + 1)}>Câu tiếp theo →</button>
          : <button className="btn big" disabled={best.some((b) => !b)} onClick={finish}>Hoàn thành {unit === 'Level' ? 'Level' : 'chủ đề'}</button>}
      </div>
      {i + 1 === level.items.length && best.some((b) => !b) && <p className="note">Cần ghi âm đủ {level.items.length} câu để hoàn thành {unit === 'Level' ? 'Level' : 'chủ đề'}.</p>}
      {after}
    </main>
  );
}

/* ---------- luyện nói theo đề cương ---------- */
function SpeakView({ profile, model, onTopic, onGrade }: { profile: Profile; model: ModelState; onTopic: (t: Topic) => void; onGrade: (g: Grade) => void }) {
  const sg = SPEAKING[profile.grade], w = WORLDS[profile.grade];
  const passed = (id: string) => (profile.levels[id]?.best ?? 0) >= 60;
  const info = (g: Grade) => { const all = SPEAKING[g].topics; return { passed: all.filter((t) => passed(t.id)).length, total: all.length }; };
  return (
    <main style={{ ['--sea' as any]: w.theme.sea, ['--land' as any]: w.theme.land, ['--acc' as any]: w.theme.accent, ['--deep' as any]: w.theme.deep }}>
      <section className="worldhead">
        <div><p className="crumb">Khối {profile.grade} · Luyện nói</p><h1>Luyện nói cuối kỳ I</h1><p>{sg.intro}</p></div>
        <Buddy text="Phần này mở sẵn, không cần qua Level trên bản đồ. Mỗi chủ đề có câu mẫu để luyện đọc và phần Tự nói. Đạt từ 60 điểm sẽ mở chủ đề tiếp theo trong cùng phần." />
      </section>
      <div className="padx gradepick" role="tablist" aria-label="Chọn khối lớp để luyện nói">
        {([10, 11, 12] as Grade[]).map((g) => { const inf = info(g); return (
          <button key={g} role="tab" aria-selected={g === profile.grade} className={`gtab ${g === profile.grade ? 'on' : ''}`} style={{ ['--c' as any]: WORLDS[g].theme.sea }} onClick={() => g !== profile.grade && onGrade(g)}>
            <b>Khối {g}</b><span>{SPEAKING[g].tracks.a.title.replace('Phần 2, chủ đề 1: ', '')}, {SPEAKING[g].tracks.b.title.replace('Phần 2, chủ đề 2: ', '')}</span><small>{inf.passed}/{inf.total} chủ đề đạt</small></button>); })}
      </div>
      <div className="padx"><ModelBar m={model} /></div>
      <section className="band levels">
        {(['p1', 'a', 'b', 'q', 'k'] as Track[]).map((tr) => { const list = sg.topics.filter((t) => t.track === tr), head = sg.tracks[tr]; if (!list.length || !head) return null; return (
          <div key={tr} className="track">
            <h2>{head.title}</h2>
            <p className="note">{head.titleEn}. {head.note}</p>
            {list.map((t, i) => { const ok = i === 0 || passed(list[i - 1].id), pr = profile.levels[t.id]; return (
              <button key={t.id} className="card lrow" disabled={!ok} onClick={() => onTopic(t)}>
                <span className="code">{t.boss ? '★' : `${i + 1}`}</span><span className="lt"><b>{t.title}</b><small>{t.ask}</small></span>
                <span className="lr">{ok ? (pr ? <><Stars n={pr.stars} size={16} /><small>{pr.best} điểm{profile.levels[TL(t.id)] ? ` · Tự nói ${profile.levels[TL(t.id)].best}` : ''}</small></> : <small>Chưa luyện</small>) : <small>🔒 Cần ≥ 60 điểm ở chủ đề trước</small>}</span>
              </button>); })}
          </div>); })}
      </section>
    </main>
  );
}

/* Tự nói: em trả lời câu hỏi của đề cương bằng lời của mình. Không chấm phát âm vì máy không biết trước em sẽ nói gì;
   chỉ đo thời gian em thực sự nói (theo độ to của giọng) để em biết bài nói đã đủ dài chưa. */
/* Bài mẫu để chấm phần Tự nói: ghép các câu trả lời mẫu (bỏ câu hỏi) của chủ đề thành một bài nói liền mạch. */
export function modelAnswer(t: Topic): Item {
  const xs = t.items.filter((x) => x.tune !== 'rise' && !plain(x.text).trim().endsWith('?'));
  return { text: xs.map((x) => x.text).join(' '), vi: xs.map((x) => x.vi).join(' '), tune: 'fall', focus: [...new Set(xs.flatMap((x) => x.focus))] };
}
export const TL = (id: string) => `${id}-TL`;

function FreeTalk({ t, model, best, onScored }: { t: Topic; model: ModelState; best?: number; onScored: (r: Result) => void }) {
  const [mode, setMode] = useState<'mau' | 'tudo'>('mau');
  const ans = useMemo(() => modelAnswer(t), [t]);
  const words = plain(ans.text).split(/\s+/).length, maxSecs = Math.min(120, Math.max(30, Math.round(words * 0.8) + 10));
  return (
    <div className="card freetalk">
      <h2>🗣️ Tự nói: trả lời câu hỏi của đề cương</h2>
      <p className="ask"><b>{t.ask}</b> <button className="btn ghost small" onClick={() => speak(t.ask)}>🔊 Nghe câu hỏi</button></p>
      {t.src && <p className="note src">📋 Bám đề cương: {t.src}</p>}
      <div className="row wrap modes" role="tablist">
        <button role="tab" aria-selected={mode === 'mau'} className={`btn small ${mode === 'mau' ? '' : 'ghost'}`} onClick={() => setMode('mau')}>Nói theo bài mẫu (có chấm điểm)</button>
        <button role="tab" aria-selected={mode === 'tudo'} className={`btn small ${mode === 'tudo' ? '' : 'ghost'}`} onClick={() => setMode('tudo')}>Nói tự do (không chấm)</button>
      </div>
      {mode === 'mau' ? <>
        <p className="note">Bài mẫu dưới đây ghép từ các câu mẫu của chủ đề. Máy chấm phát âm, trôi chảy và ngữ điệu của em so với đúng bài mẫu này. Luyện quen rồi thì tích "Che bài mẫu" để nói theo trí nhớ, giống lúc kiểm tra.{best !== undefined && <> Điểm cao nhất của em: <b>{best}</b>.</>}</p>
        <PracticeCard item={ans} model={model} onResult={onScored} maxSecs={maxSecs} hideable compact />
      </> : <FreeTalkOpen t={t} />}
    </div>
  );
}

/* Nói tự do: không chấm phát âm vì máy không biết trước em sẽ nói gì; chỉ đo thời gian em thực sự nói. */
function FreeTalkOpen({ t }: { t: Topic }) {
  const [on, setOn] = useState(false);
  const [secs, setSecs] = useState(0);
  const [voiced, setVoiced] = useState<number | null>(null);
  const [url, setUrl] = useState('');
  const [err, setErr] = useState('');
  const rec = useRef<Recorder | null>(null), timer = useRef(0), talk = useRef(0);
  const limit = Math.min(180, t.talkSecs * 2);
  useEffect(() => () => { clearInterval(timer.current); rec.current?.stop().catch(() => {}); }, []);
  const mmss = (x: number) => `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, '0')}`;
  async function start() {
    setErr(''); setVoiced(null);
    try {
      const r = new Recorder(); const t0 = Date.now(); let floor = 1, last = 0; talk.current = 0;
      r.onLevel = (v) => { const now = Date.now() - t0, dt = last ? (now - last) / 1000 : 0; last = now;
        if (now < 400) { floor = Math.min(floor, v); return; }
        if (v > Math.max(floor * 4, 0.015)) talk.current += dt; };
      await r.start(); rec.current = r; setOn(true); setSecs(0);
      timer.current = window.setInterval(() => { const x = (Date.now() - t0) / 1000; setSecs(x); if (x >= limit) stop(); }, 250);
    } catch (e: any) { setErr(e?.name === 'NotAllowedError' ? 'Trình duyệt chưa cho phép dùng micro. Bấm vào biểu tượng ổ khóa cạnh địa chỉ web và cho phép Micro.' : 'Không mở được micro. Em hãy kiểm tra lại micro rồi thử lại.'); }
  }
  async function stop() {
    clearInterval(timer.current); const r = rec.current; rec.current = null; if (!r) return;
    const data = await r.stop(); setOn(false); setVoiced(Math.round(talk.current));
    setUrl((old) => { if (old) URL.revokeObjectURL(old); return URL.createObjectURL(toWav(data)); });
  }
  const enough = voiced !== null && voiced >= t.talkSecs * 0.8;
  return (
    <div className="freeopen">
      <p className="note">Gợi ý ý chính:</p>
      <ul className="ideas">{t.ideas.map((x) => <li key={x}>{x}</li>)}</ul>
      <div className="controls">
        {!on ? <button className="btn rec" onClick={start}>🎙️ {url ? 'Nói lại' : 'Bắt đầu nói'}</button>
          : <button className="btn rec on" onClick={stop}>⏹ Dừng ({mmss(secs)})</button>}
        {url && !on && <button className="btn ghost" onClick={() => new Audio(url).play()}>▶️ Nghe lại bài nói</button>}
      </div>
      {on && <p className="note">Nên nói khoảng {mmss(t.talkSecs)}. Nói xong bấm Dừng (tối đa {mmss(limit)}).</p>}
      {voiced !== null && <p className={`note ${enough ? 'good' : ''}`}>Em đã nói khoảng {voiced} giây trên {Math.round(secs)} giây ghi âm. {enough ? 'Bài nói đã đủ độ dài, tốt lắm!' : `Nên nói khoảng ${t.talkSecs} giây, em thêm ý và ví dụ nhé.`}</p>}
      {err && <p className="err">{err}</p>}
      <p className="note">Phần nói tự do không chấm điểm phát âm vì máy không biết trước em sẽ nói gì. Em nghe lại giọng mình, hoặc nhờ thầy cô, bạn bè nhận xét. Bản ghi chỉ ở trên máy này.</p>
    </div>
  );
}

/* ---------- hồ sơ ---------- */
function ProfileView({ p, onSwitch, onGrade, onRetest, onDelete }: { p: Profile; onSwitch: () => void; onGrade: (g: Grade) => void; onRetest: () => void; onDelete: () => void }) {
  const stars = Object.values(p.levels).reduce((s, l) => s + l.stars, 0);
  const weak = Object.entries(p.weak).sort((a, b) => b[1] - a[1]).slice(0, 8);
  const [copied, setCopied] = useState(''); const [confirm, setConfirm] = useState(false);
  const download = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([toCSV(p)], { type: 'text/csv' })); a.download = `ket-qua-${p.name.replace(/\s+/g, '-')}.csv`; a.click(); };
  return (
    <main className="band narrow">
      <h1>{p.name}</h1>
      <p>Lớp {p.className} · Khối {p.grade} · {WORLDS[p.grade].name}</p>
      <div className="stats">
        <div><strong>{p.xp}</strong><span>XP</span></div><div><strong>{stars}</strong><span>Sao</span></div>
        <div><strong>{Object.values(p.levels).filter((l) => l.best >= 60).length}</strong><span>Level đã qua</span></div>
        <div><strong>{p.streak.count}</strong><span>Ngày liên tiếp</span></div>
      </div>
      {p.badges.length > 0 && <><h2>Huy hiệu</h2><div className="badges">{p.badges.map((b) => <span key={b} className="badge">🏅 {b}</span>)}</div></>}
      {p.placement && <><h2>Kết quả đầu vào</h2><p>{p.placement.score}/100 · Mức: <b>{p.placement.band}</b> · Gợi ý bắt đầu Level {p.placement.startLevel} ({p.placement.date.slice(0, 10)})</p></>}
      <h2>Những âm cần cải thiện</h2>
      {weak.length ? <div className="badges">{weak.map(([s, n]) => <span key={s} className="badge warn">{s} · {n} lần</span>)}</div> : <p className="note">Chưa có dữ liệu.</p>}
      <h2>Lịch sử luyện tập</h2>
      {p.history.length ? <div className="scroll"><table><thead><tr><th>Thời gian</th><th>Level</th><th className="num">Điểm</th><th className="num">Sao</th></tr></thead>
        <tbody>{p.history.slice(-30).reverse().map((h, i) => <tr key={i}><td>{new Date(h.at).toLocaleString('vi-VN')}</td><td>{h.levelId}</td><td className="num">{h.score}</td><td className="num">{h.stars}</td></tr>)}</tbody></table></div> : <p className="note">Chưa có lượt luyện nào.</p>}
      <div className="row wrap">
        <button className="btn" onClick={download}>Tải kết quả (Excel/CSV)</button>
        <button className="btn ghost" onClick={() => navigator.clipboard?.writeText(toCSV(p)).then(() => setCopied('Đã sao chép.'), () => setCopied('Không sao chép được.'))}>Sao chép kết quả</button>
        <button className="btn ghost" onClick={onRetest}>Làm lại kiểm tra đầu vào</button>
        <button className="btn ghost" onClick={onSwitch}>Đổi hồ sơ</button>
      </div>
      {copied && <p className="note">{copied}</p>}
      <h2>Đổi khối lớp</h2>
      <div className="row wrap">{([10, 11, 12] as Grade[]).map((g) => <button key={g} className={`btn ${g === p.grade ? '' : 'ghost'}`} onClick={() => onGrade(g)}>Khối {g}</button>)}</div>
      <p className="note">Có thể chuyển sang khối khác để ôn nền tảng hoặc học vượt; tiến trình từng khối được giữ nguyên.</p>
      <div className="danger">{confirm ? <><span>Xóa hồ sơ và toàn bộ kết quả trên máy này?</span><button className="btn warn" onClick={onDelete}>Xóa hẳn</button><button className="btn ghost" onClick={() => setConfirm(false)}>Hủy</button></> : <button className="btn ghost small" onClick={() => setConfirm(true)}>Xóa hồ sơ này</button>}</div>
    </main>
  );
}

function About() {
  return (
    <main className="band narrow prose">
      <h1>Cách chấm điểm và giới hạn</h1>
      <p><b>Thang 100 điểm:</b> Phát âm (Pronunciation) 40, Trôi chảy (Fluency) 30, Ngữ điệu (Intonation &amp; Prosody) 30. Dưới 60: chưa đạt; 60–79: 1 sao; 80–89: 2 sao; 90–100: 3 sao.</p>
      <h2>Phát âm: đánh giá thật ở mức âm vị</h2>
      <p>Ứng dụng dùng mô hình AI mã nguồn mở nhận diện âm vị (wav2vec2 XLS-R, huấn luyện trên kho giọng đọc tiếng Anh Mỹ TIMIT, giấy phép Apache-2.0). Mô hình chạy ngay trong trình duyệt, giọng nói không gửi đi đâu. Máy căn chỉnh chuỗi âm vị chuẩn (theo từ điển phát âm CMU) với giọng của em, rồi đo xác suất mô hình nghe thấy đúng từng âm vị chuẩn (phương pháp Goodness of Pronunciation). Đây là <i>đánh giá phát âm</i>, không phải chỉ nhận diện chữ.</p>
      <h2>Trôi chảy và ngữ điệu: đo từ tín hiệu âm thanh</h2>
      <p>Trôi chảy được tính từ tốc độ nói và số lần ngập ngừng giữa câu (chỉ với câu từ 3 từ). Ngữ điệu được ước lượng từ cao độ và độ mạnh của giọng: vị trí trọng âm trong từ nhiều âm tiết, hướng lên/xuống giọng cuối câu, độ biến thiên cao độ. Tiêu chí nào không đo được thì ghi “Không chấm”, và điểm tổng chỉ quy đổi từ những tiêu chí đo được.</p>
      <h2>Giới hạn cần biết</h2>
      <ul>
        <li>Mô hình học từ giọng người bản ngữ Mỹ đọc trong phòng yên tĩnh; với giọng học sinh Việt Nam, micro điện thoại và lớp học ồn, kết quả có thể lệch. Điểm chỉ để tham khảo và luyện tập, không thay thế đánh giá của giáo viên.</li>
        <li>Mô hình gộp một số âm: không phân biệt /ʒ/ với /ʃ/, /ɔː/ với /ɑː/. Trọng âm và ngữ điệu là ước lượng từ tín hiệu, độ tin cậy thấp hơn phần phát âm.</li>
        <li>Lần đầu cần tải khoảng 175 MB và máy cần khoảng 0,7 GB bộ nhớ trống. Điện thoại đời cũ có thể chấm chậm (vài giây mỗi câu).</li>
        <li>Giọng đọc mẫu là giọng máy (Text-to-Speech) có sẵn trên thiết bị, chất lượng tùy máy.</li>
      </ul>
      <h2>Nguồn nội dung</h2>
      <p>Câu luyện do nhóm phát triển tự biên soạn theo các chủ đề của Chương trình GDPT 2018 môn Tiếng Anh và chủ đề các Unit sách Global Success lớp 10, 11, 12. Ứng dụng không sao chép văn bản sách giáo khoa. Phi thương mại.</p>
    </main>
  );
}

/* ---------- ứng dụng ---------- */
const BAND = (s: number) => (s >= 85 ? 'Tốt' : s >= 70 ? 'Khá' : s >= 55 ? 'Trung bình' : 'Cần củng cố nền tảng');
export default function App() {
  const [db, setDb] = useState<DB | null>(null);
  const [screen, setScreen] = useState<Screen>('welcome');
  const [level, setLevel] = useState<Level | null>(null);
  const [from, setFrom] = useState<'map' | 'speak'>('map');
  const model = useModel();
  // Máy đã từng tải bộ chấm thì nạp sẵn ngay khi mở trang, để câu đầu tiên chấm được ngay
  useEffect(() => { const go = () => modelCached().then((c) => { if (c) model.start(); }); const w = window as any; const h = w.requestIdleCallback ? w.requestIdleCallback(go, { timeout: 2500 }) : setTimeout(go, 1200); return () => (w.cancelIdleCallback ? w.cancelIdleCallback(h) : clearTimeout(h)); }, []);
  useEffect(() => { load().then((d) => { setDb(d); if (d.active && d.profiles.some((p) => p.id === d.active)) setScreen('map'); }); }, []);
  if (!db) return <p className="band">Đang mở…</p>;
  const profile = db.profiles.find((p) => p.id === db.active);
  const commit = (fn: (d: DB) => void) => { const d: DB = structuredClone(db); fn(d); setDb(d); save(d); };
  const upd = (fn: (p: Profile) => void) => commit((d) => { const p = d.profiles.find((x) => x.id === d.active); if (p) fn(p); });
  const go = (s: Screen) => { setScreen(s); window.scrollTo(0, 0); };

  const onFinishLevel = (lv: Level, score: number, results: Result[]) => upd((p) => {
    const st = starsFor(score); const prev = p.levels[lv.id];
    p.levels[lv.id] = { best: Math.max(prev?.best ?? 0, score), stars: Math.max(prev?.stars ?? 0, st), attempts: (prev?.attempts ?? 0) + 1, lastAt: new Date().toISOString() };
    p.xp += 10 + results.length * 5 + st * 20;
    p.history.push({ at: new Date().toISOString(), levelId: lv.id, score, stars: st }); if (p.history.length > 500) p.history.shift();
    for (const r of results) for (const s of r.weak) p.weak[s] = (p.weak[s] ?? 0) + 1;
    touchStreak(p);
    const add = (b: string) => { if (!p.badges.includes(b)) p.badges.push(b); };
    if (score >= 60) add('Bước chân đầu tiên');
    if (st === 3) add('Ba sao rực rỡ');
    if (lv.boss && score >= 60) add(lv.id.startsWith('N') ? `Nói trọn chủ đề khối ${p.grade}` : `Hạ Boss khối ${p.grade}`);
    if (p.streak.count >= 3) add('Chuỗi 3 ngày');
  });
  const onTalk = (t: Topic, r: Result) => upd((p) => {
    const id = TL(t.id), prev = p.levels[id];
    p.levels[id] = { best: Math.max(prev?.best ?? 0, r.total), stars: Math.max(prev?.stars ?? 0, r.stars), attempts: (prev?.attempts ?? 0) + 1, lastAt: new Date().toISOString() };
    p.xp += 10 + r.stars * 10;
    p.history.push({ at: new Date().toISOString(), levelId: id, score: r.total, stars: r.stars }); if (p.history.length > 500) p.history.shift();
    for (const s of r.weak) p.weak[s] = (p.weak[s] ?? 0) + 1;
    touchStreak(p);
    if (r.total >= 80 && !p.badges.includes('Tự nói tự tin')) p.badges.push('Tự nói tự tin');
  });
  const onPlacement = (all: { item: Item; r: Result }[]) => upd((p) => {
    const avg = Math.round(all.reduce((s, a) => s + a.r.total, 0) / all.length);
    const cnt: Record<string, number> = {}; for (const a of all) for (const w of a.r.weak) cnt[w] = (cnt[w] ?? 0) + 1;
    const weak = Object.entries(cnt).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([s]) => s);
    p.placement = { score: avg, band: BAND(avg), weak, startLevel: avg >= 85 ? 7 : avg >= 70 ? 4 : 1, date: new Date().toISOString(), grade: p.grade };
    for (const w of weak) p.weak[w] = (p.weak[w] ?? 0) + 1;
    p.xp += 30; touchStreak(p);
  });

  return (
    <>
      <header className="top">
        <button className="brand" onClick={() => go(profile ? 'map' : 'welcome')}>English Speaking Quest</button>
        {profile && <nav>
          <button onClick={() => go('map')} className={screen === 'map' ? 'on' : ''}>Bản đồ</button>
          <button onClick={() => go('speak')} className={screen === 'speak' ? 'on' : ''}>Luyện nói</button>
          <button onClick={() => go('profile')} className={screen === 'profile' ? 'on' : ''}>Hồ sơ</button>
          <button onClick={() => go('about')} className={screen === 'about' ? 'on' : ''}>Cách chấm</button>
          <span className="xp">{profile.xp} XP · 🔥{profile.streak.count}</span>
        </nav>}
      </header>
      {((!profile && screen !== 'about') || screen === 'welcome') && <Welcome db={db} onPick={(id) => { commit((d) => { d.active = id; }); go('map'); }}
        onCreate={(n, c, g) => { const p = newProfile(n, c, g); commit((d) => { d.profiles.push(p); d.active = p.id; }); go('placement'); }} />}
      {profile && screen === 'placement' && <PlacementWrap profile={profile} model={model} onDone={(all) => { onPlacement(all); go('profile'); }} onSkip={() => go('map')} />}
      {profile && screen === 'map' && <MapView key={profile.grade} profile={profile} model={model} onLevel={(l) => { setLevel(l); setFrom('map'); go('level'); }} onGrade={(g) => upd((p) => { p.grade = g; })} onSpeak={() => go('speak')} />}
      {profile && screen === 'speak' && <SpeakView key={profile.grade} profile={profile} model={model} onTopic={(t) => { setLevel(t); setFrom('speak'); go('level'); }} onGrade={(g) => upd((p) => { p.grade = g; })} />}
      {profile && screen === 'level' && level && <LevelView key={level.id} level={level} profile={profile} model={model} onFinish={(s, r) => onFinishLevel(level, s, r)} onBack={() => go(from)}
        backLabel={from === 'speak' ? 'Luyện nói' : 'Bản đồ'} unit={from === 'speak' ? 'chủ đề' : 'Level'} after={'ask' in level ? <FreeTalk key={level.id} t={level as Topic} model={model} best={profile.levels[TL(level.id)]?.best} onScored={(r) => onTalk(level as Topic, r)} /> : undefined} />}
      {profile && screen === 'profile' && <ProfileView p={profile} onSwitch={() => { commit((d) => { d.active = undefined; }); go('welcome'); }} onGrade={(g) => upd((p) => { p.grade = g; })} onRetest={() => go('placement')}
        onDelete={() => { commit((d) => { d.profiles = d.profiles.filter((x) => x.id !== d.active); d.active = undefined; }); go('welcome'); }} />}
      {profile && screen === 'about' && <About />}
      {!profile && screen === 'about' && <About />}
      <footer className="foot">Phi thương mại · Chấm điểm chạy trên máy, không gửi giọng nói đi · <button className="linkbtn" onClick={() => go('about')}>Cách chấm điểm và giới hạn</button></footer>
    </>
  );
}
function PlacementWrap(props: Parameters<typeof Placement>[0]) { return <Placement {...props} />; }
export { SpeakView, FreeTalk, LevelView, MapView };
