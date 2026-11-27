import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Download, Menu, X, Sun, Moon } from 'reicon-react';
import { GithubIcon } from './GithubIcon';
import { APP_VERSION } from '../constants';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return true;
    const savedTheme = localStorage.getItem('bunkcalc-theme');
    return savedTheme ? savedTheme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const location = useLocation();

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('bunkcalc-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('bunkcalc-theme', 'light');
    }
  };

  const isHomePage = location.pathname === '/';

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <img 
            src="/icon-192.png" 
            alt="BunkCalc App Logo" 
            className="w-8 h-8 rounded-lg object-contain drop-shadow-sm group-hover:scale-105 transition-transform" 
          />
          <span className="text-lg font-black tracking-tight text-slate-900 dark:text-white uppercase font-mono">
            BunkCalc
          </span>
          <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-800">
            v{APP_VERSION}
          </span>
        </Link>

        {/* Clean Center Links */}
        <div className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600 dark:text-slate-300">
          {isHomePage ? (
            <>
              <a href="#calculator" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">
                Calculator
              </a>
              <a href="#memes" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">
                Reality Check
              </a>
              <a href="#features" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">
                Features
              </a>
              <a href="#faq" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">
                FAQ
              </a>
            </>
          ) : (
            <Link to="/" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">
              Home
            </Link>
          )}

          <Link to="/support" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">
            Support
          </Link>
        </div>

        {/* Clean Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          <a 
            href="https://github.com/PinecoXZ" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-2 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
            aria-label="GitHub repository"
          >
            <GithubIcon size={18} />
          </a>

          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="p-2 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <a 
            href="/bunkcalc.apk" 
            download="BunkCalc.apk"
            className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-all shadow-sm active:scale-95"
          >
            <Download size={14} strokeWidth={2.2} />
            <span>Download APK</span>
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex md:hidden items-center gap-1">
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="p-2 text-slate-600 dark:text-slate-300"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button 
            className="p-2 text-slate-800 dark:text-slate-200" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div className="md:hidden bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 px-5 py-4 flex flex-col gap-3 text-sm font-semibold shadow-xl">
          {isHomePage && (
            <>
              <a 
                href="#calculator" 
                onClick={() => setIsMenuOpen(false)}
                className="py-1.5 hover:text-amber-500 transition-colors"
              >
                Calculator
              </a>
              <a 
                href="#memes" 
                onClick={() => setIsMenuOpen(false)}
                className="py-1.5 hover:text-amber-500 transition-colors"
              >
                Reality Check
              </a>
              <a 
                href="#features" 
                onClick={() => setIsMenuOpen(false)}
                className="py-1.5 hover:text-amber-500 transition-colors"
              >
                Features
              </a>
              <a 
                href="#faq" 
                onClick={() => setIsMenuOpen(false)}
                className="py-1.5 hover:text-amber-500 transition-colors"
              >
                FAQ
              </a>
            </>
          )}
          
          <Link 
            to="/support" 
            onClick={() => setIsMenuOpen(false)}
            className="py-1.5 hover:text-amber-500 transition-colors"
          >
            Support &amp; Setup
          </Link>

          <a 
            href="https://github.com/PinecoXZ" 
            target="_blank" 
            rel="noopener noreferrer" 
            onClick={() => setIsMenuOpen(false)}
            className="py-1.5 flex items-center gap-2 text-slate-600 dark:text-slate-400"
          >
            <GithubIcon size={16} />
            <span>GitHub (@PinecoXZ)</span>
          </a>

          <a 
            href="/bunkcalc.apk" 
            download="BunkCalc.apk"
            className="w-full bg-amber-400 text-slate-950 py-2.5 rounded-xl font-black text-xs flex items-center justify-center gap-2 shadow-sm mt-1"
          >
            <Download size={15} />
            <span>Download APK v{APP_VERSION}</span>
          </a>
        </div>
      )}
    </nav>
  );
}
