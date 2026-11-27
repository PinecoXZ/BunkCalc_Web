import { Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Support from './pages/Support';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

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
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Navbar />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/support" element={<Support />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route
          path="*"
          element={
            <div className="pt-36 pb-24 px-6 min-h-[70vh] flex flex-col items-center justify-center text-center">
              <p className="text-xs font-mono font-black uppercase tracking-widest px-3 py-1 rounded-full bg-amber-400 text-slate-950 border border-slate-900 mb-4">
                404 • Page Not Found
              </p>
              <h1 className="text-4xl font-black mb-3 tracking-tight">Wrong Lecture Hall.</h1>
              <p className="text-slate-600 dark:text-slate-400 text-sm max-w-md mb-8">
                This route does not exist. Head back to the main BunkCalc page to calculate your safe bunks or download the APK.
              </p>
              <Link
                to="/"
                className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black px-6 py-3 rounded-xl text-sm border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
              >
                Back to Home
              </Link>
            </div>
          }
        />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
