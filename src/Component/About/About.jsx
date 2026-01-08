const About = () => {
  return (
    <section id="about" className="bg-[#050b1f] text-white py-20">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            About <span className="text-blue-400">Me</span>
          </h2>

          <p className="text-gray-400 leading-relaxed mb-4">
            I’m <span className="text-white font-medium">Md Abir Hossan</span>, a passionate
            Frontend Developer who started my programming journey with simple HTML
            pages and gradually moved into modern JavaScript and React-based
            applications.
          </p>

          <p className="text-gray-400 leading-relaxed mb-4">
            I enjoy building clean, interactive, and performance-focused user
            interfaces. I love turning complex problems into simple, beautiful
            solutions using React and Tailwind CSS.
          </p>

          <p className="text-gray-400 leading-relaxed">
            Outside of programming, I enjoy learning new technologies, exploring
            design inspiration, and spending time with creative hobbies that help
            me think differently.
          </p>
        </div>

        {/* Right */}
        <div className="bg-[#081634] p-8 rounded-xl shadow-lg">
          <ul className="space-y-4 text-gray-300">
            <li>🚀 Frontend-focused developer</li>
            <li>🎨 UI & UX enthusiast</li>
            <li>📚 Continuous learner</li>
            <li>⚡ Loves clean & scalable code</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
