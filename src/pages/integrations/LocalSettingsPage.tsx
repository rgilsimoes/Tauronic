import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonPage,
  IonText,
  IonTitle,
  IonToggle,
  IonToolbar,
} from '@ionic/react';
import { useEffect, useState } from 'react';
import {
  defaultShowDemoMessage,
  readShowDemoMessage,
  saveShowDemoMessage,
  supportsLocalSettings,
} from '@services/localSettings';
import { RouteName } from '@utils/RouteName';

function LocalSettingsForm(): React.JSX.Element {
  const [saved, setSaved] = useState<boolean>();
  const [draft, setDraft] = useState(defaultShowDemoMessage);
  const [pending, setPending] = useState<'save' | 'reset'>();
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    void readShowDemoMessage().then(
      (value) => {
        if (active) {
          setSaved(value);
          setDraft(value);
        }
      },
      () => {
        if (active) setError('Could not load the saved preference. Reopen Local Settings to try again.');
      },
    );
    return (): void => {
      active = false;
    };
  }, []);

  async function persist(action: 'save' | 'reset'): Promise<void> {
    const value = action === 'reset' ? defaultShowDemoMessage : draft;
    setPending(action);
    setError('');
    setStatus('');
    try {
      await saveShowDemoMessage(value);
      setSaved(value);
      setDraft(value);
      setStatus(action === 'reset' ? 'Default restored.' : 'Preference saved.');
    } catch {
      setError(action === 'reset'
        ? 'Could not reset the preference. Try again.'
        : 'Could not save the preference. Try again.');
    } finally {
      setPending(undefined);
    }
  }

  return (
    <>
      {saved === undefined && !error && <p role='status'>Loading preference…</p>}
      {saved !== undefined && (
        <>
          <p>Save a preference and it will be restored the next time you open the app.</p>
          <IonToggle
            checked={draft}
            disabled={pending !== undefined}
            onIonChange={(event) => {
              setDraft(event.detail.checked);
              setStatus('');
            }}
          >
            Show demo message
          </IonToggle>
          <div className='ion-margin-top'>
            <IonButton disabled={pending !== undefined || saved === draft} onClick={() => void persist('save')}>
              {pending === 'save' ? 'Saving…' : 'Save preference'}
            </IonButton>
            <IonButton fill='outline' disabled={pending !== undefined} onClick={() => void persist('reset')}>
              {pending === 'reset' ? 'Resetting…' : 'Reset to default'}
            </IonButton>
          </div>
          {status && <p role='status'>{status}</p>}
          {saved && <p>Your saved preference is on.</p>}
        </>
      )}
      {error && <IonText color='danger'><p role='alert'>{error}</p></IonText>}
    </>
  );
}

const LocalSettingsPage: React.FC = () => (
  <IonPage>
    <IonHeader>
      <IonToolbar>
        <IonButtons slot='start'>
          <IonBackButton defaultHref={RouteName.INTEGRATIONS} />
        </IonButtons>
        <IonTitle>Local Settings</IonTitle>
      </IonToolbar>
    </IonHeader>
    <IonContent className='ion-padding'>
      {supportsLocalSettings()
        ? <LocalSettingsForm />
        : <p>Local Settings is unavailable on this platform.</p>}
    </IonContent>
  </IonPage>
);

export default LocalSettingsPage;
