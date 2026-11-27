import { Mobile, CheckCircle } from 'reicon-react';

export default function Support() {
  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 min-h-screen bg-amber-50/50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-3 py-1 rounded-full bg-amber-400 text-slate-950 font-mono text-xs font-black uppercase tracking-wider mb-4 border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
            SURVIVAL MANUAL
          </div>
          <h1 className="text-4xl sm:text-5xl font-black mb-4 tracking-tight dark:text-white">Support Center</h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto font-medium">
            Everything you need to get BunkCalc running smoothly on your device.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Setup Guide */}
          <div id="setup" className="scroll-mt-32">
            <h2 className="text-2xl sm:text-3xl font-black mb-8 dark:text-white flex items-center gap-3">
              <span className="p-2 rounded-xl bg-amber-400 text-slate-950 border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                <Mobile size={24} />
              </span>
              Setup Guide
            </h2>
            <div className="space-y-5">
              {[
                { step: "1", title: "Download APK", text: "Click any download button on our site to get the latest BunkCalc.apk file." },
                { step: "2", title: "Enable Sideloading", text: "Android will prompt you to 'Allow installation from this source'. Toggle this on for your browser or file manager." },
                { step: "3", title: "Install & Launch", text: "Open the downloaded file and click 'Install'. Once finished, launch BunkCalc from your app drawer." },
                { step: "4", title: "Grant Permissions", text: "For the best experience, allow Notification and Alarm permissions so you never miss a class reminder." }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 p-6 bg-white dark:bg-slate-900 rounded-2xl border-2 border-slate-900 dark:border-slate-700 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.08)]">
                  <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 border-2 border-slate-900 flex-shrink-0 flex items-center justify-center font-black font-mono text-lg">
                    {item.step}
                  </div>
                  <div>
                    <h4 className="font-black dark:text-white mb-1 text-lg">{item.title}</h4>
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed font-medium">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ */}
          <div id="faq" className="scroll-mt-32">
            <h2 className="text-2xl sm:text-3xl font-black mb-8 dark:text-white flex items-center gap-3">
              <span className="p-2 rounded-xl bg-emerald-400 text-slate-950 border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                <CheckCircle size={24} />
              </span>
              Common Questions
            </h2>
            <div className="space-y-5">
              {[
                { q: "Is BunkCalc free to use?", a: "Absolutely. BunkCalc is a community project for students. There are no ads, no subscriptions, and no hidden costs." },
                { q: "Is my data private?", a: "100%. BunkCalc doesn't have a backend. All your data stays on your phone. If you delete the app, your data is gone unless you've exported a backup." },
                { q: "How accurate is the 'Safe to Bunk' logic?", a: "The logic is based on semester-forward calculations and your institution's target attendance threshold (default 75%). It gives a mathematically precise bunk budget." },
                { q: "What happens if I change my phone?", a: "You can use the 'Export Data' feature in settings to save a .json file. Simply 'Import' that file on your new device to restore everything." },
                { q: "Does it support Lab classes?", a: "Yes! You can mark a subject as a Lab to display it as a 2-hour block on your timetable with a 'Lab' label. In attendance calculations, each lab class counts as 2 sessions." },
                { q: "Why can't I connect BunkCalc to my college SAP or ERP portal?", a: "BunkCalc is a privacy-first offline tool that does not store or request your college credentials. Direct portal integration would require storing sensitive passwords. Manual tracking ensures 100% credential security." },
                { q: "Why am I not getting notifications?", a: "Ensure you've granted 'Exact Alarm' and 'Notification' permissions. Some Android skins (like MIUI) might require you to allow 'Autostart' for the app." }
              ].map((item, idx) => (
                <div key={idx} className="bg-white dark:bg-slate-900 p-6 sm:p-7 rounded-2xl border-2 border-slate-900 dark:border-slate-700 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.08)]">
                  <h4 className="font-black dark:text-white mb-2 text-lg">{item.q}</h4>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed font-medium">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
