import { createSlice } from "@reduxjs/toolkit";

const gptSlice = createSlice({
  name: "gptSearch",
  initialState: {
    show: false,
    gptMovieNames: null,
    gptMoviesData: null,
  },
  reducers: {
    gptSearchToggleFunc: (state) => {
      state.show = !state.show;
    },
    addGptMovieNames: (state, action) => {
      state.gptMovieNames = action.payload;
    },
    addGptMoviesData: (state, action) => {
      state.gptMoviesData = action.payload;
    },
  },
});

export const { gptSearchToggleFunc, addGptMovieNames, addGptMoviesData } =
  gptSlice.actions;
export default gptSlice.reducer;
