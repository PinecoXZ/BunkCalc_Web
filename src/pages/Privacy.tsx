import { APP_VERSION } from '../constants';
import { ShieldCheck, Lock, EyeOff, Sparkles, Database, FileText, Share } from 'reicon-react';

export default function Privacy() {
  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <div className="max-w-4xl mx-auto">
        
        {/* Header Badge */}
        <div className="inline-flex items-center gap-2 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider mb-6 border border-emerald-200 dark:border-emerald-800">
          <ShieldCheck size={14} />
          <span>Local-First • Zero Collection Policy</span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-black mb-4 tracking-tight uppercase italic">
          Privacy Policy
        </h1>
        <p className="text-sm font-mono text-slate-500 dark:text-slate-400 mb-12">
          Effective Date: September 9, 2026 &bull; Version {APP_VERSION}
        </p>

        <div className="space-y-10 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
          
          {/* 1. Introduction */}
          <section className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
            <h2 className="text-xl font-black mb-3 text-slate-900 dark:text-white uppercase tracking-tight flex items-center gap-2">
              <span>1. Introduction</span>
            </h2>
            <p>
              BunkCalc (&quot;the App&quot;, &quot;we&quot;, &quot;our&quot;, &quot;us&quot;) is an attendance-tracking and academic planning application developed by{' '}
              <a href="https://github.com/PinecoXZ" target="_blank" rel="noopener noreferrer" className="text-amber-600 dark:text-amber-400 font-bold hover:underline">
                PinecoXZ
              </a>. This Privacy Policy describes how the App handles your data when you use BunkCalc on the web or install the native Android application. By using BunkCalc, you acknowledge and agree to the practices outlined in this policy.
            </p>
          </section>

          {/* 2. Zero-Collection Commitment */}
          <section className="p-6 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50">
            <h2 className="text-xl font-black mb-3 text-emerald-800 dark:text-emerald-300 uppercase tracking-tight flex items-center gap-2">
              <Lock size={18} />
              <span>2. Our Privacy Commitment: Zero Data Collection</span>
            </h2>
            <p>
              BunkCalc is engineered with a strict <strong className="text-slate-900 dark:text-white">local-first, zero-telemetry architecture</strong>. All attendance records, class schedules, holiday managers, past attendance adjustments, and personal target thresholds are stored exclusively in your device&apos;s sandboxed local storage (Android SharedPreferences via Capacitor Preferences, with salted SHA-256 PIN hashing and Android Auto Backup disabled).
            </p>
            <p className="mt-3 font-semibold text-emerald-700 dark:text-emerald-400">
              We do not operate backend servers, user accounts, cloud tracking databases, or behavioral telemetry systems. Your attendance data never leaves your device. Optional app-update checks fetch public release metadata from GitHub/Vercel and can be turned off in Settings.
            </p>
          </section>

          {/* 3. Information We Never Collect */}
          <section>
            <h2 className="text-xl font-black mb-4 text-slate-900 dark:text-white uppercase tracking-tight flex items-center gap-2">
              <EyeOff size={18} />
              <span>3. Information We Never Collect</span>
            </h2>
            <p className="mb-4">
              To be unequivocally clear, BunkCalc does <strong className="text-slate-900 dark:text-white">not</strong> collect, monitor, transmit, or share:
            </p>
            <div className="grid sm:grid-cols-2 gap-3 text-xs sm:text-sm">
              {[
                'Personal details (Name, College Roll Number, Email, Phone)',
                'Location coordinates, GPS telemetry, or IP records',
                'Biometric templates, fingerprint geometry, or Face ID scans',
                'Device advertising IDs, IMEI, or hardware serial identifiers',
                'Third-party analytics (Google Analytics, Firebase, Mixpanel)',
                'Advertising SDKs, tracking pixels, or cross-app cookies',
                'Camera roll, contacts, or background mic/camera access',
                'Institutional portal passwords or ERP login credentials',
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2 p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-slate-800">
                  <span className="text-emerald-500 font-bold">✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </section>

          {/* 4. On-Device Device Permissions */}
          <section>
            <h2 className="text-xl font-black mb-4 text-slate-900 dark:text-white uppercase tracking-tight flex items-center gap-2">
              <Database size={18} />
              <span>4. Device Permissions Explained</span>
            </h2>
            <p className="mb-4">
              The application requests minimum Android operating system permissions solely to execute features on your hardware:
            </p>
            <div className="space-y-3">
              <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-800">
                <p className="font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider mb-1">
                  Biometric Authentication (Fingerprint &amp; Face Unlock)
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Operates strictly via Android OS <code className="text-amber-600 dark:text-amber-400 font-mono">BiometricPrompt</code> inside your device&apos;s Trusted Execution Environment (TEE). The app only receives a binary success/fail confirmation. Raw biometrics are never accessible to BunkCalc.
                </p>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-800">
                <p className="font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider mb-1">
                  Local Notifications &amp; Alarms
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Pre-class reminders, daily roll calls, and threshold warnings are scheduled directly into Android&apos;s native AlarmManager. No external push tokens or server notifications are employed.
                </p>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-800">
                <p className="font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider mb-1">
                  Storage &amp; Share Cache
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Used exclusively when you deliberately tap &quot;Export Backup (JSON)&quot;, &quot;Export Calendar (.ics)&quot;, or generate a shareable attendance card. Files are written to temporary app cache and are completely under your control.
                </p>
              </div>
            </div>
          </section>

          {/* 5. Meme Roast Mode & Sarcastic Tone Customization */}
          <section className="p-6 rounded-2xl bg-purple-50/50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-900/50">
            <h2 className="text-xl font-black mb-3 text-purple-800 dark:text-purple-300 uppercase tracking-tight flex items-center gap-2">
              <Sparkles size={18} />
              <span>5. Meme Roast Mode &amp; Humor Customization</span>
            </h2>
            <p>
              BunkCalc includes an optional <strong className="text-slate-900 dark:text-white">Meme Roast Mode</strong> that presents humorous college notifications and attendance marking celebrations.
            </p>
            <p className="mt-2">
              All humorous strings, roasts, and status phrases are pre-bundled static templates evaluated entirely on your phone. No personal inputs, class names, or attendance habits are sent to any external AI API or server to generate roasts. Furthermore, all characterizations refer generically to &quot;the professor&quot; with zero storage or referencing of specific faculty identities.
            </p>
          </section>

          {/* 6. Semester Attendance Wrapped & Share Cards */}
          <section className="p-6 rounded-2xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/50">
            <h2 className="text-xl font-black mb-3 text-blue-800 dark:text-blue-300 uppercase tracking-tight flex items-center gap-2">
              <Share size={18} />
              <span>6. Attendance Wrapped &amp; Share Card Processing</span>
            </h2>
            <p>
              When using the &quot;Share Attendance Card&quot; or &quot;Meme Wrapped 💀&quot; feature, image rendering is executed locally via HTML5 Canvas. The resulting graphic exists only in volatile device memory until you choose to dispatch it to an external app (such as WhatsApp or Instagram) via Android&apos;s standard intent share sheet.
            </p>
            <p className="mt-2">
              BunkCalc maintains zero server-side copies, logs, or image hosting endpoints.
            </p>
          </section>

          {/* 7. Data Retention & Deletion */}
          <section>
            <h2 className="text-xl font-black mb-4 text-slate-900 dark:text-white uppercase tracking-tight flex items-center gap-2">
              <FileText size={18} />
              <span>7. Data Retention &amp; User Deletion Rights</span>
            </h2>
            <p>
              Because BunkCalc never collects your records on any remote database, you maintain absolute ownership and instantaneous deletion power over your data:
            </p>
            <ul className="list-disc pl-5 mt-3 space-y-1 text-xs sm:text-sm">
              <li>Tap <strong className="text-slate-900 dark:text-white">Reset App</strong> in Settings &gt; Data Management to wipe all local records instantly.</li>
              <li>Clear App Storage in Android System Settings to purge the sandbox directory.</li>
              <li>Uninstalling BunkCalc irreversibly deletes 100% of stored records from the device.</li>
            </ul>
          </section>

          {/* 8. Contact */}
          <section className="p-6 bg-slate-100 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 text-center">
            <h3 className="text-lg font-black text-slate-900 dark:text-white uppercase mb-2">Privacy Questions or Audits</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
              Because BunkCalc is 100% offline, our code is fully auditable. Feel free to inspect our repositories or reach out:
            </p>
            <a href="mailto:support@bunkcalc.app" className="inline-block text-xs font-mono font-bold text-amber-600 dark:text-amber-400 hover:underline">
              support@bunkcalc.app
            </a>
          </section>

        </div>
      </div>
    </div>
  );
}
