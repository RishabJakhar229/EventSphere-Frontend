import { createSlice } from "@reduxjs/toolkit";

const favouriteSlice = createSlice({
  name: "Favourites",
  initialState: {
    items: JSON.parse(localStorage.getItem("eventsphere-favorites")) || [],
  },
  reducers: {
    toggleFavourite(state, action) {
      const event = action.payload;
      const isEventExist = state.items.find(
        (e) => (e.id || e._id) === (event.id || event._id),
      );
      if (isEventExist) {
        state.items = state.items.filter(
          (e) => (e.id || e._id) !== (event.id || event._id),
        );
      } else {
        state.items.push(event);
      }

      localStorage.setItem(
        "eventsphere-favorites",
        JSON.stringify(state.items),
      );
    },
    removeFavourite(state) { },
    clearFavorites(state) {
      state.items = [];
      localStorage.clear("eventsphere-favorites");
    },
  },
});

export const { toggleFavourites, removeFavourites, clearFavorites } =
  favouriteSlice.actions; // update the state

export default favouriteSlice.reducer; // connect with store
