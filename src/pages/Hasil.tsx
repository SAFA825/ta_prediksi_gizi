import { Capacitor } from '@capacitor/core';
import { IonBackButton, IonButton, IonButtons, IonContent, IonHeader, IonPage, IonText, IonTitle, IonToolbar } from '@ionic/react';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { saranAI } from '../lib/ai';
import { simpanPdf } from '../lib/pdf';
import { cari, Riwayat, simpan } from '../lib/store';
import './Hasil.css';

const Hasil: React.FC<{ user: string }> = ({ user }) => {
  const { id = '' } = useParams();
  const [r, setR] = useState<Riwayat>();
  const [errAI, setErrAI] = useState('');

  useEffect(() => {
    let batal = false;
    const x = cari(user, id);
    setR(x);
    setErrAI('');
    if (x && !x.saran)
      saranAI(x)
        .then((saran) => { const y = { ...x, saran }; simpan(user, y); if (!batal) setR(y); })
        .catch((e) => { if (!batal) setErrAI(e.message); });
    return () => { batal = true; };
  }, [id, user]);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start"><IonBackButton text="" defaultHref="/riwayat" /></IonButtons>
          <IonTitle>Hasil prediksi</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        {!r ? <p>Data tidak ditemukan.</p> : (
          <>
            <div className="hero">
              <p>{r.nama}</p>
              <p className="besar">{r.status}</p>
              <p>Keyakinan model {Math.round(r.yakin * 100)}%</p>
            </div>
            <div className="kartu-putih">
              <h2>Data balita</h2>
              <div className="baris"><small>Jenis kelamin</small><span>{r.jk ? 'Perempuan' : 'Laki-laki'}</span></div>
              <div className="baris"><small>Umur</small><span>{r.umur} bulan</span></div>
              <div className="baris"><small>Berat badan</small><span>{r.bb} kg</span></div>
              <div className="baris"><small>Tinggi/panjang badan</small><span>{r.tb} cm</span></div>
            </div>
            <div className="kartu-putih">
              <h2>Saran</h2>
              {r.saran ? <p className="saran">{r.saran}</p>
                : errAI ? <IonText color="medium"><p>Saran AI tidak tersedia: {errAI}</p></IonText>
                : <p>Menyusun saran...</p>}
              <IonText color="medium"><p>Hasil ini perkiraan, bukan diagnosis. Konsultasikan ke posyandu atau tenaga kesehatan.</p></IonText>
            </div>
            <div className="no-print aksi">
              {!Capacitor.isNativePlatform() && <IonButton onClick={() => window.print()}>Cetak</IonButton>}
              <IonButton fill="outline" onClick={() => simpanPdf(r)}>PDF</IonButton>
            </div>
          </>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Hasil;
