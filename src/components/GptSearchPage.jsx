import React, { useRef } from "react";
import { LanguageConstants } from "../utils/languageConstant";
import { useDispatch, useSelector } from "react-redux";
import ai from "../utils/gemini_ai";
import { API_Options } from "../utils/constants";
import { addGptMovieNames, addGptMoviesData } from "../utils/gptSearch";
import GptSuggestedMovies from "./GptSuggestedMovies";

const GptSearchPage = () => {
  const searchText = useRef(null);
  const lang = useSelector((store) => store.languages.lang);
  const moviesData = useSelector((store) => store.gptSearch.gptMoviesData);
  const movieNames = useSelector((store) => store.gptSearch.gptMovieNames);

  const dispatch = useDispatch();

  const getSearchedMovies = async (movie) => {
    const data = await fetch(
      `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(
        movie
      )}&include_adult=false&page=1`,
      API_Options
    );
    const json = await data.json();
    return json;
  };

  const handleGptSearchClick = async () => {
    const query = searchText.current.value.trim();
    if (!query) return;

    const gptQuery = `
      Act as a movie recommendation system.
      Suggest 5 movies based on the following query:
      "${query}"

      Return ONLY movie names, comma separated.
      Example: Inception, Interstellar, The Dark Knight
      `;

    try {
      const result = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: gptQuery,
      });

      const text = result.text;
      // console.log(text);

      const movieNames = text.split(",");
      // console.log(movieNames);

      const data = movieNames.map((movie) => getSearchedMovies(movie));
      const moviesData = await Promise.all(data);
      dispatch(addGptMovieNames(movieNames));
      dispatch(addGptMoviesData(moviesData));

      // console.log(moviesData);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-zinc-800 text-white">
      {/* Search Section */}
      <div className="flex justify-center pt-24 px-4">
        <form
          onSubmit={(e) => e.preventDefault()}
          className="w-full max-w-xl bg-zinc-900/80 backdrop-blur-md border border-zinc-800 rounded-3xl shadow-[0_0_40px_rgba(255,0,0,0.15)] p-8 flex flex-col gap-6"
        >
          <h1 className="text-3xl font-bold text-center tracking-wide">
            Search Movies with AI
          </h1>

          <p className="text-sm text-zinc-400 text-center">
            Describe your mood and let AI recommend movies
          </p>

          <input
            ref={searchText}
            type="search"
            placeholder={LanguageConstants[lang].gptSearchPlaceholder}
            className="w-full p-4 rounded-xl bg-zinc-800 text-white placeholder-zinc-500 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition"
          />

          <button
            onClick={handleGptSearchClick}
            className="w-full bg-red-600 hover:bg-red-700 active:scale-[0.98] transition-all duration-200 text-white font-semibold py-3 rounded-xl shadow-lg"
          >
            {LanguageConstants[lang].search}
          </button>
        </form>
      </div>

      {/* Results Section */}
      <div className="mt-16 px-6">
        <GptSuggestedMovies moviesData={moviesData} movieNames={movieNames} />
      </div>
    </div>
  );
};

export default GptSearchPage;
