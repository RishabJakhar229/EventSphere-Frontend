import { configureStore } from "@reduxjs/toolkit";
import favouritesReducer from "./slices/favoriteSlice";
import filterReducer from "./slices/filterSlice";

export const store = configureStore({
  reducer: {
    favorites: favouritesReducer,
    filters: filterReducer,
  },
});
