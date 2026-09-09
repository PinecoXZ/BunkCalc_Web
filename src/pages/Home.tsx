import { useState, useMemo } from 'react';
import { APP_VERSION } from '../constants';
import { 
  Download, 
  Calculator, 
  ChevronDown, 
  Flame 
} from 'lucide-react';

export default function Home() {
  // --- HERO SIMULATOR STATE ---
  const [heroAttended, setHeroAttended] = useState(21);
  const [heroTotal, setHeroTotal] = useState(26);
  const heroTarget = 75;

  const heroStats = useMemo(() => {
    const currentPct = heroTotal > 0 ? (heroAttended / heroTotal) * 100 : 0;
    const targetRatio = heroTarget / 100;
    
    if (currentPct >= heroTarget) {
      const safeBunks = Math.floor((heroAttended - targetRatio * heroTotal) / targetRatio);
      return {
        pct: currentPct.toFixed(1),
        isSafe: true,
        bunks: Math.max(0, safeBunks),
        needed: 0,
        memeTier: safeBunks > 1 ? "🗿 GIGACHAD TIER" : "😬 WALKING ON FLOSS",
        memeBadgeColor: safeBunks > 1 ? "bg-emerald-400 text-slate-950" : "bg-amber-400 text-slate-950",
        verdict: safeBunks > 1 
          ? `👑 You have ${safeBunks} bunks in the bank! Turn off your 8 AM alarm and sleep like royalty.`
          : safeBunks === 1
          ? `⚠️ Exactly 1 bunk left! Don't waste it on a lecture where the professor takes surprise roll calls.`
          : `💀 0 bunks left! If you sneeze outside the department, your hall ticket is canceled.`
      };
    } else {
      const needed = Math.ceil((targetRatio * heroTotal - heroAttended) / (1 - targetRatio));
      return {
        pct: currentPct.toFixed(1),
        isSafe: false,
        bunks: 0,
        needed: Math.max(1, needed),
        memeTier: "🚨 MEDICAL CERTIFICATE TIER",
        memeBadgeColor: "bg-rose-500 text-white animate-pulse",
        verdict: `💀 BRO YOU ARE COOKED. You need to attend the next ${needed} classes consecutively. Sit in row 1, nod at everything, and laugh at the professor's terrible jokes.`
      };
    }
  }, [heroAttended, heroTotal, heroTarget]);

  // --- PANIC CALCULATOR STATE ---
  const [calcSubject, setCalcSubject] = useState('8:00 AM Digital Electronics');
  const [calcTarget, setCalcTarget] = useState(75);
  const [calcTotal, setCalcTotal] = useState(30);
  const [calcAttended, setCalcAttended] = useState(24);

  const calcResult = useMemo(() => {
    const total = Math.max(1, calcTotal);
    const attended = Math.min(total, Math.max(0, calcAttended));
    const pct = (attended / total) * 100;
    const targetRatio = calcTarget / 100;

    if (pct >= calcTarget) {
      const safe = Math.floor((attended - targetRatio * total) / targetRatio);
      return {
        pct: pct.toFixed(1),
        isSafe: true,
        margin: Math.max(0, safe),
        statusTitle: safe > 1 ? "👑 CHILLIN IN CANTEEN" : "⚠️ LIVING ON THE EDGE",
        statusColor: safe > 1 ? "bg-emerald-400 text-slate-950 border-2 border-slate-900" : "bg-amber-400 text-slate-950 border-2 border-slate-900",
        message: safe > 0 
          ? `You can mathematically bunk ${safe} ${safe === 1 ? 'class' : 'classes'}. Order cutting chai and relax.`
          : `You are at exactly ${calcTarget}%. If you step out of class to answer a call, you are debarred.`,
        nextClassIfPresent: (((attended + 1) / (total + 1)) * 100).toFixed(1),
        nextClassIfAbsent: ((attended / (total + 1)) * 100).toFixed(1)
      };
    } else {
      const needed = Math.ceil((targetRatio * total - attended) / (1 - targetRatio));
      return {
        pct: pct.toFixed(1),
        isSafe: false,
        margin: Math.max(1, needed),
        statusTitle: "💀 ACADEMIC CRISIS",
        statusColor: "bg-rose-500 text-white border-2 border-slate-900",
        message: `Short by ${(calcTarget - pct).toFixed(1)}%! Attend the next ${needed} classes in a row. No blinking, no sleeping, no canteen visits.`,
        nextClassIfPresent: (((attended + 1) / (total + 1)) * 100).toFixed(1),
        nextClassIfAbsent: ((attended / (total + 1)) * 100).toFixed(1)
      };
    }
  }, [calcTotal, calcAttended, calcTarget]);

  // --- MEME FAQ STATE ---
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "Will this app give proxy attendance for me?",
      a: "We wish. Until quantum mechanics figures out Bluetooth holograms of you sleeping in seat 4B, you still have to physically drag your body to class when your bunk budget is 0."
    },
    {
      q: "Will my strict HOD or parents find out about this app?",
      a: "Zero servers. Zero cloud database. Zero snitching. BunkCalc stores everything inside your phone's offline SQLite. Plus, the biometric lock keeps nosy roommates and parents out."
    },
    {
      q: "Why download an APK instead of from the Play Store?",
      a: "Because Google Play review takes 14 business days, and you have an attendance crisis tomorrow morning at 8:00 AM. Direct APK means zero ads, zero tracking, and instant updates."
    },
    {
      q: "What if the professor cancels class at the last minute?",
      a: "Mark it as 'Cancelled'! It disappears from the math so your percentage isn't penalized for the professor's laziness. Freedom with zero damage."
    },
    {
      q: "What if my professor has personal beef with me?",
      a: "Set your target to 80% or 85% for that subject in Settings. Build yourself a bulletproof buffer against personal vendettas."
    },
    {
      q: "Does it work in the basement physics lab with 0 bars of signal?",
      a: "100% yes. BunkCalc doesn't need Wi-Fi or mobile data. It opens in 0.05 seconds even inside a submarine."
    }
  ];

  return (
    <div className="pt-16 bg-amber-50/50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen selection:bg-amber-400 selection:text-slate-950 transition-colors">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-12 pb-16 md:pt-20 md:pb-24 px-4 sm:px-6 overflow-hidden border-b-2 border-slate-900 dark:border-slate-800">
        
        {/* Playful background grid */}
        <div className="absolute inset-0 opacity-[0.04] dark:opacity-[0.06] pointer-events-none bg-[radial-gradient(#000_1.5px,transparent_1.5px)] dark:bg-[radial-gradient(#fff_1.5px,transparent_1.5px)] [background-size:24px_24px]"></div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
          
          {/* Left Column: Meme Headline & Reality Check */}
          <div className="lg:col-span-7 text-center lg:text-left">
            
            {/* Funny Sticker Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400 text-slate-950 text-xs font-black uppercase tracking-wider mb-6 border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] rotate-[-1.5deg]">
              <img src="/icon-192.png" alt="BunkCalc Mascot" className="w-4 h-4 object-contain" />
              <span>75% ATTENDANCE SURVIVAL ENGINE</span>
              <span>•</span>
              <span className="font-mono">v{APP_VERSION}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.05] mb-6">
              Calculate if you can sleep in, <br />
              <span className="bg-amber-400 dark:bg-amber-500 text-slate-950 px-2 py-0.5 inline-block border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rotate-[1deg] mt-1">
                mathematically.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-8 font-medium">
              The 75% rule is harsh. BunkCalc tells you exactly how many lectures you can ditch before the Dean summons your parents for a friendly chat. 100% offline, zero ads, zero snitching.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start mb-10">
              <a 
                href="/bunkcalc.apk" 
                className="w-full sm:w-auto bg-amber-400 hover:bg-amber-300 active:translate-x-1 active:translate-y-1 text-slate-950 px-8 py-4 rounded-2xl font-black text-base flex items-center justify-center gap-3 transition-all border-2 border-slate-900 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]"
              >
                <Download size={20} className="stroke-[3]" />
                <span>DOWNLOAD APK (ESCAPE DEBARMENT)</span>
                <span className="text-xs bg-slate-950 text-white py-0.5 px-2 rounded-full font-mono font-black">25 MB</span>
              </a>

              <a 
                href="#calculator"
                className="w-full sm:w-auto border-2 border-slate-900 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-900 bg-white/70 dark:bg-slate-900/70 text-slate-900 dark:text-slate-100 px-6 py-4 rounded-2xl font-black text-base flex items-center justify-center gap-2 transition-colors shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] dark:shadow-[3px_3px_0px_0px_rgba(255,255,255,0.1)]"
              >
                <Calculator size={18} />
                <span>Test Panic Meter ↓</span>
              </a>
            </div>

            {/* Honest Meme Guarantees */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 max-w-lg mx-auto lg:mx-0 pt-4 border-t-2 border-slate-900/20 dark:border-slate-800 text-left">
              <div className="flex items-center gap-1.5 text-xs sm:text-sm font-black text-slate-800 dark:text-slate-300">
                <span>📶</span>
                <span>Works with 0 signal</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs sm:text-sm font-black text-slate-800 dark:text-slate-300">
                <span>🤐</span>
                <span>Won&apos;t snitch to Dean</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs sm:text-sm font-black text-slate-800 dark:text-slate-300">
                <span>💸</span>
                <span>100% Free forever</span>
              </div>
            </div>

          </div>

          {/* Right Column: INTERACTIVE EMERGENCY SIMULATOR */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-sm bg-slate-950 rounded-[2.5rem] p-3 border-4 border-slate-900 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(251,191,36,0.3)] relative">
              
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-4 bg-slate-900 rounded-b-xl z-20"></div>

              <div className="w-full bg-slate-900 rounded-[2rem] p-5 pt-7 border-2 border-slate-800 text-white font-sans overflow-hidden">
                
                <div className="flex justify-between items-center pb-3 border-b-2 border-slate-800 mb-4">
                  <div className="flex items-center gap-2">
                    <img 
                      src="/icon-192.png" 
                      alt="BunkCalc App Logo" 
                      className="w-7 h-7 rounded-lg object-contain bg-white/10 p-0.5 border border-white/20" 
                    />
                    <div>
                      <span className="text-[10px] font-mono font-black tracking-wider text-amber-400 uppercase block leading-none">BunkCalc App</span>
                      <h3 className="text-xs font-black text-white leading-tight">8:00 AM Crisis</h3>
                    </div>
                  </div>
                  <span className={`text-[10px] font-mono font-black px-2 py-0.5 rounded-full border border-slate-900 ${heroStats.memeBadgeColor}`}>
                    {heroStats.memeTier}
                  </span>
                </div>

                {/* Simulated Subject Card */}
                <div className="bg-slate-950 rounded-2xl p-4 border-2 border-slate-800 mb-4 shadow-inner">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wide">CS302 • Lab Block B</span>
                      <h4 className="font-black text-sm text-slate-100">Operating Systems</h4>
                    </div>
                    <span className={`text-xs font-black px-2 py-0.5 rounded-lg font-mono border-2 border-slate-900 ${heroStats.isSafe ? 'bg-emerald-400 text-slate-950' : 'bg-rose-500 text-white'}`}>
                      {heroStats.pct}%
                    </span>
                  </div>

                  <div className="flex justify-between text-xs text-slate-400 mb-2 font-mono font-bold">
                    <span>Attended: <strong className="text-white">{heroAttended}</strong> / {heroTotal}</span>
                    <span>75% Criteria</span>
                  </div>

                  <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden mb-3 border border-slate-700">
                    <div 
                      className={`h-full transition-all duration-300 ${heroStats.isSafe ? 'bg-emerald-400' : 'bg-rose-500'}`} 
                      style={{ width: `${Math.min(100, Math.max(0, Number(heroStats.pct)))}%` }}
                    ></div>
                  </div>

                  {/* Verdict */}
                  <div className="p-3 rounded-xl text-xs font-bold leading-relaxed bg-slate-900 border border-slate-800 text-slate-200">
                    {heroStats.verdict}
                  </div>
                </div>

                {/* Interactive Taps */}
                <div className="space-y-2">
                  <p className="text-[11px] font-black font-mono text-amber-400">CHOOSE YOUR FATE TODAY:</p>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        setHeroAttended(prev => prev + 1);
                        setHeroTotal(prev => prev + 1);
                      }}
                      className="bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-slate-950 py-2.5 px-3 rounded-xl text-xs font-black transition-all border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center gap-1"
                    >
                      <span>🏃 Sprint in Crocs</span>
                    </button>

                    <button
                      onClick={() => {
                        setHeroTotal(prev => prev + 1);
                      }}
                      className="bg-rose-500 hover:bg-rose-400 active:scale-95 text-white py-2.5 px-3 rounded-xl text-xs font-black transition-all border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center gap-1"
                    >
                      <span>😴 Bunk &amp; Pray</span>
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      setHeroAttended(21);
                      setHeroTotal(26);
                    }}
                    className="w-full text-center text-[10px] text-slate-400 hover:text-white py-1 font-mono transition-colors"
                  >
                    ↺ Reset numbers
                  </button>
                </div>

              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. DRAKE MEME: EXPECTATION VS REALITY */}
      <section id="memes" className="py-16 md:py-20 px-4 sm:px-6 border-b-2 border-slate-900 dark:border-slate-800 bg-white dark:bg-slate-900/60">
        <div className="max-w-5xl mx-auto">
          
          <div className="text-center mb-12">
            <span className="text-xs font-black font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-amber-400 text-slate-950 border border-slate-900">
              🗿 CAMPUS LIFE IN A NUTSHELL
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mt-3">
              Attendance Math vs. Delusion
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            
            {/* The Delusion Card */}
            <div className="bg-rose-50 dark:bg-rose-950/30 p-6 rounded-3xl border-2 border-rose-500/50 relative shadow-[4px_4px_0px_0px_rgba(244,63,94,0.3)]">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">🤡</span>
                <h3 className="font-black text-lg text-rose-600 dark:text-rose-400">Student Delusion</h3>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 font-medium leading-relaxed italic mb-4">
                &quot;If I attend just ONE lab this week, my overall attendance will definitely shoot up from 52% to 75%. Also the professor probably forgot to take attendance last Wednesday.&quot;
              </p>
              <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-rose-200 dark:border-rose-900 text-xs font-mono text-rose-600 dark:text-rose-400 font-bold">
                Result: Debarred list posted on notice board. Heart attack ensues.
              </div>
            </div>

            {/* The Cold Hard Truth Card */}
            <div className="bg-emerald-50 dark:bg-emerald-950/30 p-6 rounded-3xl border-2 border-emerald-500/50 relative shadow-[4px_4px_0px_0px_rgba(16,185,129,0.3)]">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">🗿</span>
                <h3 className="font-black text-lg text-emerald-600 dark:text-emerald-400">BunkCalc Cold Truth</h3>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 font-medium leading-relaxed italic mb-4">
                &quot;You have 26/40 classes (65%). To reach 75%, you must attend 16 consecutive lectures without blinking. The professor did not forget attendance. Get out of bed.&quot;
              </p>
              <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-emerald-200 dark:border-emerald-900 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                Result: Actionable mathematical roadmap. Crisis averted.
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 3. PANIC CALCULATOR PLAYGROUND */}
      <section id="calculator" className="py-16 md:py-24 px-4 sm:px-6 border-b-2 border-slate-900 dark:border-slate-800">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400 text-slate-950 border-2 border-slate-900 text-xs font-black uppercase tracking-wider mb-3 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <Flame size={14} />
              <span>THE PANIC CALCULATOR</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white">
              The &quot;Can I Bunk Today?&quot; Meter
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-2 max-w-xl mx-auto font-medium">
              Drag the sliders with your actual numbers. Discover if bunking today is a calculated victory or academic suicide.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-3xl border-3 border-slate-900 dark:border-slate-700 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.1)] overflow-hidden p-6 sm:p-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              
              {/* Inputs */}
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5 font-mono">
                    Course / Dreaded Subject
                  </label>
                  <input 
                    type="text"
                    value={calcSubject}
                    onChange={(e) => setCalcSubject(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-900 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-amber-500"
                    placeholder="e.g. 8:00 AM Digital Electronics"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300 font-mono">
                      Debarment Threshold
                    </label>
                    <span className="font-mono text-sm font-black text-amber-500">{calcTarget}% Criteria</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {[75, 80, 85].map((targetVal) => (
                      <button
                        key={targetVal}
                        onClick={() => setCalcTarget(targetVal)}
                        className={`py-2 rounded-xl text-xs font-black transition-all border-2 border-slate-900 ${
                          calcTarget === targetVal
                            ? 'bg-amber-400 text-slate-950 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                            : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-amber-200 dark:hover:bg-slate-700'
                        }`}
                      >
                        {targetVal}% Rule
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300 font-mono">
                      Total Classes Professor Held
                    </label>
                    <span className="font-mono text-sm font-black text-slate-900 dark:text-white">{calcTotal}</span>
                  </div>
                  <input 
                    type="range" 
                    min="5" 
                    max="80" 
                    value={calcTotal}
                    onChange={(e) => {
                      const newTotal = Number(e.target.value);
                      setCalcTotal(newTotal);
                      if (calcAttended > newTotal) setCalcAttended(newTotal);
                    }}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300 font-mono">
                      Classes You Actually Attended
                    </label>
                    <span className="font-mono text-sm font-black text-slate-900 dark:text-white">{calcAttended}</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max={calcTotal} 
                    value={calcAttended}
                    onChange={(e) => setCalcAttended(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>
              </div>

              {/* Output Box */}
              <div className="bg-slate-50 dark:bg-slate-950 rounded-2xl p-6 border-2 border-slate-900 dark:border-slate-800 flex flex-col justify-between h-full shadow-inner">
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xs font-mono font-black text-slate-500 truncate max-w-[160px]">{calcSubject}</span>
                    <span className={`px-2.5 py-1 rounded-lg text-xs font-black font-mono ${calcResult.statusColor}`}>
                      {calcResult.statusTitle}
                    </span>
                  </div>

                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-5xl font-black text-slate-900 dark:text-white tracking-tight font-mono">
                      {calcResult.pct}%
                    </span>
                    <span className="text-xs text-slate-500 font-mono font-bold">score</span>
                  </div>

                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200 leading-relaxed mb-6 bg-white dark:bg-slate-900 p-4 rounded-xl border-2 border-slate-900 dark:border-slate-700 shadow-sm">
                    {calcResult.message}
                  </p>
                </div>

                <div className="pt-4 border-t-2 border-slate-900/20 dark:border-slate-800">
                  <div className="text-[11px] font-black uppercase tracking-wider text-slate-500 mb-2 font-mono">Tomorrow Morning&apos;s Consequence:</div>
                  <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                    <div className="bg-emerald-100 dark:bg-emerald-950/40 p-2.5 rounded-xl border border-emerald-500/30 text-emerald-900 dark:text-emerald-300 font-bold">
                      <div className="text-[10px] text-emerald-700 dark:text-emerald-400">If you attend:</div>
                      <strong>{calcResult.nextClassIfPresent}%</strong>
                    </div>
                    <div className="bg-rose-100 dark:bg-rose-950/40 p-2.5 rounded-xl border border-rose-500/30 text-rose-900 dark:text-rose-300 font-bold">
                      <div className="text-[10px] text-rose-700 dark:text-rose-400">If you sleep in:</div>
                      <strong>{calcResult.nextClassIfAbsent}%</strong>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 4. GIGACHAD SURVIVAL ARSENAL */}
      <section id="features" className="py-16 md:py-24 px-4 sm:px-6 bg-white dark:bg-slate-900/40 border-b-2 border-slate-900 dark:border-slate-800">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white">
              The GigaChad Survival Arsenal
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-xl mx-auto mt-2 font-medium">
              We engineered this to beat university bureaucracy at its own game.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            
            <div className="bg-amber-50/60 dark:bg-slate-900 p-7 rounded-3xl border-2 border-slate-900 dark:border-slate-800 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center mb-5 text-2xl border-2 border-slate-900">
                🛌
              </div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white mb-2">The Bedside Decision Engine</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                Check your exact bunk margin with one eye open while your alarm is ringing. Know whether getting out of bed is mathematically mandatory.
              </p>
            </div>

            <div className="bg-amber-50/60 dark:bg-slate-900 p-7 rounded-3xl border-2 border-slate-900 dark:border-slate-800 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-2xl bg-purple-400 text-slate-950 flex items-center justify-center mb-5 text-2xl border-2 border-slate-900">
                🦹
              </div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white mb-2">Front-Bencher Timetable Heist</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                Why should 60 students type the timetable? Let that one nerd in row 1 enter the schedule once. Scan their QR code and steal their work in 2 seconds.
              </p>
            </div>

            <div className="bg-amber-50/60 dark:bg-slate-900 p-7 rounded-3xl border-2 border-slate-900 dark:border-slate-800 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-2xl bg-rose-400 text-slate-950 flex items-center justify-center mb-5 text-2xl border-2 border-slate-900">
                🔒
              </div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white mb-2">Anti-Roommate Biometric Vault</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                Hostel roommates love taking your unlocked phone and marking you absent for laughs. Fingerprint &amp; PIN lock keeps your record completely tamper-proof.
              </p>
            </div>

            <div className="bg-amber-50/60 dark:bg-slate-900 p-7 rounded-3xl border-2 border-slate-900 dark:border-slate-800 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-2xl bg-emerald-400 text-slate-950 flex items-center justify-center mb-5 text-2xl border-2 border-slate-900">
                🎉
              </div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white mb-2">Mass Bunk &amp; Holiday Freeze</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                College fests, sudden campus holidays, or collective mass bunks. Freeze calculations on those dates so the math doesn&apos;t penalize you.
              </p>
            </div>

            <div className="bg-amber-50/60 dark:bg-slate-900 p-7 rounded-3xl border-2 border-slate-900 dark:border-slate-800 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-2xl bg-cyan-400 text-slate-950 flex items-center justify-center mb-5 text-2xl border-2 border-slate-900">
                🏥
              </div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white mb-2">Debarment Recovery Roadmap</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                Got sick or took an unplanned week off? Get the exact number of consecutive lectures you must attend in each subject to cross 75% again.
              </p>
            </div>

            <div className="bg-amber-50/60 dark:bg-slate-900 p-7 rounded-3xl border-2 border-slate-900 dark:border-slate-800 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-2xl bg-orange-400 text-slate-950 flex items-center justify-center mb-5 text-2xl border-2 border-slate-900">
                📄
              </div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white mb-2">Dean-Proof PDF Receipts</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                When the department claims you only attended 40%, whip out your timestamped PDF export with day-by-day logs and defend your degree.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 5. MEME REVIEWS */}
      <section className="py-16 md:py-20 px-4 sm:px-6 border-b-2 border-slate-900 dark:border-slate-800">
        <div className="max-w-6xl mx-auto">
          
          <div className="text-center mb-12">
            <span className="text-xs font-black font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-amber-400 text-slate-950 border border-slate-900">
              🗣️ REVIEWS FROM THE CANTEEN
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mt-3">
              Words of Academic Survival
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            
            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border-2 border-slate-900 dark:border-slate-800 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="text-amber-500 font-mono text-sm mb-3">★★★★★</div>
              <p className="text-sm text-slate-700 dark:text-slate-300 font-medium mb-4 italic">
                &quot;My attendance was at 42%. BunkCalc told me to stop dreaming and attend the next 11 lectures. Today I sat for exams. 10/10 brutal honesty.&quot;
              </p>
              <div className="font-mono text-xs font-black text-slate-950 dark:text-slate-200">
                — Last Bencher, Mechanical Engg
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border-2 border-slate-900 dark:border-slate-800 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="text-amber-500 font-mono text-sm mb-3">★★★★★</div>
              <p className="text-sm text-slate-700 dark:text-slate-300 font-medium mb-4 italic">
                &quot;The QR timetable sync is peak laziness. One nerd in our class did the whole timetable and 80 of us scanned it in 30 seconds.&quot;
              </p>
              <div className="font-mono text-xs font-black text-slate-950 dark:text-slate-200">
                — Canteen Regular, Computer Science
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border-2 border-slate-900 dark:border-slate-800 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="text-amber-500 font-mono text-sm mb-3">★★★★★</div>
              <p className="text-sm text-slate-700 dark:text-slate-300 font-medium mb-4 italic">
                &quot;I opened the university portal at 7:55 AM, it asked for 2 Captchas and then crashed. BunkCalc opened in 0.05 seconds and told me I could sleep in.&quot;
              </p>
              <div className="font-mono text-xs font-black text-slate-950 dark:text-slate-200">
                — Recovered Slacker, Civil Engg
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 6. MEME FAQ */}
      <section id="faq" className="py-16 md:py-24 px-4 sm:px-6 border-b-2 border-slate-900 dark:border-slate-800 bg-white dark:bg-slate-900/30">
        <div className="max-w-3xl mx-auto">
          
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
              Student Survival FAQ
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-2 font-medium">
              Questions you were too terrified to ask in the departmental office.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className="bg-amber-50/50 dark:bg-slate-900 rounded-2xl border-2 border-slate-900 dark:border-slate-800 overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-5 text-left font-black text-sm sm:text-base text-slate-900 dark:text-white"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`shrink-0 text-slate-900 dark:text-slate-400 transition-transform duration-200 ${openFaq === idx ? 'rotate-180' : ''}`} size={18} />
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed border-t-2 border-slate-900/10 dark:border-slate-800 pt-3 font-medium">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. FINAL DOWNLOAD CTA */}
      <section className="py-16 md:py-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto bg-amber-400 text-slate-950 rounded-[2.5rem] p-8 sm:p-12 md:p-16 border-4 border-slate-900 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-center relative overflow-hidden">
          
          <div className="relative z-10">
            <img 
              src="/icon-512.png" 
              alt="BunkCalc App Icon" 
              className="w-20 h-20 mx-auto mb-5 rounded-3xl p-2 bg-white border-3 border-slate-900 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] object-contain hover:rotate-3 transition-transform" 
            />

            <span className="inline-block px-3.5 py-1 rounded-full bg-slate-950 text-white text-xs font-mono font-black mb-6 border-2 border-slate-900 shadow-sm">
              ⚡ 0% DEBARMENT RISK • RELEASE v{APP_VERSION}
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 tracking-tight leading-tight">
              Sleep with a clear conscience.
            </h2>

            <p className="text-slate-900 text-base sm:text-lg max-w-xl mx-auto mb-8 leading-relaxed font-bold">
              Download the APK, steal your friend&apos;s timetable via QR code, and never do desperate mental math in bed ever again.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
              <a 
                href="/bunkcalc.apk" 
                className="w-full sm:w-auto bg-slate-950 hover:bg-slate-900 active:translate-x-1 active:translate-y-1 text-white px-8 py-4 rounded-2xl font-black text-base sm:text-lg flex items-center justify-center gap-3 transition-all border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]"
              >
                <Download size={20} className="stroke-[3]" />
                <span>GET BUNKCALC APK (51 MB)</span>
              </a>
            </div>

            <p className="text-xs font-mono font-black text-slate-800">
              Compatible with Android 8.0+ • Universal Build • 100% Free &amp; Offline
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}
