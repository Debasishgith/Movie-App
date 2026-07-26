import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { WatchlistProvider } from "./context/moviesContext.jsx";
import { ThemeProvider } from "./context/themeContext.jsx";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <QueryClientProvider client={queryClient}>
    <WatchlistProvider>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </WatchlistProvider>
  </QueryClientProvider>,
);
