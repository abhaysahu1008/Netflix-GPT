import React, { useEffect } from "react";
import Header from "./Header";
import { URL, API_Options } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addNowPlayingMovies } from "../utils/movieSlice";
import MainContainer from "./MainContainer";
import SecondaryContainer from "./SecondaryContainer";
import GptSearchPage from "./GptSearchPage";

const Browser = () => {
  const gptToggle = useSelector((store) => store.gptSearch.show);

  const dispatch = useDispatch();
  useEffect(() => {
    const getNowPlayingMovies = async () => {
      const res = await fetch(URL, API_Options);
      const json = await res.json();
      // console.log(json.results + "browser page ");
      dispatch(addNowPlayingMovies(json.results));
    };
    getNowPlayingMovies();
  }, []);
  // console.log(import.meta.env.VITE_GEMINI_AI_KEY);
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      {!gptToggle ? (
        <div className="flex flex-col">
          <MainContainer />
          <SecondaryContainer />
        </div>
      ) : (
        <GptSearchPage />
      )}
    </div>
  );
};

export default Browser;
