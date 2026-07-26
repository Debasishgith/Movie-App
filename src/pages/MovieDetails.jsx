import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { fetchMovieDetails, fetchMovieVideos, IMAGE_BASE_URL } from "../api";
import { useWatchlist } from "../context/moviesContext";

const MovieDetails = () => {
  const { id } = useParams(); // grabs the :id from the URL
  const navigate = useNavigate();
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();

  const [showTrailer, setShowTrailer] = useState(false);

  const {
    data: movie,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["movie", id],
    queryFn: () => fetchMovieDetails(id),
  });

  const {
    data: videos,
    isLoading: videosLoading,
    isError: videosError,
  } = useQuery({
    queryKey: ["movieVideos", id],
    queryFn: () => fetchMovieVideos(id),
    enabled: !!id,
  });

  const trailer =
    videos?.results?.find(
      (video) => video.type === "Trailer" && video.site === "YouTube",
    ) || videos?.results?.find((video) => video.site === "YouTube");

  const alreadyAdded = isInWatchlist(movie?.id);

  if (isLoading)
    return (
      <div className="min-h-screen bg-slate-950 text-white">
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <section className="overflow-hidden rounded-3xl border border-slate-800 bg-linear-to-br from-slate-900 via-slate-900 to-red-950 shadow-2xl">
            <div className="grid gap-8 px-6 py-8 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-12 lg:py-12">
              <div className="h-80 min-h-72 animate-pulse rounded-xl border border-white/20 bg-slate-800/60 p-4" />
              <div className="flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-3">
                    <div className="h-8 w-24 rounded-full bg-slate-800" />
                    <div className="h-8 w-20 rounded-full bg-slate-800" />
                    <div className="h-8 w-28 rounded-full bg-slate-800" />
                  </div>
                  <div className="h-10 w-1/2 rounded-lg bg-slate-800" />
                  <div className="space-y-3">
                    <div className="h-4 w-full rounded-lg bg-slate-800" />
                    <div className="h-4 w-full rounded-lg bg-slate-800" />
                    <div className="h-4 w-5/6 rounded-lg bg-slate-800" />
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <div className="h-11 w-36 rounded-full bg-slate-800" />
                  <div className="h-11 w-44 rounded-full bg-slate-800" />
                </div>
              </div>
            </div>
          </section>

          <section className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg">
              <div className="h-6 w-1/3 rounded-lg bg-slate-800" />
              <div className="mt-4 space-y-3">
                <div className="h-4 w-full rounded-lg bg-slate-800" />
                <div className="h-4 w-full rounded-lg bg-slate-800" />
                <div className="h-4 w-full rounded-lg bg-slate-800" />
                <div className="h-4 w-4/5 rounded-lg bg-slate-800" />
              </div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg">
              <div className="h-6 w-1/2 rounded-lg bg-slate-800" />
              <div className="mt-4 space-y-3">
                <div className="h-16 rounded-xl bg-slate-800" />
                <div className="h-16 rounded-xl bg-slate-800" />
                <div className="h-16 rounded-xl bg-slate-800" />
              </div>
            </div>
          </section>
        </main>
      </div>
    );
  if (isError) return <p>Something went wrong.</p>;

  const cast = movie.credits?.cast?.slice(0, 8); // top 8 cast members

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/80 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-800"
          >
            ← Back
          </button>
        </div>
        <section className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl">
          <div className="grid gap-8 px-6 py-8 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-12 lg:py-12">
            <div className="flex h-full min-h-70 items-stretch rounded-xl border border-white/20 bg-slate-950/10 p-4 ">
              {showTrailer ? (
                <div className="relative flex h-full w-full items-center justify-center bg-black">
                  {videosLoading ? (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-4 rounded-xl bg-slate-900 p-6">
                      <div className="h-56 w-full rounded-2xl bg-slate-800 animate-pulse" />
                      <div className="h-4 w-3/4 rounded-full bg-slate-800 animate-pulse" />
                      <div className="h-4 w-1/2 rounded-full bg-slate-800 animate-pulse" />
                    </div>
                  ) : trailer ? (
                    <iframe
                      width="100%"
                      height="100%"
                      src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1`}
                      title={`${movie.title} Trailer`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full rounded-xl"
                    />
                  ) : (
                    <p className="text-center text-slate-300">
                      Trailer unavailable for this movie.
                    </p>
                  )}
                </div>
              ) : (
                <img
                  src={`${IMAGE_BASE_URL}${movie.backdrop_path}`}
                  alt={movie.title}
                />
              )}
            </div>

            <div className="flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span>
                    {movie.genres?.map((g) => (
                      <span
                        key={g.id}
                        className="rounded-full bg-red-500/10 px-3 py-1 text-sm text-red-700"
                      >
                        {g.name}
                      </span>
                    ))}
                  </span>
                  <span className="rounded-full border border-slate-700 px-3 py-1 text-sm text-slate-300">
                    {movie.release_date?.split("-")[0]}
                  </span>
                  <span className="rounded-full border border-slate-700 px-3 py-1 text-sm text-slate-300">
                    {movie.runtime} mins
                  </span>
                </div>

                <h2 className="mt-5 text-2xl font-semibold">{movie.title}</h2>
                <p className="mt-3 text-lg leading-8 text-slate-300">
                  A team of explorers travel through a wormhole in search of
                  humanity's new home, facing the limits of time, love, and
                  survival.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  className={`rounded-full px-5 py-2.5 font-semibold text-slate-100 transition ${
                    trailer
                      ? "bg-red-600 hover:bg-red-500"
                      : "bg-slate-700 cursor-not-allowed opacity-60"
                  }`}
                  onClick={() => trailer && setShowTrailer((prev) => !prev)}
                  disabled={!trailer}
                >
                  {showTrailer ? "Close Trailer" : "Watch Trailer"}
                </button>
                <button
                  className="rounded-full border border-slate-700 px-5 py-2.5 font-semibold text-slate-200 transition hover:bg-slate-800 cursor-pointer"
                  onClick={() =>
                    alreadyAdded
                      ? removeFromWatchlist(movie.id)
                      : addToWatchlist(movie)
                  }
                >
                  {alreadyAdded
                    ? "❌ Remove from Watchlist"
                    : "❤️ Add to Watchlist"}
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg">
            <h3 className="text-xl font-semibold">Overview</h3>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              {movie.overview}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg">
            <h3 className="text-xl font-semibold">Cast</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              {cast?.map((member) => (
                <div
                  key={member.id}
                  className="h-15 grid grid-cols-3 w-full mx-auto m-4 "
                >
                  <img
                    src={
                      member.profile_path
                        ? `${IMAGE_BASE_URL}${member.profile_path}`
                        : "https://via.placeholder.com/100x150?text=No+Photo"
                    }
                    alt={member.name}
                    className="w-10  "
                  />
                  <p>{member.name}</p>
                  <p className="">{member.character}</p>
                </div>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
};

export default MovieDetails;
