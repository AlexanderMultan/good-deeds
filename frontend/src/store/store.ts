import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import deedsReducer from './deedsSlice';

export const store = configureStore({
    reducer: {
        auth: authReducer,
        deeds: deedsReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;