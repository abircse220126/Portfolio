import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiGit,
  SiGithub,
  SiFigma,
} from "react-icons/si";

const skills = {
  Frontend: [
    { name: "HTML", icon: <SiHtml5 className="text-orange-500" /> },
    { name: "CSS", icon: <SiCss3 className="text-blue-500" /> },
    { name: "JavaScript", icon: <SiJavascript className="text-yellow-400" /> },
    { name: "TypeScript", icon: <SiTypescript className="text-blue-400" /> },
    { name: "React", icon: <SiReact className="text-cyan-400" /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss className="text-sky-400" /> },
  ],
  Backend: [
    { name: "Node.js", icon: <SiNodedotjs className="text-green-500" /> },
    { name: "Express.js", icon: <SiExpress className="text-gray-300" /> },
    { name: "MongoDB", icon: <SiMongodb className="text-green-400" /> },
  ],
  Tools: [
    { name: "Git", icon: <SiGit className="text-red-500" /> },
    { name: "GitHub", icon: <SiGithub className="text-white" /> },
    { name: "Figma", icon: <SiFigma className="text-pink-400" /> },
  ],
};

const Skills = () => {
  return (
    <section
      id="skills"
      className="bg-[#081634] text-white py-20 relative overflow-hidden"
    >
      {/* background glow */}
      <div className="absolute inset-0 bg-blue-500/5 blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          My <span className="text-blue-400">Skills</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {Object.entries(skills).map(([category, items]) => (
            <div
              key={category}
              className="
                bg-[#050b1f]
                p-6
                rounded-xl
                shadow-lg
                hover:shadow-blue-500/30
                transition
              "
            >
              <h3 className="text-xl font-semibold mb-6 text-blue-400 text-center">
                {category}
              </h3>

              <div className="grid grid-cols-2 gap-4">
                {items.map((skill) => (
                  <div
                    key={skill.name}
                    className="
                      group
                      relative
                      flex items-center gap-3
                      bg-[#081634]
                      px-4 py-3
                      rounded-lg
                      transition-all duration-300
                      hover:scale-110
                      hover:bg-blue-500/10
                    "
                  >
                    {/* glow */}
                    <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 bg-blue-500/10 blur-md transition" />

                    <span className="relative text-2xl animate-pulse">
                      {skill.icon}
                    </span>
                    <span className="relative text-sm text-gray-300 group-hover:text-white">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

// import {
//   SiHtml5,
//   SiCss3,
//   SiJavascript,
//   SiTypescript,
//   SiReact,
//   SiTailwindcss,
//   SiNodedotjs,
//   SiExpress,
//   SiMongodb,
//   SiGit,
//   SiGithub,
//   SiVisualstudioCode,
//   SiFigma,
// } from "react-icons/si";

// const skills = {
//   Frontend: [
//     { name: "HTML", icon: <SiHtml5 className="text-orange-500" /> },
//     { name: "CSS", icon: <SiCss3 className="text-blue-500" /> },
//     { name: "JavaScript", icon: <SiJavascript className="text-yellow-400" /> },
//     { name: "TypeScript", icon: <SiTypescript className="text-blue-400" /> },
//     { name: "React", icon: <SiReact className="text-cyan-400" /> },
//     { name: "Tailwind CSS", icon: <SiTailwindcss className="text-sky-400" /> },
//   ],
//   Backend: [
//     { name: "Node.js", icon: <SiNodedotjs className="text-green-500" /> },
//     { name: "Express.js", icon: <SiExpress className="text-gray-300" /> },
//     { name: "MongoDB", icon: <SiMongodb className="text-green-400" /> },
//   ],
//   Tools: [
//     { name: "Git", icon: <SiGit className="text-red-500" /> },
//     { name: "GitHub", icon: <SiGithub className="text-white" /> },
//     {
//       name: "VS Code",
//       icon: <SiVisualstudioCode className="text-blue-400" />,
//     },
//     { name: "Figma", icon: <SiFigma className="text-pink-400" /> },
//   ],
// };

// const Skills = () => {
//   return (
//     <section
//       id="skills"
//       className="bg-[#081634] text-white py-20 relative overflow-hidden"
//     >
//       <div className="absolute inset-0 bg-blue-500/5 blur-3xl" />

//       <div className="relative max-w-6xl mx-auto px-6">
//         <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
//           My <span className="text-blue-400">Skills</span>
//         </h2>

//         <div className="grid md:grid-cols-3 gap-8">
//           {Object.entries(skills).map(([category, items]) => (
//             <div
//               key={category}
//               className="bg-[#050b1f] p-6 rounded-xl shadow-lg hover:shadow-blue-500/30 transition"
//             >
//               <h3 className="text-xl font-semibold mb-6 text-blue-400 text-center">
//                 {category}
//               </h3>

//               <div className="grid grid-cols-2 gap-4">
//                 {items.map((skill) => (
//                   <div
//                     key={skill.name}
//                     className="group relative flex items-center gap-3 bg-[#081634] px-4 py-3 rounded-lg transition-all duration-300 hover:scale-110 hover:bg-blue-500/10"
//                   >
//                     <span className="relative text-2xl animate-pulse">
//                       {skill.icon}
//                     </span>
//                     <span className="relative text-sm text-gray-300 group-hover:text-white">
//                       {skill.name}
//                     </span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Skills;
