import React, { useEffect, useState } from "react";
import images from "../../assets/PortFolio2.png";
import { FaGithub, FaLinkedin, FaFacebook } from "react-icons/fa";

const Hero = ({
  name = "Md Abir Hossan",
  roles = ["React Developer", "Frontend Engineer", "UI Specialist"],
  description = "I build modern, scalable and high-performance web applications using React, Tailwind CSS and modern tools.",
  stats = [
    { label: "Projects", value: "15+" },
    { label: "Experience", value: "1+ Years" },
    // { label: "Clients", value: "15+" },
  ],
}) => {
  const [currentRole, setCurrentRole] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [roles.length]);

  return (
    <section
      id="home"
      className="relative min-h-screen bg-gradient-to-br from-[#050b1f] via-[#081634] to-[#050b1f] text-white overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute right-5 md:right-24 top-1/2 -translate-y-1/2 w-[220px] h-[220px] md:w-[420px] md:h-[420px] bg-blue-500/10 blur-3xl rounded-full" />

      {/* Navbar */}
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
              <a href={`#${item}`}>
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
                  href={`#${item}`}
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

      {/* Hero Content */}
      <div className="max-w-7xl mx-auto px-5 md:px-10 grid md:grid-cols-2 items-center min-h-[80vh] gap-12">
        {/* LEFT */}
        <div className="text-center md:text-left">
          <p className="text-gray-400 mb-2">Hi, I'm</p>

          <h1 className="text-3xl md:text-5xl font-bold">{name}</h1>

          <h2 className="text-xl md:text-2xl text-blue-400 mt-3">
            {roles[currentRole]}
          </h2>

          <p className="text-gray-400 mt-6 max-w-md mx-auto md:mx-0">
            {description}
          </p>

          {/* Buttons */}
          <div className="flex justify-center md:justify-start gap-4 mt-8 flex-wrap">
            <a
              href="/resume.pdf"
              download
              className="px-5 py-3 bg-blue-600 hover:bg-blue-700 transition rounded-md text-sm font-medium shadow-lg shadow-blue-600/30"
            >
              Download Resume
            </a>
            <button className="px-5 py-3 border border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white transition rounded-md text-sm font-medium">
              Let’s Talk
            </button>
          </div>

          {/* Social Links */}
          <div className="flex justify-center md:justify-start gap-5 mt-8 text-xl text-gray-400">
            <a
              href="https://github.com/abircse220126"
              target="_blank"
              className="hover:text-white"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/abir-hossen-3534813a2/"
              target="_blank"
              className="hover:text-white"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://www.facebook.com/Abir.cse.pust"
              target="_blank"
              className="hover:text-white"
            >
              <FaFacebook />
            </a>
          </div>

          {/* Stats */}
          <div className="flex justify-center md:justify-start gap-8 mt-10">
            {stats.map((stat, index) => (
              <div key={index}>
                <h3 className="text-2xl font-bold">{stat.value}</h3>
                <p className="text-gray-400 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT IMAGE (UNCHANGED) */}

        <div className="relative flex justify-center items-center mt-6 md:mt-0">
          {/* Rotating ring */}
          <div
            className="
            absolute rounded-full border border-blue-500/30 animate-spin-slow
            w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] md:w-[500px] md:h-[550px]
          "
          />

          {/* Glow */}
          <div
            className="
            absolute rounded-full bg-blue-500/10 blur-2xl
            w-[220px] h-[220px] sm:w-[320px] sm:h-[320px] md:w-[380px] md:h-[380px]
          "
          />

          {/* Image Frame */}
          <div
            className="
            relative rounded-full flex items-center justify-center
            shadow-xl shadow-black/50 overflow-hidden
            w-[260px] h-[260px] sm:w-[360px] sm:h-[360px] md:w-[550px] md:h-[550px]
          "
          >
            <img
              src={images}
              alt={name}
              className="
                w-full h-full
                object-contain
                scale-125 md:scale-125
                grayscale hover:grayscale-0
                transition-all duration-700
              "
            />
          </div>
        </div>
      </div>

      <style>
        {`
          .animate-spin-slow {
            animation: spin 14s linear infinite;
          }
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}
      </style>
    </section>
  );
};

export default Hero;


