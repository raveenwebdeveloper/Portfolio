import { useState } from "react";
import bulkMsg from "../assets/images/bulk msg.jpg";
import libraryImg from "../assets/images/8.jpg";
import foodAdmin from "../assets/images/admin-food-card.jpg";
import businessBanner from "../assets/images/my-business.jpg";

const PROJECTS = [
  {
    title: "My Business — Multi-Business Operations Platform",
    category: "Flagship Full-Stack PWA · Accounting & Payments",
    metrics: "42 APIs · 23 PostgreSQL Tables · 4 Roles",
    platforms: ["Web PWA", "Android APK", "Windows EXE"],
    image: businessBanner,
    desc: "Production-grade unified platform managing Hotel, Dharmkanta (weighbridge), and Shop (Kiraya) operations under one role-isolated Owner console with full auditability.",
    highlights: [
      "Hotel daily accounts, staff salary history & payroll allocations; Dharmkanta ₹20–₹300 vehicle rate counts & weighment slips.",
      "Shop rent ledgers, electricity meter readings, Razorpay QR webhooks, and PhonePe manual proof verification with printable receipts.",
      "Shipped as live Web PWA, fullscreen Android APK (PWABuilder TWA + assetlinks.json), and Windows NSIS desktop installer (.exe via Electron).",
    ],
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Electron", "Android APK"],
    liveUrl: import.meta.env.VITE_MY_BUSINESS_URL || "https://my-business-app-thsj.onrender.com",
    liveLabel: "Open Login",
    github: "https://github.com/raveenwebdeveloper/My-Business",
    demo: {
      role: "Demo Hotel Manager",
      email: "demo@mybusiness.local",
      password: "DemoBiz#2026!",
      note: "Limited demo access (Hotel module). Owner controls remain protected.",
    },
  },
  {
    title: "Bulk Sender Software — WhatsApp Automation",
    category: "Real-Time Messaging · Campaign Queue Engine",
    metrics: "37 APIs · 10 PostgreSQL Tables · Socket.IO + Baileys",
    platforms: ["Web PWA", "Android APK", "Windows EXE · Real WA"],
    image: bulkMsg,
    desc: "Enterprise WhatsApp bulk messaging and campaign automation platform featuring real QR pairing, crash-safe background delivery, rich media attachments, and bilingual EN/HI UI.",
    highlights: [
      "Live WhatsApp Web pairing via Baileys & QR codes with real-time Socket.IO delivery progress and operator presence.",
      "Crash-safe PostgreSQL worker (FOR UPDATE SKIP LOCKED), PDF/Excel/CSV imports, ≤20 MB media validation, opt-out compliance & CSV export.",
      "Windows desktop (.exe) bundles the local Node/Express + Baileys engine via Electron for real PC WhatsApp sending with persistent AppData sessions.",
    ],
    stack: ["React", "TypeScript", "Socket.IO", "Baileys", "Electron", "Android APK"],
    liveUrl: import.meta.env.VITE_SOFTWARE_URL || "https://bulk-sender-app.onrender.com",
    liveLabel: "Open Login",
    github: "https://github.com/raveenwebdeveloper/Bulk-Sender-Software",
    demo: {
      role: "Demo Operator",
      email: "demo@bulksender.local",
      password: "DemoSend#2026!",
      note: "Limited operator access (mock mode). Admin panel remains protected.",
    },
  },
  {
    title: "Library Management System — 3-Role Portal",
    category: "Role-Based Enterprise PWA · Operations & Finance",
    metrics: "48 APIs · 14 PostgreSQL Tables · Strict RBAC",
    platforms: ["Web PWA", "Android APK", "Windows EXE"],
    image: libraryImg,
    desc: "End-to-end library operations suite enforcing strict separation between Owner/Admin, Librarian, and Student workflows across inventory, borrowing, fees, and expenses.",
    highlights: [
      "Book pricing, issue/due date approval ranges, return date tracking, damage stock deductions & automatic ₹10/day late fines.",
      "Librarian-to-Admin stock orders, monthly/yearly fees (Cash/Online + Left/Rejoin), expense review & shared feedback board.",
      "Shipped across Web PWA, fullscreen Android APK (PWABuilder TWA + assetlinks.json), and Windows NSIS desktop software (.exe via Electron).",
    ],
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Electron", "Android APK"],
    liveUrl: import.meta.env.VITE_LIBRARY_URL || "https://library-app-thwu.onrender.com",
    liveLabel: "Open Login",
    github: "https://github.com/raveenwebdeveloper/Library",
    demo: {
      role: "Demo Librarian",
      email: "demo@library.local",
      password: "DemoLib#2026!",
      note: "Limited librarian access. Owner settings & user deletion remain protected.",
    },
  },
  {
    title: "Food Card — Digital Menu & Ordering Panel",
    category: "E-Commerce PWA · Staff CRUD & Sales Analytics",
    metrics: "21 APIs · 9 PostgreSQL Tables · ACID Checkout",
    platforms: ["Web PWA"],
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
    demo: {
      role: "Demo Staff",
      email: "demo@foodcard.local",
      password: "DemoFood#2026!",
      note: "Menu & Orders Queue access. Owner reports & users remain protected.",
    },
  },
];

export default function Projects() {
  const [openDemo, setOpenDemo] = useState(null);
  const [copiedKey, setCopiedKey] = useState("");

  const copyValue = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(""), 1600);
    } catch {
      // Clipboard API may be blocked in restricted contexts
    }
  };

  return (
    <section id="projects" className="section">
      <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-white">
        Featured Projects
      </h2>
      <p className="text-slate-400 text-center max-w-2xl mx-auto mb-14 text-sm sm:text-base">
        Four end-to-end production-style apps built with React, TypeScript,
        Node.js/Express, and PostgreSQL — live 24×7 with safe demo logins,
        GitHub source code, and v2.0 BRD &amp; DFD docs. Three flagship platforms
        also ship as fullscreen Android APKs (PWABuilder TWA) and Windows PC
        installers (.exe via Electron).
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {PROJECTS.map((p) => {
          const isOpen = openDemo === p.title;
          return (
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

                {/* Shipped Platforms */}
                <div className="flex flex-wrap gap-1.5 mt-2.5">
                  {p.platforms.map((plat) => (
                    <span
                      key={plat}
                      className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-teal-500/10 border border-teal-500/35 text-teal-200"
                    >
                      {plat}
                    </span>
                  ))}
                </div>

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
                <div className="flex flex-wrap gap-2.5 mt-6">
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm px-4 py-2 bg-teal-500 text-slate-950 rounded-lg hover:bg-teal-400 font-semibold transition"
                  >
                    {p.liveLabel} ↗
                  </a>
                  <button
                    type="button"
                    onClick={() => setOpenDemo(isOpen ? null : p.title)}
                    className={`text-sm px-3.5 py-2 rounded-lg border font-medium transition ${
                      isOpen
                        ? "border-amber-400 bg-amber-400/15 text-amber-200"
                        : "border-slate-600 text-slate-200 hover:border-teal-400 hover:text-teal-300"
                    }`}
                  >
                    {isOpen ? "Hide Demo" : "Demo Login"}
                  </button>
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm px-4 py-2 border border-teal-500 text-teal-300 rounded-lg hover:bg-teal-500 hover:text-slate-950 font-medium transition"
                  >
                    GitHub
                  </a>
                </div>

                {/* Safe Collapsible Demo Credentials */}
                {isOpen && p.demo && (
                  <div className="mt-4 rounded-xl border border-teal-500/30 bg-slate-950/90 p-3.5 text-xs">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-semibold text-teal-300">
                        {p.demo.role}
                      </span>
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                        Safe Preview
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 rounded-lg bg-slate-900 px-2.5 py-1.5 border border-slate-800">
                        <span className="text-slate-300 break-all">
                          <b className="text-slate-400 mr-1.5">Email:</b>
                          {p.demo.email}
                        </span>
                        <button
                          type="button"
                          onClick={() => copyValue(`${p.title}-email`, p.demo.email)}
                          className="shrink-0 text-[11px] px-2 py-0.5 rounded bg-slate-800 hover:bg-teal-500 hover:text-slate-950 text-teal-300 transition"
                        >
                          {copiedKey === `${p.title}-email` ? "Copied!" : "Copy"}
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2 rounded-lg bg-slate-900 px-2.5 py-1.5 border border-slate-800">
                        <span className="text-slate-300 break-all">
                          <b className="text-slate-400 mr-1.5">Pass:</b>
                          {p.demo.password}
                        </span>
                        <button
                          type="button"
                          onClick={() => copyValue(`${p.title}-pass`, p.demo.password)}
                          className="shrink-0 text-[11px] px-2 py-0.5 rounded bg-slate-800 hover:bg-teal-500 hover:text-slate-950 text-teal-300 transition"
                        >
                          {copiedKey === `${p.title}-pass` ? "Copied!" : "Copy"}
                        </button>
                      </div>
                    </div>

                    <p className="mt-2 text-[11px] text-slate-400 leading-snug">
                      {p.demo.note}
                    </p>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
