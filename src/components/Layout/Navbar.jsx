import React, { useState } from "react";

const Navbar = ({ brand, navigation }) => {
  const [activeId, setActiveId] = useState("home");

  return (
    <header className="fixed top-0 left-0 right-0 bg-white z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4 border-b border-emerald-800">
          <a
            href="#home"
            onClick={() => setActiveId("home")}
            className="flex items-center space-x-3 cursor-pointer"
          >
            <img
              src={brand.logo}
              alt="Logo"
              className="w-12 h-12 sm:w-16 sm:h-16 rounded-full"
            />
            <span className="text-emerald-800 text-sm sm:text-base font-semibold hidden sm:block">
              {brand.name}
            </span>
          </a>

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

          <button className="lg:hidden p-2">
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
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
