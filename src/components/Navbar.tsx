import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Download, Menu, X, Sun, Moon } from 'reicon-react';
import { GithubIcon } from './GithubIcon';
import { GITHUB_REPO_URL } from '../constants';
import { useLatestRelease } from '../lib/useLatestRelease';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return true;
    const savedTheme = localStorage.getItem('bunkcalc-theme');
    return savedTheme ? savedTheme === 'dark' : true;
  });
  const location = useLocation();
  const { version, apkUrl } = useLatestRelease();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle('dark', nextDark);
    localStorage.setItem('bunkcalc-theme', nextDark ? 'dark' : 'light');
  };

  const isHomePage = location.pathname === '/';

  const navLinkClass =
    'px-3 py-1.5 rounded-full text-[13px] font-semibold whitespace-nowrap shrink-0 text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-900/[0.05] dark:hover:bg-white/[0.07] transition-colors duration-150';

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pt-3 pointer-events-none">
      <div
        className={`max-w-5xl mx-auto pointer-events-auto rounded-full transition-all duration-300 glass-pill ${
          scrolled
            ? 'shadow-xl shadow-slate-950/10 dark:shadow-black/60'
            : ''
        }`}
      >
        <div className="px-3 sm:px-4 h-14 flex items-center justify-between gap-2">
          {/* Brand */}
          <Link
            to="/"
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center gap-2.5 pl-1 pr-2 py-1 rounded-full shrink-0 group active:scale-[0.98] transition-transform"
          >
            <img
              src="/icon-192.png"
              alt="BunkCalc App Logo"
              className="w-7 h-7 rounded-xl object-contain bg-white p-0.5 ring-1 ring-slate-900/10 dark:ring-white/20 group-hover:scale-105 transition-transform"
            />
            <span className="text-sm font-extrabold tracking-tight text-slate-900 dark:text-white">
              BunkCalc
            </span>
            <span className="text-[10px] font-mono tabular-nums font-bold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 whitespace-nowrap">
              v{version}
            </span>
          </Link>

          {/* Center Kinetic Nav Links (collapse cleanly below lg so tablet 768px never wraps) */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-0.5">
            {isHomePage ? (
              <>
                <a href="#calculator" className={navLinkClass}>
                  Calculator
                </a>
                <a href="#features" className={navLinkClass}>
                  Features
                </a>
                <a href="#memes" className={navLinkClass}>
                  Reality Check
                </a>
                <a href="#faq" className={navLinkClass}>
                  FAQ
                </a>
              </>
            ) : (
              <Link to="/" className={navLinkClass}>
                Home
              </Link>
            )}
            <Link
              to="/support"
              className={`${navLinkClass} ${
                location.pathname === '/support'
                  ? 'bg-slate-900/[0.06] dark:bg-white/[0.1] text-slate-950 dark:text-white'
                  : ''
              }`}
            >
              Support
            </Link>
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-1.5 shrink-0">
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-900/[0.05] dark:hover:bg-white/[0.08] transition-colors"
              aria-label="GitHub repository"
            >
              <GithubIcon size={17} />
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="w-9 h-9 rounded-full flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-900/[0.05] dark:hover:bg-white/[0.08] active:scale-[0.96] transition-all cursor-pointer"
            >
              {isDark ? <Sun size={18} weight="Outline" /> : <Moon size={18} weight="Outline" />}
            </button>

            <a
              href={apkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 bg-blue-600 hover:bg-blue-500 text-white font-bold px-4 py-2 rounded-full text-xs whitespace-nowrap shrink-0 flex items-center gap-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_4px_14px_rgba(37,99,235,0.35)] active:scale-[0.97] transition-all"
            >
              <Download size={15} weight="Filled" />
              <span>Download APK</span>
            </a>
          </div>

          {/* Mobile & Tablet Controls (44x44px min tap targets) */}
          <div className="flex lg:hidden items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="w-11 h-11 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 active:scale-[0.95] transition-transform cursor-pointer"
            >
              {isDark ? <Sun size={19} weight="Outline" /> : <Moon size={19} weight="Outline" />}
            </button>

            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
              className="w-11 h-11 rounded-full flex items-center justify-center text-slate-800 dark:text-slate-200 active:scale-[0.95] transition-transform cursor-pointer"
            >
              {isMenuOpen ? <X size={20} weight="Outline" /> : <Menu size={20} weight="Outline" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Glass Drawer */}
      {isMenuOpen && (
        <div className="lg:hidden max-w-5xl mx-auto mt-2.5 pointer-events-auto bg-white/95 dark:bg-[#080c14]/95 backdrop-blur-2xl border border-slate-900/10 dark:border-white/12 shadow-2xl rounded-3xl p-4 flex flex-col gap-1 text-sm font-semibold">
          {isHomePage ? (
            <>
              <a
                href="#calculator"
                onClick={() => setIsMenuOpen(false)}
                className="px-3.5 py-3 rounded-2xl hover:bg-slate-900/[0.05] dark:hover:bg-white/[0.08] transition-colors"
              >
                Calculator
              </a>
              <a
                href="#features"
                onClick={() => setIsMenuOpen(false)}
                className="px-3.5 py-3 rounded-2xl hover:bg-slate-900/[0.05] dark:hover:bg-white/[0.08] transition-colors"
              >
                Features
              </a>
              <a
                href="#memes"
                onClick={() => setIsMenuOpen(false)}
                className="px-3.5 py-3 rounded-2xl hover:bg-slate-900/[0.05] dark:hover:bg-white/[0.08] transition-colors"
              >
                Reality Check
              </a>
              <a
                href="#faq"
                onClick={() => setIsMenuOpen(false)}
                className="px-3.5 py-3 rounded-2xl hover:bg-slate-900/[0.05] dark:hover:bg-white/[0.08] transition-colors"
              >
                FAQ
              </a>
            </>
          ) : (
            <Link
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className="px-3.5 py-3 rounded-2xl hover:bg-slate-900/[0.05] dark:hover:bg-white/[0.08] transition-colors"
            >
              Home
            </Link>
          )}

          <Link
            to="/support"
            onClick={() => setIsMenuOpen(false)}
            className="px-3.5 py-3 rounded-2xl hover:bg-slate-900/[0.05] dark:hover:bg-white/[0.08] transition-colors"
          >
            Support &amp; Setup
          </Link>

          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMenuOpen(false)}
            className="px-3.5 py-3 rounded-2xl flex items-center gap-2 text-slate-600 dark:text-slate-300 hover:bg-slate-900/[0.05] dark:hover:bg-white/[0.08] transition-colors"
          >
            <GithubIcon size={16} />
            <span>GitHub (BunkCalc_App)</span>
          </a>

          <a
            href={apkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 w-full bg-blue-600 hover:bg-blue-500 text-white py-3.5 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25 active:scale-[0.98] transition-all"
          >
            <Download size={16} weight="Filled" />
            <span>Download APK v{version}</span>
          </a>
        </div>
      )}
    </header>
  );
}
