import {
  IonTabs,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonIcon,
  IonLabel,
} from '@ionic/react';
import { Navigate, Route } from 'react-router';
import { home, flask, extensionPuzzle, colorFilter } from 'ionicons/icons';
import { RouteName } from '@utils/RouteName';
import WelcomePage from '@pages/WelcomePage';
import UIComponentsPage from '@pages/UIComponentsPage';
import IntegrationsPage from '@pages/IntegrationsPage';
import AboutPage from '@pages/AboutPage';

import './Tabs.scss';
import BarCodeScannerPage from '@pages/integrations/BarCodeScannerPage';
import LocalSettingsPage from '@pages/integrations/LocalSettingsPage';
import OpenFilePage from '@pages/integrations/OpenFilePage';
import NotificationsPage from '@pages/integrations/NotificationsPage';

const Tabs: React.FC = () => (
  <IonTabs>
    <IonRouterOutlet>
      <Route path={RouteName.WELCOME} element={<WelcomePage />} />
      <Route path={RouteName.UI_COMPONENTS} element={<UIComponentsPage />} />
      <Route path={RouteName.INTEGRATIONS} element={<IntegrationsPage />} />
      <Route path={RouteName.ABOUT} element={<AboutPage />} />
      <Route path='/tabs/integrations/barcode-scanner' element={<BarCodeScannerPage />} />
      <Route path={RouteName.LOCAL_SETTINGS} element={<LocalSettingsPage />} />
      <Route path={RouteName.OPEN_FILE} element={<OpenFilePage />} />
      <Route path={RouteName.NOTIFICATIONS} element={<NotificationsPage />} />
      <Route path='/' element={<Navigate to={RouteName.WELCOME} replace />} />
    </IonRouterOutlet>
    <IonTabBar slot='bottom'>
      <IonTabButton tab='tab1' href={RouteName.WELCOME}>
        <IonIcon aria-hidden='true' icon={home} />
        <IonLabel>Welcome</IonLabel>
      </IonTabButton>
      <IonTabButton tab='tab2' href={RouteName.UI_COMPONENTS}>
        <IonIcon aria-hidden='true' icon={colorFilter} />
        <IonLabel>UI Components</IonLabel>
      </IonTabButton>
      <IonTabButton tab='tab3' href={RouteName.INTEGRATIONS}>
        <IonIcon aria-hidden='true' icon={extensionPuzzle} />
        <IonLabel>Integrations</IonLabel>
      </IonTabButton>
      <IonTabButton tab='tab4' href={RouteName.ABOUT}>
        <IonIcon aria-hidden='true' icon={flask} />
        <IonLabel>About</IonLabel>
      </IonTabButton>
    </IonTabBar>
  </IonTabs>
);

export default Tabs;
