import { useState } from "react";
import bulkMsg from "../assets/images/bulk msg.jpg";
import libraryImg from "../assets/images/8.jpg";
import foodAdmin from "../assets/images/admin-food-card.jpg";
import businessBanner from "../assets/images/my-business.jpg";
import abcShoppingBanner from "../assets/images/abc-shopping.jpg";
import chatpulseImg from "../assets/images/chatpulse.png";
import instapulseImg from "../assets/images/instapulse.png";
import seeksphereImg from "../assets/images/seeksphere.png";
import mindpilotImg from "../assets/images/mindpilot-ai.png";
import flashkvImg from "../assets/images/flashkv.png";
import datacoreImg from "../assets/images/datacore-db.png";
import codeforgeImg from "../assets/images/codeforge.png";
import ludoBossImg from "../assets/images/ludo-boss.png";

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
    downloads: [
      {
        label: "Android APK (2.6 MB)",
        url: "https://github.com/raveenwebdeveloper/Portfolio/releases/download/downloads/My-Business-Android-1.0.0.apk",
        tone: "apk",
      },
      {
        label: "Windows EXE (82 MB)",
        url: "https://github.com/raveenwebdeveloper/Portfolio/releases/download/downloads/My-Business-Setup-1.0.0.exe",
        tone: "win",
      },
    ],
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
    downloads: [
      {
        label: "Android APK (1.3 MB)",
        url: "https://github.com/raveenwebdeveloper/Bulk-Sender-Software/releases/download/v1.0.0/Bulk-Sender-Android-1.0.0.apk",
        tone: "apk",
      },
      {
        label: "Windows EXE (121 MB)",
        url: "https://github.com/raveenwebdeveloper/Bulk-Sender-Software/releases/download/v1.0.0/Bulk-Sender-Setup-1.0.0.exe",
        tone: "win",
      },
    ],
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
    downloads: [
      {
        label: "Android APK (1.3 MB)",
        url: "https://github.com/raveenwebdeveloper/Library/releases/download/v1.0.0/Library-Android-1.0.0.apk",
        tone: "apk",
      },
      {
        label: "Windows EXE (82 MB)",
        url: "https://github.com/raveenwebdeveloper/Library/releases/download/v1.0.0/Library-Setup-1.0.0.exe",
        tone: "win",
      },
    ],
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
  {
    title: "ABC Shopping — Multi-Vendor E-Commerce Marketplace",
    category: "Multi-Vendor Marketplace · Payments & Live GPS",
    metrics: "66 APIs · 21 PostgreSQL Tables · 6 Roles",
    platforms: ["Web App (JS)", "Live 24×7", "Online-Only"],
    image: abcShoppingBanner,
    desc: "Full-stack single + multi-vendor marketplace built in pure JavaScript (React 19, Node.js/Express, PostgreSQL) from balanced BRD v1.4 & DFD v2.0 specs — featuring PhonePe/COD verification, live delivery GPS tracking, returns, and GST invoicing.",
    highlights: [
      "Admin-only categories, mandatory product approval gate, multi-image gallery (≤6 photos), variant-level price/discount, HSN & per-item GST slabs, and zero-stock alerts.",
      "Plug-and-play PhonePe (X-VERIFY / HMAC webhook), SMS/OTP & Email adapters, atomic FOR UPDATE stock lock, auto-restore on failed payment, cancel/refund & Returns/Exchange workflow.",
      "Live delivery boy GPS map tracking (OpenStreetMap + breadcrumbs), 4-digit Delivery POD OTP & photo proof, 10% seller commission ledger, KYC/UPI payout profile, CSV reports & sanitized DB backup.",
    ],
    stack: ["JavaScript", "React 19", "Node.js", "Express", "PostgreSQL", "Live GPS"],
    liveUrl: "https://abc-shopping-marketplace.onrender.com",
    liveLabel: "Open Live",
    github: "https://github.com/raveenwebdeveloper/E-commerce-Marketplace",
  },
  {
    title: "ChatPulse — Zero-SaaS WhatsApp Web Clone",
    category: "Real-Time Messaging · Native SSE & Moderation",
    metrics: "20/20 Smoke Tests · D1–D10 Schema · Native SSE (<50ms)",
    platforms: ["Web PWA", "Zero-SaaS", "Live 24×7"],
    image: chatpulseImg,
    desc: "Authentic dark-mode WhatsApp Web clone engineered with zero Pusher, Firebase, or Redis fees — powered by Node.js native Server-Sent Events (SSE), blue double-ticks, typing indicators, groups, 24h Status, and full moderation.",
    highlights: [
      "Native SSE hub broadcasts messages, edits, emoji reactions, deletions, typing status, online dots & Sent/Delivered/Read blue ticks in <50ms.",
      "1-on-1 & Group chats (admin rename/add/remove, pin/mute/archive), quoted replies, starred messages, magic-byte media guard (blocks SVG XSS) & 24h Status photo/video viewer.",
      "Strict BR-001 membership isolation, two-way user block, Abuse Reports, Admin kill-switch with reason, printable invoices, HMAC webhooks & GDPR JSON export.",
    ],
    stack: ["JavaScript", "React 19", "Node.js", "SSE", "PostgreSQL", "PWA"],
    liveUrl: "https://chatpulse-whatsapp-clone.onrender.com",
    liveLabel: "Open Live",
    github: "https://github.com/raveenwebdeveloper/WhatsApp-Clone",
  },
  {
    title: "InstaPulse — Zero-SaaS Instagram Clone",
    category: "Social Media SaaS · Feed, Reels & Stories",
    metrics: "20/20 Smoke Tests · D1–D10 Schema · Magic-Byte Media",
    platforms: ["Web PWA", "Zero-SaaS", "Live 24×7"],
    image: instapulseImg,
    desc: "Full-stack Instagram-style creator platform with algorithmic feed, Reels, 24h Stories, threaded nested comments, direct messages, private accounts, and Admin D10 audit governance.",
    highlights: [
      "Image/video uploads with magic-byte MIME validation, SHA-256 deduplication, atomic tenant storage quotas (HTTP 413), and post/caption editing.",
      "Threaded comment replies, likes/saves, Explore & profile grid detail modal, followers/following popups, blocked users management & 1-on-1 DM threads.",
      "Creator API keys, email verification banner, account deletion, Admin abuse moderation & immutable D10 audit trail.",
    ],
    stack: ["JavaScript", "React 19", "Node.js", "Express", "PostgreSQL", "PWA"],
    liveUrl: "https://instapulse-instagram-clone.onrender.com",
    liveLabel: "Open Live",
    github: "https://github.com/raveenwebdeveloper/Instagram-Clone",
  },
  {
    title: "SeekSphere — Zero-SaaS BM25 Search Engine",
    category: "Search Infrastructure · Crawler & Ranking API",
    metrics: "24/24 Smoke Tests · Zero-TOCTOU Crawler · RLS Policies",
    platforms: ["Web App (JS)", "Zero-SaaS", "Live 24×7"],
    image: seeksphereImg,
    desc: "Self-hosted search-as-a-service engine featuring custom BM25 ranking, SSRF-hardened DNS-pinned web crawler, canonical URL extraction, synonym expansion, and zero-log privacy mode.",
    highlights: [
      "Pure-JS BM25 full-text index with source_type filters (upload/crawl), hashtag facets, tunable field weights & document preview modal.",
      "Zero-TOCTOU DNS-pinned HTTP crawler blocks private IPs/rebinding and enforces strict body size limits.",
      "Multi-tenant RLS helpers, plan retention clamps, scoped API keys, billing usage breakdown & full D10 audit trail.",
    ],
    stack: ["JavaScript", "React 19", "Node.js", "BM25", "PostgreSQL", "RLS"],
    liveUrl: "https://seeksphere-saas.onrender.com",
    liveLabel: "Open Live",
    github: "https://github.com/raveenwebdeveloper/SeekSphere",
  },
  {
    title: "MindPilot AI — Zero-SaaS AI Agents & RAG Platform",
    category: "AI Infrastructure · RAG & Approval-Gated Tools",
    metrics: "Zero-Key Local Engine · TF-IDF RAG · Trace Viewer",
    platforms: ["Web App (JS)", "Zero-SaaS", "Live 24×7"],
    image: mindpilotImg,
    desc: "Multi-tenant AI agent studio with a custom zero-key local reasoning engine (plus plug-and-play OpenAI adapter), TF-IDF cosine RAG retrieval, persistent memory, and traceable tool execution.",
    highlights: [
      "Overlapping document chunker (.txt/.md/.json upload), prompt-injection scanner, live retrieval test box & conversation history picker.",
      "Safe allowlisted tools (knowledge_search, eval-free recursive calculator, policy lookup) and human-approval-gated action drafts.",
      "Interactive execution trace popup (steps & citations), memory editor, team RBAC with last-owner protection & Admin cleanup.",
    ],
    stack: ["JavaScript", "React 19", "Node.js", "RAG", "PostgreSQL", "AI Agents"],
    liveUrl: "https://mindpilot-ai-saas.onrender.com",
    liveLabel: "Open Live",
    github: "https://github.com/raveenwebdeveloper/MindPilot-AI",
  },
  {
    title: "FlashKV — Zero-SaaS Redis-Compatible KV Store",
    category: "Database Systems · RESP2 TCP Server & Console",
    metrics: "RESP2 TCP :6380 · Slowlog & Live Connections · Metering",
    platforms: ["Web Console", "RESP2 TCP", "Live 24×7"],
    image: flashkvImg,
    desc: "In-memory Redis-compatible key-value store speaking the real RESP2 wire protocol over TCP (:6380) alongside a multi-tenant web management console, snapshots, IP allowlists, and quota metering.",
    highlights: [
      "Real RESP2 TCP server supporting redis-cli, read-only NOPERM enforcement, malformed-frame isolation & live active connections monitor.",
      "Slowlog viewer, hit/miss/eviction/expiry/OOM telemetry, inline Key Explorer GET/EXPIRE/DEL & memory limit resize.",
      "Binary snapshot download/delete, usage_records billing metering, 1-click redis-cli command copy & PostgreSQL control plane.",
    ],
    stack: ["JavaScript", "Node.js", "RESP2 TCP", "React 19", "PostgreSQL", "Caching"],
    liveUrl: "https://flashkv-saas.onrender.com",
    liveLabel: "Open Live",
    github: "https://github.com/raveenwebdeveloper/FlashKV",
  },
  {
    title: "DataCore DB — Zero-SaaS Relational Database & SQL Console",
    category: "Database Engineering · SQL Engine & Atomic Backups",
    metrics: "10k-Row Benchmarked · Atomic Restore · RLS Template",
    platforms: ["Web Console", "Zero-SaaS", "Live 24×7"],
    image: datacoreImg,
    desc: "Multi-tenant database-as-a-service featuring a custom SQL engine (CRUD, LIMIT/OFFSET, PK checks, EXPLAIN), query timeout guard, atomic staging backup restore, and RBAC key rotation.",
    highlights: [
      "Supports SELECT/INSERT/UPDATE/DELETE with LIMIT/OFFSET, primary key uniqueness on UPDATE, dedicated /explain endpoint & timeout guard.",
      "Race-safe atomic monthly query metering, full storage/table/index/seat quota checks (HTTP 413/429) & staging-folder atomic backup restore.",
      "API key rotation, team role/revoke controls, Admin plan override + TTL cleanup, defense-in-depth RLS & 10k-row benchmark script.",
    ],
    stack: ["JavaScript", "React 19", "Node.js", "SQL Engine", "PostgreSQL", "RLS"],
    liveUrl: "https://datacore-db-saas.onrender.com",
    liveLabel: "Open Live",
    github: "https://github.com/raveenwebdeveloper/DataCore-DB",
  },
  {
    title: "CodeForge — Zero-SaaS C Compiler Studio & Sandbox",
    category: "Developer Tools · Pure-JS C VM & Web IDE",
    metrics: "Multi-File Headers · Syntax Highlight · Printable Invoices",
    platforms: ["Web IDE", "PWA", "Live 24×7"],
    image: codeforgeImg,
    desc: "Browser-based C compiler and sandboxed execution platform with syntax-highlighted Web IDE, clickable diagnostic jump, multi-file #include support, credit-refund ledger, and team workspaces.",
    highlights: [
      "Pure-JS bounded C subset VM (int/float/char, loops, 1D arrays, recursion, #include \"helper.h\") with zero host execution risk.",
      "Debounced autosave, C syntax overlay, clickable error-line jump, compile job history, project rename/duplicate & snapshot restore.",
      "Email verification, password reset, team invites/roles, BR-003 infra-fail credit refund, GDPR export/delete & Admin abuse tickets.",
    ],
    stack: ["JavaScript", "React 19", "Node.js", "C VM", "PostgreSQL", "PWA"],
    liveUrl: "https://codeforge-saas.onrender.com",
    liveLabel: "Open Live",
    github: "https://github.com/raveenwebdeveloper/CodeForge",
  },
  {
    title: "Ludo Boss — 2–6 Player Board Game (AI Bot & Online)",
    category: "Interactive Web Game · Multi-Board Engine",
    metrics: "2P–6P Boards · Smart AI Bot · Spin Wheel & Themes",
    platforms: ["Android APK", "Offline Ready", "Capacitor"],
    image: ludoBossImg,
    desc: "Feature-rich Ludo game inspired by classic mobile Ludo design — supporting 2, 3, 4, 5 & 6 players across Square, Pentagon, and Hexagon boards with offline AI Bot, Pass & Play, online rooms, and synthesized SFX.",
    highlights: [
      "Dedicated Home, Mode Select (Online, Offline, Bot AI), Settings (3 board themes: Royal, Wood, Marble + vibration/sound packs) & How to Play screens.",
      "Corner individual player dice pods with 3D Dice roll, single-die 5P/6P gameplay, smooth token animations, and localStorage save/resume.",
      "Free Spin Wheel rewards, Friend search/add/invite, online turn timer, Match History, Coins/Diamonds wallet & Admin report resolution.",
    ],
    stack: ["JavaScript", "React 19", "Node.js", "PostgreSQL", "Capacitor", "Android APK"],
    github: "https://github.com/raveenwebdeveloper/Ludo-Boss",
    downloads: [
      {
        label: "Download Android APK (4 MB)",
        url: "https://github.com/raveenwebdeveloper/Ludo-Boss/releases/download/v1.0.0/Ludo-Boss-Offline.apk",
        tone: "apk",
      },
    ],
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
        Thirteen full-stack platforms built with React, TypeScript/JavaScript,
        Node.js/Express, and PostgreSQL — backed by BRD &amp; DFD specs. Twelve
        web apps are deployed live 24×7 on Render + Neon, with direct-download
        Android APKs (4 apps) and Windows PC installers (3 desktop apps).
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
                <div className="flex flex-wrap gap-2.5 mt-6 items-center">
                  {p.liveUrl ? (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm px-4 py-2 bg-teal-500 text-slate-950 rounded-lg hover:bg-teal-400 font-semibold transition"
                    >
                      {p.liveLabel} ↗
                    </a>
                  ) : p.statusNote ? (
                    <span className="text-xs px-3.5 py-2 rounded-lg border border-amber-400/50 bg-amber-400/10 text-amber-200 font-semibold">
                      {p.statusNote}
                    </span>
                  ) : null}
                  {p.demo && (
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
                  )}
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm px-4 py-2 border border-teal-500 text-teal-300 rounded-lg hover:bg-teal-500 hover:text-slate-950 font-medium transition"
                    >
                      GitHub
                    </a>
                  )}
                  {(p.downloads || []).map((dl) => (
                    <a
                      key={dl.url}
                      href={dl.url}
                      download
                      className={`text-sm px-4 py-2 rounded-lg font-semibold transition inline-flex items-center gap-1.5 ${
                        dl.tone === "apk"
                          ? "bg-emerald-500 text-slate-950 hover:bg-emerald-400"
                          : "bg-indigo-500 text-white hover:bg-indigo-400"
                      }`}
                    >
                      ⬇ {dl.label}
                    </a>
                  ))}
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
