import { useQuery } from "@tanstack/react-query";
import React from "react";
import { useSearchParams } from "react-router-dom";
import Card from "../components/Card";
import { searchMovies } from "../api";

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("query")?.trim() || "";

  const {
    data: results,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["search", query],
    queryFn: () => searchMovies(query),
    enabled: !!query,
  });

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-3xl font-semibold">Search Results</h1>
              <p className="mt-2 text-sm text-slate-400">
                {query
                  ? `Showing results for "${query}"`
                  : "Enter a search term in the navbar to begin."}
              </p>
            </div>
          </div>

          <div>
            {isLoading ? (
              <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-12 text-center text-slate-300">
                Searching for movies...
              </div>
            ) : isError ? (
              <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-12 text-center text-red-400">
                {error?.message || "Failed to load search results."}
              </div>
            ) : !query ? (
              <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-12 text-center text-slate-300">
                No search query provided.
              </div>
            ) : !results?.length ? (
              <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-12 text-center text-slate-300">
                No movies found for "{query}".
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                {results.map((movie) => (
                  <Card key={movie.id} movie={movie} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default SearchResults;
