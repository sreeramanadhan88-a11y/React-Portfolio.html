import { FaUserGraduate, FaCode, FaLaptopCode } from "react-icons/fa";

const HIGHLIGHTS = [
  {
    icon: FaUserGraduate,
    title: "Education",
    text: "Diploma in Mechanical Engineering · BBA (IGNOU, ongoing)",
  },
  {
    icon: FaCode,
    title: "Tech Stack",
    text: "Python, Django, DRF, JavaScript, React, MySQL",
  },
  {
    icon: FaLaptopCode,
    title: "Current Focus",
    text: "Full stack training at Edure and building real projects",
  },
];

function About() {
  return (
    <section
      id="about"
      className="scroll-mt-16 bg-zinc-900 px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mb-14 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-purple-400">
            Get to know me
          </p>
          <h2 className="mt-2 text-3xl font-bold md:text-4xl">
            About <span className="text-purple-500">Me</span>
          </h2>
        </div>

        <div className="grid items-start gap-12 md:grid-cols-2">
          {/* Story */}
          <div className="space-y-5 leading-relaxed text-zinc-400">
            <h3 className="text-2xl font-semibold text-white">
              From engineering to web development
            </h3>
            <p>
              I'm Sree Ram, a developer with a background in Mechanical and
              Electrical engineering. My interest in technology led me to move
              into software development.
            </p>
            <p>
              I'm currently training as a Python Full Stack Developer at Edure,
              working hands-on with Python, Django, Django REST Framework,
              JavaScript and React.
            </p>
            <p>
              I've built projects like a Stadium Arena Booking System and a
              Vehicle Rental Management System, and I'm looking for an
              entry-level role where I can keep growing.
            </p>
          </div>

          {/* Cards */}
          <ul className="space-y-4">
            {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
              <li
                key={title}
                className="flex items-start gap-4 rounded-xl border border-white/10 bg-zinc-950 p-5 transition hover:border-purple-500/60"
              >
                <span className="rounded-lg bg-purple-500/10 p-3 text-xl text-purple-400">
                  <Icon />
                </span>
                <div>
                  <h4 className="font-semibold text-white">{title}</h4>
                  <p className="mt-1 text-sm text-zinc-400">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;