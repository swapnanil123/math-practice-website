import React, { useState, useEffect } from "react";
import logo from "./../assets/logo.png";

const Header = () => {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    // Handle beforeinstallprompt
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    // Handle resize to detect mobile/desktop
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt
      );
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "accepted") setDeferredPrompt(null);
    }
  };

  return (
    <header className="sticky top-0 z-[100] h-[72px] w-full px-4 md:px-8 flex items-center justify-between bg-white/60 backdrop-blur-xl border-b border-slate-200/50">
      {/* Brand Section */}
      <div className="flex items-center gap-3 group cursor-pointer">
        <div className="relative">
          <div className="absolute inset-0 bg-orange-400/20 blur-xl rounded-full group-hover:bg-orange-400/30 transition-all"></div>
          <div className="relative w-10 h-10 md:w-11 md:h-11 bg-white rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-slate-100 flex items-center justify-center p-1.5 transform group-hover:rotate-3 transition-transform duration-300">
            <img
              src={logo}
              alt="Logo"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        <div className="flex flex-col">
          <h1 className="text-lg md:text-xl font-[900] text-slate-900 tracking-tight leading-none">
            TABLE
            <span className="bg-gradient-to-br from-orange-500 to-rose-600 bg-clip-text text-transparent">
              MASTER
            </span>
          </h1>
          <div className="flex items-center gap-1.5 mt-1">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-none">
              Mental Athletics
            </span>
          </div>
        </div>
      </div>

      {/* Action Area */}
      <div className="flex items-center gap-3">
        {isMobile ? (
          deferredPrompt && (
            <button
              onClick={handleInstallClick}
              className="group relative flex items-center gap-2 bg-slate-900 px-5 py-2.5 rounded-2xl text-[11px] font-bold text-white uppercase tracking-wider shadow-lg shadow-slate-200 active:scale-95 transition-all"
            >
              <svg
                className="w-3.5 h-3.5 group-hover:animate-bounce"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3"
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              Get App
            </button>
          )
        ) : (
          <div className="text-slate-700 font-semibold text-sm">
            <button className="group relative flex items-center gap-2 bg-orange-600 px-5 py-2.5 rounded-2xl text-[11px] font-bold text-white uppercase tracking-wider shadow-lg shadow-slate-200 active:scale-95 transition-all">
              Welcome
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
