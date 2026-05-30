export default function About() {
  return (
    <section id="about" className="py-20 px-6 bg-gray-950 text-white">

      {/* Profile Image */}
      <div className="flex justify-center mb-8">
        <img
          src="/f.jpg"   // 👉 aha shyiramo ifoto yawe (public folder)
          alt="My Profile"
          className="w-40 h-40 rounded-full object-cover border-4 border-yellow-400 shadow-lg"
        />
      </div>

      {/* Title */}
      <h2 className="text-4xl font-bold text-yellow-400 text-center mb-10">
        About Me
      </h2>

      {/* Container */}
      <div className="max-w-4xl mx-auto space-y-6 text-center">

        {/* Intro */}
        <p className="text-gray-300 text-lg leading-8">
          I am a passionate <span className="text-white font-semibold">Full Stack Developer</span>
          who enjoys building modern, responsive and scalable web applications using
          React, Node.js, and MongoDB.
        </p>

        {/* What I do */}
        <p className="text-gray-400">
          I specialize in creating clean UI designs, REST APIs, and full web systems
          that solve real-world problems.
        </p>

        {/* Experience */}
        <div className="bg-gray-900 p-6 rounded-2xl mt-6">
          <h3 className="text-xl font-bold text-white mb-3">
            What I Do
          </h3>

          <ul className="text-gray-300 space-y-2">
            <li>✔ Frontend Development (React, Tailwind CSS)</li>
            <li>✔ Backend Development (Node.js, Express)</li>
            <li>✔ Database Design (MongoDB)</li>
            <li>✔ UI/UX Design Basics</li>
            <li>✔ API Development & Integration</li>
          </ul>
        </div>

        {/* Skills highlight */}
        <div className="mt-6">
          <h3 className="text-xl font-bold mb-3 text-white">
            Technologies I Use
          </h3>

          <div className="flex flex-wrap justify-center gap-3">
            {[
              "HTML",
              "CSS",
              "JavaScript",
              "React",
              "Tailwind",
              "Node.js",
              "Express",
              "MongoDB",
              "Git",
            ].map((tech, index) => (
              <span
                key={index}
                className="bg-gray-800 px-4 py-2 rounded-full text-sm text-gray-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Goal */}
        <p className="text-gray-500 mt-6">
          My goal is to become a professional software engineer and build impactful
          digital products that solve real problems.
        </p>

      </div>
    </section>
  );
}