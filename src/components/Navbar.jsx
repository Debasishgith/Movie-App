import React, { useEffect, useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import useDebounce from "../hooks/useDebounce";
import { searchMovies } from "../api";
import { useTheme } from "../context/themeContext.jsx";

const Navbar = () => {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 400);
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const wrapperRef = useRef(null);

  const { data: searchResults, isFetching } = useQuery({
    queryKey: ["navbarSearch", debouncedQuery],
    queryFn: () => searchMovies(debouncedQuery),
    enabled: !!debouncedQuery,
    staleTime: 1000 * 60 * 5,
  });

  useEffect(() => {
    setIsDropdownOpen(!!debouncedQuery);
  }, [debouncedQuery]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const { theme, toggleTheme } = useTheme();

  const links = [
    { to: "/", label: "Home" },
    { to: "/wishlist", label: "Wishlist" },
  ];

  const handleSelectMovie = (movieId) => {
    setQuery("");
    setIsDropdownOpen(false);
    navigate(`/movieDetail/${movieId}`);
  };

  const handleSearchSubmit = () => {
    if (!query.trim()) return;
    setIsDropdownOpen(false);
    navigate(`/search?query=${encodeURIComponent(query.trim())}`);
  };

  const handleSearchKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleSearchSubmit();
    }
  };

  return (
    <nav className="w-full border-b border-slate-800 bg-slate-900/95 shadow-lg backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-slate-900 shadow-md">
              <img
                src="/favicon.svg"
                alt="MovieMania"
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <h1 className="text-lg font-semibold tracking-wide text-white">
                MovieMania
              </h1>
              <p className="text-xs text-slate-400">Find your next favorite</p>
            </div>
          </div>

          <div className="relative flex items-center gap-3" ref={wrapperRef}>
            <button
              type="button"
              onClick={toggleTheme}
              className="relative inline-flex h-10 w-20 items-center rounded-full border border-slate-700 bg-slate-800/80 p-1 transition-colors duration-300 hover:bg-slate-700"
              aria-label="Toggle theme"
            >
              <span
                className={`inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-950 text-slate-200 shadow-sm transition-transform duration-500 ease-in-out ${
                  theme === "dark" ? "translate-x-5" : "translate-x-0"
                }`}
              >
                {theme === "dark" ? "🌙" : "☀️"}
              </span>
            </button>
            <div className="relative w-full">
              <label className="flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/80 px-4 py-2 text-sm text-slate-300 shadow-sm sm:min-w-65 md:min-w-85">
                <input
                  type="text"
                  placeholder="Search movies..."
                  className="w-full bg-transparent outline-none placeholder:text-slate-400"
                  value={query}
                  onChange={(e) => {
                    const value = e.target.value;
                    setQuery(value);
                    setIsDropdownOpen(!!value);
                  }}
                  onKeyDown={handleSearchKeyDown}
                />
              </label>

              {query && isDropdownOpen && (
                <div className="absolute left-0 right-0 top-full z-20 mt-2 max-h-72 overflow-y-auto rounded-2xl border border-slate-800 bg-slate-950/95 shadow-2xl backdrop-blur">
                  {isFetching ? (
                    <div className="p-4 text-sm text-slate-300">
                      Searching...
                    </div>
                  ) : searchResults?.length ? (
                    searchResults.slice(0, 6).map((movie) => (
                      <button
                        key={movie.id}
                        type="button"
                        onClick={() => handleSelectMovie(movie.id)}
                        className="w-full px-4 py-3 text-left text-sm text-slate-200 transition hover:bg-red-600"
                      >
                        <span className="block font-medium">{movie.title}</span>
                        <span className="text-xs text-slate-500 ">
                          {movie.release_date?.slice(0, 4)}
                        </span>
                      </button>
                    ))
                  ) : (
                    <div className="p-4 text-sm text-slate-300">
                      No results found.
                    </div>
                  )}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => navigate("/login")}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 bg-slate-800/80 text-slate-200 transition hover:bg-slate-700"
              aria-label="Login"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zm-8 10a4 4 0 014-4h2a4 4 0 014 4v1H8v-1z"
                />
              </svg>
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-2 rounded-2xl border border-slate-800 bg-slate-800/70 p-2 sm:flex-row sm:flex-wrap sm:items-center sm:rounded-full">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded-xl px-3 py-2 text-sm font-medium transition sm:rounded-full ${
                  isActive
                    ? "bg-red-600 text-white"
                    : " hover:bg-slate-700 hover:text-white"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
