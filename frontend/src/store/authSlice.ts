import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API = 'http://localhost:3000';

export const register = createAsyncThunk('auth/register', async (data: { name: string; email: string; password: string; tag: string }) => {
    const res = await axios.post(`${API}/auth/register`, data);
    return res.data;
});

export const login = createAsyncThunk('auth/login', async (data: { email: string; password: string }) => {
    const res = await axios.post(`${API}/auth/login`, data);
    return res.data;
});

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        token: typeof window !== 'undefined' ? localStorage.getItem('token') : null,
        user: null as any,
        loading: false,
        error: null as string | null,
    },
    reducers: {
        logout(state) {
            state.token = null;
            state.user = null;
            localStorage.removeItem('token');
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(register.pending, (state) => { state.loading = true; state.error = null; })
            .addCase(register.fulfilled, (state, action) => {
                state.loading = false;
                state.token = action.payload.token;
                state.user = action.payload.user;
                localStorage.setItem('token', action.payload.token);
            })
            .addCase(register.rejected, (state, action: any) => { state.loading = false; state.error = action.error.message?.includes('409') ? 'Email или тег уже занят' : 'Ошибка регистрации'; })
            .addCase(login.pending, (state) => { state.loading = true; state.error = null; })
            .addCase(login.fulfilled, (state, action) => {
                state.loading = false;
                state.token = action.payload.token;
                state.user = action.payload.user;
                localStorage.setItem('token', action.payload.token);
            })
            .addCase(login.rejected, (state, action: any) => { state.loading = false; state.error = action.error.message?.includes('401') ? 'Неверный email или пароль' : 'Ошибка входа'; });
    },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;