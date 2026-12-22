import { Forest, proba } from './forest';
import model from './model.json';

// Model dari notebook (Random Forest, data posyandu). Fitur: [jk (0=L, 1=P), umur bulan, bb kg, tb cm].
// Kelas: 0 = Bergizi, 1 = Tidak Bergizi (semua kategori BB/TB selain Gizi Baik).
export const KELAS = ['Bergizi', 'Tidak Bergizi'];
export const WARNA = ['success', 'danger'];
// Rentang data latih. Di luar ini model hanya menebak dari ujung data. Hanya tinggi yang dibatasi di form.
export const BATAS = model.batas as { umur: number[]; bb: number[]; tb: number[] };

export function prediksi(jk: number, umur: number, bb: number, tb: number) {
  // scikit-learn membandingkan dalam float32; fround membuat hasilnya persis sama
  const p = proba(model.forest as unknown as Forest, [jk, umur, bb, tb].map(Math.fround));
  const kelas = p.indexOf(Math.max(...p));
  return { kelas, nama: KELAS[kelas], yakin: p[kelas] };
}
