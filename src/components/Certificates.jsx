import { useEffect, useState } from "react";

import reactCert from "../assets/certificates/React Bootcamp.jpg";
import nodeCert from "../assets/certificates/Node.js Bootcamp.jpg";
import sqlCert from "../assets/certificates/SQL Bootcamp.jpg";
import tailwindCert from "../assets/certificates/Tailwind CSS Bootcamp.jpg";
import nocodeCert from "../assets/certificates/NoCode Apps With AppSheet Bootcamp.jpg";
import htmlcssCert from "../assets/certificates/HTML CSS Bootcamp.jpg";
import jsCert from "../assets/certificates/Javascript Bootcamp.jpg";
import designCert from "../assets/certificates/Graphoc Designing Bootcamp.jpg";
import googleSheetCert from "../assets/certificates/Google Sheet Bootcamp.jpg";
import chatgptCert from "../assets/certificates/ChatGPT Bootcamp.jpg";

const CERTS = [
  { title: "React Bootcamp", img: reactCert },
  { title: "Node.js Bootcamp", img: nodeCert },
  { title: "SQL Bootcamp", img: sqlCert },
  { title: "Tailwind CSS Bootcamp", img: tailwindCert },
  { title: "NoCode Apps with AppSheet", img: nocodeCert },
  { title: "HTML & CSS Bootcamp", img: htmlcssCert },
  { title: "JavaScript Bootcamp", img: jsCert },
  { title: "Graphic Designing Bootcamp", img: designCert },
  { title: "Google Sheet Bootcamp", img: googleSheetCert },
  { title: "ChatGPT Bootcamp", img: chatgptCert },
];

export default function Certificates() {
  const [activeCert, setActiveCert] = useState(null);

  useEffect(() => {
    if (!activeCert) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeCert]);

  return (
    <section id="certificates" className="section">
      <h2 className="text-3xl sm:text-4xl font-bold text-center text-white mb-14">
        Certificates
      </h2>

      {/* Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
        {CERTS.map((c) => (
          <button
            type="button"
            key={c.title}
            onClick={() => setActiveCert(c)}
            className="text-left cursor-pointer bg-slate-900/90 rounded-xl p-3.5
                       border border-slate-800 hover:border-teal-400
                       hover:-translate-y-1 transition duration-300 focus:outline-none focus:ring-2 focus:ring-teal-400"
          >
            <img
              src={c.img}
              alt={`${c.title} certificate`}
              loading="lazy"
              className="rounded-lg mb-3 h-36 w-full object-cover"
            />
            <p className="text-center font-semibold text-xs sm:text-sm text-slate-100">
              {c.title}
            </p>
          </button>
        ))}
      </div>

      {/* MODAL */}
      {activeCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeCert.title}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50
                     flex items-center justify-center px-4"
          onClick={() => setActiveCert(null)}
        >
          <div
            className="bg-slate-900 border border-slate-700 rounded-2xl p-6 max-w-3xl w-full
                       relative animate-scaleIn shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveCert(null)}
              aria-label="Close certificate preview"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-800 hover:bg-teal-500 hover:text-slate-950 text-white flex items-center justify-center text-lg transition"
            >
              ✕
            </button>

            <h3 className="text-xl font-bold text-white mb-4 text-center pr-8">
              {activeCert.title}
            </h3>

            <img
              src={activeCert.img}
              alt={`${activeCert.title} certificate full view`}
              className="rounded-xl w-full max-h-[75vh] object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
