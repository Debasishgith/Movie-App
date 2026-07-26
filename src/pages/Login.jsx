import React, { useState } from "react";
import { Link } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    // Placeholder for login handling
    alert(`Logged in as ${email}`);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <main className="mx-auto flex min-h-screen max-w-4xl items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="w-full rounded-3xl border border-slate-800 bg-slate-900/90 p-8 shadow-2xl sm:p-10">
          <div className="mb-8 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.4em] text-red-400">
              Welcome back
            </p>
            <h1 className="mt-4 text-3xl font-bold sm:text-4xl">
              Login to MovieMania
            </h1>
            <p className="mt-3 text-sm text-slate-400 sm:text-base">
              Enter your email and password to access your watchlist and
              favorites.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-200">
                Email address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-200">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-red-600 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:bg-red-500"
            >
              Log in
            </button>
          </form>

          <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-950/70 p-5 text-center text-sm text-slate-300">
            <p>
              Not registered yet? Please{" "}
              <Link
                to="#"
                className="font-semibold text-red-400 hover:text-red-300"
              >
                sign up
              </Link>
              .
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Login;
