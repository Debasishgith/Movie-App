import React, { useRef, useState } from "react";
import Card from "../components/Card";
import { useQuery } from "@tanstack/react-query";
import {
  fetchTrending,
  fetchTopRated,
  fetchUpcoming,
  fetchMovieVideos,
  IMAGE_BASE_URL,
} from "../api";

const Home = () => {
  const [showTrailer, setShowTrailer] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    trending: false,
    topRated: false,
    upcoming: false,
  });
  const popularRef = useRef(null);

  const {
    data: trending,
    isLoading: trendingLoading,
    isError: trendingError,
    error: trendingErrorObj,
  } = useQuery({
    queryKey: ["trending"],
    queryFn: fetchTrending,
  });

  const {
    data: topRated,
    isLoading: topRatedLoading,
    isError: topRatedError,
    error: topRatedErrorObj,
  } = useQuery({
    queryKey: ["topRated"],
    queryFn: fetchTopRated,
  });

  const {
    data: upcoming,
    isLoading: upcomingLoading,
    isError: upcomingError,
    error: upcomingErrorObj,
  } = useQuery({
    queryKey: ["upcoming"],
    queryFn: fetchUpcoming,
  });

  const movies = trending;
  const isLoading = trendingLoading;
  const isError = trendingError;
  const error = trendingErrorObj;
  const spotlightMovie = movies?.[0];

  const {
    data: trailerData,
    isLoading: trailerLoading,
    isError: trailerError,
  } = useQuery({
    queryKey: ["homeTrailer", spotlightMovie?.id],
    queryFn: () => fetchMovieVideos(spotlightMovie.id),
    enabled: showTrailer && !!spotlightMovie?.id,
    staleTime: 1000 * 60 * 5,
  });

  const sections = [
    {
      key: "trending",
      title: "Popular Picks",
      movies,
      loading: isLoading,
      error: error,
      ref: popularRef,
    },
    {
      key: "topRated",
      title: "Top Rated",
      movies: topRated,
      loading: topRatedLoading,
      error: topRatedErrorObj,
    },
    {
      key: "upcoming",
      title: "Upcoming Releases",
      movies: upcoming,
      loading: upcomingLoading,
      error: upcomingErrorObj,
    },
  ];

  const renderSection = (section) => {
    const sectionMovies = section.movies ?? [];
    const isExpanded = expandedSections[section.key];
    const visibleMovies = isExpanded
      ? sectionMovies
      : sectionMovies.slice(0, 5);

    return (
      <section key={section.key} className="mt-10" ref={section.ref}>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-semibold">{section.title}</h2>
          {sectionMovies.length > 4 && (
            <button
              type="button"
              className="flex items-center gap-1 text-sm font-medium text-red-400 transition hover:text-red-300"
              onClick={() =>
                setExpandedSections((prev) => ({
                  ...prev,
                  [section.key]: !prev[section.key],
                }))
              }
            >
              <span
                className={`inline-block transition-all duration-300 ease-in ${
                  isExpanded
                    ? "translate-y-0 opacity-100"
                    : "-translate-y-0.5 opacity-90"
                }`}
              >
                {isExpanded ? "Show Less" : "View All"}
              </span>
              <span
                className={`inline-block transition-transform duration-300 ease-in ${
                  isExpanded ? "rotate-180" : "rotate-0"
                }`}
              >
                ▾
              </span>
            </button>
          )}
        </div>

        <div
          className={`overflow-hidden transition-[max-height] duration-700 ease-in ${
            isExpanded ? "max-h-[1600px]" : "max-h-130"
          }`}
        >
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            {section.loading ? (
              <div className="col-span-full rounded-3xl border border-slate-800 bg-slate-900/70 p-12 text-center text-slate-300">
                Loading movies...
              </div>
            ) : section.error ? (
              <div className="col-span-full rounded-3xl border border-slate-800 bg-slate-900/70 p-12 text-center text-red-400">
                {section.error?.message || "Unable to load movies."}
              </div>
            ) : visibleMovies.length ? (
              visibleMovies.map((movie) => (
                <div key={movie.id} className="w-full max-w-55">
                  <Card movie={movie} />
                </div>
              ))
            ) : (
              <div className="col-span-full rounded-3xl border border-slate-800 bg-slate-900/70 p-12 text-center text-slate-300">
                No movies found.
              </div>
            )}
          </div>
        </div>
      </section>
    );
  };

  const trailer =
    trailerData?.results?.find(
      (video) => video.type === "Trailer" && video.site === "YouTube",
    ) || trailerData?.results?.find((video) => video.site === "YouTube");

  const handleExploreClick = () => {
    popularRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleWatchTrailer = () => {
    if (!trailer && !showTrailer) {
      setShowTrailer(true);
      return;
    }
    setShowTrailer((prev) => !prev);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <section className="overflow-hidden rounded-3xl border border-slate-800  from-slate-900 via-slate-900 to-red-950 shadow-2xl">
          <div className="grid items-center gap-8 px-6 py-10 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:px-12 lg:py-16">
            <div>
              <p className="mb-3 inline-flex rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-sm font-medium text-red-700">
                Trending Now
              </p>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                Discover the best movies in one place.
              </h1>
              <p className="mt-4 max-w-2xl text-lg text-slate-300">
                Browse top picks, new releases, and cinematic classics with a
                sleek movie experience built in Tailwind.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  onClick={handleExploreClick}
                  className="rounded-full bg-red-600 px-5 py-2.5 font-semibold text-slate-100 transition hover:bg-red-500"
                >
                  Explore Movies
                </button>
                <button
                  onClick={handleWatchTrailer}
                  className={`rounded-full px-5 py-2.5 font-semibold transition ${
                    trailer || showTrailer
                      ? "bg-red-600 text-slate-100 hover:bg-red-500"
                      : "border border-slate-700 bg-slate-800 text-slate-200 cursor-not-allowed opacity-70"
                  }`}
                  disabled={!trailer && !showTrailer}
                >
                  {showTrailer ? "Close Trailer" : "Watch Trailer"}
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 shadow-xl">
              <div className="h-80 w-full overflow-hidden">
                {showTrailer ? (
                  <div className="relative flex h-full w-full items-center justify-center bg-black text-slate-300">
                    {trailerLoading ? (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-4 rounded-xl bg-slate-900 p-6">
                        <div className="h-48 w-full rounded-2xl bg-slate-800 animate-pulse" />
                        <div className="h-4 w-3/4 rounded-full bg-slate-800 animate-pulse" />
                        <div className="h-4 w-1/2 rounded-full bg-slate-800 animate-pulse" />
                      </div>
                    ) : trailer ? (
                      <iframe
                        width="100%"
                        height="100%"
                        src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1`}
                        title={`${spotlightMovie?.title || "Movie"} Trailer`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="h-full w-full rounded-xl"
                      />
                    ) : (
                      <div className="flex h-full flex-col items-center justify-center gap-3 px-4 text-center text-slate-300">
                        <p>No trailer available for this movie.</p>
                        <button
                          onClick={() => setShowTrailer(false)}
                          className="rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-red-500"
                        >
                          Back to poster
                        </button>
                      </div>
                    )}
                  </div>
                ) : spotlightMovie ? (
                  <img
                    src={`${IMAGE_BASE_URL}${spotlightMovie.poster_path}`}
                    alt={spotlightMovie.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-slate-800 text-slate-300">
                    {isLoading
                      ? "Loading spotlight..."
                      : "No spotlight available"}
                  </div>
                )}
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold">Latest Spotlight</h2>
                  <p className="text-sm text-slate-400">
                    Epic stories and unforgettable moments
                  </p>
                </div>
                <span className="rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-300">
                  4.8 ★
                </span>
              </div>
            </div>
          </div>
        </section>

        {sections.map((section) => renderSection(section))}
      </main>
    </div>
  );
};

export default Home;
