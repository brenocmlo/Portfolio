import { useState, useEffect } from 'react';
import { Menu, X, Download, Languages } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: t('header.about'), href: '#sobre' },
    { label: t('header.experience'), href: '#experiencia' },
    { label: t('header.projects'), href: '#projetos' },
    { label: t('header.now'), href: '#agora' },
    { label: t('header.contact'), href: '#contato' },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const toggleLanguage = () => {
    const nextLang = i18n.language.startsWith('en') ? 'pt-BR' : 'en';
    i18n.changeLanguage(nextLang);
  };

  const isEn = i18n.language.startsWith('en');
  const cvPath = isEn ? '/Curriculo_Breno_Tabosa_EN.pdf' : '/Curriculo_Breno_Tabosa.pdf';
  const cvDownloadName = isEn ? 'Breno_Tabosa_CV_EN.pdf' : 'Curriculo_Breno_Tabosa.pdf';

  return (
    <header
      className={`lg:hidden sticky top-0 z-40 w-full transition-colors duration-200 ${
        isScrolled
          ? 'bg-bg-dark/90 backdrop-blur-md border-b border-slate-800/80'
          : 'bg-bg-dark/60 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-3">
        <a href="#inicio" className="font-display font-bold text-lg tracking-tight text-white shrink-0">
          Breno<span className="text-accent-teal">.</span>Tabosa
        </a>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleLanguage}
            className="inline-flex items-center justify-center gap-1.5 min-w-[44px] min-h-[44px] px-3 rounded-lg text-xs font-mono text-slate-300 border border-slate-800 hover:border-slate-600 hover:text-white transition-colors cursor-pointer"
            aria-label="Alternar idioma"
          >
            <Languages className="w-4 h-4 text-accent-teal" />
            <span>{isEn ? 'EN' : 'PT'}</span>
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/60 transition-colors cursor-pointer"
            aria-label={isMobileMenuOpen ? t('header.ariaCloseMenu') : t('header.ariaOpenMenu')}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Drawer */}
      {isMobileMenuOpen && (
        <div className="bg-bg-dark/95 backdrop-blur-lg border-b border-slate-800 px-6 md:px-10 py-4 space-y-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleScrollTo(e, item.href)}
              className="flex items-center min-h-[44px] text-base font-medium text-slate-200 hover:text-accent-teal transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-3 mt-2 border-t border-slate-800">
            <a
              href={cvPath}
              download={cvDownloadName}
              className="inline-flex items-center justify-center gap-2 w-full min-h-[44px] px-4 rounded-lg text-sm font-semibold text-bg-dark bg-accent-teal hover:bg-teal-300 transition-colors"
            >
              <Download className="w-4 h-4" />
              {t('header.downloadCv')}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
