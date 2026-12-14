
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type Movie = {
  id: number;
  title: string;
  poster_path: string | null;
  backdrop_path?: string | null;
  overview?: string;
  vote_average?: number;
};

type MovieState = {
  movies: Movie[];
  selectedMovie: Movie | null;
  loading: boolean;
};

const initialState: MovieState = {
  movies: [],
  selectedMovie: null,
  loading: false,
};

const movieSlice = createSlice({
  name: "movies",
  initialState,

  reducers: {
    setMovies: (state, action: PayloadAction<Movie[]>) => {
      state.movies = action.payload;
    },

    setSelectedMovie: (
      state,
      action: PayloadAction<Movie | null>
    ) => {
      state.selectedMovie = action.payload;
    },

    setMovieLoading: (
      state,
      action: PayloadAction<boolean>
    ) => {
      state.loading = action.payload;
    },

    clearMovies: (state) => {
      state.movies = [];
      state.selectedMovie = null;
    },
  },
});

export const {
  setMovies,
  setSelectedMovie,
  setMovieLoading,
  clearMovies,
} = movieSlice.actions;

export default movieSlice.reducer;
