import React from "react";
import { IMAGE_BASE_URL } from "../api";
import { Link } from "react-router-dom";

const Card = ({ movie }) => {
  return (
    <div className="group w-full max-w-55 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-xl transition duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-2xl">
      <div className="h-60 w-full overflow-hidden">
        <img
          src={`${IMAGE_BASE_URL}${movie.poster_path}`}
          className="object-cover"
        />
      </div>
      <div className="mt-3 p-5 flex flex-col items-center gap-4">
        <div className="flex items-center justify-between h-7 ">
          <h3 className="text-lg font-semibold text-white">{movie.title}</h3>
          <span className="rounded-full bg-slate-800 px-2 py-1 text-xs text-slate-300">
            {movie.release_date}
          </span>
        </div>
        <Link to={`/movieDetail/${movie.id}`}>
          <button className="mt-4 rounded-full bg-red-600 px-4 py-2 text-sm font-medium text-slate-100 transition duration-200 hover:bg-red-500 cursor-pointer">
            Details
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Card;
