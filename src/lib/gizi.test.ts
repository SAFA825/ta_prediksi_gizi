import { prediksi } from './gizi';
import uji from './model.uji.json';

// model.uji.json dibuat notebook: masukan acak + peluang dari scikit-learn.
test('hasil di aplikasi sama dengan scikit-learn', () => {
  for (const { x, p, kelas } of uji) {
    const r = prediksi(x[0], x[1], x[2], x[3]);
    expect(r.kelas).toBe(kelas);
    expect(r.yakin).toBeCloseTo(p[kelas], 3);
  }
});
