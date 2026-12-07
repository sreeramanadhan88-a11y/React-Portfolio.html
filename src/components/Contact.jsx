import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaWhatsapp,
} from "react-icons/fa";

const WHATSAPP_NUMBER = "916282352338"; // 91 = India country code
const WHATSAPP_MESSAGE = "Hi Sree Ram, I saw your portfolio and would like to connect.";

function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-zinc-900 px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-purple-400">
            Get in touch
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Contact <span className="text-purple-400">Me</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-zinc-400">
            I'm looking for entry-level React and Full Stack Developer
            opportunities. Feel free to connect with me.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2">
          <a
            href="mailto:sreeramanadhan88@gmail.com"
            className="flex items-center gap-5 rounded-xl border border-white/10 bg-zinc-950 p-6 transition hover:-translate-y-1 hover:border-purple-500/50"
          >
            <FaEnvelope className="text-3xl text-purple-400" />
            <div>
              <h3 className="font-semibold">Email</h3>
              <p className="mt-1 text-sm text-zinc-400">
                sreeramanadhan88@gmail.com
              </p>
            </div>
          </a>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              WHATSAPP_MESSAGE
            )}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-5 rounded-xl border border-white/10 bg-zinc-950 p-6 transition hover:-translate-y-1 hover:border-purple-500/50"
          >
            <FaWhatsapp className="text-3xl text-purple-400" />
            <div>
              <h3 className="font-semibold">WhatsApp</h3>
              <p className="mt-1 text-sm text-zinc-400">+91 62823 52338</p>
            </div>
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-5 rounded-xl border border-white/10 bg-zinc-950 p-6 transition hover:-translate-y-1 hover:border-purple-500/50"
          >
            <FaLinkedin className="text-3xl text-purple-400" />
            <div>
              <h3 className="font-semibold">LinkedIn</h3>
              <p className="mt-1 text-sm text-zinc-400">Connect with me</p>
            </div>
          </a>

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-5 rounded-xl border border-white/10 bg-zinc-950 p-6 transition hover:-translate-y-1 hover:border-purple-500/50"
          >
            <FaGithub className="text-3xl text-purple-400" />
            <div>
              <h3 className="font-semibold">GitHub</h3>
              <p className="mt-1 text-sm text-zinc-400">Explore my projects</p>
            </div>
          </a>

          <div className="flex items-center gap-5 rounded-xl border border-white/10 bg-zinc-950 p-6 sm:col-span-2">
            <FaMapMarkerAlt className="text-3xl text-purple-400" />
            <div>
              <h3 className="font-semibold">Location</h3>
              <p className="mt-1 text-sm text-zinc-400">
                Thiruvananthapuram, Kerala, India
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;