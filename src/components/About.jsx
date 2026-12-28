const STATS = [
  { value: "13", label: "Full-Stack Projects Shipped" },
  { value: "280+", label: "APIs, SSE & RESP2 Endpoints" },
  { value: "130+", label: "PostgreSQL Tables & RLS" },
  { value: "v2.0", label: "As-Built BRD & DFD Specs" },
];

const STACK_LAYERS = [
  {
    step: "Layer 1 · Frontend",
    title: "React + TypeScript PWA",
    desc: "Mobile-first, installable PWAs with strict TypeScript, responsive layouts, URL hash refresh persistence, bilingual i18n, and accessible role-tailored dashboards.",
  },
  {
    step: "Layer 2 · API & Workers",
    title: "Node.js + Express + Socket.IO",
    desc: "Hardened REST APIs with Argon2id sessions, Zod validation, RBAC guards, real-time Socket.IO events, magic-byte media validation, and crash-safe background workers.",
  },
  {
    step: "Layer 3 · Data Layer",
    title: "PostgreSQL (ACID)",
    desc: "Normalized relational schemas, integer-paise financial math, SQL migrations, CHECK/UNIQUE integrity rules, transactional workflows, and immutable audit logs.",
  },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="max-w-4xl">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
          About Me &amp; Architecture
        </h2>

        <p className="text-slate-300 leading-relaxed mb-4">
          I am{" "}
          <span className="text-teal-400 font-semibold">Raveen Poonia</span>, a
          Full-Stack Developer specializing in{" "}
          <span className="text-white font-semibold">
            security-first, database-backed web applications
          </span>
          . I have migrated legacy PHP, Electron, and multi-DB prototypes into
          four clean, unified{" "}
          <span className="text-teal-300 font-medium">
            React PWA + Node.js/Express + PostgreSQL
          </span>{" "}
          platforms — covering multi-business accounting, real-time WhatsApp
          automation, library finance/inventory, digital food ordering, plus a
          Zero-SaaS engineering suite (E-Commerce Marketplace, SSE Chat, Social
          Feed, BM25 Search, AI Agents/RAG, Redis-compatible KV, SQL DB Engine,
          C Compiler VM &amp; Ludo Game).
        </p>

        <p className="text-slate-400 leading-relaxed mb-8">
          Every project is built with strict TypeScript checks, role-based
          access control, audit logging, clean Git history, and verified
          As-Built v2.0 BRD &amp; DFD documentation — with flagship platforms
          shipped across Web (PWA), Android (.apk via PWABuilder TWA), and
          Windows Desktop (.exe via Electron &amp; electron-builder).
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 text-center"
          >
            <p className="text-2xl sm:text-3xl font-bold text-teal-400">
              {stat.value}
            </p>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {STACK_LAYERS.map((layer) => (
          <div key={layer.title} className="card">
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-400 mb-2">
              {layer.step}
            </p>
            <h3 className="text-xl font-bold text-white mb-3">{layer.title}</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              {layer.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
