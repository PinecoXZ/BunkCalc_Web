import { APP_VERSION } from '../constants';
import { AlertTriangle, Scale2, ShieldAlert, BookOpen, CheckCircle } from 'reicon-react';

export default function Terms() {
  return (
    <div className="pt-28 sm:pt-32 pb-24 px-4 sm:px-6 min-h-screen relative overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="inline-flex items-center gap-2 bg-blue-500/10 text-blue-700 dark:text-blue-400 px-3.5 py-1.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-widest mb-6 border border-blue-500/20">
          <Scale2 size={14} weight="Filled" />
          <span>Student Agreement &bull; Terms of Use</span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-black mb-3 tracking-tight text-slate-900 dark:text-white">
          Terms of Service
        </h1>
        <p className="text-sm font-mono tabular-nums text-slate-500 dark:text-slate-400 mb-10">
          Effective Date: December 5, 2026 &bull; Version {APP_VERSION}
        </p>

        <div className="space-y-6 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
          <section className="glass-panel rounded-3xl p-6">
            <h2 className="text-lg font-bold mb-2.5 text-slate-900 dark:text-white">
              1. Acceptance of Terms
            </h2>
            <p>
              By installing, downloading, browsing, or utilizing the BunkCalc mobile application or web portal developed by{' '}
              <a
                href="https://github.com/PinecoXZ"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
              >
                PinecoXZ
              </a>{' '}
              (&quot;the Developer&quot;, &quot;we&quot;, &quot;us&quot;), you (&quot;the User&quot;, &quot;Student&quot;) agree to be legally bound by these Terms of Service. If you do not agree to these terms, do not install or use the application.
            </p>
          </section>

          <section className="glass-panel rounded-3xl p-6">
            <h2 className="text-lg font-bold mb-3 text-slate-900 dark:text-white flex items-center gap-2">
              <BookOpen size={18} weight="Outline" />
              <span>2. Description of Service</span>
            </h2>
            <p className="mb-3 text-sm">
              BunkCalc is a personal, client-side attendance estimation, timetable organization, and calendar assistant designed for university and college students. Features include:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
              <li>Daily class attendance tracking with 1-tap quick marking, batch &quot;Mark All Present&quot;, and single-tap 2-hour lab block consolidation.</li>
              <li>Safe Bunk Budget calculations, semester projections, native Android home-screen widgets, and target threshold simulation.</li>
              <li>Timetable and academic calendar photo/PDF auto-import plus offline classmate Section Share QR codes, deep links, and .bunkcalc files.</li>
              <li>Custom per-subject threshold targets, .ics &amp; PDF exports, and holiday break management.</li>
              <li>Local biometric fingerprint / PIN lock security to safeguard your daily journal on your hardware.</li>
              <li>Optional Meme Roast notification mode and client-side &quot;Semester Attendance Wrapped&quot; share cards.</li>
            </ul>
          </section>

          <section className="glass-panel rounded-3xl p-6 border-rose-500/30 bg-rose-500/[0.04]">
            <h2 className="text-lg font-bold mb-2.5 text-rose-600 dark:text-rose-400 flex items-center gap-2">
              <AlertTriangle size={20} weight="Filled" />
              <span>3. Academic Responsibility &amp; Debarment Disclaimer</span>
            </h2>
            <p className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm">
              PLEASE READ CAREFULLY: BUNKCALC IS NOT AN OFFICIAL UNIVERSITY REGISTRAR OR INSTITUTIONAL ERP SYSTEM.
            </p>
            <div className="mt-3 space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              <p>
                • You remain exclusively and individually responsible for fulfilling your educational institution&apos;s statutory attendance mandates (such as 75%, 80%, or 85% guidelines enforced by your college, university, UGC, or AICTE).
              </p>
              <p>
                • BunkCalc computes estimates solely based on manual user inputs and configured parameters. Discrepancies may arise from professor administrative overrides, unnotified extra classes, medical leave processing delays, or university ERP calculation rules.
              </p>
              <p>
                • In no circumstance shall BunkCalc or its developer be liable for any academic sanctions, exam debarments, loss of hall tickets, grade penalties, semester year-backs, or disciplinary hearings. Always cross-check your official college portal before skipping lectures.
              </p>
            </div>
          </section>

          <section className="glass-panel rounded-3xl p-6 border-purple-500/20">
            <h2 className="text-lg font-bold mb-2.5 text-purple-700 dark:text-purple-300 flex items-center gap-2">
              <ShieldAlert size={18} weight="Outline" />
              <span>4. Satirical Content &amp; Meme Roast Disclaimer</span>
            </h2>
            <p className="text-sm">
              BunkCalc includes optional humorous and satirical features, including &quot;Meme Roast Mode&quot;, student tier cards, and humorous status toasts. These notices are purely hyperbolic student humor for motivation and entertainment and do not constitute institutional sanctions or real-world warnings.
            </p>
          </section>

          <section className="glass-panel rounded-3xl p-6">
            <h2 className="text-lg font-bold mb-2.5 text-slate-900 dark:text-white">
              5. Disclaimer of Warranties (&quot;AS IS&quot;)
            </h2>
            <p className="uppercase text-xs font-mono font-bold leading-relaxed text-slate-700 dark:text-slate-300">
              THE APPLICATION IS PROVIDED ON AN &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; BASIS WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED. WE DO NOT WARRANT THAT THE CALCULATIONS WILL BE 100% UNINTERRUPTED, BUG-FREE, OR ACCREDITED BY ANY UNIVERSITY.
            </p>
          </section>

          <section className="glass-panel rounded-3xl p-6">
            <h2 className="text-lg font-bold mb-2.5 text-slate-900 dark:text-white">
              6. Limitation of Liability
            </h2>
            <p className="text-sm">
              To the maximum extent permitted under applicable law, in no event shall PinecoXZ, BunkCalc, or project contributors be held liable for any direct, indirect, incidental, punitive, or consequential damages resulting from lost attendance data, missed class notifications, device failures, or institutional penalties.
            </p>
          </section>

          <section className="glass-panel rounded-3xl p-6">
            <h2 className="text-lg font-bold mb-2.5 text-slate-900 dark:text-white flex items-center gap-2">
              <CheckCircle size={18} weight="Filled" />
              <span>7. User Conduct &amp; Responsibilities</span>
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
              <li>Input accurate class timings, and review AI-scanned timetables, academic calendar holiday dates, and classmate-shared section imports before relying on them.</li>
              <li>Periodically export JSON backups using Settings &gt; Data Management to prevent data loss upon clearing cache or upgrading phones.</li>
              <li>Respect institutional honor codes and academic integrity policies.</li>
              <li>Do not attempt to reverse engineer or repackage malicious clones of the application.</li>
            </ul>
          </section>

          <section className="glass-panel rounded-3xl p-6">
            <h2 className="text-lg font-bold mb-2 text-slate-900 dark:text-white">
              8. Governing Law &amp; Jurisdiction
            </h2>
            <p className="text-xs sm:text-sm">
              These Terms shall be governed by and construed in accordance with the laws of India. Any legal disputes arising out of the application shall be subject to the exclusive jurisdiction of the courts located in Bhubaneswar, Odisha, India.
            </p>
          </section>

          <section className="glass-panel rounded-3xl p-6 text-center">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
              Legal &amp; Policy Contacts
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
              For administrative inquiries, formal questions, or compliance notices, please contact:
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
