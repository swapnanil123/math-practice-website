import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";

import Header from "./Templated/Header";
import Footer from "./Templated/Footer";
import Home from "./Templated/Home";

// pages
import UnderMaintenance from "./Templated/UnderMaintenance";
import Tables from "./Templated/Tables";
import PercentToFraction from "./Templated/PercentToFraction";
import Squares from "./Templated/squares";
import Cubes from "./Templated/Cubes";
import SquareRoots from "./Templated/SquareRoots";
import CubeRoots from "./Templated/CubeRoots";

import { registerSW } from "virtual:pwa-register";

registerSW({ immediate: true });

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      {/* 1. Use min-h-dvh for mobile address bar support 
          2. Removed overflow-y-auto from here (let the body handle it) */}
      <div className="flex flex-col min-h-dvh w-full bg-slate-50 text-slate-900 font-sans">

        {/* Header - shrink-0 ensures it keeps its height */}
        <header className="shrink-0 z-50">
          <Header />
        </header>

        {/* Main Content 
            - Removed justify-center because it breaks scrolling on long pages.
            - Added pt-8 or similar if you want spacing from the header.
        */}
        <main className="flex-grow flex flex-col items-center">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tables" element={<Tables />} />
            <Route path="/percentage" element={<PercentToFraction />} />
            <Route path="/squares" element={<Squares />} />
            <Route path="/cubes" element={<Cubes />} />
            <Route path="/square-root" element={<SquareRoots />} />
            <Route path="/cube-root" element={<CubeRoots />} />
          </Routes>
        </main>

        {/* Footer 
            - shrink-0 is vital so the flexbox doesn't squash it to 0px.
        */}
        <footer className="shrink-0 w-full">
          <Footer />
        </footer>

      </div>
    </BrowserRouter>
  </React.StrictMode>
);