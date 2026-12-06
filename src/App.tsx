import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import { ThemeProvider } from './context/ThemeContext';
import Home from './pages/Home';

const About = lazy(() => import('./pages/About'));
const EcosystemPage = lazy(() => import('./pages/Ecosystem'));
const TokenPage = lazy(() => import('./pages/Token'));
const TokenomicsPage = lazy(() => import('./pages/Tokenomics'));
const MiningPage = lazy(() => import('./pages/Mining'));
const RoadmapPage = lazy(() => import('./pages/Roadmap'));
const TransparencyPage = lazy(() => import('./pages/Transparency'));
const SecurityPage = lazy(() => import('./pages/Security'));
const NewsPage = lazy(() => import('./pages/News'));
const FAQPage = lazy(() => import('./pages/Faq'));
const ContactPage = lazy(() => import('./pages/Contact'));
const WhitepaperPage = lazy(() => import('./pages/Whitepaper'));

export default function App() {
  const [lang, setLang] = useState<'en' | 'fr'>(() => {
    return (localStorage.getItem('lang') as 'en' | 'fr') || 'en';
  });

  useEffect(() => {
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = () => setLang(l => l === 'en' ? 'fr' : 'en');

  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen bg-white text-[#172033] flex flex-col dark:bg-[#0a0f1a] dark:text-[#f1f5f9] transition-colors">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#1746D2] focus:text-white focus:rounded-lg focus:font-semibold"
          >
            {lang === 'en' ? 'Skip to main content' : 'Aller au contenu principal'}
          </a>
          <Navbar lang={lang} toggleLang={toggleLang} />
          <ScrollToTop />
          <main id="main-content" className="flex-grow pt-20">
            <Suspense
              fallback={
                <div className="min-h-[60vh] flex items-center justify-center">
                  <div className="w-8 h-8 border-4 border-[#1746D2] border-t-transparent rounded-full animate-spin" aria-label={lang === 'en' ? 'Loading page' : 'Chargement de la page'} />
                </div>
              }
            >
              <Routes>
                <Route path="/" element={<Home lang={lang} />} />
                <Route path="/about" element={<About lang={lang} />} />
                <Route path="/ecosystem" element={<EcosystemPage lang={lang} />} />
                <Route path="/token" element={<TokenPage lang={lang} />} />
                <Route path="/tokenomics" element={<TokenomicsPage lang={lang} />} />
                <Route path="/mining" element={<MiningPage lang={lang} />} />
                <Route path="/roadmap" element={<RoadmapPage lang={lang} />} />
                <Route path="/transparency" element={<TransparencyPage lang={lang} />} />
                <Route path="/security" element={<SecurityPage lang={lang} />} />
                <Route path="/news" element={<NewsPage lang={lang} />} />
                <Route path="/faq" element={<FAQPage lang={lang} />} />
                <Route path="/contact" element={<ContactPage lang={lang} />} />
                <Route path="/whitepaper" element={<WhitepaperPage lang={lang} />} />
              </Routes>
            </Suspense>
          </main>
          <Footer lang={lang} />
        </div>
      </Router>
    </ThemeProvider>
  );
}
