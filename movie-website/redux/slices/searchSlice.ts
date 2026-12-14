
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type Movie = {
  id: number;
  title: string;
  poster_path: string | null;
  backdrop_path?: string | null;
  overview?: string;
  vote_average?: number;
};

type SearchState = {
  query: string;
  results: Movie[];
  loading: boolean;
};

const initialState: SearchState = {
  query: "",
  results: [],
  loading: false,
};

const searchSlice = createSlice({
  name: "search",
  initialState,

  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.query = action.payload;
    },

    setSearchResults: (state, action: PayloadAction<Movie[]>) => {
      state.results = action.payload;
    },

    setSearchLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    clearSearch: (state) => {
      state.query = "";
      state.results = [];
      state.loading = false;
    },
  },
});

export const {
  setSearchQuery,
  setSearchResults,
  setSearchLoading,
  clearSearch,
} = searchSlice.actions;

export default searchSlice.reducer;
