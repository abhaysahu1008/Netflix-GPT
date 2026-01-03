import React, { useEffect } from "react";
import { API_Options } from "../utils/constants";

const VideoBackground = ({ videoId }) => {
  useEffect(() => {
    const getVideos = async () => {
      const data = await fetch(
        `https://api.themoviedb.org/3/movie/${videoId}/videos`,
        API_Options
      );
      const json = await data.json();
      console.log(json || []);
    };
    getVideos();
  }, []);

  return <div>Video background</div>;
};

export default VideoBackground;
