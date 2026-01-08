import React from "react";
import Navbar from "./Navbar/Navbar";
import TheBookHave from "./TheBookHaven/TheBookHave";
import Footer from "../Footer/Footer";

const SingleProject = () => {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#050b1f] via-[#081634] to-[#050b1f] text-white overflow-hidden">
      {/* Ambient Glow (matching Hero style) */}
      <div className="absolute right-5 md:right-24 top-1/2 -translate-y-1/2 w-[220px] h-[220px] md:w-[420px] md:h-[420px] bg-blue-500/10 blur-3xl rounded-full" />

      {/* Navbar */}
      <Navbar />

      {/* Project Component */}
      <div className="relative z-10">
        <TheBookHave />
      </div>
      <Footer></Footer>
    </div>
  );
};

export default SingleProject;



