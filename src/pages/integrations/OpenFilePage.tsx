import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonPage,
  IonText,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { useState } from 'react';
import { pickTextFile, supportsOpenFile, type TextFilePreview } from '@services/openFile';
import { RouteName } from '@utils/RouteName';

const OpenFilePage: React.FC = () => {
  const [preview, setPreview] = useState<TextFilePreview>();
  const [opening, setOpening] = useState(false);
  const [error, setError] = useState('');

  async function openFile(): Promise<void> {
    setOpening(true);
    setError('');
    try {
      const selected = await pickTextFile();
      if (selected) setPreview(selected);
    } catch (reason) {
      setError(typeof reason === 'string' ? reason : 'Could not open the file. Try again.');
    } finally {
      setOpening(false);
    }
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot='start'>
            <IonBackButton defaultHref={RouteName.INTEGRATIONS} />
          </IonButtons>
          <IonTitle>Open File</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className='ion-padding'>
        {supportsOpenFile() ? (
          <>
            <p>Preview a UTF-8 .txt file up to 64 KiB.</p>
            <IonButton disabled={opening} onClick={() => void openFile()}>
              {opening ? 'Choosing file…' : 'Choose text file'}
            </IonButton>
            {error && (
              <IonText color='danger'>
                <p role='alert'>{error}</p>
              </IonText>
            )}
            {preview && (
              <section aria-label='Read-only file preview'>
                <h2 style={{ overflowWrap: 'anywhere' }}>{preview.name}</h2>
                {preview.text ? (
                  <pre style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{preview.text}</pre>
                ) : (
                  <p>This file is empty.</p>
                )}
              </section>
            )}
          </>
        ) : (
          <p>Open File is unavailable on this platform.</p>
        )}
      </IonContent>
    </IonPage>
  );
};

export default OpenFilePage;
