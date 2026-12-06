import { Link } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import { Menu, X, Globe, ExternalLink, Moon, Sun, ChevronDown } from 'lucide-react';
import { translations } from '../translations';
import { useTheme } from '../context/ThemeContext';

interface Props {
  lang: 'en' | 'fr';
  toggleLang: () => void;
}

export default function Navbar({ lang, toggleLang }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const t = translations[lang].nav;
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMoreOpen(false);
        setIsOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const links = [
    { name: t.home, path: '/' },
    { name: t.about, path: '/about' },
    { name: t.ecosystem, path: '/ecosystem' },
    { name: t.token, path: '/token' },
    { name: t.tokenomics, path: '/tokenomics' },
  ];

  const moreLinks = [
    { name: t.mining, path: '/mining' },
    { name: t.roadmap, path: '/roadmap' },
    { name: t.transparency, path: '/transparency' },
    { name: t.security, path: '/security' },
    { name: t.news, path: '/news' },
    { name: t.faq, path: '/faq' },
    { name: t.whitepaper, path: '/whitepaper' },
    { name: t.contact, path: '/contact' },
  ];

  return (
    <nav
      aria-label={lang === 'en' ? 'Primary navigation' : 'Navigation principale'}
      className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-[#E5EAF2] dark:bg-[#0a1628]/90 dark:border-[#1e293b] transition-colors"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/assets/token_1767780195906-1jc-AAZZ.png"
            alt="ElyNova logo"
            width={40}
            height={40}
            className="w-10 h-10"
          />
          <span className="text-xl font-bold text-[#1746D2] dark:text-[#60a5fa]">ElyNova</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-sm font-medium text-[#475467] hover:text-[#1746D2] dark:text-slate-300 dark:hover:text-[#60a5fa] transition-colors"
            >
              {link.name}
            </Link>
          ))}

          <div
            ref={dropdownRef}
            className="relative group"
            onMouseEnter={() => setMoreOpen(true)}
            onMouseLeave={() => setMoreOpen(false)}
          >
            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-haspopup="true"
              aria-expanded={moreOpen}
              className="text-sm font-medium text-[#475467] group-hover:text-[#1746D2] dark:text-slate-300 dark:group-hover:text-[#60a5fa] flex items-center gap-1 py-2"
            >
              {lang === 'en' ? 'More' : 'Plus'}
              <ChevronDown size={14} aria-hidden="true" />
            </button>
            <div
              className={`absolute top-full right-0 pt-2 w-48 transition-all ${
                moreOpen ? 'opacity-100 visible' : 'opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible'
              }`}
            >
              <div className="bg-white border border-[#E5EAF2] rounded-xl shadow-xl py-2 dark:bg-[#0f1d32] dark:border-[#1e293b]">
                {moreLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMoreOpen(false)}
                    className="block px-4 py-2 text-sm text-[#475467] hover:bg-[#EFF4FF] hover:text-[#1746D2] dark:text-slate-300 dark:hover:bg-[#1e293b] dark:hover:text-[#60a5fa]"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={lang === 'en' ? 'Switch language to French' : 'Passer la langue en anglais'}
            className="p-2 text-[#475467] hover:bg-[#EFF4FF] rounded-lg transition-colors flex items-center gap-2 dark:text-slate-300 dark:hover:bg-[#1e293b]"
          >
            <Globe size={18} aria-hidden="true" />
            <span className="text-sm font-bold uppercase">{lang === 'en' ? 'FR' : 'EN'}</span>
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 text-[#475467] hover:bg-[#EFF4FF] dark:text-slate-300 dark:hover:bg-[#1e293b] rounded-lg transition-colors"
            aria-label={
              theme === 'dark'
                ? lang === 'en'
                  ? 'Switch to light theme'
                  : 'Passer au thème clair'
                : lang === 'en'
                  ? 'Switch to dark theme'
                  : 'Passer au thème sombre'
            }
          >
            {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          <a
            href="https://t.me/ElyNova_bot?start=ref_6628765249"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary py-2 px-5 text-sm"
          >
            {t.openApp}
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="lg:hidden p-2 text-[#172033] dark:text-[#f1f5f9] rounded-lg"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={
            isOpen
              ? lang === 'en'
                ? 'Close navigation menu'
                : 'Fermer le menu de navigation'
              : lang === 'en'
                ? 'Open navigation menu'
                : 'Ouvrir le menu de navigation'
          }
        >
          {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden bg-white border-b border-[#E5EAF2] px-6 py-8 flex flex-col gap-5 dark:bg-[#0f1d32] dark:border-[#1e293b] max-h-[calc(100vh-5rem)] overflow-y-auto"
        >
          {[...links, ...moreLinks].map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="text-lg font-semibold text-[#172033] dark:text-[#f1f5f9]"
            >
              {link.name}
            </Link>
          ))}
          <div className="flex flex-col gap-4 pt-4 border-t border-[#E5EAF2] dark:border-[#1e293b]">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => { toggleLang(); setIsOpen(false); }}
                className="flex items-center gap-2 text-[#172033] font-semibold dark:text-[#f1f5f9]"
              >
                <Globe size={20} aria-hidden="true" />
                {lang === 'en' ? 'Switch to French' : 'Passer en Anglais'}
              </button>
              <button
                type="button"
                onClick={() => { toggleTheme(); setIsOpen(false); }}
                className="ml-auto p-2 text-[#475467] hover:bg-[#EFF4FF] dark:text-slate-300 dark:hover:bg-[#1e293b] rounded-lg transition-colors"
                aria-label={
                  theme === 'dark'
                    ? lang === 'en'
                      ? 'Switch to light theme'
                      : 'Passer au thème clair'
                    : lang === 'en'
                      ? 'Switch to dark theme'
                      : 'Passer au thème sombre'
                }
              >
                {theme === 'dark' ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
              </button>
            </div>
            <a
              href="https://t.me/ElyNova_bot?start=ref_6628765249"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full"
            >
              {t.openApp}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
