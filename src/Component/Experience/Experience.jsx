


import React from "react";

const experiences = [
  {
    role: "React Developer",
    company: "Personal Projects",
    duration: "2024 - Present",
    description:
      "Built responsive web apps using React, Tailwind CSS, and modern tools focusing on component reusability and clean code.",
    logo: "https://source.unsplash.com/80x80/?code,logo", // Demo logo
  },
  {
    role: "Frontend Developer",
    company: "Academic Projects",
    duration: "2023 - 2024",
    description:
      "Developed interactive UI for academic projects, implemented modern design patterns and responsive layouts.",
    logo: "https://source.unsplash.com/80x80/?frontend,logo", // Demo logo
  },
  {
    role: "UI/UX Designer",
    company: "Personal Experiments",
    duration: "2023 - Present",
    description:
      "Designed clean and user-friendly interfaces, focused on color schemes, typography, and layout consistency.",
    logo: "https://source.unsplash.com/80x80/?design,logo", // Demo logo
  },
];

const Experience = () => {
  return (
    <section id="experience" className="bg-[#081634] text-white py-20 relative">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-blue-500/5 blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
          My <span className="text-blue-400">Experience</span>
        </h2>

        <div className="flex flex-col md:flex-row gap-8 justify-center items-stretch">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="flex-1 bg-[#050b1f] p-6 md:p-8 rounded-xl shadow-xl hover:shadow-blue-500/30 transition transform hover:-translate-y-2 duration-500 flex flex-col items-center text-center"
            >
              {/* Logo */}
              <img
                src={exp.logo}
                alt={exp.company}
                className="w-16 h-16 md:w-20 md:h-20 object-contain rounded-full border border-blue-500 p-1 shadow-md mb-4"
              />

              {/* Role & Company */}
              <h3 className="text-xl md:text-2xl font-semibold mb-1">{exp.role}</h3>
              <p className="text-gray-400 mb-2">{exp.company}</p>
              <span className="text-sm text-blue-400 mb-4">{exp.duration}</span>

              {/* Description */}
              <p className="text-gray-300 text-sm md:text-base">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
