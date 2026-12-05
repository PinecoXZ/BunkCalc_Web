import { APP_VERSION } from '../constants';
import { ShieldCheck, Lock, EyeOff, Sparkles, Database, FileText, Share } from 'reicon-react';

export default function Privacy() {
  return (
    <div className="pt-28 sm:pt-32 pb-24 px-4 sm:px-6 min-h-screen relative overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-3.5 py-1.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-widest mb-6 border border-emerald-500/20">
          <ShieldCheck size={14} weight="Filled" />
          <span>Local-First • Zero Collection Policy</span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-black mb-3 tracking-tight text-slate-900 dark:text-white">
          Privacy Policy
        </h1>
        <p className="text-sm font-mono tabular-nums text-slate-500 dark:text-slate-400 mb-10">
          Effective Date: December 5, 2026 &bull; Version {APP_VERSION}
        </p>

        <div className="space-y-6 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
          <section className="glass-panel rounded-3xl p-6">
            <h2 className="text-lg font-bold mb-2.5 text-slate-900 dark:text-white">
              1. Introduction
            </h2>
            <p>
              BunkCalc (&quot;the App&quot;, &quot;we&quot;, &quot;our&quot;, &quot;us&quot;) is an attendance-tracking and academic planning application developed by{' '}
              <a
                href="https://github.com/PinecoXZ"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
              >
                PinecoXZ
              </a>
              . This Privacy Policy describes how the App handles your data when you use BunkCalc on the web or install the native Android application. By using BunkCalc, you acknowledge and agree to the practices outlined in this policy.
            </p>
          </section>

          <section className="glass-panel rounded-3xl p-6 border-emerald-500/20">
            <h2 className="text-lg font-bold mb-2.5 text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
              <Lock size={18} weight="Filled" />
              <span>2. Our Privacy Commitment: Zero Data Collection</span>
            </h2>
            <p>
              BunkCalc is engineered with a strict <strong className="text-slate-900 dark:text-white">local-first, zero-telemetry architecture</strong>. All attendance records, class schedules, holiday managers, past attendance adjustments, personal target thresholds, and local home-screen widget summaries are stored exclusively in your device&apos;s sandboxed local storage (Android SharedPreferences via Capacitor Preferences, with salted PBKDF2-SHA256 PIN hashing and Android Auto Backup disabled).
            </p>
            <p className="mt-3 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              Inside the Android app, we do not operate backend tracking databases or behavioral telemetry systems—your attendance data never leaves your device. Optional app-update checks fetch public release metadata from GitHub/Vercel and can be turned off in Settings. Offline timetable and academic calendar PDF/text parsing as well as Section QR / .bunkcalc sharing run strictly on-device; optional AI image scanning sends only the uploaded timetable or calendar image or scanned pages to an external AI vision service to extract your class slots or holiday dates — no personal identifiers or attendance logs are sent. This landing website uses cookieless, privacy-preserving Vercel Web Analytics solely to count aggregate page visits without cookies or personal profiles.
            </p>
          </section>

          <section className="glass-panel rounded-3xl p-6">
            <h2 className="text-lg font-bold mb-3 text-slate-900 dark:text-white flex items-center gap-2">
              <EyeOff size={18} weight="Outline" />
              <span>3. Information We Never Collect</span>
            </h2>
            <p className="mb-4 text-sm">
              To be unequivocally clear, BunkCalc does <strong className="text-slate-900 dark:text-white">not</strong> collect, monitor, transmit, or share:
            </p>
            <div className="grid sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
              {[
                'Personal details (Name, College Roll Number, Email, Phone)',
                'Location coordinates, GPS telemetry, or IP records',
                'Biometric templates, fingerprint geometry, or Face ID scans',
                'Device advertising IDs, IMEI, or hardware serial identifiers',
                'In-app behavioral analytics (Google Analytics, Firebase, Mixpanel)',
                'Advertising SDKs, tracking cookies, or cross-site ad pixels',
                'Photo library scanning, contacts, or background mic/camera streaming',
                'Institutional portal passwords or ERP login credentials',
              ].map((item, i) => (
                <div key={i} className="glass-well flex items-start gap-2 p-3 rounded-2xl">
                  <span className="text-emerald-500 font-bold">✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="glass-panel rounded-3xl p-6">
            <h2 className="text-lg font-bold mb-3 text-slate-900 dark:text-white flex items-center gap-2">
              <Database size={18} weight="Outline" />
              <span>4. Device Permissions Explained</span>
            </h2>
            <p className="mb-4 text-sm">
              The application requests minimum Android operating system permissions solely to execute features on your hardware:
            </p>
            <div className="space-y-3">
              <div className="glass-well p-4 rounded-2xl">
                <p className="font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider mb-1">
                  Biometric Authentication (Fingerprint &amp; Face Unlock)
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Operates strictly via Android OS <code className="text-blue-600 dark:text-blue-400 font-mono">BiometricPrompt</code> inside your device&apos;s Trusted Execution Environment (TEE). The app only receives a binary success/fail confirmation. Raw biometrics are never accessible to BunkCalc.
                </p>
              </div>

              <div className="glass-well p-4 rounded-2xl">
                <p className="font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider mb-1">
                  Local Notifications &amp; Alarms
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Pre-class reminders, daily roll calls, and threshold warnings are scheduled directly into Android&apos;s native AlarmManager. No external push tokens or server notifications are employed.
                </p>
              </div>

              <div className="glass-well p-4 rounded-2xl">
                <p className="font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider mb-1">
                  Camera (Optional Classmate QR Scanner)
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Requested only when you tap &quot;Scan Classmate QR Code&quot;. Viewfinder frames are decoded strictly in-memory on-device to read section share QR payloads and are never saved, recorded, or transmitted.
                </p>
              </div>

              <div className="glass-well p-4 rounded-2xl">
                <p className="font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider mb-1">
                  Storage, Share Cache &amp; Home Screen Widgets
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Used only when you manually pick a timetable/calendar document or export JSON backups, .bunkcalc share files, .ics calendars, PDF reports, or share cards. Pinned native Android Home Screen Widgets read only a compact local snapshot (next class &amp; attendance percentage) from SharedPreferences.
                </p>
              </div>
            </div>
          </section>

          <section className="glass-panel rounded-3xl p-6 border-purple-500/20">
            <h2 className="text-lg font-bold mb-2.5 text-purple-700 dark:text-purple-300 flex items-center gap-2">
              <Sparkles size={18} weight="Filled" />
              <span>5. Meme Roast Mode &amp; Humor Customization</span>
            </h2>
            <p className="text-sm">
              BunkCalc includes an optional <strong className="text-slate-900 dark:text-white">Meme Roast Mode</strong> that presents humorous college notifications and attendance marking celebrations. All humorous strings and status phrases are pre-bundled static templates evaluated entirely on your phone, and all characterizations refer generically to &quot;the professor&quot;.
            </p>
          </section>

          <section className="glass-panel rounded-3xl p-6 border-blue-500/20">
            <h2 className="text-lg font-bold mb-2.5 text-blue-700 dark:text-blue-300 flex items-center gap-2">
              <Share size={18} weight="Outline" />
              <span>6. Attendance Wrapped &amp; Share Card Processing</span>
            </h2>
            <p className="text-sm">
              When using &quot;Share Attendance Card&quot;, image rendering is executed locally via HTML5 Canvas. The resulting graphic exists only in volatile device memory until you explicitly dispatch it via Android&apos;s standard share sheet. BunkCalc maintains zero image hosting servers.
            </p>
          </section>

          <section className="glass-panel rounded-3xl p-6">
            <h2 className="text-lg font-bold mb-2.5 text-slate-900 dark:text-white flex items-center gap-2">
              <FileText size={18} weight="Outline" />
              <span>7. Data Retention &amp; User Deletion Rights</span>
            </h2>
            <p className="text-sm mb-3">
              Because BunkCalc never collects your records on any remote database, you maintain absolute ownership and instantaneous deletion power over your data:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
              <li>Tap <strong className="text-slate-900 dark:text-white">Reset App</strong> in Settings &gt; Data Management to wipe all local records instantly.</li>
              <li>Clear App Storage in Android System Settings to purge the sandbox directory.</li>
              <li>Uninstalling BunkCalc irreversibly deletes 100% of stored records from the device.</li>
            </ul>
          </section>

          <section className="glass-panel rounded-3xl p-6 text-center">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
              Privacy Questions or Audits
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
              Because BunkCalc is 100% local-first, reach out anytime for audit questions or source links:
            </p>
            <a
              href="mailto:support@bunkcalc.app"
              className="inline-block text-xs font-mono font-bold text-blue-600 dark:text-blue-400 hover:underline"
            >
              support@bunkcalc.app
            </a>
          </section>
        </div>
      </div>
    </div>
  );
}
