import React from "react";
import university from "../../assets/PUST_Logo.png"
const Education= () => {
  return (
    <section
      id="education-experience"
      className="bg-[#081634] text-white py-16 relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-blue-500/5 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          My <span className="text-blue-400">Journey</span>
        </h2>

        <div className="flex flex-col md:flex-row gap-8 justify-center items-stretch">
          {/* Education Card */}
          <div className="flex-1 flex justify-center">
            <div className="bg-[#050b1f] p-6 md:p-8 rounded-xl shadow-xl hover:shadow-blue-500/30 transition transform hover:-translate-y-1 duration-500 w-full max-w-2xl flex flex-col items-center text-center">
              <h3 className="text-lg md:text-2xl font-semibold mb-6">
                Education
              </h3>

              <div className="grid grid-cols-12 items-center">
                <div className="col-span-3">
                  <img
                    src={university}
                    alt="University Logo"
                    className="w-16 h-16 md:w-20 md:h-20 object-contain rounded-full border border-blue-500 p-1 shadow-md mb-4"
                  />
                </div>
                <div className="col-span-9 text-start">
                  <h4 className="text-base md:text-lg font-semibold text-start">
                    Pabna University of Science & Technology
                  </h4>
                  <p className="text-gray-400 text-sm md:text-base mt-2 text-center text-start">
                    Department : Computer Science Engineering (CSE)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Experience Card */}
          <div className="flex-1 flex justify-center">
            <div className="bg-[#050b1f] p-6 md:p-8 rounded-xl shadow-xl hover:shadow-blue-500/30 transition transform hover:-translate-y-1 duration-500 w-full max-w-2xl flex flex-col items-center text-center">
              <h3 className="text-lg md:text-2xl font-semibold mb-6">
                Experience
              </h3>
              <p className="text-gray-300 text-sm md:text-base leading-relaxed text-center">
                I have hands-on experience developing 
                 <span className="text-blue-400 font-medium"> university-level projects </span>
                using
                <span className="text-blue-400 font-medium"> React </span>
                and
                <span className="text-blue-400 font-medium"> Tailwind CSS</span>
                . I focus on building clean, responsive, and user-friendly
                interfaces with reusable components, modern UI practices, and
                well-structured code.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
