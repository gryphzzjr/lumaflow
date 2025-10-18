import React from "react";

export default function Header() {
  return (
    <header className="fixed top-0 w-full z-50 backdrop-blur-md bg-black/70 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center h-16 px-6">
        {/* Logo */}
        <div className="text-xl font-extrabold cursor-pointer relative">
          <span className="bg-gradient-to-r from-purple-400 via-purple-600 to-purple-500 bg-clip-text text-transparent animate-gradient-x">
            LumaFlow
          </span>
          <span className="absolute -bottom-1 left-0 w-2 h-1 bg-purple-400 rounded-full animate-pulse"></span>
        </div>

        {/* Menu */}
        <nav className="hidden md:flex gap-6 text-sm font-medium tracking-wide">
          {["Features", "Pricing", "Dashboard", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="relative group px-1 py-1 transition-all duration-300 text-white hover:text-purple-400"
            >
              {item}
              <span className="absolute left-0 -bottom-0.5 w-0 h-0.5 bg-purple-400 rounded-full transition-all group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        {/* Call-to-action */}
        <div className="hidden md:block">
          <button className="px-4 py-1.5 rounded-full bg-gradient-to-r from-purple-500 via-purple-600 to-purple-700 text-white font-semibold text-sm shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300">
            Get Started
          </button>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          <button className="p-2 rounded-md hover:bg-purple-900/30 transition-colors">
            <svg
              className="w-6 h-6 text-purple-400"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Gradient animation keyframes */}
      <style>
        {`
          @keyframes gradient-x {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
          }
          .animate-gradient-x {
            background-size: 200% 200%;
            animation: gradient-x 5s ease infinite;
          }
        `}
      </style>
    </header>
  );
}
