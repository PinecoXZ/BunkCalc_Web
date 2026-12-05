import { Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Support from './pages/Support';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import DownloadPage from './pages/Download';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowLeft } from 'reicon-react';
import { Analytics } from '@vercel/analytics/react';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.slice(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#080c14] text-slate-900 dark:text-slate-100 selection:bg-blue-500/30 selection:text-blue-200">
      <Navbar />
      <ScrollToTop />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/support" element={<Support />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/download" element={<DownloadPage />} />
          <Route path="/bunkcalc.apk" element={<DownloadPage />} />
          <Route
            path="*"
            element={
              <div className="pt-36 pb-24 px-6 min-h-[75vh] flex flex-col items-center justify-center text-center relative overflow-hidden">
                <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[28rem] h-[28rem] bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
                <div className="relative z-10 max-w-md glass-panel rounded-3xl p-8">
                  <span className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 mb-4">
                    404 • Route Not Found
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-black mb-3 tracking-tight text-slate-900 dark:text-white">
                    Wrong Lecture Hall.
                  </h1>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-8 leading-relaxed">
                    This route does not exist. Head back to BunkCalc to check your safe bunk margin or download the APK.
                  </p>
                  <Link
                    to="/"
                    className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-3 rounded-2xl text-sm shadow-lg shadow-blue-600/25 active:scale-[0.98] transition-all"
                  >
                    <ArrowLeft size={16} weight="Outline" />
                    <span>Back to Home</span>
                  </Link>
                </div>
              </div>
            }
          />
        </Routes>
      </main>
      <Footer />
      <Analytics />
    </div>
  );
}

export default App;
