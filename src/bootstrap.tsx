import React from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { CookiesProvider } from 'react-cookie';
import { PersistGate } from 'redux-persist/integration/react';
import Advertise from './main/advertise';
import registerServiceWorker from './registerServiceWorker';
import { store, persistor } from './store';

const rootElement = document.getElementById('esaleshome-root');
if (!rootElement) {
  throw new Error('Application root element not found');
}

createRoot(rootElement).render(
  <Provider store={store}>
    <CookiesProvider>
      <PersistGate loading={null} persistor={persistor}>
        <Advertise />
      </PersistGate>
    </CookiesProvider>
  </Provider>
);
registerServiceWorker();
