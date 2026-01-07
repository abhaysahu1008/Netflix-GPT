export const URL = "https://api.themoviedb.org/3/movie/now_playing?page=1";

export const API_Options = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization:
      "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwMGRhNzU5YjBjODA0ZjJiODc3MTZmYTc5ZTA1YWFjMyIsIm5iZiI6MTc2NzM1NDAwNS4xNzgsInN1YiI6IjY5NTdhZTk1NjcyNzRjODAxZDRhZWM0MSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.ovlSBqCt3HyE1l_CYPdKp0NhCoYkPC_-lO5bN-qEevs",
  },
};

export const img_Path = "https://image.tmdb.org/t/p/w500/";

export const SupportedLanguages = [
  { identifier: "en", name: "English" },
  { identifier: "Hindi", name: "Hindi" },
  { identifier: "Spanish", name: "Spanish" },
];

export const GEMINI_AI_KEY = "AIzaSyB9oq8fpuvmlcSAmOsLbQ2iKQBiGwbUeUs";
