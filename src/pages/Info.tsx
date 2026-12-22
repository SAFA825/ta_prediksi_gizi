import { IonButton, IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import { keluar } from '../lib/store';

const Info: React.FC<{ user: string; onKeluar: () => void }> = ({ user, onKeluar }) => (
  <IonPage>
    <IonHeader><IonToolbar><IonTitle>Info aplikasi</IonTitle></IonToolbar></IonHeader>
    <IonContent className="ion-padding">
      <div className="kartu-putih">
        <h2>Tentang aplikasi</h2>
        <p>Aplikasi pemantauan gizi balita. Status gizi (Bergizi atau Tidak Bergizi menurut indeks BB/TB) diprediksi dengan algoritma Random Forest dari jenis kelamin, umur, berat, dan tinggi badan. Model dilatih dari data posyandu dan hanya berlaku untuk balita dalam rentang umur, berat, dan tinggi yang tertera di form. Saran ditulis oleh model AI gpt-oss lewat Groq.</p>
        <p>Hasil hanya perkiraan dan tidak menggantikan pemeriksaan di posyandu atau tenaga kesehatan.</p>
        <p>Data disimpan di perangkat ini. Yang dikirim ke Groq hanya umur, jenis kelamin, berat, tinggi, dan status. Nama balita tidak dikirim.</p>
      </div>
      <div className="kartu-putih">
        <h2>Akun</h2>
        <div className="baris"><small>Masuk sebagai</small><span>{user}</span></div>
        <IonButton expand="block" onClick={() => { keluar(); onKeluar(); }}>Keluar</IonButton>
      </div>
    </IonContent>
  </IonPage>
);

export default Info;
