import { IonButton, IonContent, IonHeader, IonPage, IonToolbar } from '@ionic/react';

const Beranda: React.FC<{ user: string }> = ({ user }) => (
  <IonPage>
    <IonHeader><IonToolbar><div className="salam"><b>Halo, {user}</b><span>Pantau gizi balita secara mandiri</span></div></IonToolbar></IonHeader>
    <IonContent className="ion-padding">
      <div className="hero">
        <p className="besar">Pantau gizi balita</p>
        <p>Cek status gizi anak dan dapatkan saran makanan.</p>
      </div>
      <div className="kartu-putih">
        <h2>Menu</h2>
        <IonButton expand="block" routerLink="/input">Prediksi gizi</IonButton>
        <IonButton expand="block" fill="outline" routerLink="/riwayat">Riwayat</IonButton>
        <IonButton expand="block" fill="outline" routerLink="/info">Tentang aplikasi</IonButton>
      </div>
    </IonContent>
  </IonPage>
);

export default Beranda;
