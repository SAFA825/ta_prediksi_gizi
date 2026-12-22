import { IonButton, IonContent, IonHeader, IonInput, IonPage, IonText, IonTitle, IonToolbar } from '@ionic/react';
import { useState } from 'react';
import { daftar, masuk } from '../lib/store';

const Login: React.FC<{ onMasuk: (u: string) => void }> = ({ onMasuk }) => {
  const [u, setU] = useState('');
  const [p, setP] = useState('');
  const [baru, setBaru] = useState(false);
  const [err, setErr] = useState('');

  const kirim = async () => {
    try {
      onMasuk(await (baru ? daftar : masuk)(u, p));
    } catch (e) {
      setErr((e as Error).message);
    }
  };

  return (
    <IonPage>
      <IonHeader><IonToolbar><IonTitle>{baru ? 'Buat akun' : 'Masuk'}</IonTitle></IonToolbar></IonHeader>
      <IonContent className="ion-padding">
        <div className="hero">
          <p className="merek">G.</p>
          <p className="besar">Pantau gizi balita</p>
          <p>Cek status gizi anak dan dapatkan saran makanan.</p>
        </div>
        <div className="kartu-putih">
          <IonInput label="Username" labelPlacement="floating" fill="solid" autocapitalize="off"
            value={u} onIonInput={(e) => setU(String(e.detail.value ?? ''))} />
          <IonInput label="Kata sandi" labelPlacement="floating" fill="solid" type="password"
            value={p} onIonInput={(e) => setP(String(e.detail.value ?? ''))} />
          {err && <IonText color="danger"><p>{err}</p></IonText>}
          <IonButton expand="block" className="ion-margin-top" onClick={kirim}>{baru ? 'Daftar' : 'Masuk'}</IonButton>
          <IonButton expand="block" fill="clear" color="medium" onClick={() => { setBaru(!baru); setErr(''); }}>
            {baru ? 'Sudah punya akun? Masuk' : 'Belum punya akun? Daftar'}
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Login;
