// import React from "react";
// import {
//   FaExternalLinkAlt,
//   FaGithub,
//   FaTools,
//   FaLightbulb,
// } from "react-icons/fa";

// const LoanCard = ({
//   title = "MicroLoan – Online Microfinance Platform",
//   stack = ["React", "Tailwind CSS", "Firebase", "React Router", "Stripe API"],
//   description = "MicroLoan is a secure and modern microfinance platform where users can apply for loans, managers can approve or track applications, and admins can manage the system. The platform supports borrower, manager, and admin roles, with real-time loan tracking and a responsive interface.",
//   liveLink = "https://your-live-microloan-project.com",
//   githubLink = "https://github.com/your-username/microloan-client",
//   challenges = [
//     "Implementing secure authentication and role-based access control for borrower, manager, and admin",
//     "Managing real-time loan and repayment data efficiently",
//     "Integrating payment gateways and notifications for loan disbursement",
//   ],
//   improvements = [
//     "Add advanced analytics for admins and managers",
//     "Implement AI-based credit scoring for faster approvals",
//     "Enhance mobile responsiveness and accessibility features",
//   ],
// }) => {
//   return (
//     <section className="max-w-6xl mx-auto px-5 md:px-8 py-14 text-white">
//       <div className="bg-gradient-to-br from-[#050b1a] via-[#08142f] to-black rounded-2xl overflow-hidden shadow-2xl border border-white/10">
//         {/* Project Image */}
//         <div className="relative h-[220px] md:h-[320px] w-full overflow-hidden">
//           <img
//             src="https://images.unsplash.com/photo-1581092334753-5e1915e81c5a?q=80&w=1600&auto=format&fit=crop"
//             alt="MicroLoan Project Preview"
//             className="w-full h-full object-cover scale-105 hover:scale-110 transition duration-700"
//           />
//           <div className="absolute inset-0 bg-black/40" />
//           <div className="absolute bottom-5 left-5">
//             <h2 className="text-2xl md:text-3xl font-bold">{title}</h2>
//             <p className="text-sm text-gray-300 mt-1">
//               React Portfolio Project
//             </p>
//           </div>
//         </div>

//         {/* Content */}
//         <div className="p-6 md:p-10">
//           {/* Tech Stack */}
//           <div className="mb-6">
//             <div className="flex items-center gap-2 text-blue-400 mb-3">
//               <FaTools />
//               <h3 className="font-semibold">Main Technology Stack Used</h3>
//             </div>
//             <div className="flex flex-wrap gap-2">
//               {stack.map((tech, index) => (
//                 <span
//                   key={index}
//                   className="px-3 py-1 text-sm rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300"
//                 >
//                   {tech}
//                 </span>
//               ))}
//             </div>
//           </div>

//           {/* Description */}
//           <div className="mb-6">
//             <h3 className="font-semibold text-blue-400 mb-2">
//               Brief Description
//             </h3>
//             <p className="text-gray-300 leading-relaxed">{description}</p>
//           </div>

//           {/* Links */}
//           <div className="flex flex-wrap gap-4 mb-8">
//             <a
//               href={liveLink}
//               target="_blank"
//               className="inline-flex items-center gap-2 px-5 py-2 rounded-md bg-blue-600 hover:bg-blue-700 transition text-sm font-medium"
//             >
//               <FaExternalLinkAlt /> Live Project
//             </a>
//             <a
//               href={githubLink}
//               target="_blank"
//               className="inline-flex items-center gap-2 px-5 py-2 rounded-md border border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white transition text-sm font-medium"
//             >
//               <FaGithub /> GitHub (Client)
//             </a>
//           </div>

//           {/* Challenges */}
//           <div className="mb-6">
//             <h3 className="font-semibold text-blue-400 mb-3">
//               Challenges Faced While Developing
//             </h3>
//             <ul className="space-y-2 text-gray-300 list-disc list-inside">
//               {challenges.map((item, index) => (
//                 <li key={index}>{item}</li>
//               ))}
//             </ul>
//           </div>

//           {/* Improvements */}
//           <div>
//             <div className="flex items-center gap-2 text-blue-400 mb-3">
//               <FaLightbulb />
//               <h3 className="font-semibold">
//                 Potential Improvements & Future Plans
//               </h3>
//             </div>
//             <ul className="space-y-2 text-gray-300 list-disc list-inside">
//               {improvements.map((item, index) => (
//                 <li key={index}>{item}</li>
//               ))}
//             </ul>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default LoanCard;

import React from "react";
import loan from "../../../../assets/loan.jpeg"
import {
  FaExternalLinkAlt,
  FaGithub,
  FaTools,
  FaLightbulb,
} from "react-icons/fa";

const LoanCard = ({
  title = "MicroLoan – Online Microfinance Platform",
  stack = ["React", "Tailwind CSS", "Firebase", "React Router", "Stripe API"],
  description = "MicroLoan is a secure and modern microfinance platform where users can apply for loans, managers can approve or track applications, and admins can manage the system. The platform supports borrower, manager, and admin roles, with real-time loan tracking and a responsive interface.",
  liveLink = "https://assignment-11-category-22.web.app/",
  githubLink = "https://github.com/abircse220126/assignment-11-category-22.git",
  challenges = [
    "Implementing secure authentication and role-based access control for borrower, manager, and admin",
    "Managing real-time loan and repayment data efficiently",
    "Integrating payment gateways and notifications for loan disbursement",
  ],
  improvements = [
    "Add advanced analytics for admins and managers",
    "Implement AI-based credit scoring for faster approvals",
    "Enhance mobile responsiveness and accessibility features",
  ],
}) => {
  return (
    <section className="max-w-6xl mx-auto px-5 md:px-8 py-14 text-white">
      <div className="bg-gradient-to-br from-[#050b1a] via-[#08142f] to-black rounded-2xl overflow-hidden shadow-2xl border border-white/10">
        {/* Project Image */}
        <div className="relative h-[220px] md:h-[320px] w-full overflow-hidden">
          <img
            src={loan}
            alt="MicroLoan Project Preview"
            className="w-full h-full object-cover scale-105 hover:scale-110 transition duration-700"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute bottom-5 left-5">
            <h2 className="text-2xl md:text-3xl font-bold">{title}</h2>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 md:p-10">
          {/* Tech Stack */}
          <div className="mb-6">
            <div className="flex items-center gap-2 text-blue-400 mb-3">
              <FaTools />
              <h3 className="font-semibold">Main Technology Stack Used</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {stack.map((tech, index) => (
                <span
                  key={index}
                  className="px-3 py-1 text-sm rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="font-semibold text-blue-400 mb-2">
              Brief Description
            </h3>
            <p className="text-gray-300 leading-relaxed">{description}</p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-4 mb-8">
            <a
              href={liveLink}
              target="_blank"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-md bg-blue-600 hover:bg-blue-700 transition text-sm font-medium"
            >
              <FaExternalLinkAlt /> Live Project
            </a>
            <a
              href={githubLink}
              target="_blank"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-md border border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white transition text-sm font-medium"
            >
              <FaGithub /> GitHub (Client)
            </a>
          </div>

          {/* Challenges */}
          <div className="mb-6">
            <h3 className="font-semibold text-blue-400 mb-3">
              Challenges Faced While Developing
            </h3>
            <ul className="space-y-2 text-gray-300 list-disc list-inside">
              {challenges.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Improvements */}
          <div>
            <div className="flex items-center gap-2 text-blue-400 mb-3">
              <FaLightbulb />
              <h3 className="font-semibold">
                Potential Improvements & Future Plans
              </h3>
            </div>
            <ul className="space-y-2 text-gray-300 list-disc list-inside">
              {improvements.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoanCard;
