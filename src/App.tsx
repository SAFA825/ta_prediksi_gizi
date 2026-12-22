import { useState } from 'react';
import { Navigate, Route } from 'react-router-dom';
import {
  IonApp,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
  setupIonicReact
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { addCircleOutline, homeOutline, informationCircleOutline, timeOutline } from 'ionicons/icons';
import Beranda from './pages/Beranda';
import Hasil from './pages/Hasil';
import Info from './pages/Info';
import Input from './pages/Input';
import Login from './pages/Login';
import Riwayat from './pages/Riwayat';
import { sesi } from './lib/store';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/**
 * Ionic Dark Mode
 * -----------------------------------------------------
 * For more info, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 */

/* import '@ionic/react/css/palettes/dark.always.css'; */
/* import '@ionic/react/css/palettes/dark.class.css'; */
/* tampilan hanya mode terang, mengikuti desain */

/* Theme variables */
import './theme/variables.css';

setupIonicReact();

const App: React.FC = () => {
  const [user, setUser] = useState(sesi());
  if (!user) return <IonApp><Login onMasuk={(u) => { history.replaceState(null, '', '/'); setUser(u); }} /></IonApp>;
  return (
    <IonApp>
      <IonReactRouter>
        <IonTabs>
          <IonRouterOutlet>
            <Route path="/beranda" element={<Beranda user={user} />} />
            <Route path="/input" element={<Input user={user} />} />
            <Route path="/riwayat" element={<Riwayat user={user} />} />
            <Route path="/hasil/:id" element={<Hasil user={user} />} />
            <Route path="/info" element={<Info user={user} onKeluar={() => setUser(null)} />} />
            <Route path="/" element={<Navigate to="/beranda" replace />} />
          </IonRouterOutlet>
          <IonTabBar slot="bottom">
            <IonTabButton tab="beranda" href="/beranda">
              <IonIcon aria-hidden="true" icon={homeOutline} />
              <IonLabel>Beranda</IonLabel>
            </IonTabButton>
            <IonTabButton tab="input" href="/input">
              <IonIcon aria-hidden="true" icon={addCircleOutline} />
              <IonLabel>Prediksi</IonLabel>
            </IonTabButton>
            <IonTabButton tab="riwayat" href="/riwayat">
              <IonIcon aria-hidden="true" icon={timeOutline} />
              <IonLabel>Riwayat</IonLabel>
            </IonTabButton>
            <IonTabButton tab="info" href="/info">
              <IonIcon aria-hidden="true" icon={informationCircleOutline} />
              <IonLabel>Info</IonLabel>
            </IonTabButton>
          </IonTabBar>
        </IonTabs>
      </IonReactRouter>
    </IonApp>
  );
};

export default App;
