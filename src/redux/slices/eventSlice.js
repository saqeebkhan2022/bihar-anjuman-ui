import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import EventService from "../../services/EventService";

// 1. ASYNC THUNKS: Match your News pattern exactly
export const fetchAllEvents = createAsyncThunk(
  "events/fetchAll",
  async (params, { rejectWithValue }) => {
    try {
      const data = await EventService.getAllEvents(params);
      return data;
    } catch (err) {
      return rejectWithValue(err);
    }
  },
);

export const createEvent = createAsyncThunk(
  "events/create",
  async (eventData, { rejectWithValue }) => {
    try {
      const data = await EventService.createEvent(eventData);
      return data;
    } catch (err) {
      return rejectWithValue(err);
    }
  },
);

export const updateEvent = createAsyncThunk(
  "events/update",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await EventService.updateEvent(id, data);
      return response;
    } catch (err) {
      return rejectWithValue(err);
    }
  },
);

export const deleteEvent = createAsyncThunk(
  "events/delete",
  async (id, { rejectWithValue }) => {
    try {
      await EventService.deleteEvent(id);
      return id;
    } catch (err) {
      return rejectWithValue(err);
    }
  },
);

// 2. THE SLICE: Managing the Global State
const eventSlice = createSlice({
  name: "events",
  initialState: {
    items: [],
    total: 0,
    pagination: {},
    loading: false,
    error: null,
  },
  reducers: {
    clearEventError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      /* FETCH ALL */
      .addCase(fetchAllEvents.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllEvents.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.data || [];
        state.total = action.payload.meta?.total || 0;
        state.pagination = action.payload.meta || {};
      })
      .addCase(fetchAllEvents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      /* CREATE */
      .addCase(createEvent.fulfilled, (state, action) => {
        // Add new event to the list immediately
        state.items.unshift(action.payload);
        state.total += 1;
      })

      /* DELETE */
      .addCase(deleteEvent.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload);
        state.total -= 1;
      });
  },
});

export const { clearEventError } = eventSlice.actions;
export default eventSlice.reducer;
