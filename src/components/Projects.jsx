import bulkMsg from "../assets/images/bulk msg.jpg";
import libraryImg from "../assets/images/8.jpg";
import foodAdmin from "../assets/images/admin-food-card.jpg";
import businessBanner from "../assets/images/my-business.jpg";

const PROJECTS = [
  {
    title: "My Business — Multi-Business Operations Platform",
    category: "Flagship Full-Stack PWA · Accounting & Payments",
    metrics: "42 APIs · 23 PostgreSQL Tables · 4 Roles",
    image: businessBanner,
    desc: "Production-grade unified platform managing Hotel, Dharmkanta (weighbridge), and Shop (Kiraya) operations under one role-isolated Owner console with full auditability.",
    highlights: [
      "Hotel daily accounts, staff salary history & payroll allocations; Dharmkanta ₹20–₹300 vehicle rate counts & weighment slips.",
      "Shop rent ledgers, electricity meter readings, Razorpay QR webhooks, and PhonePe manual proof verification with printable receipts.",
      "Argon2id auth, HTTP-only sessions, split-screen login, refresh-persistent routing, live 60s KPIs & Owner analytics.",
    ],
    stack: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Razorpay"],
    liveUrl: import.meta.env.VITE_MY_BUSINESS_URL || "https://my-business-app-thsj.onrender.com",
    liveLabel: "Open Login",
    github: "https://github.com/raveenwebdeveloper/My-Business",
  },
  {
    title: "Bulk Sender Software — WhatsApp Automation",
    category: "Real-Time Messaging · Campaign Queue Engine",
    metrics: "37 APIs · 10 PostgreSQL Tables · Socket.IO + Baileys",
    image: bulkMsg,
    desc: "Enterprise WhatsApp bulk messaging and campaign automation PWA featuring real QR pairing, crash-safe background delivery, rich media attachments, and bilingual EN/HI UI.",
    highlights: [
      "Live WhatsApp Web pairing via Baileys & QR codes with real-time Socket.IO delivery progress and operator presence.",
      "Crash-safe PostgreSQL worker using FOR UPDATE SKIP LOCKED leasing, throttling, retries, one-click rerun & CSV export.",
      "Image, Video (≤20 MB) & PDF attachments (magic-byte validated), PDF/Excel/CSV group imports, opt-out suppression & dark mode.",
    ],
    stack: ["React", "TypeScript", "Node.js", "Socket.IO", "Baileys", "PostgreSQL"],
    liveUrl: import.meta.env.VITE_SOFTWARE_URL || "https://bulk-sender-app.onrender.com",
    liveLabel: "Open Login",
    github: "https://github.com/raveenwebdeveloper/Bulk-Sender-Software",
  },
  {
    title: "Library Management System — 3-Role Portal",
    category: "Role-Based Enterprise PWA · Operations & Finance",
    metrics: "48 APIs · 14 PostgreSQL Tables · Strict RBAC",
    image: libraryImg,
    desc: "End-to-end library operations suite enforcing strict separation between Owner/Admin, Librarian, and Student workflows across inventory, borrowing, fees, and expenses.",
    highlights: [
      "Book pricing, issue/due date approval ranges, return date tracking, damage stock deductions & automatic ₹10/day late fines.",
      "Librarian-to-Admin stock orders (sent qty & price variance), monthly/yearly fees (Cash/Online + Left/Rejoin) & expense review modal.",
      "Shared feedback board with role-guarded replies/delete, reset-token password recovery, user disable/delete & refresh persistence.",
    ],
    stack: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Argon2id"],
    liveUrl: import.meta.env.VITE_LIBRARY_URL || "https://library-app-thwu.onrender.com",
    liveLabel: "Open Login",
    github: "https://github.com/raveenwebdeveloper/Library",
  },
  {
    title: "Food Card — Digital Menu & Ordering Panel",
    category: "E-Commerce PWA · Staff CRUD & Sales Analytics",
    metrics: "21 APIs · 9 PostgreSQL Tables · ACID Checkout",
    image: foodAdmin,
    desc: "Modern orange-and-crimson food ordering dashboard combining fast customer browsing, live cart calculations, transactional checkout, order queue fulfillment, and owner reporting.",
    highlights: [
      "Server-computed integer-paise cart & ACID checkout storing immutable price snapshots with instant printable order receipts.",
      "Staff Menu CRUD with magic-byte validated image uploads (JPEG/PNG/WEBP, 2 MB cap), soft-archiving & status-validated order queue.",
      "Owner-only sales KPI reports, staff user management, audit events trail, service worker caching & refresh-safe URL routing.",
    ],
    stack: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "PWA"],
    liveUrl: import.meta.env.VITE_FOOD_CARD_URL || "https://food-card-app.onrender.com/#login",
    liveLabel: "Open Login",
    github: "https://github.com/raveenwebdeveloper/Food-Card",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-white">
        Featured Projects
      </h2>
      <p className="text-slate-400 text-center max-w-2xl mx-auto mb-14 text-sm sm:text-base">
        Four end-to-end production-style PWAs built with React, TypeScript,
        Node.js/Express, and PostgreSQL — each documented with As-Built v2.0
        BRD &amp; DFD specifications and pushed to GitHub.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {PROJECTS.map((p) => (
          <article
            key={p.title}
            className="bg-slate-900/90 rounded-2xl overflow-hidden
                       border border-slate-800 hover:border-teal-400
                       transition duration-300 flex flex-col"
          >
            <img
              src={p.image}
              alt={`${p.title} preview`}
              loading="lazy"
              className="h-52 w-full object-cover"
            />

            <div className="p-6 flex-1 flex flex-col">
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-400">
                {p.category}
              </p>
              <h3 className="text-xl font-bold text-white mt-2">{p.title}</h3>
              <p className="text-xs font-medium text-teal-300/90 mt-1.5">
                {p.metrics}
              </p>

              <p className="text-slate-300 text-sm mt-3 leading-relaxed">
                {p.desc}
              </p>

              <ul className="mt-3 space-y-1.5 text-xs text-slate-400 list-disc pl-4 flex-1">
                {p.highlights.map((item) => (
                  <li key={item} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mt-5">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="text-xs px-3 py-1 bg-slate-800 border border-slate-700/80 rounded-full text-teal-300"
                  >
                    {s}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-3 mt-6">
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm px-4 py-2 bg-teal-500 text-slate-950 rounded-lg hover:bg-teal-400 font-semibold transition"
                >
                  {p.liveLabel} ↗
                </a>
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm px-4 py-2 border border-teal-500 text-teal-300 rounded-lg hover:bg-teal-500 hover:text-slate-950 font-medium transition"
                >
                  View Source on GitHub
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
