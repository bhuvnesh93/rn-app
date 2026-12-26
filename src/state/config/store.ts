import { configureStore } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import { combineReducers } from 'redux';
import { todoSliceReducer } from '../slices/todoSlice';
import { createSagaMiddleware } from 'redux-saga';
import rootSaga from '@/saga';
import { authSliceReducer } from '../slices/authSlice';
import { api } from './baseQuery';

const sagaMiddleware = createSagaMiddleware();

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  // stateReconciler: autoMergeLevel2,
  whitelist: ['user'],
};

// const userPersistConfig = {
//   key: 'user',
//   storage: AsyncStorage,
//   whitelist: ['user'],
// };

const dynamicReducer = {
  [api.reducerPath]: api.reducer,
  todo: todoSliceReducer,
  auth: authSliceReducer,
};

const persistedReducer = persistReducer(
  persistConfig,
  combineReducers(dynamicReducer),
);

const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    })
      .concat(sagaMiddleware)
      .concat(api.middleware),
});

sagaMiddleware.run(rootSaga);

const persistor = persistStore(store);

export { store, persistor };
