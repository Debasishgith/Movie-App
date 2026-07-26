import { createContext, useContext, useState, useEffect } from "react";

// 1. Create the context
const WatchlistContext = createContext();

// 2. Create the provider
export function WatchlistProvider({ children }) {
  const [watchlist, setWatchlist] = useState(() => {
    // load from localStorage on first render
    const saved = localStorage.getItem("watchlist");
    return saved ? JSON.parse(saved) : [];
  });

  // sync to localStorage whenever watchlist changes
  useEffect(() => {
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
  }, [watchlist]);

  const addToWatchlist = (movie) => {
    setWatchlist((prev) => [...prev, movie]);
  };

  const removeFromWatchlist = (id) => {
    setWatchlist((prev) => prev.filter((movie) => movie.id !== id));
  };

  const isInWatchlist = (id) => {
    return watchlist.some((movie) => movie.id === id);
  };

  return (
    <WatchlistContext.Provider
      value={{
        watchlist,
        addToWatchlist,
        removeFromWatchlist,
        isInWatchlist,
      }}
    >
      {children}
    </WatchlistContext.Provider>
  );
}

// 3. Custom hook for easy access
export function useWatchlist() {
  return useContext(WatchlistContext);
}
