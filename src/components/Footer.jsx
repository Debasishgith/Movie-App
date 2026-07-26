import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-slate-800 bg-slate-950/95 text-slate-400">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm font-semibold text-white">MovieMania</p>
          <p className="mt-2 max-w-xl text-sm text-slate-400">
            Discover, save, and watch your favorite movies in one sleek app.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <Link
            to="/"
            className="text-sm text-slate-300 transition hover:text-white"
          >
            Home
          </Link>
          <Link
            to="/wishlist"
            className="text-sm text-slate-300 transition hover:text-white"
          >
            Wishlist
          </Link>
          <Link
            to="/login"
            className="text-sm text-slate-300 transition hover:text-white"
          >
            Login
          </Link>
        </div>
      </div>
      <div className="border-t border-slate-800 px-4 py-4 text-center text-xs text-slate-500 sm:px-6 lg:px-8">
        © {new Date().getFullYear()} MovieMania. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
