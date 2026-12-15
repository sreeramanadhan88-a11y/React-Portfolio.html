import { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiDownload, FiArrowRight } from "react-icons/fi";
import photo from "../assets/profile.jpeg";

// Replace with your real links.
// Put resume.pdf inside the /public folder.
const GITHUB_URL = "https://github.com/sreeramanadhan88-a11y?tab=repositories";
const LINKEDIN_URL = "https://www.linkedin.com/in/s-sree-ramanadhan-60b42340a/";
const RESUME_URL = "src/Sree Ram Full Stack Developer (3).pdf";

const SOCIALS = [
  { label: "GitHub", href: GITHUB_URL, icon: FaGithub },
  { label: "LinkedIn", href: LINKEDIN_URL, icon: FaLinkedin },
];

function Hero() {
  // Falls back to the "SR" initials if the photo fails to load
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-zinc-950 text-white"
    >
      {/* Soft background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-purple-600/20 blur-3xl"
      />

      <div className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-6 pt-24 pb-16 md:grid-cols-[1.3fr_1fr]">
        {/* Text */}
        <div className="text-center md:text-left">
          <span className="inline-block rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1 text-sm text-purple-300">
            Open to entry-level roles
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight md:text-6xl">
            Hi, I'm <span className="text-purple-500">Sree Ram</span>
          </h1>

          <p className="mt-3 text-xl font-medium text-zinc-300 md:text-2xl">
            Python Full Stack Developer
          </p>

          <p className="mx-auto mt-6 max-w-lg leading-relaxed text-zinc-400 md:mx-0">
            I build responsive, user-friendly web applications with Python,
            Django, Django REST Framework, JavaScript and React.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
            <a
              href={RESUME_URL}
              download="Sree Ram Full Stack Developer(3)(1).pdf"
              className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-5 py-3 font-medium text-white transition hover:bg-purple-500"
            >
              <FiDownload aria-hidden="true" />
              Download Resume
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 font-medium text-zinc-200 transition hover:border-purple-500 hover:text-white"
            >
              View Projects
              <FiArrowRight aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 flex justify-center gap-3 md:justify-start">
            {SOCIALS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="rounded-lg border border-white/10 p-3 text-xl text-zinc-400 transition hover:border-purple-500 hover:text-white"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {/* Profile photo */}
        <div className="flex justify-center">
          <div className="h-60 w-60 overflow-hidden rounded-full border-2 border-purple-500/40 bg-zinc-900 shadow-[0_0_80px_-20px] shadow-purple-600 md:h-72 md:w-72">
            {photoFailed ? (
              <div className="flex h-full w-full select-none items-center justify-center text-6xl font-bold text-purple-400">
                SR
              </div>
            ) : (
              <img
                src={photo}
                alt="Sree Ram"
                onError={() => setPhotoFailed(true)}
                className="h-full w-full object-cover object-[50%_20%]"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
