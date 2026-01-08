import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import { Link } from "react-router";

const projects = [
  {
    title: "Portfolio Website",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    book:"/book-haven"
  },
  {
    title: "Book Haven App",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794",
    book:"/book-haven"
  },
  {
    title: "Micro Loan",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    book:"/micro-loan"
  },
  {
    title: "Dashboard UI",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    book:"/book-haven"
  },
];

const Projects = () => {
  return (
    <section id="projects" className="bg-[#050b1f] text-white py-20 relative">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-14">
          My <span className="text-blue-400">Projects</span>
        </h2>

        <Swiper
          modules={[Autoplay, Pagination]}
          slidesPerView={3}
          centeredSlides
          loop
          loopedSlides={projects.length}
          spaceBetween={30}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
            el: ".custom-pagination",
          }}
          className="project-swiper"
        >
          {projects.map((project, index) => (
            <SwiperSlide key={index}>
              {({ isActive }) => (
                <div
                  className={`rounded-xl overflow-hidden transition-all duration-500
                    ${
                      isActive
                        ? "scale-110 opacity-100 blur-0"
                        : "scale-95 opacity-50 blur-sm"
                    }
                    bg-[#081634]`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-5 text-center">
                    <h3 className="text-lg font-semibold mb-2">
                      {project.title}
                    </h3>
                    <Link to={project.book}>
                      <button className="text-blue-400 hover:underline text-sm">
                        View Details →
                      </button>
                    </Link>
                  </div>
                </div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Pagination dots */}
        <div className="custom-pagination flex justify-center mt-6"></div>

        {/* Pagination styling */}
        <style>{`
          .custom-pagination .swiper-pagination-bullet {
            background: white;
            opacity: 0.5;
            margin: 0 6px !important;
          }
          .custom-pagination .swiper-pagination-bullet-active {
            opacity: 1;
          }
        `}</style>
      </div>
    </section>
  );
};

export default Projects;
