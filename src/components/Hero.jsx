import profile from "../assets/images/rp.jpeg";
import { smoothScrollTo } from "../hooks/useSmoothScroll";

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 px-6 md:px-16 pt-24 pb-16"
    >
      {/* LEFT CONTENT */}
      <div className="flex-1 max-w-2xl backdrop-blur-md bg-slate-900/60 border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl">
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-300 bg-teal-500/10 border border-teal-400/30 rounded-full px-3.5 py-1 mb-5">
          React PWA · Node.js · Express · PostgreSQL
        </span>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-white">
          Raveen <span className="text-teal-400">Poonia</span>
        </h1>

        <h2 className="text-lg sm:text-xl text-slate-200 mt-3 mb-5 font-medium">
          Full-Stack Engineer — Unified Web, PWA &amp; Desktop Systems
        </h2>

        <p className="text-slate-300 mb-8 leading-relaxed">
          I build mobile-first <strong>React PWAs</strong> backed by{" "}
          <strong>Node.js + Express APIs</strong> and structured{" "}
          <strong>PostgreSQL</strong> databases — one unified stack powering
          both smartphone shortcuts and desktop computers.
        </p>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => smoothScrollTo("#projects")}
            className="px-6 py-3 bg-teal-500 text-slate-950 rounded-xl font-semibold hover:bg-teal-400 transition"
          >
            View Projects
          </button>

          <button
            type="button"
            onClick={() => smoothScrollTo("#contact")}
            className="px-6 py-3 border border-teal-500 text-teal-300 rounded-xl font-medium hover:bg-teal-500 hover:text-slate-950 transition"
          >
            Contact
          </button>

          <a
            href="/resume/Raveen_Poonia_Resume.pdf"
            download="Raveen_Poonia_Resume.pdf"
            className="px-6 py-3 border border-slate-600 text-slate-200 rounded-xl font-medium hover:border-teal-400 hover:text-teal-300 transition"
          >
            Download Resume
          </a>
        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div className="flex-1 flex justify-center">
        <div className="relative">
          <div className="absolute inset-0 rounded-full blur-2xl bg-teal-500/30" />
          <img
            src={profile}
            alt="Raveen Poonia portrait"
            className="relative w-64 h-64 sm:w-72 sm:h-72 object-cover rounded-full border-4 border-teal-400 shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}
