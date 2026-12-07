
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaPython,
  FaBootstrap,
  FaDatabase,
  FaGitAlt,
  FaCode,
} from "react-icons/fa";

import {
  SiDjango,
  SiTailwindcss,
} from "react-icons/si";

function Skills() {
  const skills = [
    { name: "HTML5", icon: <FaHtml5 />, category: "Frontend" },
    { name: "CSS3", icon: <FaCss3Alt />, category: "Frontend" },
    { name: "JavaScript", icon: <FaJs />, category: "Frontend" },
    { name: "React.js", icon: <FaReact />, category: "Frontend" },
    { name: "Bootstrap", icon: <FaBootstrap />, category: "Frontend" },
    { name: "Tailwind CSS", icon: <SiTailwindcss />, category: "Frontend" },
    { name: "Python", icon: <FaPython />, category: "Backend" },
    { name: "Django", icon: <SiDjango />, category: "Backend" },
    { name: "Django REST Framework", icon: <FaCode />, category: "Backend" },
    { name: "Database", icon: <FaDatabase />, category: "Database" },
    { name: "Git", icon: <FaGitAlt />, category: "Tools" },
  ];

  return (
    <section id="skills" className="bg-[#09090b] px-6 py-24 text-white">
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mb-14">
          <p className="mb-3 text-sm uppercase tracking-[0.25em] text-purple-400">
            What I work with
          </p>

          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            Technical <span className="text-purple-400">Skills</span>
          </h2>

          <p className="mt-4 max-w-xl leading-7 text-zinc-400">
            Technologies and tools I use to build responsive websites
            and full-stack web applications.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="group rounded-xl border border-white/10 bg-zinc-900/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/60 hover:bg-zinc-800"
            >
              <div className="mb-5 text-3xl text-purple-400 transition-transform duration-300 group-hover:scale-110">
                {skill.icon}
              </div>

              <h3 className="mb-2 font-semibold text-white">
                {skill.name}
              </h3>

              <p className="text-sm text-zinc-500">
                {skill.category}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;
