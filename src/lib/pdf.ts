import { Capacitor } from '@capacitor/core';
import { Directory, Filesystem } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { jsPDF } from 'jspdf';
import type { Riwayat } from './store';

export async function simpanPdf(r: Riwayat) {
  const d = new jsPDF();
  let y = 20;
  d.setFontSize(16);
  d.text('Hasil Prediksi Status Gizi Balita', 15, y);
  d.setFontSize(11);
  const baris = [
    `Nama: ${r.nama}`, `Jenis kelamin: ${r.jk ? 'Perempuan' : 'Laki-laki'}`, `Umur: ${r.umur} bulan`,
    `Berat: ${r.bb} kg`, `Tinggi: ${r.tb} cm`, `Status gizi: ${r.status} (keyakinan ${Math.round(r.yakin * 100)}%)`,
    `Tanggal: ${new Date(r.tgl).toLocaleString('id-ID')}`, '', 'Saran:',
    ...d.splitTextToSize(r.saran ?? '-', 180),
    '', 'Hasil ini perkiraan, bukan diagnosis. Konsultasikan ke posyandu atau tenaga kesehatan.',
  ];
  for (const b of baris) {
    y += 7;
    if (y > 280) { d.addPage(); y = 20; }
    d.text(b, 15, y);
  }
  const nama = `gizi-${r.nama.replace(/\W+/g, '_')}.pdf`;
  if (!Capacitor.isNativePlatform()) { d.save(nama); return; }
  // WebView Android tidak bisa mengunduh blob: tulis ke cache lalu buka menu bagikan/simpan
  const { uri } = await Filesystem.writeFile({ path: nama, data: d.output('datauristring').split(',')[1], directory: Directory.Cache });
  await Share.share({ files: [uri] }).catch(() => {}); // menu ditutup pengguna
}
