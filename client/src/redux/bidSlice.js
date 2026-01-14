import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/axiosConfig';

export const placeBid = createAsyncThunk('bids/place', async (bidData, { rejectWithValue }) => {
    try {
        const response = await api.post('/bids', bidData);
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || 'Failed to place bid');
    }
});

export const fetchBidsForGig = createAsyncThunk('bids/fetchForGig', async (gigId, { rejectWithValue }) => {
    try {
        const response = await api.get(`/bids/${gigId}`);
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || 'Failed to fetch bids');
    }
});

export const hireFreelancer = createAsyncThunk('bids/hire', async (bidId, { rejectWithValue }) => {
    try {
        const response = await api.patch(`/bids/${bidId}/hire`);
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || 'Failed to hire freelancer');
    }
});

const bidSlice = createSlice({
    name: 'bids',
    initialState: {
        bids: [],
        loading: false,
        error: null,
        success: false,
    },
    reducers: {
        resetBidStatus: (state) => {
            state.loading = false;
            state.error = null;
            state.success = false;
        },
    },
    extraReducers: (builder) => {
        builder
            // Place Bid
            .addCase(placeBid.pending, (state) => {
                state.loading = true;
            })
            .addCase(placeBid.fulfilled, (state) => {
                state.loading = false;
                state.success = true;
            })
            .addCase(placeBid.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            // Fetch Bids
            .addCase(fetchBidsForGig.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchBidsForGig.fulfilled, (state, action) => {
                state.loading = false;
                state.bids = action.payload;
            })
            // Hire
            .addCase(hireFreelancer.fulfilled, (state, action) => {
                // Optimistically update UI logic can be here, or re-fetch
                state.success = true;
            });
    },
});

export const { resetBidStatus } = bidSlice.actions;
export default bidSlice.reducer;
