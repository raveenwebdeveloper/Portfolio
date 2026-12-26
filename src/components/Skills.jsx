export default function Skills() {
  const skills = {
    "Frontend & PWA": [
      "React 19",
      "TypeScript (Strict)",
      "Vite",
      "PWA (Manifest + SW)",
      "Tailwind CSS",
      "Responsive UI",
      "EN / HI i18n",
      "Three.js / R3F",
      "GSAP",
    ],
    "Backend & Real-Time": [
      "Node.js",
      "Express REST APIs",
      "Socket.IO (WebSockets)",
      "Background Queue Workers",
      "PDF / Excel / CSV Parsing",
      "Magic-Byte File Validation",
    ],
    "Databases & Integrity": [
      "PostgreSQL (56+ Tables)",
      "ACID Transactions",
      "FOR UPDATE SKIP LOCKED",
      "Schema Migrations",
      "Integer-Paise Accounting",
      "CHECK / UNIQUE Constraints",
      "MySQL & SQLite",
    ],
    "Security & Auth": [
      "Argon2id Hashing",
      "HTTP-Only Cookie Sessions",
      "Strict Multi-Role RBAC",
      "Zod Input Validation",
      "Helmet CSP & Rate Limit",
      "HMAC Webhook Verification",
      "Immutable Audit Logs",
    ],
    "Integrations & Messaging": [
      "WhatsApp Web (Baileys)",
      "Live QR Pairing",
      "Razorpay Webhooks",
      "UPI Proof Review Flows",
      "Printable Receipts",
      "Pino Logging",
    ],
    "Mobile, Desktop & Delivery": [
      "PWABuilder (Android APK / AAB)",
      "TWA & Digital Asset Links",
      "Electron Desktop (.exe)",
      "electron-builder (NSIS)",
      "Render, Neon & Vercel",
      "Git & GitHub",
      "BRD & DFD Authoring",
    ],
  };

  return (
    <section id="skills" className="section">
      <h2 className="text-3xl sm:text-4xl text-white font-bold text-center mb-4">
        Skills &amp; Tech Stack
      </h2>
      <p className="text-slate-400 text-center max-w-2xl mx-auto mb-12 text-sm sm:text-base">
        Production-proven engineering capabilities demonstrated across 4
        deployed full-stack PWAs, 148+ secured REST endpoints, and 56+
        PostgreSQL tables.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(skills).map(([cat, items]) => (
          <div key={cat} className="card">
            <h3 className="text-teal-400 font-semibold mb-4">{cat}</h3>
            <div className="flex flex-wrap gap-2">
              {items.map((skill) => (
                <span
                  key={skill}
                  className="text-xs px-3 py-1.5 bg-slate-800 border border-slate-700/80 rounded-full text-slate-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
