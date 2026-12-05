import { Link } from 'react-router-dom';
import { ArrowLeft, Download, ShieldCheck } from 'reicon-react';
import { useLatestRelease } from '../lib/useLatestRelease';

export default function DownloadPage() {
  const { version, apkUrl, releaseUrl, sizeLabel } = useLatestRelease();

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 min-h-[78vh] flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[32rem] h-[24rem] bg-blue-500/12 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-lg w-full glass-panel rounded-[2rem] p-8 sm:p-10 text-center">
        <img
          src="/icon-192.png"
          alt="BunkCalc App Logo"
          className="w-16 h-16 mx-auto mb-5 rounded-2xl p-1.5 bg-white ring-1 ring-slate-900/10 dark:ring-white/20 object-contain shadow-lg"
        />

        <span className="inline-flex items-center gap-2 text-[11px] font-mono tabular-nums font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 mb-4">
          <ShieldCheck size={14} weight="Filled" />
          <span>Release v{version} • {sizeLabel}</span>
        </span>

        <h1 className="text-3xl sm:text-4xl font-black mb-3 tracking-tight text-slate-900 dark:text-white">
          Download BunkCalc APK
        </h1>

        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-7">
          Download the latest keyless Android APK directly from our official GitHub Releases repository.
        </p>

        <div className="flex flex-col gap-3">
          <a
            href={apkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-4 rounded-2xl text-sm flex items-center justify-center gap-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_10px_25px_rgba(37,99,235,0.35)] active:scale-[0.98] transition-all"
          >
            <Download size={18} weight="Filled" />
            <span>Download BunkCalc v{version} ({sizeLabel})</span>
          </a>

          <a
            href={releaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full glass-pill hover:bg-white dark:hover:bg-white/[0.1] text-slate-800 dark:text-slate-100 font-bold px-6 py-3.5 rounded-2xl text-xs active:scale-[0.98] transition-all"
          >
            Open GitHub Releases Page
          </a>
        </div>

        <div className="mt-7 pt-5 border-t border-slate-900/[0.06] dark:border-white/[0.06]">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft size={14} weight="Outline" />
            <span>Back to BunkCalc Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
