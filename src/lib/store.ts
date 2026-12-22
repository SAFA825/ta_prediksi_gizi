// Semua data disimpan di localStorage perangkat ini.
export type Riwayat = {
  id: string; tgl: string; nama: string; jk: 0 | 1; umur: number; bb: number; tb: number;
  kelas: number; status: string; yakin: number; saran?: string;
};

function baca<T>(k: string, d: T): T {
  try { return JSON.parse(localStorage.getItem(k) ?? '') ?? d; } catch { return d; }
}

const sha = async (s: string) =>
  [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))]
    .map((b) => b.toString(16).padStart(2, '0')).join('');

// shortcut: akun hanya ada di perangkat ini dan bukan batas keamanan sungguhan; pindah ke server saat butuh sinkron/multi-perangkat.
type Users = Record<string, { salt: string; hash: string }>;

export async function daftar(u: string, p: string) {
  u = u.trim().toLowerCase();
  if (u.length < 3 || p.length < 6) throw new Error('Username min. 3 karakter, kata sandi min. 6 karakter');
  const users = baca<Users>('users', {});
  if (users[u]) throw new Error('Username sudah dipakai');
  const salt = crypto.randomUUID();
  users[u] = { salt, hash: await sha(salt + p) };
  localStorage.setItem('users', JSON.stringify(users));
  localStorage.setItem('sesi', u);
  return u;
}

export async function masuk(u: string, p: string) {
  u = u.trim().toLowerCase();
  const a = baca<Users>('users', {})[u];
  if (!a || a.hash !== (await sha(a.salt + p))) throw new Error('Username atau kata sandi salah');
  localStorage.setItem('sesi', u);
  return u;
}

export const sesi = () => localStorage.getItem('sesi');
export const keluar = () => localStorage.removeItem('sesi');

export const semua = (u: string) => baca<Riwayat[]>(`riwayat:${u}`, []);
export const cari = (u: string, id: string) => semua(u).find((r) => r.id === id);
export function simpan(u: string, r: Riwayat) {
  const l = semua(u);
  const i = l.findIndex((x) => x.id === r.id);
  if (i < 0) l.unshift(r); else l[i] = r;
  localStorage.setItem(`riwayat:${u}`, JSON.stringify(l));
}
export const hapus = (u: string, id: string) =>
  localStorage.setItem(`riwayat:${u}`, JSON.stringify(semua(u).filter((r) => r.id !== id)));
