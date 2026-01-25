import React, { useState } from "react";

const Navbar = ({ brand, navigation }) => {
  const [activeId, setActiveId] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 bg-white z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4 border-b border-emerald-800">
          {/* Logo */}
          <a
            href="#home"
            onClick={() => {
              setActiveId("home");
              setMenuOpen(false);
            }}
            className="flex items-center space-x-3 cursor-pointer"
          >
            <img
              src={brand.logo}
              alt="Logo"
              className="w-10 h-10 sm:w-14 sm:h-14 rounded-full"
            />
            <span className="text-emerald-800 text-sm sm:text-base font-semibold hidden sm:block">
              {brand.name}
            </span>
          </a>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex space-x-6 xl:space-x-8">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                className={
                  activeId === item.id
                    ? "text-emerald-800 font-bold"
                    : "text-black hover:text-emerald-800 transition"
                }
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Mobile Toggle Button */}
          <button
            className="lg:hidden p-2 rounded-md border border-gray-300"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-200 py-4 space-y-3">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => {
                  setActiveId(item.id);
                  setMenuOpen(false);
                }}
                className={`block px-4 py-2 rounded-md text-sm font-medium transition ${
                  activeId === item.id
                    ? "bg-emerald-100 text-emerald-800"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
