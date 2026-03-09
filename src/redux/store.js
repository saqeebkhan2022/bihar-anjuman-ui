import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import newsReducer from "./slices/newsSlice";
import eventResucer from "./slices/eventSlice";
import userReducer from "./slices/userSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    news: newsReducer,
    events: eventResucer,
    users: userReducer,
  },
});
