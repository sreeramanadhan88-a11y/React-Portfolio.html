
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Dashboard Management System",
    description:
      "A dashboard application with user registration, login, JWT authentication, profile management and reports using React and Django REST Framework.",
    technologies: ["React", "Django REST", "JWT", "Tailwind CSS"],
    github:
      "https://github.com/sreeramanadhan88-a11y/Dashboard-Management-System.html",
  },
  {
    title: "React To-Do Application",
    description:
      "A full-stack task management application that allows users to create, view, edit, delete and track tasks.",
    technologies: ["React", "Python", "Django REST", "Axios"],
    github:
      "https://github.com/sreeramanadhan88-a11y/To-do-React-Project.html",
  },
  {
    title: "Google Calendar Clone",
    description:
      "A calendar application for managing study schedules and events, featuring JWT authentication and a responsive interface.",
    technologies: [
      "React",
      "Python",
      "Django REST",
      "Tailwind CSS",
      "SQLite",
      "JWT",
    ],
    github:
      "https://github.com/sreeramanadhan88-a11y/Google-Calender-Clone.html",
  },
  {
    title: "Stadium Arena Booking System",
    description:
      "A stadium seat booking application with seat availability and booking management features.",
    technologies: ["Python", "Django", "DRF", "JWT"],
    github:
      "https://github.com/sreeramanadhan88-a11y/Stadium-Booking.Html",
  },
  {
    title: "Employee Management System",
    description:
      "An employee management application designed to manage employee information with different user roles and administrative features.",
    technologies: ["Python", "Django", "SQLite", "HTML", "CSS"],
    github:
      "https://github.com/sreeramanadhan88-a11y/Employee-Management-System-Project",
  },
  {
    title: "Critic Mike",
    description:
      "A complaint management system where civilians can submit complaints and administrators can manage and assign them to relevant departments.",
    technologies: ["Python", "Django", "SQLite", "HTML", "CSS"],
    github: "https://github.com/sreeramanadhan88-a11y/critic---mike",
  },
  {
    title: "Vehicle Rental Management System",
    description:
      "A vehicle rental application designed to manage vehicle information, rental bookings and customer details.",
    technologies: ["Python", "Django", "SQLite", "HTML", "CSS"],
    github: "https://github.com/sreeramanadhan88-a11y/Vehicle-Rental-Project",
  },
  {
    title: "Table Booking System",
    description:
      "A restaurant table booking application that allows customers to book tables and manage reservations.",
    technologies: ["Python", "Django", "SQLite", "HTML", "CSS"],
    github: "https://github.com/sreeramanadhan88-a11y/Table-Booking-Project.Html",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-20 bg-[#09090b] px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mb-14">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-purple-400">
            My recent work
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Featured <span className="text-purple-400">Projects</span>
          </h2>

          <p className="mt-4 max-w-xl leading-7 text-zinc-400">
            Here are some projects I've developed while learning
            and improving my full-stack development skills.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group rounded-2xl border border-white/10 bg-zinc-900/60 p-7 transition-all duration-300 hover:-translate-y-2 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/5"
            >
              {/* Project Number and GitHub */}
              <div className="mb-6 flex items-center justify-between">
                <span className="text-3xl font-bold text-purple-500/50">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`GitHub repository for ${project.title}`}
                  className="text-xl text-zinc-400 transition hover:text-purple-400"
                >
                  <FaGithub />
                </a>
              </div>

              {/* Project Title */}
              <h3 className="mb-3 text-xl font-bold transition group-hover:text-purple-400">
                {project.title}
              </h3>

              {/* Description */}
              <p className="mb-6 min-h-24 text-sm leading-7 text-zinc-400">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="mb-6 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-purple-500/20 bg-purple-500/10 px-3 py-1 text-xs text-purple-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* GitHub Link */}
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-purple-400 transition hover:text-purple-300"
              >
                View Source
                <FaExternalLinkAlt className="text-xs" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
