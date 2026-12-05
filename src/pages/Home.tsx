import { useState, useMemo } from 'react';
import { evaluateAttendance } from '../lib/attendanceMath';
import { useLatestRelease } from '../lib/useLatestRelease';
import {
  ArrowDown,
  Calculator,
  Calendar,
  CheckCircle,
  ChevronDown,
  Clock,
  DocumentUpload,
  Download,
  FileText,
  Flame,
  LockKeyhole,
  Moon,
  Qr,
  Restart,
  ShieldCheck,
  Sparkles,
  Star,
  Widget,
} from 'reicon-react';

export default function Home() {
  const { version, apkUrl, releaseUrl, sizeLabel } = useLatestRelease();
  // --- HERO SIMULATOR STATE ---
  const [heroAttended, setHeroAttended] = useState(21);
  const [heroTotal, setHeroTotal] = useState(26);
  const [heroTab, setHeroTab] = useState<'simulator' | 'widget'>('simulator');
  const heroTarget = 75;

  const heroStats = useMemo(() => {
    const evalResult = evaluateAttendance(heroAttended, heroTotal, heroTarget);
    if (evalResult.isSafe) {
      const safeBunks = evalResult.bunks;
      return {
        pct: evalResult.pct,
        isSafe: true,
        bunks: safeBunks,
        needed: 0,
        tierLabel: safeBunks > 1 ? 'SAFE BUFFER' : 'RAZOR MARGIN',
        badgeStyle:
          safeBunks > 1
            ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
            : 'bg-amber-500/15 text-amber-300 border-amber-500/30',
        verdict:
          safeBunks > 1
            ? `You have ${safeBunks} bunks banked. Turn off your 8:00 AM alarm with clean math on your side.`
            : safeBunks === 1
              ? `Exactly 1 safe skip remaining. Save it for an emergency morning—skip thoughtfully.`
              : `0 bunks left. Sitting right on the ${heroTarget}% line—one absence drops you below threshold.`,
      };
    }

    return {
      pct: evalResult.pct,
      isSafe: false,
      bunks: 0,
      needed: evalResult.needed,
      tierLabel: 'RECOVERY MODE',
      badgeStyle: 'bg-rose-500/20 text-rose-300 border-rose-500/35',
      verdict: `Attend the next ${evalResult.needed} consecutive lectures to recover back to ${heroTarget}%. No guesswork.`,
    };
  }, [heroAttended, heroTotal, heroTarget]);

  // --- PANIC CALCULATOR STATE ---
  const [calcSubject, setCalcSubject] = useState('8:00 AM Digital Electronics');
  const [calcTarget, setCalcTarget] = useState(75);
  const [calcTotal, setCalcTotal] = useState(30);
  const [calcAttended, setCalcAttended] = useState(24);

  const calcResult = useMemo(() => {
    const total = Math.max(1, calcTotal);
    const attended = Math.min(total, Math.max(0, calcAttended));
    const evalResult = evaluateAttendance(attended, total, calcTarget);
    const nextClassIfPresent = (((attended + 1) / (total + 1)) * 100).toFixed(1);
    const nextClassIfAbsent = ((attended / (total + 1)) * 100).toFixed(1);

    if (evalResult.isSafe) {
      const safe = evalResult.bunks;
      return {
        pct: evalResult.pct,
        pctNum: evalResult.pctValue,
        isSafe: true,
        margin: safe,
        statusTitle: safe > 1 ? 'Safe Margin' : 'Thin Ice',
        statusColor:
          safe > 1
            ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/25'
            : 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/25',
        accentStroke: safe > 1 ? '#10b981' : '#f59e0b',
        message:
          safe > 0
            ? `You can safely miss ${safe} ${safe === 1 ? 'lecture' : 'lectures'} and still hold ${calcTarget}%.`
            : `Sitting at exactly ${calcTarget}%. Attend the next session to rebuild a buffer.`,
        nextClassIfPresent,
        nextClassIfAbsent,
      };
    }

    return {
      pct: evalResult.pct,
      pctNum: evalResult.pctValue,
      isSafe: false,
      margin: evalResult.needed,
      statusTitle: 'Below Target',
      statusColor: 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/25',
      accentStroke: '#f43f5e',
      message: `Short by ${(calcTarget - evalResult.pctValue).toFixed(1)}%. Attend the next ${evalResult.needed} ${evalResult.needed === 1 ? 'class' : 'classes'} in a row to recover.`,
      nextClassIfPresent,
      nextClassIfAbsent,
    };
  }, [calcTotal, calcAttended, calcTarget]);

  // --- FAQ ACCORDION ---
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Does BunkCalc ever touch my college ERP password?',
      a: 'Never. BunkCalc is strictly offline-first and stores zero university credentials. Scan your timetable PDF/photo once or receive a classmate’s Section QR code, and everything runs locally on your phone.',
    },
    {
      q: 'How does 2-hour Lab Block tracking work?',
      a: 'Consecutive same-day lab slots automatically merge into a single 2-hour block card (such as 14:00 – 16:00). One tap marks the entire lab session while accurately weighing it as 2 sessions in your attendance percentage.',
    },
    {
      q: 'How can friends copy my timetable without typing anything?',
      a: 'Tap Share Section QR in Settings to generate an offline QR code, deep link, or .bunkcalc file. Classmates scan it with the built-in camera QR scanner in seconds with zero internet.',
    },
    {
      q: 'What if the professor cancels a lecture last minute?',
      a: 'Mark the slot as Cancelled. BunkCalc removes it from your active denominator so your percentage stays fair without inflating fake bunks.',
    },
    {
      q: 'Can nosy roommates mess up my attendance?',
      a: 'Enable Biometric & PIN Vault in Security Settings. BunkCalc locks behind Android’s native hardware BiometricPrompt and salted PBKDF2-SHA256 PIN hashing.',
    },
    {
      q: 'Why install the direct APK instead of waiting on Play Store?',
      a: 'Direct APK gives you instant access to v2.3.0 with native Home Screen Widgets, zero ads, zero telemetry SDKs, and optional built-in GitHub release update checks.',
    },
  ];

  // Gauge arc calculations (180-deg ring / circle stroke)
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const clampedPct = Math.min(100, Math.max(0, calcResult.pctNum));
  const strokeDashoffset = circumference - (clampedPct / 100) * circumference;

  return (
    <div className="pt-20 relative overflow-hidden">
      {/* Ambient Mesh Spotlight Layers */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute -top-40 -left-32 w-[34rem] h-[34rem] rounded-full bg-blue-500/[0.09] dark:bg-blue-500/[0.14] blur-[110px]" />
        <div className="absolute top-32 -right-32 w-[30rem] h-[30rem] rounded-full bg-cyan-500/[0.08] dark:bg-emerald-500/[0.10] blur-[110px]" />
      </div>

      {/* 1. HERO SECTION */}
      <section className="relative z-10 pt-10 pb-20 md:pt-16 md:pb-28 px-4 sm:px-6 border-b border-slate-900/[0.06] dark:border-white/[0.06]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-pill text-xs font-semibold mb-7">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-slate-700 dark:text-slate-200 tracking-wide">
                75% Survival Engine
              </span>
              <span className="text-slate-400">•</span>
              <span className="font-mono tabular-nums text-blue-600 dark:text-blue-400 font-bold">
                v{version}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-[-0.03em] text-slate-900 dark:text-white leading-[1.06] mb-6">
              Know if you can sleep in,{' '}
              <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 dark:from-blue-400 dark:via-cyan-300 dark:to-emerald-400 bg-clip-text text-transparent">
                mathematically.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-8">
              Real-time bunk budgets, 1-tap 2-hour lab tracking, AI/PDF timetable &amp; holiday scanning, offline Section QR sharing, and native Android widgets—without a single byte leaving your phone.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-3.5 justify-center lg:justify-start mb-10">
              <a
                href={apkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white px-7 py-4 rounded-2xl font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_12px_28px_-6px_rgba(37,99,235,0.45)] active:scale-[0.98] transition-all"
              >
                <Download size={19} weight="Filled" />
                <span>Download Android APK</span>
              </a>

              <a
                href="#calculator"
                className="w-full sm:w-auto glass-pill hover:bg-white dark:hover:bg-white/[0.1] text-slate-800 dark:text-slate-100 px-6 py-4 rounded-2xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
              >
                <Calculator size={18} weight="Outline" />
                <span>Try Panic Meter</span>
                <ArrowDown size={15} weight="Outline" className="text-slate-400" />
              </a>
            </div>

            {/* Trust Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-xl mx-auto lg:mx-0">
              <div className="glass-panel rounded-2xl px-3.5 py-2.5 flex items-center justify-center lg:justify-start gap-2.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
                <ShieldCheck size={16} weight="Filled" className="text-emerald-500 shrink-0" />
                <span>Zero Server Tracking</span>
              </div>
              <div className="glass-panel rounded-2xl px-3.5 py-2.5 flex items-center justify-center lg:justify-start gap-2.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
                <Qr size={16} weight="Outline" className="text-blue-500 shrink-0" />
                <span>Offline Section QR</span>
              </div>
              <div className="glass-panel rounded-2xl px-3.5 py-2.5 flex items-center justify-center lg:justify-start gap-2.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
                <Clock size={16} weight="Outline" className="text-cyan-500 shrink-0" />
                <span>2h Lab Auto-Merge</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Obsidian Device Showcase */}
          <div className="lg:col-span-5 flex justify-center relative">
            {/* Dynamic Aura Behind Phone */}
            <div
              className={`absolute inset-4 rounded-full blur-3xl opacity-40 transition-colors duration-500 pointer-events-none ${
                heroStats.isSafe ? 'bg-blue-500/40' : 'bg-rose-500/40'
              }`}
            />

            <div className="relative w-full max-w-[360px] rounded-[2.6rem] p-3 bg-gradient-to-b from-slate-800 via-slate-900 to-slate-950 border border-white/15 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.2)]">
              {/* Top Speaker Notch */}
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-4 bg-black rounded-b-xl z-20 flex items-center justify-center">
                <div className="w-8 h-1 rounded-full bg-slate-800" />
              </div>

              <div className="w-full bg-[#080c14] rounded-[2rem] p-4 pt-8 text-white overflow-hidden border border-white/[0.06]">
                {/* App Top Bar inside Phone */}
                <div className="flex items-center justify-between mb-4 px-1">
                  <div className="flex items-center gap-2">
                    <img
                      src="/icon-192.png"
                      alt="BunkCalc"
                      className="w-7 h-7 rounded-lg object-contain bg-white p-0.5 ring-1 ring-white/20"
                    />
                    <div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-400 block leading-none">
                        BunkCalc
                      </span>
                      <span className="text-xs font-bold text-slate-200 leading-tight">
                        Morning Check
                      </span>
                    </div>
                  </div>
                  <span
                    className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${heroStats.badgeStyle}`}
                  >
                    {heroStats.tierLabel}
                  </span>
                </div>

                {/* Kinetic Mode Switcher (Simulator vs Android Widget) */}
                <div className="grid grid-cols-2 gap-1 p-1 rounded-full bg-white/[0.05] border border-white/[0.08] mb-4">
                  <button
                    type="button"
                    onClick={() => setHeroTab('simulator')}
                    className={`py-1.5 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                      heroTab === 'simulator'
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Live Simulator
                  </button>
                  <button
                    type="button"
                    onClick={() => setHeroTab('widget')}
                    className={`py-1.5 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                      heroTab === 'widget'
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Home Widget
                  </button>
                </div>

                {heroTab === 'simulator' ? (
                  <>
                    {/* Simulated Subject Card */}
                    <div className="rounded-2xl p-4 bg-[#0d1424] border border-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] mb-3.5">
                      <div className="flex justify-between items-start gap-2 mb-2.5">
                        <div>
                          <div className="flex items-center gap-1.5 mb-1">
                            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                              CS302 • 14:00–16:00
                            </span>
                            <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/25">
                              LAB 2H
                            </span>
                          </div>
                          <h3 className="font-bold text-sm text-white">
                            Operating Systems Lab
                          </h3>
                        </div>
                        <span
                          className={`text-xs font-bold px-2.5 py-1 rounded-xl font-mono tabular-nums border ${
                            heroStats.isSafe
                              ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                              : 'bg-rose-500/15 text-rose-300 border-rose-500/30'
                          }`}
                        >
                          {heroStats.pct}%
                        </span>
                      </div>

                      <div className="flex justify-between text-[11px] text-slate-400 mb-2 font-mono tabular-nums">
                        <span>
                          Attended <strong className="text-white">{heroAttended}</strong> / {heroTotal}
                        </span>
                        <span>Target {heroTarget}%</span>
                      </div>

                      <div className="w-full h-2 bg-white/[0.06] rounded-full overflow-hidden mb-3">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            heroStats.isSafe ? 'bg-emerald-400' : 'bg-rose-500'
                          }`}
                          style={{
                            width: `${Math.min(100, Math.max(0, Number(heroStats.pct)))}%`,
                          }}
                        />
                      </div>

                      <div className="p-3 rounded-xl text-xs leading-relaxed bg-white/[0.03] border border-white/[0.06] text-slate-300">
                        {heroStats.verdict}
                      </div>
                    </div>

                    {/* Interactive Decisions */}
                    <div className="space-y-2">
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setHeroAttended((prev) => prev + 1);
                            setHeroTotal((prev) => prev + 1);
                          }}
                          className="bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 active:scale-[0.97] transition-all cursor-pointer"
                        >
                          <CheckCircle size={15} weight="Filled" />
                          <span>Attend Class</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setHeroTotal((prev) => prev + 1)}
                          className="bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 active:scale-[0.97] transition-all cursor-pointer"
                        >
                          <Moon size={15} weight="Outline" />
                          <span>Skip Lecture</span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setHeroAttended(21);
                          setHeroTotal(26);
                        }}
                        className="w-full inline-flex items-center justify-center gap-1.5 text-[11px] text-slate-400 hover:text-white py-1.5 font-mono transition-colors cursor-pointer"
                      >
                        <Restart size={12} weight="Outline" />
                        <span>Reset numbers</span>
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="space-y-3 py-1">
                    {/* Native Android Widget Preview 1: Summary Widget */}
                    <div className="rounded-2xl p-4 bg-gradient-to-br from-[#0f172a] to-[#0b1220] border border-white/10 shadow-inner">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                          Overall Standing
                        </span>
                        <span className="text-[10px] font-mono font-bold text-blue-400">
                          4×2 WIDGET
                        </span>
                      </div>
                      <div className="flex items-end justify-between">
                        <div>
                          <div className="text-3xl font-black font-mono tabular-nums text-white">
                            {heroStats.pct}%
                          </div>
                          <div className="text-[11px] text-slate-400 font-medium mt-0.5">
                            {heroStats.isSafe
                              ? `${heroStats.bunks} safe skips available`
                              : `Attend ${heroStats.needed} next classes`}
                          </div>
                        </div>
                        <span
                          className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full border ${
                            heroStats.isSafe
                              ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                              : 'bg-rose-500/15 text-rose-300 border-rose-500/30'
                          }`}
                        >
                          {heroStats.isSafe ? 'ON TRACK' : 'AT RISK'}
                        </span>
                      </div>
                    </div>

                    {/* Native Android Widget Preview 2: Next Class Widget */}
                    <div className="rounded-2xl p-4 bg-[#0d1424] border border-white/10">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-blue-400">
                          Up Next • Today
                        </span>
                        <span className="text-[10px] font-mono tabular-nums text-slate-400">
                          14:00 – 16:00
                        </span>
                      </div>
                      <p className="text-sm font-bold text-white mb-0.5">
                        Operating Systems Lab
                      </p>
                      <p className="text-[11px] text-slate-400">
                        Lab Block B • Counts as 2h block
                      </p>
                    </div>

                    <p className="text-center text-[11px] text-slate-400 pt-1">
                      Synced directly to Android home screen in real time.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE PANIC CALCULATOR */}
      <section
        id="calculator"
        className="relative z-10 py-20 md:py-28 px-4 sm:px-6 border-b border-slate-900/[0.06] dark:border-white/[0.06]"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full glass-pill text-blue-600 dark:text-blue-400 text-[11px] font-mono font-bold uppercase tracking-widest mb-4">
              <Flame size={14} weight="Filled" />
              <span>Interactive Simulator</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
              The &ldquo;Can I Bunk Today?&rdquo; Meter
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-3 max-w-xl mx-auto">
              Dial in your real numbers. Know instantly whether sleeping in is safe or whether you need a streak.
            </p>
          </div>

          <div className="glass-panel rounded-[2rem] p-6 sm:p-9">
            <div className="grid md:grid-cols-12 gap-8 items-center">
              {/* Inputs (7 cols) */}
              <div className="md:col-span-7 space-y-6">
                <div>
                  <label
                    htmlFor="calc-subject-input"
                    className="block text-[11px] font-mono font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-2"
                  >
                    Course Name
                  </label>
                  <input
                    id="calc-subject-input"
                    type="text"
                    value={calcSubject}
                    onChange={(e) => setCalcSubject(e.target.value)}
                    className="w-full glass-well rounded-2xl px-4 py-3 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                    placeholder="e.g. 8:00 AM Digital Electronics"
                  />
                </div>

                {/* Kinetic Pill Threshold Selector */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                      Required Attendance
                    </span>
                    <span className="font-mono tabular-nums text-xs font-bold text-blue-600 dark:text-blue-400">
                      {calcTarget}% Cutoff
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 p-1.5 glass-well rounded-2xl">
                    {[75, 80, 85].map((targetVal) => (
                      <button
                        key={targetVal}
                        type="button"
                        onClick={() => setCalcTarget(targetVal)}
                        className={`py-2 rounded-xl text-xs font-bold transition-all active:scale-[0.98] cursor-pointer ${
                          calcTarget === targetVal
                            ? 'bg-blue-600 text-white shadow-sm'
                            : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        {targetVal}% Rule
                      </button>
                    ))}
                  </div>
                </div>

                {/* Total Held Slider */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label
                      htmlFor="calc-total-range"
                      className="text-[11px] font-mono font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400"
                    >
                      Total Classes Held
                    </label>
                    <span className="font-mono tabular-nums text-sm font-bold text-slate-900 dark:text-white">
                      {calcTotal}
                    </span>
                  </div>
                  <input
                    id="calc-total-range"
                    type="range"
                    min="5"
                    max="80"
                    value={calcTotal}
                    onChange={(e) => {
                      const newTotal = Number(e.target.value);
                      setCalcTotal(newTotal);
                      if (calcAttended > newTotal) setCalcAttended(newTotal);
                    }}
                    className="w-full kinetic-slider bg-slate-200 dark:bg-slate-800"
                  />
                </div>

                {/* Attended Slider */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label
                      htmlFor="calc-attended-range"
                      className="text-[11px] font-mono font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400"
                    >
                      Classes Attended
                    </label>
                    <span className="font-mono tabular-nums text-sm font-bold text-slate-900 dark:text-white">
                      {calcAttended}
                    </span>
                  </div>
                  <input
                    id="calc-attended-range"
                    type="range"
                    min="0"
                    max={calcTotal}
                    value={calcAttended}
                    onChange={(e) => setCalcAttended(Number(e.target.value))}
                    className="w-full kinetic-slider bg-slate-200 dark:bg-slate-800"
                  />
                </div>
              </div>

              {/* Output Readout (5 cols) */}
              <div className="md:col-span-5 glass-well rounded-3xl p-6 flex flex-col justify-between h-full space-y-5">
                <div>
                  <div className="flex justify-between items-center gap-2 mb-5">
                    <span className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400 truncate max-w-[160px]">
                      {calcSubject || 'Subject'}
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${calcResult.statusColor}`}
                    >
                      {calcResult.statusTitle}
                    </span>
                  </div>

                  {/* Ring + Percentage */}
                  <div className="flex items-center gap-5 mb-5">
                    <div className="relative w-24 h-24 shrink-0">
                      <svg className="w-24 h-24 -rotate-90" viewBox="0 0 96 96" aria-hidden="true">
                        <circle
                          cx="48"
                          cy="48"
                          r={radius}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="7"
                          className="text-slate-200 dark:text-white/[0.08]"
                        />
                        <circle
                          cx="48"
                          cy="48"
                          r={radius}
                          fill="none"
                          stroke={calcResult.accentStroke}
                          strokeWidth="7"
                          strokeLinecap="round"
                          strokeDasharray={circumference}
                          strokeDashoffset={strokeDashoffset}
                          className="transition-all duration-300"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-lg font-black font-mono tabular-nums text-slate-900 dark:text-white">
                          {calcResult.pct}%
                        </span>
                      </div>
                    </div>

                    <div>
                      <div className="text-3xl font-black font-mono tabular-nums text-slate-900 dark:text-white leading-none mb-1.5">
                        {calcResult.isSafe ? `+${calcResult.margin}` : `-${calcResult.margin}`}
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                        {calcResult.isSafe
                          ? 'Safe skips left'
                          : 'Classes needed to recover'}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm font-medium text-slate-700 dark:text-slate-200 leading-relaxed p-3.5 rounded-2xl bg-white/80 dark:bg-white/[0.04] border border-slate-900/[0.06] dark:border-white/[0.06]">
                    {calcResult.message}
                  </p>
                </div>

                {/* Tomorrow Consequence */}
                <div className="pt-4 border-t border-slate-900/[0.06] dark:border-white/[0.06]">
                  <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500 mb-2.5">
                    Next Class Impact
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 font-mono tabular-nums">
                    <div className="rounded-2xl p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                      <div className="text-[10px] opacity-80 mb-0.5">If you attend</div>
                      <strong className="text-sm">{calcResult.nextClassIfPresent}%</strong>
                    </div>
                    <div className="rounded-2xl p-3 bg-rose-500/10 border border-rose-500/20 text-rose-700 dark:text-rose-300">
                      <div className="text-[10px] opacity-80 mb-0.5">If you skip</div>
                      <strong className="text-sm">{calcResult.nextClassIfAbsent}%</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ASYMMETRIC BENTO SHOWCASE */}
      <section
        id="features"
        className="relative z-10 py-20 md:py-28 px-4 sm:px-6 border-b border-slate-900/[0.06] dark:border-white/[0.06]"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full glass-pill text-cyan-600 dark:text-cyan-400 text-[11px] font-mono font-bold uppercase tracking-widest mb-4">
              <Sparkles size={14} weight="Filled" />
              <span>Engineered For Campus</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
              Everything ERP Portals Wish They Had.
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-xl mx-auto mt-3">
              Zero login captchas, zero waiting—built around how college timetables actually work.
            </p>
          </div>

          {/* Asymmetric Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-5">
            {/* Hero Bento 1: Section Share QR */}
            <div className="md:col-span-6 lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="w-11 h-11 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 flex items-center justify-center mb-4">
                    <Qr size={22} weight="Outline" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                    Section Share QR &amp; .bunkcalc Files
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-md">
                    One student scans the timetable; the entire section imports every subject, faculty name, and lab block in 2 seconds via offline camera QR or shared links.
                  </p>
                </div>
              </div>

              <div className="glass-well rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white dark:bg-white/10 p-1.5 flex items-center justify-center text-slate-900 dark:text-white border border-slate-900/10 dark:border-white/10">
                    <Qr size={22} weight="Filled" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">
                      Section CSE-2 Bundle
                    </p>
                    <p className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
                      6 Subjects • 2 Labs • Offline Payload
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-mono font-bold px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25">
                  CAMERA READY
                </span>
              </div>
            </div>

            {/* Hero Bento 2: Native Android Home Screen Widgets */}
            <div className="md:col-span-6 lg:col-span-5 glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div>
                <div className="w-11 h-11 rounded-2xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20 flex items-center justify-center mb-4">
                  <Widget size={22} weight="Filled" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                  Native Android Home Widgets
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Check your next classroom and overall standing straight from your launcher without opening the app.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="glass-well rounded-2xl p-3.5">
                  <span className="text-[9px] font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 block mb-1">
                    NEXT CLASS
                  </span>
                  <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                    Algorithms
                  </p>
                  <p className="text-[10px] font-mono tabular-nums text-slate-500 dark:text-slate-400 mt-0.5">
                    09:00 • C-204
                  </p>
                </div>
                <div className="glass-well rounded-2xl p-3.5">
                  <span className="text-[9px] font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block mb-1">
                    OVERALL
                  </span>
                  <p className="text-lg font-black font-mono tabular-nums text-slate-900 dark:text-white leading-tight">
                    82.4%
                  </p>
                  <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                    +4 safe skips
                  </p>
                </div>
              </div>
            </div>

            {/* Mid Row 3 Cards */}
            <div className="md:col-span-2 lg:col-span-4 glass-panel rounded-3xl p-6 flex flex-col justify-between gap-4">
              <div>
                <div className="w-10 h-10 rounded-2xl bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20 flex items-center justify-center mb-4">
                  <DocumentUpload size={20} weight="Filled" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1.5">
                  AI &amp; PDF Timetable + Holiday Scan
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Upload a timetable image or semester academic calendar PDF to auto-populate classes, breaks, and semester end dates.
                </p>
              </div>
            </div>

            <div className="md:col-span-2 lg:col-span-4 glass-panel rounded-3xl p-6 flex flex-col justify-between gap-4">
              <div>
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 flex items-center justify-center mb-4">
                  <Clock size={20} weight="Outline" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1.5">
                  2-Hour Lab Block Consolidation
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Consecutive lab periods merge into a single 2-hour block—one tap marks attendance while weighing 2 session credits cleanly.
                </p>
              </div>
            </div>

            <div className="md:col-span-2 lg:col-span-4 glass-panel rounded-3xl p-6 flex flex-col justify-between gap-4">
              <div>
                <div className="w-10 h-10 rounded-2xl bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 flex items-center justify-center mb-4">
                  <LockKeyhole size={20} weight="Filled" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1.5">
                  Biometric &amp; PIN Vault
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Protect attendance logs from roommates with Android hardware fingerprint unlock and salted PBKDF2-SHA256 PIN verification.
                </p>
              </div>
            </div>

            {/* Bottom Wide Pair */}
            <div className="md:col-span-3 lg:col-span-6 glass-panel rounded-3xl p-6 sm:p-7 flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 flex items-center justify-center shrink-0">
                <Calendar size={22} weight="Outline" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1.5">
                  Holiday Freeze &amp; Recovery Streaks
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Exclude college fests, mid-sems, and campus holidays so streaks stay intact, while seeing the exact recovery roadmap for low-attendance courses.
                </p>
              </div>
            </div>

            <div className="md:col-span-3 lg:col-span-6 glass-panel rounded-3xl p-6 sm:p-7 flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20 flex items-center justify-center shrink-0">
                <FileText size={22} weight="Outline" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1.5">
                  Multi-Page PDF Reports &amp; .ics Sync
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Export clean semester summary PDFs, push schedules to Google/Apple Calendar via .ics, or generate Meme Wrapped share cards completely offline.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. REALITY CHECK (DELUSION VS MATH) */}
      <section
        id="memes"
        className="relative z-10 py-20 md:py-24 px-4 sm:px-6 border-b border-slate-900/[0.06] dark:border-white/[0.06]"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-[11px] font-mono font-bold uppercase tracking-widest px-3.5 py-1 rounded-full glass-pill text-slate-600 dark:text-slate-300 mb-4">
              Campus Reality Check
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
              Wishful Thinking vs. Semester Math
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="glass-panel rounded-3xl p-6 sm:p-7 border-rose-500/20">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-lg text-rose-600 dark:text-rose-400">
                  Gut Feeling
                </h3>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">
                  Risky
                </span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                &ldquo;If I attend just one lab this week, my attendance will probably jump from 52% to 75%. Also, the professor probably skipped roll call last Wednesday.&rdquo;
              </p>
              <div className="glass-well rounded-2xl p-3.5 text-xs font-mono text-rose-600 dark:text-rose-400 font-semibold">
                Outcome: Short by 9% right before hall tickets release.
              </div>
            </div>

            <div className="glass-panel rounded-3xl p-6 sm:p-7 border-emerald-500/20">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-lg text-emerald-600 dark:text-emerald-400">
                  BunkCalc Telemetry
                </h3>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                  Verified
                </span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                &ldquo;You stand at 26/40 (65.0%). Attending the next 16 consecutive sessions recovers 75.0%. Your morning lecture starts in 25 minutes—head out now.&rdquo;
              </p>
              <div className="glass-well rounded-2xl p-3.5 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
                Outcome: Clear action plan. Debarment avoided cleanly.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. STUDENT TESTIMONIALS */}
      <section className="relative z-10 py-20 md:py-24 px-4 sm:px-6 border-b border-slate-900/[0.06] dark:border-white/[0.06]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
              Trusted Across Hostels &amp; Lecture Halls
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote:
                  'My attendance hit 42% after fests. BunkCalc showed I needed 11 straight classes—followed it step by step and cleared eligibility with zero panic.',
                author: 'Aarav M.',
                dept: 'Mechanical Engg • 6th Sem',
              },
              {
                quote:
                  'One person scanned our timetable PDF and 45 people in our section imported it via QR in two minutes. Easily the best semester starter.',
                author: 'Sneha R.',
                dept: 'Computer Science • 4th Sem',
              },
              {
                quote:
                  'University ERP asked for two captchas at 7:55 AM and timed out. BunkCalc opened instantly offline and confirmed I still had 3 safe skips.',
                author: 'Rohan K.',
                dept: 'Electronics & Comm • 5th Sem',
              },
            ].map((review, idx) => (
              <div key={idx} className="glass-panel rounded-3xl p-6 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center gap-1 text-amber-400 mb-4">
                    {[...Array(5)].map((_, starIdx) => (
                      <Star key={starIdx} size={15} weight="Filled" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-900/[0.06] dark:border-white/[0.06]">
                  <p className="text-xs font-bold text-slate-900 dark:text-white">
                    {review.author}
                  </p>
                  <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                    {review.dept}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQ ACCORDION */}
      <section
        id="faq"
        className="relative z-10 py-20 md:py-24 px-4 sm:px-6 border-b border-slate-900/[0.06] dark:border-white/[0.06]"
      >
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-2">
              Quick answers about offline math, widgets, privacy, and sideloading.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div key={idx} className="glass-panel rounded-3xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  aria-expanded={openFaq === idx}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left font-bold text-sm sm:text-base text-slate-900 dark:text-white cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    size={18}
                    weight="Outline"
                    className={`shrink-0 text-slate-400 transition-transform duration-200 ${
                      openFaq === idx ? 'rotate-180 text-blue-500' : ''
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-900/[0.06] dark:border-white/[0.06] pt-3.5">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FINAL DOWNLOAD CTA */}
      <section className="relative z-10 py-20 md:py-28 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto rounded-[2.5rem] p-8 sm:p-12 md:p-16 text-center relative overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#0b1324] to-[#080c14] text-white border border-white/12 shadow-[0_30px_80px_-20px_rgba(37,99,235,0.35),inset_0_1px_0_rgba(255,255,255,0.12)]">
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-blue-500/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <img
              src="/icon-512.png"
              alt="BunkCalc App Icon"
              className="w-20 h-20 mx-auto mb-6 rounded-3xl p-2 bg-white/10 border border-white/15 backdrop-blur-md object-contain shadow-xl"
            />

            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.08] border border-white/15 text-xs font-mono tabular-nums font-semibold text-blue-300 mb-6">
              <span>RELEASE v{version}</span>
              <span>•</span>
              <span>ZERO TELEMETRY</span>
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 tracking-tight leading-tight">
              Sleep with clear math.
            </h2>

            <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto mb-8 leading-relaxed">
              Install BunkCalc directly on Android, import your section schedule in seconds, and keep your attendance buffer crystal clear.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
              <a
                href={apkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-2xl font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_12px_30px_rgba(37,99,235,0.45)] active:scale-[0.98] transition-all"
              >
                <Download size={20} weight="Filled" />
                <span>Download BunkCalc APK ({sizeLabel})</span>
              </a>
            </div>

            <p className="text-xs font-mono text-slate-400">
              Android 8.0+ • Universal APK • 100% Free &amp; Offline &bull;{' '}
              <a
                href={releaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-300 hover:text-blue-200 underline underline-offset-4"
              >
                View GitHub Release
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
