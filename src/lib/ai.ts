import type { Riwayat } from './store';

// Kunci ikut terbawa di bundle aplikasi. Untuk produksi, panggil Groq lewat server kecil milik Anda.
const KEY = import.meta.env.VITE_GROQ_API_KEY as string | undefined;

/** Hanya umur, jenis kelamin, berat, tinggi, status yang dikirim. Nama anak tidak dikirim. */
export async function saranAI(r: Riwayat): Promise<string> {
  if (!KEY) throw new Error('VITE_GROQ_API_KEY belum diisi di file .env');
  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${KEY}` },
    body: JSON.stringify({
      model: 'openai/gpt-oss-20b',
      reasoning_effort: 'low',
      max_completion_tokens: 1200,
      messages: [
        { role: 'system', content: 'Kamu asisten gizi anak untuk orang tua di Indonesia. Jawab dalam Bahasa Indonesia, teks biasa tanpa markdown, maksimal 150 kata: jelaskan arti status gizi, beri 3-4 saran makanan dan kebiasaan, dan kapan harus ke posyandu atau dokter. Kamu bukan pengganti tenaga kesehatan.' },
        { role: 'user', content: `Balita ${r.jk ? 'perempuan' : 'laki-laki'}, umur ${r.umur} bulan, berat ${r.bb} kg, tinggi ${r.tb} cm. Status gizi (BB/TB): ${r.status}.` },
      ],
    }),
  });
  if (!res.ok) throw new Error(`Groq error ${res.status}`);
  const teks = (await res.json()).choices?.[0]?.message?.content?.trim();
  if (!teks) throw new Error('Groq tidak mengembalikan jawaban');
  return teks.replace(/\*\*/g, ''); // model kadang tetap memakai markdown tebal
}
