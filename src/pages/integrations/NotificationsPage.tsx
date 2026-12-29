import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { useState } from 'react';
import { sendDemoNotification, supportsNotifications } from '@services/notifications';
import { RouteName } from '@utils/RouteName';

const NotificationsPage: React.FC = () => {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState('');

  async function sendNotification(): Promise<void> {
    setSending(true);
    setStatus('');
    try {
      const result = await sendDemoNotification();
      setStatus(result === 'sent'
        ? 'Notification sent.'
        : 'Notification permission was denied. Allow notifications for Tauronic in your device settings to try again.');
    } catch {
      setStatus('Could not send the notification. Try again.');
    } finally {
      setSending(false);
    }
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot='start'>
            <IonBackButton defaultHref={RouteName.INTEGRATIONS} />
          </IonButtons>
          <IonTitle>Notifications</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className='ion-padding'>
        {supportsNotifications() ? (
          <>
            <p>Send an immediate notification to this device.</p>
            <IonButton disabled={sending} onClick={() => void sendNotification()}>
              {sending ? 'Sending…' : 'Send notification'}
            </IonButton>
            <p role='status'>{status}</p>
          </>
        ) : (
          <p>Notifications are unavailable on this platform.</p>
        )}
      </IonContent>
    </IonPage>
  );
};

export default NotificationsPage;
