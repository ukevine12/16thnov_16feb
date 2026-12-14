
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type Movie = {
  id: number;
  title: string;
  poster_path: string | null;
  backdrop_path?: string | null;
  overview?: string;
  vote_average?: number;
};

type WatchlistState = {
  watchlist: Movie[];
};

const initialState: WatchlistState = {
  watchlist: [],
};

const watchlistSlice = createSlice({
  name: "watchlist",
  initialState,

  reducers: {
    addToWatchlist: (state, action: PayloadAction<Movie>) => {
      const exists = state.watchlist.some(
        (movie) => movie.id === action.payload.id
      );

      if (!exists) {
        state.watchlist.push(action.payload);
      }
    },

    removeFromWatchlist: (state, action: PayloadAction<number>) => {
      state.watchlist = state.watchlist.filter(
        (movie) => movie.id !== action.payload
      );
    },

    setWatchlist: (state, action: PayloadAction<Movie[]>) => {
      state.watchlist = action.payload;
    },

    clearWatchlist: (state) => {
      state.watchlist = [];
    },
  },
});

export const {
  addToWatchlist,
  removeFromWatchlist,
  setWatchlist,
  clearWatchlist,
} = watchlistSlice.actions;

export default watchlistSlice.reducer;
