import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonBackButton,
  IonButtons,
} from '@ionic/react';
import {
  scan,
  Format,
  requestPermissions,
  cancel,
} from '@tauri-apps/plugin-barcode-scanner';
import { supportsBarcodeScanner } from '@services/barcodeScanner';
import { RouteName } from '@utils/RouteName';
import { useState } from 'react';

const BarCodeScannerPage: React.FC = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [scannedData, setScannedData] = useState('');

  async function openScanner(): Promise<void> {
    setIsScanning(true);
    setScannedData('');
    let timeout: ReturnType<typeof setTimeout> | undefined;
    let timedOut = false;

    try {
      if ((await requestPermissions()) !== 'granted') {
        setScannedData('Camera permission is required to scan a QR code.');
        return;
      }

      timeout = setTimeout(() => {
        timedOut = true;
        void cancel().catch(console.error);
      }, 15000);
      const data = await scan({ windowed: false, formats: [Format.QRCode] });
      setScannedData(data.content);
    } catch (error) {
      if (timedOut) {
        setScannedData('No data found. Try again.');
      } else {
        console.error(error);
        setScannedData('Could not open the scanner. Try again.');
      }
    } finally {
      clearTimeout(timeout);
      setIsScanning(false);
    }
  }

  return (
    <IonPage className='about-page'>
      <IonHeader style={{ zIndex: 1000 }}>
        <IonToolbar>
          <IonButtons slot='start'>
            <IonBackButton defaultHref={RouteName.INTEGRATIONS} />
          </IonButtons>
          <IonTitle>Barcode Scanner</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse='condense'>
          <IonToolbar>
            <IonTitle size='large'>Barcode Scanner</IonTitle>
          </IonToolbar>
        </IonHeader>

        {supportsBarcodeScanner() ? (
          <>
            <p className='ion-text-center ion-padding'>
              <IonButton expand='full' disabled={isScanning} onClick={openScanner}>
                Open Scanner
              </IonButton>
            </p>
            <div
              style={{
                width: '70%',
                margin: 'auto',
                height: '50%',
                border: '3px solid black',
                borderRadius: '10px',
                background: 'transparent',
                display: 'flex',
              }}
            >
              <div style={{ margin: 'auto' }}>{scannedData}</div>
            </div>
            <p className='ion-text-center ion-padding'>
              <IonButton
                expand='full'
                disabled={!scannedData || isScanning}
                onClick={() => setScannedData('')}
              >
                Clear
              </IonButton>
            </p>
          </>
        ) : (
          <p className='ion-padding'>Barcode Scanner is unavailable on this platform.</p>
        )}
      </IonContent>
    </IonPage>
  );
};

export default BarCodeScannerPage;
