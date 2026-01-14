import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/axiosConfig';

export const createGig = createAsyncThunk('gigs/create', async (gigData, { rejectWithValue }) => {
    try {
        const response = await api.post('/gigs', gigData);
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || 'Failed to create gig');
    }
});

export const fetchGigs = createAsyncThunk('gigs/fetchAll', async (keyword = '', { rejectWithValue }) => {
    try {
        const response = await api.get(`/gigs?search=${keyword}`);
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || 'Failed to fetch gigs');
    }
});

const gigSlice = createSlice({
    name: 'gigs',
    initialState: {
        gigs: [],
        loading: false,
        error: null,
        success: false,
    },
    reducers: {
        resetStatus: (state) => {
            state.loading = false;
            state.error = null;
            state.success = false;
        },
    },
    extraReducers: (builder) => {
        builder
            // Create Gig
            .addCase(createGig.pending, (state) => {
                state.loading = true;
            })
            .addCase(createGig.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;
                state.gigs.push(action.payload);
            })
            .addCase(createGig.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            // Fetch Gigs
            .addCase(fetchGigs.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchGigs.fulfilled, (state, action) => {
                state.loading = false;
                state.gigs = action.payload;
            })
            .addCase(fetchGigs.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export const { resetStatus } = gigSlice.actions;
export default gigSlice.reducer;
