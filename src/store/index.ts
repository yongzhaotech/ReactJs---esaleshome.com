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
import storage from 'redux-persist/lib/storage';
import RootReducer from '../reducer';
import RootSaga from '../saga';
import { Engine } from '../common/engine';

const persistConfig = {
    key: 'esaleshome-app',
    storage,
    whitelist: ['language'],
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
