import { IonButton, IonContent, IonHeader, IonInput, IonPage, IonSelect, IonSelectOption, IonText, IonToolbar } from '@ionic/react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BATAS, prediksi } from '../lib/gizi';
import { simpan } from '../lib/store';

const kosong = { nama: '', jk: '', umur: '', bb: '', tb: '' };
const angka = (s: string) => (s.trim() === '' ? NaN : Number(s));
const dalam = (v: number, [a, b]: number[]) => v >= a && v <= b; // NaN -> false

const Input: React.FC<{ user: string }> = ({ user }) => {
  const [f, setF] = useState(kosong);
  const [err, setErr] = useState('');
  const nav = useNavigate();
  const ubah = (k: keyof typeof kosong) => (e: CustomEvent) => setF((s) => ({ ...s, [k]: String(e.detail.value ?? '') }));

  const kirim = () => {
    const umur = angka(f.umur), bb = angka(f.bb), tb = angka(f.tb);
    if (!f.nama.trim() || !f.jk) return setErr('Nama dan jenis kelamin wajib diisi');
    if (!dalam(umur, BATAS.umur)) return setErr(`Umur harus ${BATAS.umur.join('-')} bulan`);
    if (!dalam(bb, BATAS.bb)) return setErr(`Berat harus ${BATAS.bb.join('-')} kg`);
    if (!dalam(tb, BATAS.tb)) return setErr(`Tinggi harus ${BATAS.tb.join('-')} cm`);
    const jk = f.jk === 'P' ? 1 : 0;
    const p = prediksi(jk, umur, bb, tb);
    const id = crypto.randomUUID();
    simpan(user, { id, tgl: new Date().toISOString(), nama: f.nama.trim(), jk, umur, bb, tb, kelas: p.kelas, status: p.nama, yakin: p.yakin });
    setF(kosong);
    setErr('');
    nav(`/hasil/${id}`);
  };

  return (
    <IonPage>
      <IonHeader><IonToolbar><div className="salam"><b>Halo, {user}</b><span>Masukkan data balita untuk cek status gizi</span></div></IonToolbar></IonHeader>
      <IonContent className="ion-padding">
        <div className="kartu-putih">
        <h2>Data balita</h2>
        <IonInput label="Nama balita" labelPlacement="floating" fill="solid" value={f.nama} onIonInput={ubah('nama')} />
        <IonSelect label="Jenis kelamin" labelPlacement="floating" fill="solid" value={f.jk} onIonChange={ubah('jk')}>
          <IonSelectOption value="L">Laki-laki</IonSelectOption>
          <IonSelectOption value="P">Perempuan</IonSelectOption>
        </IonSelect>
        <IonInput label={`Umur (bulan, ${BATAS.umur.join('-')})`} labelPlacement="floating" fill="solid" type="number" inputmode="decimal" value={f.umur} onIonInput={ubah('umur')} />
        <IonInput label={`Berat badan (kg, ${BATAS.bb.join('-')})`} labelPlacement="floating" fill="solid" type="number" inputmode="decimal" value={f.bb} onIonInput={ubah('bb')} />
        <IonInput label={`Tinggi/panjang badan (cm, ${BATAS.tb.join('-')})`} labelPlacement="floating" fill="solid" type="number" inputmode="decimal" value={f.tb} onIonInput={ubah('tb')} />
        {err && <IonText color="danger"><p>{err}</p></IonText>}
        <IonButton expand="block" className="ion-margin-top" onClick={kirim}>Cek status gizi</IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Input;
