import { configureStore } from "@reduxjs/toolkit";
import favouritesReducer from "./slices/favoriteSlice";

export const store = configureStore({
  reducer: {
   favorites : favouritesReducer,
  },
});
