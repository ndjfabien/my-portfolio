export default function Projects() {

  const projects = [
    {
      title: "Honey Portfolio Website",
      description: "A modern responsive website for a honey business built with React and Tailwind CSS.",
      image: "https://honey-faby.netlify.app/",
      tech: ["React", "Tailwind", "UI Design"],
      github: "#",
      live: "#"
    },
    {
      title: "E-commerce Website",
      description: "Full-stack e-commerce platform with cart, authentication and payment system.",
      image: "https://via.placeholder.com/400",
      tech: ["React", "Node.js", "MongoDB"],
      github: "#",
      live: "#"
    },
    {
      title: "School Management System",
      description: "System for managing students, teachers, results and reports.",
      image: "https://via.placeholder.com/400",
      tech: ["React", "Express", "MySQL"],
      github: "#",
      live: "#"
    }
  ];

  return (
    <section id="projects" className="py-20 px-6 bg-black text-white">

      {/* Title */}
      <h2 className="text-4xl font-bold text-yellow-400 text-center mb-12">
        My Projects
      </h2>

      {/* Grid */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">

        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-gray-900 rounded-2xl overflow-hidden hover:scale-105 transition duration-300"
          >

            {/* Image */}
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover"
            />

            {/* Content */}
            <div className="p-5">

              <h3 className="text-xl font-bold mb-2">
                {project.title}
              </h3>

              <p className="text-gray-400 text-sm mb-4">
                {project.description}
              </p>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((t, i) => (
                  <span
                    key={i}
                    className="text-xs bg-gray-800 px-2 py-1 rounded-full text-gray-300"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex gap-3">

                <a
                  href={project.github}
                  className="px-3 py-2 bg-gray-800 rounded-lg text-sm hover:bg-gray-700"
                >
                  GitHub
                </a>

                <a
                  href={project.live}
                  className="px-3 py-2 bg-yellow-400 text-black rounded-lg text-sm font-bold hover:scale-105 transition"
                >
                  Live Demo
                </a>

              </div>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}