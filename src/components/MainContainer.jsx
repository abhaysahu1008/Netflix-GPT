import React from "react";
import VideoTitle from "./VideoTitle";
import VideoBackground from "./VideoBackground";
import { useSelector } from "react-redux";

const MainContainer = () => {
  const movies = useSelector((store) => store.movies?.nowPlayingMovies);
  const randomNum = Math.floor(Math.random() * 19);
  // console.log(randomNum);
  const { title, overview, id } = movies[randomNum] || {};

  if (!movies) return null;

  return (
    <div className="flex flex-col">
      <VideoTitle title={title} overview={overview} />
      <VideoBackground videoId={id} />
    </div>
  );
};

export default MainContainer;
