import { useEffect, useState } from 'react';
import { Download, Languages, Mail } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import IsometricScene from './IsometricScene';

const SECTIONS = ['sobre', 'experiencia', 'projetos', 'agora', 'contato'] as const;

const ROLES_PT = [
  'Desenvolvedor Full-Stack',
  'Engenheiro de Dados & BI',
  'Automação & IA Aplicada',
];

const ROLES_EN = [
  'Full-Stack Developer',
  'Data Engineer & BI',
  'Applied AI & Automation',
];

function useTypewriter(words: string[]) {
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(words[0].length);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Even when Reduce Motion / Low Power Mode is active on mobile,
    // gently rotate between roles every 2.8s instead of freezing on the first one.
    if (prefersReduced) {
      const interval = window.setInterval(() => {
        setWordIdx((i) => {
          const next = (i + 1) % words.length;
          setCharIdx(words[next].length);
          return next;
        });
      }, 2800);
      return () => window.clearInterval(interval);
    }

    const current = words[wordIdx % words.length];
    let delay = deleting ? 36 : 68;

    if (!deleting && charIdx >= current.length) {
      delay = 1900;
    } else if (deleting && charIdx === 0) {
      delay = 320;
    }

    const timer = window.setTimeout(() => {
      if (!deleting && charIdx < current.length) {
        setCharIdx((c) => c + 1);
      } else if (!deleting && charIdx >= current.length) {
        setDeleting(true);
      } else if (deleting && charIdx > 0) {
        setCharIdx((c) => c - 1);
      } else {
        setDeleting(false);
        setWordIdx((i) => (i + 1) % words.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charIdx, deleting, wordIdx, words]);

  const activeWord = words[wordIdx % words.length];
  return activeWord.slice(0, Math.min(charIdx, activeWord.length));
}

export default function Hero() {
  const { t, i18n } = useTranslation();
  const [activeSection, setActiveSection] = useState<string>('sobre');
  const isEn = i18n.language.startsWith('en');
  const typedRole = useTypewriter(isEn ? ROLES_EN : ROLES_PT);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.1, 0.4] }
    );

    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const toggleLanguage = () => i18n.changeLanguage(isEn ? 'pt-BR' : 'en');
  const cvPath = isEn ? '/Curriculo_Breno_Tabosa_EN.pdf' : '/Curriculo_Breno_Tabosa.pdf';
  const cvDownloadName = isEn ? 'Breno_Tabosa_CV_EN.pdf' : 'Curriculo_Breno_Tabosa.pdf';

  const navItems = [
    { id: 'sobre', label: t('header.about') },
    { id: 'experiencia', label: t('header.experience') },
    { id: 'projetos', label: t('header.projects') },
    { id: 'agora', label: t('header.now') },
    { id: 'contato', label: t('header.contact') },
  ];

  return (
    <aside
      id="inicio"
      className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[40%] lg:max-w-[430px] lg:flex-col lg:justify-between lg:py-8 xl:py-12 pt-6 pb-6"
    >
      <div>
        <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-start gap-4 lg:gap-2">
          <div className="flex-1">
            <h1 className="font-display font-extrabold text-[clamp(2.1rem,3.5vw,2.85rem)] leading-[1.06] tracking-[-0.025em] text-white">
              Breno Tabosa
            </h1>

            <p className="mt-1.5 text-sm sm:text-base font-mono font-medium text-accent-teal min-h-[24px]" aria-live="polite">
              <span>{typedRole}</span>
              <span className="typewriter-cursor" aria-hidden="true" />
            </p>

            <p className="mt-0.5 text-sm text-slate-400">
              {t('hero.currentCompany')}
            </p>
          </div>

          {/* Personalized Animated Isometric Illustration */}
          <div className="w-48 sm:w-52 lg:w-44 xl:w-52 shrink-0 self-center sm:self-auto lg:self-start -my-2">
            <IsometricScene />
          </div>
        </div>

        <p className="mt-2.5 text-[14.5px] leading-relaxed text-slate-300 max-w-md">
          {t('hero.pitchPrefix')}
          <strong className="font-semibold text-white">{t('hero.pitchHighlight1')}</strong>
          {t('hero.pitchMiddle')}
          <strong className="font-semibold text-white">{t('hero.pitchHighlight2')}</strong>
          {t('hero.pitchSuffix')}
        </p>

        {/* Data-signature bar */}
        <div className="mt-4 max-w-sm">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-1.5">
            <span>{t('hero.dataSignalLabel')}</span>
            <span className="text-slate-500">40 · 40 · 20</span>
          </div>
          <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-slate-800/90 gap-0.5">
            <div className="w-[40%] bg-teal-400 rounded-l-full" title={t('hero.dataSignalWeb')} />
            <div className="w-[40%] bg-sky-400" title={t('hero.dataSignalData')} />
            <div className="w-[20%] bg-amber-400 rounded-r-full" title={t('hero.dataSignalAi')} />
          </div>
          <div className="mt-1.5 flex items-center gap-4 text-[11px] font-mono text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-teal-400" />
              {t('hero.dataSignalWeb')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-sky-400" />
              {t('hero.dataSignalData')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              {t('hero.dataSignalAi')}
            </span>
          </div>
        </div>

        {/* Mobile/Tablet Quick CTAs */}
        <div className="mt-5 flex flex-wrap items-center gap-3 lg:hidden">
          <a
            href="#projetos"
            className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg text-sm font-semibold text-bg-dark bg-accent-teal hover:bg-teal-300 transition-colors"
          >
            {t('hero.viewProjects')}
          </a>
          <a
            href={cvPath}
            download={cvDownloadName}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-lg text-sm font-medium text-slate-200 border border-slate-700 hover:border-slate-500 transition-colors"
          >
            <Download className="w-4 h-4 text-accent-teal" />
            {t('header.downloadCv')}
          </a>
        </div>

        {/* Desktop Vertical Navigation */}
        <nav aria-label="Navegação principal" className="hidden lg:block mt-4">
          <ul className="space-y-0.5">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`group flex items-center py-1 text-xs font-mono uppercase tracking-[0.14em] transition-colors ${
                      isActive ? 'text-white font-medium' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span
                      className={`mr-3 h-px transition-all duration-200 ${
                        isActive
                          ? 'w-10 bg-accent-teal'
                          : 'w-5 bg-slate-700 group-hover:w-8 group-hover:bg-slate-400'
                      }`}
                    />
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Bottom utilities: Single-row CV + Lang + GitHub / LinkedIn / Email (always visible on 720p+ laptops) */}
      <div className="mt-4 lg:mt-3 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-800/70">
        <div className="hidden lg:flex items-center gap-2">
          <a
            href={cvPath}
            download={cvDownloadName}
            className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 rounded-lg text-xs font-semibold text-bg-dark bg-accent-teal hover:bg-teal-300 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            {t('header.downloadCv')}
          </a>
          <button
            onClick={toggleLanguage}
            className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 rounded-lg text-xs font-mono text-slate-300 border border-slate-800 hover:border-slate-600 hover:text-white transition-colors cursor-pointer"
            aria-label="Alternar idioma"
          >
            <Languages className="w-3.5 h-3.5 text-accent-teal" />
            <span>{isEn ? 'EN' : 'PT'}</span>
          </button>
        </div>

        <div className="flex items-center gap-1 text-slate-300">
          <a
            href="https://github.com/brenocmlo"
            target="_blank"
            rel="noopener noreferrer"
            title="GitHub"
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg border border-slate-800/80 bg-slate-900/60 hover:border-accent-teal/60 hover:text-accent-teal transition-colors"
            aria-label="GitHub Profile"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
          </a>
          <a
            href="https://www.linkedin.com/in/breno-camelo"
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn"
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg border border-slate-800/80 bg-slate-900/60 hover:border-accent-teal/60 hover:text-accent-teal transition-colors"
            aria-label="LinkedIn Profile"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect width="4" height="12" x="2" y="9" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
          <a
            href="mailto:brenocmesquita@gmail.com"
            title="E-mail"
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg border border-slate-800/80 bg-slate-900/60 hover:border-accent-teal/60 hover:text-accent-teal transition-colors"
            aria-label="Email Breno"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </aside>
  );
}
