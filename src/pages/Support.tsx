import { Mobile, CheckCircle, Download } from 'reicon-react';
import { useLatestRelease } from '../lib/useLatestRelease';

export default function Support() {
  const { apkUrl, version } = useLatestRelease();
  return (
    <div className="pt-28 sm:pt-32 pb-24 px-4 sm:px-6 min-h-screen relative overflow-hidden">
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[38rem] h-[22rem] bg-blue-500/10 dark:bg-blue-500/12 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 font-mono text-[11px] font-bold uppercase tracking-widest mb-4">
            Setup &amp; Troubleshooting
          </span>
          <h1 className="text-4xl sm:text-5xl font-black mb-4 tracking-tight text-slate-900 dark:text-white">
            Support Center
          </h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
            Everything you need to sideload BunkCalc, enable exact class reminders, pin home screen widgets, and share timetables offline.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">
          {/* Setup Guide */}
          <div id="setup" className="scroll-mt-28">
            <h2 className="text-2xl font-black mb-6 text-slate-900 dark:text-white flex items-center gap-3 tracking-tight">
              <span className="w-10 h-10 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 flex items-center justify-center">
                <Mobile size={20} weight="Filled" />
              </span>
              <span>Quick Install Guide</span>
            </h2>

            <div className="space-y-4">
              {[
                {
                  step: '01',
                  title: 'Download the APK',
                  text: 'Grab the latest BunkCalc.apk directly from GitHub Releases using any download button on the site.',
                },
                {
                  step: '02',
                  title: 'Allow Browser Install',
                  text: 'Android will prompt you to allow installs from your browser or file manager. Enable it cleanly for this APK.',
                },
                {
                  step: '03',
                  title: 'Import Your Timetable',
                  text: 'Scan a timetable photo/PDF, scan a classmate’s Section QR code, or load a .bunkcalc file in seconds.',
                },
                {
                  step: '04',
                  title: 'Enable Exact Alarms & Widgets',
                  text: 'Allow Notification and Exact Alarm permissions for pre-class reminders, and pin BunkCalc widgets to your home screen.',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="glass-panel rounded-3xl p-5 sm:p-6 flex gap-4 items-start"
                >
                  <div className="w-10 h-10 rounded-2xl glass-well flex-shrink-0 flex items-center justify-center font-mono tabular-nums font-bold text-xs text-blue-600 dark:text-blue-400">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white mb-1 text-base">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}

              <div className="pt-2">
                <a
                  href={apkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-3.5 rounded-2xl text-sm shadow-lg shadow-blue-600/25 active:scale-[0.98] transition-all"
                >
                  <Download size={18} weight="Filled" />
                  <span>Download BunkCalc APK v{version}</span>
                </a>
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div id="faq" className="scroll-mt-28">
            <h2 className="text-2xl font-black mb-6 text-slate-900 dark:text-white flex items-center gap-3 tracking-tight">
              <span className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 flex items-center justify-center">
                <CheckCircle size={20} weight="Filled" />
              </span>
              <span>Common Questions</span>
            </h2>
            <div className="space-y-4">
              {[
                {
                  q: 'Is BunkCalc free to use?',
                  a: 'Yes. BunkCalc has zero ads, zero subscriptions, and no paywalled calculators or widgets.',
                },
                {
                  q: 'Is my attendance data private?',
                  a: 'Completely. BunkCalc stores your timetable and attendance locally on your device. Optional AI timetable/calendar scanning uploads only the document pages you choose—never your attendance history.',
                },
                {
                  q: 'How do 2-hour Lab blocks work?',
                  a: 'Consecutive same-day lab hours automatically consolidate into a single 2-hour lab card (for example 14:00 – 16:00). One tap marks attendance while weighing it as 2 sessions in your percentage math.',
                },
                {
                  q: 'How can my classmates copy my timetable?',
                  a: 'Open Settings → Manage Subjects → Share Section QR. Classmates can scan your QR code offline using the in-app camera scanner or import the generated .bunkcalc file.',
                },
                {
                  q: 'What happens if I switch phones?',
                  a: 'Export a JSON backup in Settings → Data Management and import it on your new Android device to restore all subjects, holidays, and attendance records.',
                },
                {
                  q: 'Why am I not receiving class reminders?',
                  a: 'Make sure Notification and Exact Alarm permissions are enabled. On MIUI/ColorOS/HyperOS devices, disable aggressive battery restrictions for BunkCalc.',
                },
              ].map((item, idx) => (
                <div key={idx} className="glass-panel rounded-3xl p-5 sm:p-6">
                  <h3 className="font-bold text-slate-900 dark:text-white mb-2 text-base">
                    {item.q}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
