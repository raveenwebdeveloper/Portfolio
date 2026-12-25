const EMAIL = "raveenwebdeveloper@gmail.com";
const PHONE_DISPLAY = "+91 86963 62498";
const PHONE_HREF = "tel:+918696362498";
const WEBSITE = "https://portfolio-umber-phi-x5nk1402nb.vercel.app";
const GITHUB_URL = "https://github.com/raveenwebdeveloper";
const LINKEDIN_URL = "https://www.linkedin.com/in/raveen-poonia-2b81b8458";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-white">
        Contact
      </h2>

      <p className="text-center text-slate-400 mb-12">
        Open to{" "}
        <span className="text-teal-400 font-semibold">Internship</span>,{" "}
        <span className="text-teal-400 font-semibold">Entry-level Roles</span>{" "}
        &amp; Freelance Projects
      </p>

      <div className="max-w-3xl mx-auto grid gap-4">
        <a
          href={WEBSITE}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-5 bg-slate-900/90 p-5 rounded-xl border border-slate-800 hover:border-teal-400 transition"
        >
          <span className="text-teal-400 text-xl" aria-hidden="true">🌐</span>
          <div>
            <p className="text-xs text-slate-400">Website</p>
            <p className="text-white font-medium">portfolio-umber-phi-x5nk1402nb.vercel.app</p>
          </div>
        </a>

        <a
          href={`mailto:${EMAIL}`}
          className="flex items-center gap-5 bg-slate-900/90 p-5 rounded-xl border border-slate-800 hover:border-teal-400 transition"
        >
          <span className="text-teal-400 text-xl" aria-hidden="true">📧</span>
          <div>
            <p className="text-xs text-slate-400">Email</p>
            <p className="text-white font-medium break-all">{EMAIL}</p>
          </div>
        </a>

        <a
          href={PHONE_HREF}
          className="flex items-center gap-5 bg-slate-900/90 p-5 rounded-xl border border-slate-800 hover:border-teal-400 transition"
        >
          <span className="text-teal-400 text-xl" aria-hidden="true">📞</span>
          <div>
            <p className="text-xs text-slate-400">Phone</p>
            <p className="text-white font-medium">{PHONE_DISPLAY}</p>
          </div>
        </a>

        <div className="flex items-center gap-5 bg-slate-900/90 p-5 rounded-xl border border-slate-800">
          <span className="text-teal-400 text-xl" aria-hidden="true">📍</span>
          <div>
            <p className="text-xs text-slate-400">Location</p>
            <p className="text-white font-medium">
              Work: Noida, Uttar Pradesh, India
            </p>
            <p className="text-slate-400 text-xs mt-0.5">
              Home Address: Dadrewa, Rajasthan (331023), India
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="sm:w-48 px-6 py-3 border border-teal-500 rounded-xl text-teal-300 hover:bg-teal-500 hover:text-slate-950 font-medium transition text-center"
          >
            GitHub
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noreferrer"
            className="sm:w-48 px-6 py-3 border border-teal-500 rounded-xl text-teal-300 hover:bg-teal-500 hover:text-slate-950 font-medium transition text-center"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
