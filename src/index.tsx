import React from 'react';
import { createRoot } from 'react-dom/client';
import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import { Provider } from 'react-redux';
import { CookiesProvider } from 'react-cookie';
import { FLUSH, PAUSE, PERSIST, PURGE, REGISTER, REHYDRATE, persistStore, persistReducer } from "redux-persist";
import { PersistGate } from "redux-persist/integration/react";
import storage from "redux-persist/lib/storage"
import RootReducer from './reducer';
import RootSaga from './saga';
import Advertise from './main/advertise';
import { Engine } from './common/engine';
import registerServiceWorker from './registerServiceWorker';

const config = {
	key: "esaleshome-app",
	storage,
	whitelist: ["language"],
};
const sagaMiddleware = createSagaMiddleware();

const store = configureStore({
	reducer: persistReducer(config, RootReducer),
	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware({
			serializableCheck: {
				ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
			},
		}).concat(sagaMiddleware),
});

Engine.register(store);

sagaMiddleware.run(RootSaga);

const rootElement = document.getElementById('esaleshome-root');
if (!rootElement) {
	throw new Error('Application root element was not found');
}

createRoot(rootElement).render((
	<Provider store={store}>
		<CookiesProvider>
			<PersistGate loading={null} persistor={persistStore(store)}>
				<Advertise />
			</PersistGate>
		</CookiesProvider>
	</Provider>
));
registerServiceWorker();
