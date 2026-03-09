import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import NewsService from "../../services/NewsService";

// 1. ASYNC THUNKS: The "Action" that calls the Service
export const fetchAllNews = createAsyncThunk(
  "news",
  async (params, { rejectWithValue }) => {
    try {
      const data = await NewsService.getAllNews(params);
      return data; // This becomes the 'action.payload'
    } catch (err) {
      return rejectWithValue(err);
    }
  },
);

// 2. THE SLICE: Managing the Global State
const newsSlice = createSlice({
  name: "news",
  initialState: {
    items: [],
    total: 0,
    loading: false,
    error: null,
  },
  reducers: {
    // Standard reducers for synchronous actions
    clearNewsError: (state) => {
      state.error = null;
    },
  },
  // src/redux/slices/newsSlice.js
  extraReducers: (builder) => {
    builder.addCase(fetchAllNews.fulfilled, (state, action) => {
      state.loading = false;
      // MAP 'data' from API to 'items' in State
      state.items = action.payload.data || [];
      state.total = action.payload.meta?.total || 0;
      state.pagination = action.payload.meta || {};
    });
  },
});

export const { clearNewsError } = newsSlice.actions;
export default newsSlice.reducer;
