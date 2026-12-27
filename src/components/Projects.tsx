import { useState, type ReactNode } from 'react';
import { Bot, Calendar, Scale, Sparkles, Globe, ArrowRight, Crown, Plane, Building2, Database, Code2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
// @ts-ignore
import MagicBento from './MagicBento';
import projectsData from '../data/projects.json';

type LocalizedText = string | { 'pt-BR': string; en: string };

interface ProjectItem {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  image: string | null;
  tags: string[];
  icon?: string;
  accent?: string;
  link: string | null;
  category: 'sites' | 'systems' | 'data';
  source?: string;
}

const ACCENT_STYLES: Record<string, { color: string; glowColor: string; iconColor: string }> = {
  cyan: {
    color: 'hover:border-accent-cyan/40 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]',
    glowColor: '6, 182, 212',
    iconColor: 'text-accent-cyan',
  },
  amber: {
    color: 'hover:border-amber-400/40 hover:shadow-[0_0_30px_rgba(251,191,36,0.15)]',
    glowColor: '251, 191, 36',
    iconColor: 'text-amber-400',
  },
  purple: {
    color: 'hover:border-accent-purple/40 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]',
    glowColor: '168, 85, 247',
    iconColor: 'text-accent-purple',
  },
  indigo: {
    color: 'hover:border-accent-indigo/40 hover:shadow-[0_0_30px_rgba(99,102,241,0.15)]',
    glowColor: '99, 102, 241',
    iconColor: 'text-accent-indigo',
  },
  emerald: {
    color: 'hover:border-emerald-400/40 hover:shadow-[0_0_30px_rgba(52,211,153,0.15)]',
    glowColor: '52, 211, 153',
    iconColor: 'text-emerald-400',
  },
};

function renderIcon(name: string | undefined, className: string): ReactNode {
  switch (name) {
    case 'building': return <Building2 className={className} />;
    case 'crown': return <Crown className={className} />;
    case 'bot': return <Bot className={className} />;
    case 'calendar': return <Calendar className={className} />;
    case 'scale': return <Scale className={className} />;
    case 'globe': return <Globe className={className} />;
    case 'sparkles': return <Sparkles className={className} />;
    case 'plane': return <Plane className={className} />;
    case 'database': return <Database className={className} />;
    default: return <Code2 className={className} />;
  }
}

function pickLocalized(value: LocalizedText, isEn: boolean): string {
  if (typeof value === 'string') return value;
  return isEn ? (value.en || value['pt-BR']) : (value['pt-BR'] || value.en);
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'sites' | 'systems' | 'data'>('all');
  const { t, i18n } = useTranslation();
  const isEn = i18n.language.startsWith('en');

  const projects = (projectsData as ProjectItem[]).map((item) => {
    const accent = ACCENT_STYLES[item.accent || 'cyan'] || ACCENT_STYLES.cyan;
    return {
      ...item,
      title: pickLocalized(item.title, isEn),
      subtitle: pickLocalized(item.subtitle, isEn),
      description: pickLocalized(item.description, isEn),
      icon: renderIcon(item.icon, `w-5 h-5 ${accent.iconColor}`),
      color: accent.color,
      glowColor: accent.glowColor,
    };
  });

  const hasDataProjects = projects.some((p) => p.category === 'data');

  const filters = [
    { id: 'all' as const, label: t('projects.filters.all') },
    { id: 'systems' as const, label: t('projects.filters.systems') },
    { id: 'sites' as const, label: t('projects.filters.sites') },
    ...(hasDataProjects ? [{ id: 'data' as const, label: isEn ? 'Data & AI' : 'Dados & IA' }] : []),
  ];

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="projetos" className="py-24 relative overflow-hidden bg-bg-darker/40">

      {/* Background Glow */}
      <div className="absolute top-[40%] left-1/2 transform -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-accent-indigo/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="font-display font-extrabold text-3xl md:text-5xl text-white mb-4">
            {t('projects.title')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-accent-indigo">{t('projects.destaque')}</span>
          </h2>
          <div className="w-12 h-1.5 bg-accent-cyan mx-auto rounded-full" />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`min-h-[44px] px-6 py-2.5 rounded-xl text-xs md:text-sm font-bold uppercase tracking-wider transition-all duration-300 border cursor-pointer ${
                activeFilter === filter.id
                  ? 'bg-gradient-to-r from-accent-cyan to-accent-indigo text-white border-transparent shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:scale-102'
                  : 'bg-white/5 border-white/5 hover:border-white/10 hover:bg-white/10 text-slate-400 hover:text-white'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Projects Grid using MagicBento */}
        <MagicBento
          cards={filteredProjects}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          enableTilt={true}
          enableMagnetism={true}
          enableStars={true}
          enableBorderGlow={true}
          enableSpotlight={true}
          renderCardContent={(project: any) => (
            <div className={`flex flex-col h-full bg-[#111827]/40 rounded-3xl glass-panel border-white/5 transition-all duration-300 ${project.color.replace('hover:', '')}`}>
              {/* Card Image Container */}
              {project.image && (
                <div className="relative overflow-hidden aspect-video border-b border-white/5">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-darker via-bg-darker/20 to-transparent opacity-60" />
                </div>
              )}

              {/* Card Text Content */}
              <div className="p-8 flex flex-col flex-grow">
                {/* Badge Icon / Subtitle */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-2 rounded-lg bg-white/5 shrink-0">
                    {project.icon}
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    {project.subtitle}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-display font-bold text-2xl text-white mb-4 transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-slate-350 text-sm md:text-base leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>

                {/* Technology Badges */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag: string) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-lg text-xs font-semibold text-slate-300 bg-white/5 border border-white/5 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Card Action Link */}
                {project.link ? (
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent-cyan group/link cursor-pointer hover:underline pt-4 border-t border-white/5 mt-auto">
                    <span>{t('projects.explore')}</span>
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </a>
                ) : (
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 pt-4 border-t border-white/5 mt-auto">
                    <span>{t('projects.explore')}</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                )}
              </div>
            </div>
          )}
        />

      </div>
    </section>
  );
}
