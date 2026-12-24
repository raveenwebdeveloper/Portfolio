import { useEffect, useState } from "react";
import { smoothScrollTo } from "../hooks/useSmoothScroll";

const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#qualification" },
  { label: "Certificates", href: "#certificates" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [installPrompt, setInstallPrompt] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const onBeforeInstall = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    window.addEventListener("beforeinstallprompt", onBeforeInstall);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
    };
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    smoothScrollTo(href);
  };

  const handleInstall = async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition duration-300 ${
        scrolled
          ? "bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 shadow-lg"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-7xl mx-auto px-6 md:px-16 h-16 flex items-center justify-between"
      >
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, "#hero")}
          className="text-lg font-bold tracking-tight text-white flex items-center gap-2"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-teal-500/20 border border-teal-400/50 text-teal-300 text-sm font-extrabold">
            RP
          </span>
          <span>
            Raveen <span className="text-teal-400">Poonia</span>
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-6 text-sm text-slate-300">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="hover:text-teal-400 transition font-medium"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          {installPrompt && (
            <button
              type="button"
              onClick={handleInstall}
              className="hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-lg bg-teal-500/15 border border-teal-400/50 text-teal-300 text-xs font-semibold hover:bg-teal-500 hover:text-slate-950 transition"
            >
              Install App
            </button>
          )}

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-700 text-slate-200 hover:border-teal-400 transition"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-slate-950/95 backdrop-blur-md border-b border-slate-800 px-6 pb-5 pt-2">
          <ul className="flex flex-col gap-3 text-sm text-slate-200">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="block py-1.5 hover:text-teal-400 transition font-medium"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          {installPrompt && (
            <button
              type="button"
              onClick={handleInstall}
              className="mt-4 w-full py-2.5 rounded-xl bg-teal-500 text-slate-950 text-sm font-semibold hover:bg-teal-400 transition"
            >
              Install App (PWA Shortcut)
            </button>
          )}
        </div>
      )}
    </header>
  );
}
