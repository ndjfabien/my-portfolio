export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-b from-black via-gray-900 to-black text-white">

      {/* Availability badge */}
      <div className="mb-4 px-4 py-2 bg-green-500/10 border border-green-500 text-green-400 rounded-full text-sm">
        🟢 Available for Freelance / Internship
      </div>

      {/* Profile image placeholder */}
      <div className="w-32 h-32 rounded-full bg-gray-800 mb-6 flex items-center justify-center text-4xl">
        👨‍💻
      </div>

      {/* Name */}
      <h1 className="text-5xl md:text-6xl font-bold">
        Hi, I'm <span className="text-yellow-400">Fabien</span>
      </h1>

      {/* Role */}
      <p className="text-xl text-gray-400 mt-3">
        Full Stack Developer | React | Node.js | MongoDB
      </p>

      {/* Short intro */}
      <p className="text-gray-500 max-w-2xl mt-4">
        I build modern, responsive and high-performance web applications using
        React, Tailwind CSS and Node.js. I love turning ideas into real digital products.
      </p>

      {/* Location */}
      <p className="text-gray-400 mt-3 text-sm">
        📍 Kigali, Rwanda
      </p>

      {/* Buttons */}
      <div className="flex gap-4 mt-6 flex-wrap justify-center">

        <button className="bg-yellow-400 text-black px-6 py-3 rounded-xl font-bold hover:scale-105 transition">
          View Projects
        </button>

        <button className="border border-white px-6 py-3 rounded-xl hover:bg-white hover:text-black transition">
          Download CV
        </button>

        <button className="bg-gray-800 px-6 py-3 rounded-xl hover:bg-gray-700 transition">
          Contact Me
        </button>
      </div>

      {/* Social links */}
      <div className="flex gap-5 mt-6 text-gray-400 text-sm">

        <a href="https://github.com" target="_blank">GitHub</a>
        <a href="https://linkedin.com" target="_blank">LinkedIn</a>
        <a href="https://twitter.com" target="_blank">Twitter</a>

      </div>

    </section>
  );
}