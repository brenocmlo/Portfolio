import { useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import projectsData from '../data/projects.json';

type LocalizedText = string | { 'pt-BR': string; en: string };

interface CaseStudyBlock {
  problem: string;
  architecture: string[];
  outcome: string;
}

interface ProjectItem {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  impact?: LocalizedText;
  description: LocalizedText;
  caseStudy?: { 'pt-BR': CaseStudyBlock; en: CaseStudyBlock };
  image: string | null;
  visualType?: 'etl-pipeline' | 'ai-workflow';
  tags: string[];
  accent?: string;
  link: string | null;
  category: 'sites' | 'systems' | 'data';
  featured?: boolean;
}

const FRAME_STYLES: Record<string, { bg: string; badge: string }> = {
  emerald: {
    bg: 'bg-emerald-950/70 border-emerald-500/25',
    badge: 'text-emerald-300 bg-emerald-500/10 border-emerald-500/25',
  },
  amber: {
    bg: 'bg-amber-950/60 border-amber-500/25',
    badge: 'text-amber-300 bg-amber-500/10 border-amber-500/25',
  },
  cyan: {
    bg: 'bg-sky-950/60 border-sky-500/25',
    badge: 'text-sky-300 bg-sky-500/10 border-sky-500/25',
  },
  purple: {
    bg: 'bg-violet-950/60 border-violet-500/25',
    badge: 'text-violet-300 bg-violet-500/10 border-violet-500/25',
  },
  indigo: {
    bg: 'bg-indigo-950/60 border-indigo-500/25',
    badge: 'text-indigo-300 bg-indigo-500/10 border-indigo-500/25',
  },
};

function pickLocalized(value: LocalizedText | undefined, isEn: boolean): string {
  if (!value) return '';
  if (typeof value === 'string') return value;
  return isEn ? (value.en || value['pt-BR']) : (value['pt-BR'] || value.en);
}

function DataDiagramCover({ type }: { type: 'etl-pipeline' | 'ai-workflow' }) {
  if (type === 'etl-pipeline') {
    return (
      <svg viewBox="0 0 560 190" className="w-full h-full" role="img" aria-label="Diagrama de pipeline ETL">
        <g fontFamily="JetBrains Mono, monospace" fontSize="11">
          <rect x="20" y="64" width="110" height="58" rx="8" fill="#0f172a" stroke="#34d399" strokeWidth="1.5" />
          <text x="75" y="89" fill="#f8fafc" textAnchor="middle" fontWeight="600">SQL Server</text>
          <text x="75" y="106" fill="#94a3b8" textAnchor="middle" fontSize="9.5">Extração</text>

          <line x1="130" y1="93" x2="162" y2="93" stroke="#34d399" strokeWidth="1.5" strokeDasharray="3 3" />
          <polygon points="162,89 170,93 162,97" fill="#34d399" />

          <rect x="172" y="54" width="136" height="78" rx="8" fill="#0f172a" stroke="#2dd4bf" strokeWidth="1.5" />
          <text x="240" y="82" fill="#f8fafc" textAnchor="middle" fontWeight="600">Data Manager</text>
          <text x="240" y="99" fill="#5eead4" textAnchor="middle">+ RStudio</text>
          <text x="240" y="116" fill="#94a3b8" textAnchor="middle" fontSize="9.5">Saneamento &amp; ETL</text>

          <line x1="308" y1="78" x2="360" y2="52" stroke="#2dd4bf" strokeWidth="1.5" />
          <line x1="308" y1="108" x2="360" y2="134" stroke="#2dd4bf" strokeWidth="1.5" />

          <rect x="364" y="24" width="174" height="54" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="451" y="48" fill="#f8fafc" textAnchor="middle" fontWeight="600">Power BI (RAS)</text>
          <text x="451" y="65" fill="#94a3b8" textAnchor="middle" fontSize="9.5">Indicadores operacionais</text>

          <rect x="364" y="108" width="174" height="54" rx="8" fill="#0f172a" stroke="#34d399" strokeWidth="1.5" />
          <text x="451" y="132" fill="#f8fafc" textAnchor="middle" fontWeight="600">Ofícios Automáticos</text>
          <text x="451" y="149" fill="#94a3b8" textAnchor="middle" fontSize="9.5">Padronização + rastreio</text>
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 560 190" className="w-full h-full" role="img" aria-label="Diagrama de automação com IA">
      <g fontFamily="JetBrains Mono, monospace" fontSize="11">
        <rect x="20" y="34" width="118" height="48" rx="8" fill="#0f172a" stroke="#fbbf24" strokeWidth="1.5" />
        <text x="79" y="62" fill="#f8fafc" textAnchor="middle" fontWeight="600">Proposta PDF</text>

        <rect x="20" y="106" width="118" height="48" rx="8" fill="#0f172a" stroke="#fbbf24" strokeWidth="1.5" />
        <text x="79" y="134" fill="#f8fafc" textAnchor="middle" fontWeight="600">Contrato PDF</text>

        <line x1="138" y1="58" x2="184" y2="86" stroke="#fbbf24" strokeWidth="1.5" />
        <line x1="138" y1="130" x2="184" y2="102" stroke="#fbbf24" strokeWidth="1.5" />

        <rect x="186" y="58" width="144" height="72" rx="8" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.5" />
        <text x="258" y="88" fill="#f8fafc" textAnchor="middle" fontWeight="600">n8n + LLM</text>
        <text x="258" y="108" fill="#fcd34d" textAnchor="middle" fontSize="9.5">Análise comparativa</text>

        <line x1="330" y1="94" x2="368" y2="94" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="3 3" />
        <polygon points="368,90 376,94 368,98" fill="#fbbf24" />

        <rect x="378" y="48" width="162" height="92" rx="8" fill="#0f172a" stroke="#34d399" strokeWidth="1.5" />
        <text x="459" y="76" fill="#f8fafc" textAnchor="middle" fontWeight="600">Auditoria</text>
        <text x="459" y="96" fill="#94a3b8" textAnchor="middle" fontSize="9.5">Valores · Escopo</text>
        <text x="459" y="114" fill="#94a3b8" textAnchor="middle" fontSize="9.5">Prazos · Cláusulas</text>
      </g>
    </svg>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'data' | 'systems' | 'sites'>('all');
  const [showAll, setShowAll] = useState(false);
  const [openCaseId, setOpenCaseId] = useState<string | null>(null);
  const { t, i18n } = useTranslation();
  const isEn = i18n.language.startsWith('en');

  const allProjects = projectsData as ProjectItem[];
  const filtered = activeFilter === 'all'
    ? allProjects
    : allProjects.filter((p) => p.category === activeFilter);

  const visibleProjects =
    activeFilter === 'all' && !showAll ? filtered.slice(0, 4) : filtered;

  const filters = [
    { id: 'all' as const, label: t('projects.filters.all') },
    { id: 'data' as const, label: t('projects.filters.data') },
    { id: 'systems' as const, label: t('projects.filters.systems') },
    { id: 'sites' as const, label: t('projects.filters.sites') },
  ];

  return (
    <section id="projetos" aria-label={t('projects.title')} className="space-y-6">
      <div className="space-y-2">
        <h2 className="font-display font-bold text-2xl text-white tracking-tight">
          {t('projects.title')}
        </h2>
        <p className="text-sm text-slate-400 max-w-[60ch]">
          {t('projects.subtitle')}
        </p>
      </div>

      {/* Filters (>= 44px touch targets) */}
      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => {
          const active = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              onClick={() => {
                setActiveFilter(filter.id);
                setShowAll(false);
              }}
              className={`min-h-[44px] px-4 rounded-lg text-xs font-mono transition-colors border cursor-pointer ${
                active
                  ? 'bg-accent-teal text-bg-dark border-accent-teal font-semibold'
                  : 'bg-slate-900/60 text-slate-300 border-slate-800 hover:border-slate-600 hover:text-white'
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      {/* Pudding/Wattenberger-inspired bold project covers */}
      <div className="space-y-6">
        {visibleProjects.map((project, index) => {
          const frame = FRAME_STYLES[project.accent || 'cyan'] || FRAME_STYLES.cyan;
          const title = pickLocalized(project.title, isEn);
          const subtitle = pickLocalized(project.subtitle, isEn);
          const impact = pickLocalized(project.impact, isEn);
          const description = pickLocalized(project.description, isEn);
          const caseData = project.caseStudy ? (isEn ? project.caseStudy.en : project.caseStudy['pt-BR']) : null;
          const isExpanded = openCaseId === project.id;

          return (
            <article
              key={project.id}
              className="rounded-xl border border-slate-800/90 bg-bg-surface/70 overflow-hidden transition-colors hover:border-slate-700"
            >
              {/* Colored visual cover frame */}
              <div className={`p-4 sm:p-5 border-b ${frame.bg}`}>
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-300/90 mb-3">
                  <span>#{String(index + 1).padStart(2, '0')} · {subtitle}</span>
                  <span className="uppercase">{project.category === 'data' ? (isEn ? 'Data & AI' : 'Dados & IA') : project.category}</span>
                </div>

                {project.visualType ? (
                  <div className="rounded-lg bg-bg-darker/80 border border-slate-800/80 p-2 aspect-[16/6.5] flex items-center justify-center">
                    <DataDiagramCover type={project.visualType} />
                  </div>
                ) : project.image ? (
                  <div className="rounded-lg overflow-hidden border border-slate-800/80 aspect-[16/10] bg-[#0b1120]">
                    <img
                      src={project.image}
                      alt={title}
                      width={1200}
                      height={750}
                      decoding="async"
                      className={`w-full h-full ${project.id === 'arauco-turismo' ? 'object-contain' : 'object-cover object-top'}`}
                      loading="lazy"
                    />
                  </div>
                ) : null}
              </div>

              {/* Project content */}
              <div className="p-5 sm:p-6 space-y-3.5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="font-display font-bold text-xl text-white leading-snug">
                    {title}
                  </h3>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 min-h-[36px] text-xs font-mono text-accent-teal hover:underline shrink-0"
                    >
                      <span>{t('projects.explore')}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                {impact && (
                  <p className={`inline-block px-2.5 py-1 rounded-md text-xs font-mono border ${frame.badge}`}>
                    {impact}
                  </p>
                )}

                <p className="text-[14.5px] leading-relaxed text-slate-300">
                  {description}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-md text-xs font-mono text-slate-300 bg-slate-800/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {caseData && (
                    <button
                      onClick={() => setOpenCaseId(isExpanded ? null : project.id)}
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-lg text-xs font-mono text-accent-teal border border-teal-500/30 hover:bg-teal-500/10 transition-colors cursor-pointer"
                    >
                      <span>{isExpanded ? t('projects.caseStudyClose') : t('projects.caseStudyOpen')}</span>
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>
                  )}
                </div>

                {caseData && isExpanded && (
                  <div className="mt-4 pt-4 border-t border-slate-800 space-y-3 text-sm text-slate-300">
                    <div>
                      <span className="font-mono text-xs uppercase text-slate-400">{t('projects.problemLabel')}: </span>
                      <span>{caseData.problem}</span>
                    </div>
                    <div>
                      <span className="font-mono text-xs uppercase text-slate-400 block mb-1">{t('projects.architectureLabel')}:</span>
                      <ol className="list-decimal list-inside space-y-1 text-slate-200">
                        {caseData.architecture.map((step, i) => (
                          <li key={i}>{step}</li>
                        ))}
                      </ol>
                    </div>
                    <div>
                      <span className="font-mono text-xs uppercase text-accent-teal">{t('projects.outcomeLabel')}: </span>
                      <span className="text-slate-200">{caseData.outcome}</span>
                    </div>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {activeFilter === 'all' && filtered.length > 4 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="w-full min-h-[44px] px-4 rounded-lg text-sm font-mono text-slate-200 border border-slate-800 hover:border-slate-600 hover:bg-slate-900/60 transition-colors cursor-pointer"
        >
          {showAll
            ? t('projects.showLess')
            : t('projects.showAll', { count: filtered.length })}
        </button>
      )}
    </section>
  );
}
