import { IonBadge, IonButton, IonContent, IonHeader, IonIcon, IonItem, IonLabel, IonList, IonPage, IonTitle, IonToolbar, useIonViewWillEnter } from '@ionic/react';
import { download, trash } from 'ionicons/icons';
import { useState } from 'react';
import { WARNA } from '../lib/gizi';
import { simpanPdf } from '../lib/pdf';
import { hapus, Riwayat as R, semua } from '../lib/store';

const Riwayat: React.FC<{ user: string }> = ({ user }) => {
  const [list, setList] = useState<R[]>([]);
  useIonViewWillEnter(() => setList(semua(user))); // halaman tab tetap hidup di memori, jadi muat ulang tiap dibuka

  return (
    <IonPage>
      <IonHeader><IonToolbar><IonTitle>Riwayat</IonTitle></IonToolbar></IonHeader>
      <IonContent>
        {list.length === 0 && <p className="ion-padding">Belum ada riwayat. Buka tab Input untuk cek status gizi balita pertama.</p>}
        <IonList>
          {list.map((r) => (
            <IonItem key={r.id} className="kartu" lines="none" routerLink={`/hasil/${r.id}`}>
              <IonLabel>
                <h2>{r.nama}</h2>
                <p>{new Date(r.tgl).toLocaleDateString('id-ID')} - {r.umur} bln, {r.bb} kg, {r.tb} cm</p>
              </IonLabel>
              <IonBadge color={WARNA[r.kelas]} slot="end">{r.status}</IonBadge>
              <IonButton slot="end" fill="clear" color="medium" aria-label={`Unduh PDF ${r.nama}`}
                onClick={(e) => { e.stopPropagation(); e.preventDefault(); simpanPdf(r); }}>
                <IonIcon icon={download} />
              </IonButton>
              <IonButton slot="end" fill="clear" color="medium" aria-label={`Hapus ${r.nama}`}
                onClick={(e) => { e.stopPropagation(); e.preventDefault(); hapus(user, r.id); setList(semua(user)); }}>
                <IonIcon icon={trash} />
              </IonButton>
            </IonItem>
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
};

export default Riwayat;
