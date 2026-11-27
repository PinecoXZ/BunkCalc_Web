import { APP_VERSION } from '../constants';
import { AlertTriangle, Scale2, ShieldAlert, BookOpen, CheckCircle } from 'reicon-react';

export default function Terms() {
  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <div className="max-w-4xl mx-auto">
        
        {/* Header Badge */}
        <div className="inline-flex items-center gap-2 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider mb-6 border border-amber-200 dark:border-amber-800">
          <Scale2 size={14} />
          <span>Student Agreement &bull; Terms of Use</span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-black mb-4 tracking-tight uppercase italic">
          Terms of Service
        </h1>
        <p className="text-sm font-mono text-slate-500 dark:text-slate-400 mb-12">
          Effective Date: September 9, 2026 &bull; Version {APP_VERSION}
        </p>

        <div className="space-y-10 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
          
          {/* 1. Acceptance */}
          <section className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
            <h2 className="text-xl font-black mb-3 text-slate-900 dark:text-white uppercase tracking-tight flex items-center gap-2">
              <span>1. Acceptance of Terms</span>
            </h2>
            <p>
              By installing, downloading, browsing, or utilizing the BunkCalc mobile application or web portal developed by{' '}
              <a href="https://github.com/PinecoXZ" target="_blank" rel="noopener noreferrer" className="text-amber-600 dark:text-amber-400 font-bold hover:underline">
                PinecoXZ
              </a> (&quot;the Developer&quot;, &quot;we&quot;, &quot;us&quot;), you (&quot;the User&quot;, &quot;Student&quot;) agree to be legally bound by these Terms of Service. If you do not agree to these terms, do not install or use the application.
            </p>
          </section>

          {/* 2. Description of Service */}
          <section>
            <h2 className="text-xl font-black mb-4 text-slate-900 dark:text-white uppercase tracking-tight flex items-center gap-2">
              <BookOpen size={18} />
              <span>2. Description of Service</span>
            </h2>
            <p className="mb-3">
              BunkCalc is a personal, client-side attendance estimation, timetable organization, and calendar assistant designed for university and college students. Features include:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
              <li>Daily class attendance tracking with 1-tap quick marking, batch &quot;Mark All Present&quot;, and gesture swiping.</li>
              <li>Safe Bunk Budget calculations, semester projections, and target threshold simulation.</li>
              <li>Custom per-subject threshold targets, multi-period lab blocks, and holiday break management.</li>
              <li>Local biometric fingerprint / PIN lock security to safeguard your daily journal on your hardware.</li>
              <li>Optional Meme Roast notification mode and satirical celebration reactions.</li>
              <li>Client-side &quot;Semester Attendance Wrapped&quot; card creation for personal record and social sharing.</li>
            </ul>
          </section>

          {/* 3. CRITICAL ACADEMIC DISCLAIMER */}
          <section className="p-6 rounded-2xl bg-red-50 dark:bg-red-950/30 border-2 border-red-300 dark:border-red-900/60">
            <h2 className="text-xl font-black mb-3 text-red-700 dark:text-red-400 uppercase tracking-tight flex items-center gap-2">
              <AlertTriangle size={20} />
              <span>3. Academic Responsibility &amp; Debarment Disclaimer</span>
            </h2>
            <p className="font-bold text-red-900 dark:text-red-200">
              PLEASE READ CAREFULLY: BUNKCALC IS NOT AN OFFICIAL UNIVERSITY REGISTRAR OR INSTITUTIONAL ERP SYSTEM.
            </p>
            <div className="mt-3 space-y-2 text-xs sm:text-sm text-red-800 dark:text-red-300">
              <p>
                • You, as a student, remain exclusively and individually responsible for fulfilling your educational institution&apos;s statutory attendance mandates (such as 75%, 80%, or 85% guidelines enforced by your college, university, UGC, or AICTE).
              </p>
              <p>
                • BunkCalc computes estimates solely based on manual user inputs and configured parameters. Discrepancies may arise from professor administrative overrides, unnotified extra classes, medical leave processing delays, faculty strike days, or university ERP calculation rules.
              </p>
              <p>
                • In no circumstance shall BunkCalc or its developer be liable for any academic sanctions, exam debarments, loss of hall tickets, grade penalties, semester year-backs, or disciplinary hearings. You must always cross-check your official college portal before skipping lectures.
              </p>
            </div>
          </section>

          {/* 4. Satirical Content & Meme Roasts Disclaimer */}
          <section className="p-6 rounded-2xl bg-purple-50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-900/50">
            <h2 className="text-xl font-black mb-3 text-purple-800 dark:text-purple-300 uppercase tracking-tight flex items-center gap-2">
              <ShieldAlert size={18} />
              <span>4. Satirical Content &amp; Meme Roast Disclaimer</span>
            </h2>
            <p>
              BunkCalc includes optional humorous and satirical features, including &quot;Meme Roast Mode&quot;, student tier cards (&quot;Academic Weapon&quot;, &quot;Debarred Final Boss&quot;), and humorous status toasts.
            </p>
            <p className="mt-2 text-xs sm:text-sm">
              These roasts and notices (e.g. <em>&quot;the professor is drawing a red circle around your roll number&quot;</em>) are purely hyperbolic student humor and motivational entertainment. They do not constitute official university correspondence, formal warnings, or real-world disciplinary notices. All characterizations refer strictly and generically to &quot;the professor&quot; with zero intent to identify or disparage specific faculty members.
            </p>
          </section>

          {/* 5. Disclaimer of Warranties */}
          <section>
            <h2 className="text-xl font-black mb-3 text-slate-900 dark:text-white uppercase tracking-tight">
              5. Disclaimer of Warranties (&quot;AS IS&quot;)
            </h2>
            <p className="uppercase text-xs font-mono font-bold leading-relaxed text-slate-700 dark:text-slate-300">
              THE APPLICATION IS PROVIDED ON AN &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; BASIS WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED. WE DO NOT WARRANT THAT THE CALCULATIONS WILL BE 100% UNINTERRUPTED, BUG-FREE, OR ACCREDITED BY ANY UNIVERSITY.
            </p>
          </section>

          {/* 6. Limitation of Liability */}
          <section>
            <h2 className="text-xl font-black mb-3 text-slate-900 dark:text-white uppercase tracking-tight">
              6. Limitation of Liability
            </h2>
            <p>
              To the absolute maximum extent permitted under applicable law, in no event shall PinecoXZ, BunkCalc, or project contributors be held liable for any direct, indirect, incidental, punitive, or consequential damages resulting from lost attendance data, missed class notifications, device failures, or institutional penalties.
            </p>
          </section>

          {/* 7. User Responsibilities */}
          <section>
            <h2 className="text-xl font-black mb-3 text-slate-900 dark:text-white uppercase tracking-tight flex items-center gap-2">
              <CheckCircle size={18} />
              <span>7. User Conduct &amp; Responsibilities</span>
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
              <li>Input accurate class timings and calendar dates to ensure reliable mathematical modeling.</li>
              <li>Periodically export backups (JSON) using Settings &gt; Data Management to prevent data loss upon clearing cache or upgrading phones.</li>
              <li>Respect institutional honor codes and academic integrity policies.</li>
              <li>Do not attempt to reverse engineer or repackage malicious clones of the application.</li>
            </ul>
          </section>

          {/* 8. Governing Law */}
          <section>
            <h2 className="text-xl font-black mb-3 text-slate-900 dark:text-white uppercase tracking-tight">
              8. Governing Law &amp; Jurisdiction
            </h2>
            <p className="text-xs sm:text-sm">
              These Terms shall be governed by and construed in accordance with the laws of India. Any legal disputes arising out of the application shall be subject to the exclusive jurisdiction of the courts located in Bhubaneswar, Odisha, India.
            </p>
          </section>

          {/* 9. Contact */}
          <section className="p-6 bg-slate-100 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 text-center">
            <h3 className="text-lg font-black text-slate-900 dark:text-white uppercase mb-2">Legal &amp; Policy Contacts</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
              For administrative inquiries, formal questions, or compliance notices, please contact:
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
