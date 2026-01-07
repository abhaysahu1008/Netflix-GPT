import React, { useEffect, useState } from "react";
import { API_Options } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addTrailerId } from "../utils/movieSlice";

const VideoBackground = ({ videoId }) => {
  const movies = useSelector((store) => store.movies.nowPlayingMovies);
  const trailerId = useSelector((store) => store.movies.trailerId);
  // const [trailer, setTrailer] = useState(null);
  const dispatch = useDispatch();
  // console.log(trailerId);
  useEffect(() => {
    try {
      const getVideos = async () => {
        const data = await fetch(
          `https://api.themoviedb.org/3/movie/${videoId}/videos?language=en-US`,
          API_Options
        );
        const json = await data.json();

        const filterData = json.results.filter(
          (trailer) => trailer.type === "Trailer"
        );
        dispatch(addTrailerId(filterData[0].key));
      };
      if (movies.length) {
        getVideos();
      }
    } catch (error) {
      console.log(error.message);
    }
  }, [movies]);

  return movies.length ? (
    <div className="min-h-[100vh] w-full ">
      {/* <iframe
        src={`https://www.youtube.com/embed/${Trailer?.key}?si=m6CQNLwy9bPSdvAD`}
        title="YouTube video player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin"
        className="w-full min-h-[100vh]"
      ></iframe> */}
      <iframe
        width="560"
        height="315"
        src={`https://www.youtube.com/embed/${trailerId}?autoplay=1&mute=1`}
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay;lipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="w-full min-h-[100vh]"
      ></iframe>
    </div>
  ) : (
    <div>loading...................</div>
  );
};

export default VideoBackground;
