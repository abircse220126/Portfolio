import React from "react";

const Portfolio = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-[#050b1f] via-[#081634] to-[#050b1f] text-white overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute right-20 top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-orange-500/20 rounded-full blur-3xl"></div>

      {/* Navbar */}
      <nav className="flex items-center justify-between px-10 py-6 max-w-7xl mx-auto">
        <h1 className="text-lg font-semibold">Md Roman Khan.</h1>
        <ul className="flex gap-8 text-sm text-gray-300">
          <li className="hover:text-white cursor-pointer">Home</li>
          <li className="hover:text-white cursor-pointer">About</li>
          <li className="hover:text-white cursor-pointer">Projects</li>
          <li className="hover:text-white cursor-pointer">Contact</li>
        </ul>
      </nav>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-10 grid grid-cols-1 md:grid-cols-2 items-center min-h-[80vh]">
        
        {/* Left Content */}
        <div>
          <h3 className="text-xl text-gray-300 mb-2">Hi, I'm</h3>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Md Roman Khan
          </h1>
          <h2 className="text-2xl mt-3 text-blue-400">
            React Developer
          </h2>

          <p className="text-gray-400 mt-6 max-w-md leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. 
            Ducimus aliquam inventore alias laborum, officia quibusdam.
          </p>

          {/* Buttons */}
          <div className="flex gap-4 mt-8">
            <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 transition rounded-md text-sm font-medium">
              Hire Me
            </button>
            <button className="px-6 py-3 border border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white transition rounded-md text-sm font-medium">
              Let’s Talk
            </button>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4 mt-8 text-gray-400">
            <span className="hover:text-white cursor-pointer">🌐</span>
            <span className="hover:text-white cursor-pointer">💼</span>
            <span className="hover:text-white cursor-pointer">🐦</span>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative flex justify-center mt-10 md:mt-0">
          <img
            src="https://i.ibb.co/Zx7FZrY/portrait.png"
            alt="Profile"
            className="w-[320px] md:w-[380px] rounded-lg z-10"
          />
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-6 left-10 text-xs text-gray-500">
        Published April 25, 2024 &nbsp; © 1990
      </div>
    </section>
  );
};

export default Portfolio;
