import { Link } from 'react-router-dom';
import { GithubIcon } from './GithubIcon';
import { ArrowUp, Download } from 'reicon-react';
import { APP_VERSION } from '../constants';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t-2 border-slate-900 dark:border-slate-800 bg-amber-50 dark:bg-slate-950 text-slate-700 dark:text-slate-400 transition-colors">
      
      {/* Main Directory */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-10">
          
          {/* Brand Column (spans 2 on desktop) */}
          <div className="col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <img 
                src="/icon-192.png" 
                alt="BunkCalc App Logo" 
                className="w-8 h-8 rounded-lg object-contain drop-shadow-sm" 
              />
              <span className="text-xl font-black tracking-tight text-slate-900 dark:text-white uppercase font-mono">
                BunkCalc
              </span>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-400 text-slate-950">
                v{APP_VERSION}
              </span>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm font-medium">
              Coded at 3:00 AM fueled by caffeine, hostel Maggi, and the paralyzing fear of getting debarred from final exams.
            </p>

            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold py-1 px-2.5 rounded-lg bg-emerald-400/20 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span>100% Offline • Works in physics basement lab</span>
            </div>
          </div>

          {/* Column 1: Survival Arsenal */}
          <div>
            <h4 className="text-xs font-mono font-black uppercase tracking-wider text-slate-900 dark:text-white mb-4">
              Survival Arsenal
            </h4>
            <ul className="space-y-2.5 text-sm font-semibold">
              <li>
                <Link to="/#calculator" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">
                  🧮 Panic Calculator
                </Link>
              </li>
              <li>
                <Link to="/#memes" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">
                  🗿 Drake Attendance Meme
                </Link>
              </li>
              <li>
                <Link to="/#features" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">
                  🛌 Bedside Decision Engine
                </Link>
              </li>
              <li>
                <Link to="/#features" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">
                  🔒 Anti-Roommate Vault
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Emergency Links */}
          <div>
            <h4 className="text-xs font-mono font-black uppercase tracking-wider text-slate-900 dark:text-white mb-4">
              Emergency Links
            </h4>
            <ul className="space-y-2.5 text-sm font-semibold">
              <li>
                <Link to="/support#setup" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">
                  Installation Guide
                </Link>
              </li>
              <li>
                <Link to="/support#faq" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">
                  Student FAQ
                </Link>
              </li>
              <li>
                <a href="/bunkcalc.apk" download="BunkCalc.apk" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors flex items-center gap-1 text-amber-600 dark:text-amber-400 font-bold">
                  <Download size={14} />
                  <span>Download APK</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: The Bureaucracy */}
          <div>
            <h4 className="text-xs font-mono font-black uppercase tracking-wider text-slate-900 dark:text-white mb-4">
              The Bureaucracy
            </h4>
            <ul className="space-y-2.5 text-sm font-semibold">
              <li>
                <a 
                  href="https://github.com/PinecoXZ" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors flex items-center gap-1.5"
                >
                  <GithubIcon size={14} />
                  <span>GitHub (@PinecoXZ)</span>
                </a>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">
                  Privacy (We Don&apos;t Snitch)
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">
                  Terms of Survival
                </Link>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-200 dark:border-slate-800 py-6 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500 dark:text-slate-400">
          
          <div className="flex items-center gap-1.5">
            <span>© {new Date().getFullYear()} BunkCalc. Made with pure anxiety by</span>
            <a href="https://github.com/PinecoXZ" target="_blank" rel="noopener noreferrer" className="text-slate-900 dark:text-slate-100 font-black hover:text-amber-500 transition-colors underline">
              PinecoXZ
            </a>
            <span>• 100% Free &amp; Offline.</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 font-black text-slate-800 dark:text-slate-200 hover:bg-amber-400 hover:text-slate-950 transition-colors px-3 py-1.5 rounded-lg border-2 border-slate-900 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm"
          >
            <span>Back to Safety ↑</span>
            <ArrowUp size={13} />
          </button>

        </div>
      </div>

    </footer>
  );
}
