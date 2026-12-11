// Lưu tiến trình ngay trên máy (IndexedDB, dự phòng localStorage). Không có máy chủ, không gửi dữ liệu đi.
export type Grade = 10 | 11 | 12;
export interface LevelProgress { best: number; stars: number; attempts: number; lastAt: string }
export interface Profile {
  id: string; name: string; className: string; grade: Grade; createdAt: string;
  placement?: { score: number; band: string; weak: string[]; startLevel: number; date: string; grade?: Grade };
  levels: Record<string, LevelProgress>;
  xp: number; streak: { last: string; count: number }; badges: string[];
  history: { at: string; levelId: string; score: number; stars: number }[];
  weak: Record<string, number>;
}
export interface DB { profiles: Profile[]; active?: string }

const KEY = 'esq-v1';
const idb = (): Promise<IDBDatabase> => new Promise((ok, no) => {
  const r = indexedDB.open('english-speaking-quest', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('kv');
  r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
});
export async function load(): Promise<DB> {
  try {
    const db = await idb();
    const v = await new Promise<any>((ok, no) => { const q = db.transaction('kv').objectStore('kv').get(KEY); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); });
    if (v) return v as DB;
  } catch { /* dùng localStorage */ }
  try { const s = localStorage.getItem(KEY); if (s) return JSON.parse(s); } catch { /* bỏ qua */ }
  return { profiles: [] };
}
export async function save(d: DB) {
  try { localStorage.setItem(KEY, JSON.stringify(d)); } catch { /* bộ nhớ đầy hoặc bị chặn */ }
  try {
    const db = await idb();
    await new Promise<void>((ok, no) => { const tx = db.transaction('kv', 'readwrite'); tx.objectStore('kv').put(d, KEY); tx.oncomplete = () => ok(); tx.onerror = () => no(tx.error); });
  } catch { /* đã có bản localStorage */ }
}
export const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
export function newProfile(name: string, className: string, grade: Grade): Profile {
  return { id: Math.random().toString(36).slice(2, 10), name, className, grade, createdAt: new Date().toISOString(), levels: {}, xp: 0, streak: { last: '', count: 0 }, badges: [], history: [], weak: {} };
}
export function touchStreak(p: Profile) {
  const t = today(); if (p.streak.last === t) return;
  const y = new Date(); y.setDate(y.getDate() - 1);
  const ys = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, '0')}-${String(y.getDate()).padStart(2, '0')}`;
  p.streak = { last: t, count: p.streak.last === ys ? p.streak.count + 1 : 1 };
}
export function toCSV(p: Profile): string {
  const esc = (s: string | number) => `"${String(s).replace(/"/g, '""')}"`;
  const rows = [['Họ tên', 'Lớp', 'Khối', 'Thời gian', 'Level', 'Điểm', 'Sao']];
  for (const h of p.history) rows.push([p.name, p.className, String(p.grade), h.at, h.levelId, String(h.score), String(h.stars)]);
  return '﻿' + rows.map((r) => r.map(esc).join(',')).join('\n');
}
