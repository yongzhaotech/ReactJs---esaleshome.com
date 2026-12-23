import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import {
    FLUSH,
    PAUSE,
    PERSIST,
    PURGE,
    REGISTER,
    REHYDRATE,
    persistStore,
    persistReducer,
} from 'redux-persist';
import localforage from 'localforage';
import RootReducer from '../reducer';
import RootSaga from '../saga';
import { Engine } from '../common/engine';

const persistConfig = {
    key: 'esaleshome-app',
    storage: localforage, // Uses IndexedDB automatically
    whitelist: ['syncPostQueue', 'serverHealth'], // Only persist slices needed offline
};

const sagaMiddleware = createSagaMiddleware();

export const store = configureStore({
    reducer: persistReducer(persistConfig, RootReducer),
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        }).concat(sagaMiddleware),
});

export const persistor = persistStore(store);

Engine.register(store);
sagaMiddleware.run(RootSaga);
