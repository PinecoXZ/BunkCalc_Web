import { Link } from 'react-router-dom';
import { GithubIcon } from './GithubIcon';
import { ArrowUp, Download } from 'reicon-react';
import { GITHUB_REPO_URL } from '../constants';
import { useLatestRelease } from '../lib/useLatestRelease';

export default function Footer() {
  const { version, apkUrl, releaseUrl } = useLatestRelease();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-900/[0.08] dark:border-white/[0.08] bg-white/60 dark:bg-[#080c14] text-slate-600 dark:text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Brand Column */}
          <div className="col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <img
                src="/icon-192.png"
                alt="BunkCalc App Logo"
                className="w-8 h-8 rounded-xl object-contain bg-white p-0.5 ring-1 ring-slate-900/10 dark:ring-white/20"
              />
              <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
                BunkCalc
              </span>
              <span className="text-[10px] font-mono tabular-nums font-bold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                v{version}
              </span>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm">
              Built for 8:00 AM decisions: mathematically exact bunk budgets, 2-hour lab tracking, native widgets, and zero cloud tracking.
            </p>

            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold py-1.5 px-3 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>100% Offline • Zero Telemetry</span>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-[11px] font-mono font-bold uppercase tracking-widest text-slate-900 dark:text-white mb-4">
              Product
            </h4>
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <Link to="/#calculator" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Panic Calculator
                </Link>
              </li>
              <li>
                <Link to="/#features" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  v2.3.0 Capabilities
                </Link>
              </li>
              <li>
                <Link to="/#memes" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Reality Check
                </Link>
              </li>
              <li>
                <Link to="/#faq" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Student FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-[11px] font-mono font-bold uppercase tracking-widest text-slate-900 dark:text-white mb-4">
              Resources
            </h4>
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <Link to="/support#setup" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Installation Guide
                </Link>
              </li>
              <li>
                <Link to="/support#faq" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Troubleshooting FAQ
                </Link>
              </li>
              <li>
                <a
                  href={apkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-500 text-blue-600 dark:text-blue-400 font-semibold transition-colors inline-flex items-center gap-1.5"
                >
                  <Download size={14} weight="Filled" />
                  <span>Download APK</span>
                </a>
              </li>
              <li>
                <a
                  href={releaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Latest Release
                </a>
              </li>
            </ul>
          </div>

          {/* Legal & Source */}
          <div>
            <h4 className="text-[11px] font-mono font-bold uppercase tracking-widest text-slate-900 dark:text-white mb-4">
              Trust &amp; Legal
            </h4>
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <a
                  href={GITHUB_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors inline-flex items-center gap-1.5"
                >
                  <GithubIcon size={14} />
                  <span>GitHub (BunkCalc_App)</span>
                </a>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-900/[0.06] dark:border-white/[0.06] py-6 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500 dark:text-slate-400">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
            <span>&copy; {new Date().getFullYear()} BunkCalc. Built by</span>
            <a
              href="https://github.com/PinecoXZ"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-900 dark:text-slate-200 font-bold hover:text-blue-500 transition-colors"
            >
              PinecoXZ
            </a>
            <span>• 100% Free &amp; Offline.</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white glass-pill px-3.5 py-1.5 rounded-full active:scale-[0.97] transition-all cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp size={13} weight="Outline" />
          </button>
        </div>
      </div>
    </footer>
  );
}
