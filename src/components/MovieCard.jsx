import React from "react";
import { img_Path } from "../utils/constants";

const MovieCard = ({ title, poster_path }) => {
  if (!poster_path) return null;

  return (
    <div
      className="
        min-w-[180px] md:min-w-[200px] lg:min-w-[220px]
        cursor-pointer
        transform transition-all duration-300
        hover:scale-105 hover:z-10
      "
    >
      <div className="rounded-xl overflow-hidden shadow-lg bg-zinc-800">
        <img
          src={img_Path + poster_path}
          alt={title}
          className="w-full aspect-[2/3] object-cover"
          loading="lazy"
        />
      </div>

      <h3 className="mt-2 text-sm text-zinc-200 text-center line-clamp-2">
        {title}
      </h3>
    </div>
  );
};

export default MovieCard;
