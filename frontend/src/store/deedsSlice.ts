import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API = 'http://localhost:3000';

const getAuthHeader = () => ({
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
});

export const fetchDeeds = createAsyncThunk('deeds/fetchAll', async () => {
    const res = await axios.get(`${API}/deeds`, getAuthHeader());
    return res.data;
});

export const fetchUserDeeds = createAsyncThunk('deeds/fetchByUser', async (userId: string) => {
    const res = await axios.get(`${API}/deeds/user/${userId}`, getAuthHeader());
    return res.data;
});

export const createDeed = createAsyncThunk('deeds/create', async (data: { title: string; description: string }) => {
    const res = await axios.post(`${API}/deeds`, data, getAuthHeader());
    return res.data;
});

export const updateDeed = createAsyncThunk('deeds/update', async (data: { id: string; title?: string; description?: string }) => {
    const { id, ...rest } = data;
    const res = await axios.put(`${API}/deeds/${id}`, rest, getAuthHeader());
    return res.data;
});

export const deleteDeed = createAsyncThunk('deeds/delete', async (id: string) => {
    await axios.delete(`${API}/deeds/${id}`, getAuthHeader());
    return id;
});

const deedsSlice = createSlice({
    name: 'deeds',
    initialState: {
        items: [] as any[],
        friendDeeds: [] as any[],
        loading: false,
        error: null as string | null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchDeeds.fulfilled, (state, action) => { state.items = action.payload; })
            .addCase(fetchUserDeeds.fulfilled, (state, action) => { state.friendDeeds = action.payload; })
            .addCase(createDeed.fulfilled, (state, action) => { state.items.push(action.payload); })
            .addCase(updateDeed.fulfilled, (state, action) => {
                const index = state.items.findIndex(d => d._id === action.payload._id);
                if (index !== -1) state.items[index] = action.payload;
            })
            .addCase(deleteDeed.fulfilled, (state, action) => {
                state.items = state.items.filter(d => d._id !== action.payload);
            });
    },
});

export default deedsSlice.reducer;