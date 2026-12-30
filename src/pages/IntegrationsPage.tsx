import {
  IonContent,
  IonFooter,
  IonHeader,
  IonItem,
  IonList,
  IonNote,
  IonPage,
  IonText,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { supportsBarcodeScanner } from '@services/barcodeScanner';
import { supportsLocalSettings } from '@services/localSettings';
import { supportsOpenFile } from '@services/openFile';
import { supportsNotifications } from '@services/notifications';
import { RouteName } from '@utils/RouteName';
import './IntegrationsPage.scss';

const IntegrationsPage: React.FC = () => (
  <IonPage className='ui-components-page'>
    <IonHeader>
      <IonToolbar>
        <IonTitle>Native Integrations</IonTitle>
      </IonToolbar>
    </IonHeader>
    <IonContent fullscreen>
      <IonHeader collapse='condense'>
        <IonToolbar>
          <IonTitle size='large'>Native Integrations</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonText className='ion-text-center' color='secondary'>
        <h2>Native Tauri Integrations</h2>
      </IonText>
      <IonList>
        {supportsBarcodeScanner() && (
          <IonItem detail routerLink={RouteName.BARCODE_SCANNER}>
            Barcode Scanner
            <IonNote slot='end'>Android</IonNote>
          </IonItem>
        )}
        {supportsLocalSettings() && (
          <IonItem detail routerLink={RouteName.LOCAL_SETTINGS}>
            Local Settings
          </IonItem>
        )}
        {supportsOpenFile() && (
          <IonItem detail routerLink={RouteName.OPEN_FILE}>
            Open File
          </IonItem>
        )}
        {supportsNotifications() && (
          <IonItem detail routerLink={RouteName.NOTIFICATIONS}>
            Notifications
          </IonItem>
        )}
      </IonList>
    </IonContent>
    <IonFooter>
      <IonToolbar>
        <IonTitle onClick={() => window.open('https://v2.tauri.app', '_blank')}>
          Visit @tauri.app
        </IonTitle>
      </IonToolbar>
    </IonFooter>
  </IonPage>
);

export default IntegrationsPage;
