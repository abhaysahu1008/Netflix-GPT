import React, { useEffect } from "react";
import Header from "./Header";
import { URL, API_Options } from "../utils/constants";
import { useDispatch } from "react-redux";
import { addNowPlayingMovies } from "../utils/movieSlice";
import MainContainer from "./MainContainer";
import SecondaryContainer from "./SecondaryContainer";

const Browser = () => {
  const dispatch = useDispatch();
  console.log("browser page");
  useEffect(() => {
    // console.log("rendered movies page");
    const getNowPlayingMovies = async () => {
      const res = await fetch(URL, API_Options);
      const json = await res.json();
      // console.log(json.results);
      // console.log(json.results)
      dispatch(addNowPlayingMovies(json.results));
      // console.log(json.results);
    };

    getNowPlayingMovies();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <div className="flex flex-col">
        <MainContainer />
        <SecondaryContainer />
      </div>
    </div>
  );
};

export default Browser;
