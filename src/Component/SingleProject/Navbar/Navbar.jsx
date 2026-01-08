// Navbar.jsx
import React, { useState } from "react";

const Navbar = ({ name = "Md Abir Hossan" }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <section className="relative bg-gradient-to-br from-[#050b1f] via-[#081634] to-[#050b1f] text-white overflow-hidden">
      {/* Ambient glow (same as Hero) */}
      <div className="absolute right-5 md:right-24 top-1/2 -translate-y-1/2 w-[220px] h-[220px] md:w-[420px] md:h-[420px] bg-blue-500/10 blur-3xl rounded-full" />

      <nav className="max-w-7xl mx-auto flex justify-between items-center px-5 md:px-10 py-6 relative z-10">
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex flex-col justify-between w-6 h-5"
          >
            <span
              className={`block h-0.5 bg-white ${
                menuOpen && "rotate-45 translate-y-2.5"
              }`}
            />
            <span
              className={`block h-0.5 bg-white ${menuOpen && "opacity-0"}`}
            />
            <span
              className={`block h-0.5 bg-white ${
                menuOpen && "-rotate-45 -translate-y-2.5"
              }`}
            />
          </button>
        </div>

        <h1 className="text-base md:text-lg font-semibold">{name}.</h1>

        <ul className="hidden md:flex gap-8 text-sm text-gray-400">
          {["home", "about", "projects", "contact"].map((item) => (
            <li key={item} className="hover:text-white transition">
              <a href={`/`}>
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </a>
            </li>
          ))}
        </ul>

        {menuOpen && (
          <ul className="absolute left-5 top-full mt-2 w-44 bg-[#081634] rounded-md py-2 text-sm text-gray-400 shadow-lg">
            {["home", "about", "projects", "contact"].map((item) => (
              <li key={item}>
                <a
                  href={`/`}
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2 hover:text-white"
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </a>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </section>
  );
};

export default Navbar;
