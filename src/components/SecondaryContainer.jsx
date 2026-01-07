import React, { useEffect, useState } from "react";
import MovieList from "./MovieList";
import { API_Options, URL } from "../utils/constants";

const SecondaryContainer = () => {
  const HeadingArray = [
    { name: "Now Playing", url: "now_playing" },
    { name: "Populae", url: "popular" },
    { name: "Top Rated", url: "top_rated" },
    { name: "Upcoming", url: "upcoming" },
  ];

  const [resultData, setResultData] = useState([]);

  useEffect(() => {
    (async () => {
      const promiseArray = HeadingArray.map((el) =>
        fetch(
          `https://api.themoviedb.org/3/movie/${el.url}?page=1`,
          API_Options
        )
      );

      const results = await Promise.allSettled(promiseArray);
      // console.log(results);

      const successfulResponses = results
        .filter((res) => res.status === "fulfilled")
        .map((res) => res.value);

      const jsonPromises = successfulResponses.map((response) =>
        response.json()
      );

      const allData = await Promise.all(jsonPromises);

      // console.log(allData);
      const dataResults = allData.map((result) => result.results);
      // console.log("Results:", dataResults);
      setResultData(dataResults);
    })();
  }, []);

  return (
    <div>
      <div>
        {HeadingArray.map((list, index) => (
          <MovieList
            movieResult={resultData[index]}
            heading={list.name}
            key={index}
          />
        ))}
      </div>
    </div>
  );
};

export default SecondaryContainer;
