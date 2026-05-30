export default function Skills() {

  const skills = [
    { name: "HTML", level: 95 },
    { name: "CSS", level: 90 },
    { name: "JavaScript", level: 85 },
    { name: "React", level: 85 },
    { name: "Tailwind CSS", level: 90 },
    { name: "Node.js", level: 75 },
    { name: "Express", level: 70 },
    { name: "MongoDB", level: 70 },
    { name: "Git & GitHub", level: 80 },
  ];

  return (
    <section id="skills" className="py-20 px-6 bg-black text-white">

      {/* Title */}
      <h2 className="text-4xl font-bold text-yellow-400 text-center mb-10">
        My Skills
      </h2>

      {/* Container */}
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">

        {skills.map((skill, index) => (
          <div
            key={index}
            className="bg-gray-900 p-5 rounded-2xl hover:scale-105 transition"
          >

            {/* Skill name + percent */}
            <div className="flex justify-between mb-2">
              <span className="font-semibold">{skill.name}</span>
              <span className="text-gray-400 text-sm">{skill.level}%</span>
            </div>

            {/* Progress bar background */}
            <div className="w-full bg-gray-700 h-3 rounded-full overflow-hidden">

              {/* Progress bar fill */}
              <div
                className="h-3 bg-yellow-400 rounded-full"
                style={{ width: `${skill.level}%` }}
              ></div>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}