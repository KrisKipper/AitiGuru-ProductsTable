import { configureStore } from '@reduxjs/toolkit';
import { authReducer } from '../../entities/auth/model/authSlice';
import { productsTableReducer } from '../../features/productsTable/model/productsTableSlice';
import { authApi } from '../../shared/api/authApi';
import { productsApi } from '../../shared/api/productsApi';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    productsTable: productsTableReducer,
    [authApi.reducerPath]: authApi.reducer,
    [productsApi.reducerPath]: productsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(authApi.middleware, productsApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
