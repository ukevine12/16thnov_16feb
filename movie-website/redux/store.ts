
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./features/auth/authSlice";
import movieReducer from "./slices/movieSlice";
import favoriteReducer from "./slices/favoritesSlice";
import searchReducer from "./slices/searchSlice";
// import watchlist from "./slices/watchSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    movie: movieReducer,
    favorite: favoriteReducer,
    search: searchReducer,
   
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
