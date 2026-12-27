import { useTranslation } from 'react-i18next';

export default function Experience() {
  const { t } = useTranslation();

  const experiences = [
    {
      role: t('experience.gogroup.role'),
      company: t('experience.gogroup.company'),
      period: t('experience.gogroup.period'),
      bullets: [t('experience.gogroup.bullet1'), t('experience.gogroup.bullet2')],
      skills: ['B2B', 'Dados & KPIs', t('about.skills.automation')],
    },
    {
      role: t('experience.bnb.role'),
      company: t('experience.bnb.company'),
      period: t('experience.bnb.period'),
      bullets: [
        t('experience.bnb.bullet1'),
        t('experience.bnb.bullet2'),
        t('experience.bnb.bullet3'),
      ],
      skills: ['Power BI', 'SQL Server', 'RStudio', 'Data Manager', 'ETL'],
    },
    {
      role: t('experience.obraminds.role'),
      company: t('experience.obraminds.company'),
      period: t('experience.obraminds.period'),
      bullets: [t('experience.obraminds.bullet1'), t('experience.obraminds.bullet2')],
      skills: ['Next.js', 'TypeScript', 'n8n', 'IA Aplicada'],
    },
    {
      role: t('experience.freelancer.role'),
      company: t('experience.freelancer.company'),
      period: t('experience.freelancer.period'),
      bullets: [t('experience.freelancer.bullet1'), t('experience.freelancer.bullet2')],
      skills: ['React', 'Next.js', 'Node.js', 'Supabase', 'Ollama'],
    },
  ];

  return (
    <section id="experiencia" aria-label={t('experience.title')} className="space-y-8">
      <h2 className="font-display font-bold text-2xl text-white tracking-tight">
        {t('experience.title')}
      </h2>

      <ol className="space-y-10">
        {experiences.map((exp) => (
          <li
            key={exp.company + exp.role}
            className="group grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-5 pb-8 border-b border-slate-800/70 last:border-b-0 last:pb-0"
          >
            <div className="sm:col-span-3 pt-0.5 text-xs font-mono text-slate-400 uppercase tracking-wide">
              {exp.period}
            </div>

            <div className="sm:col-span-9 space-y-3">
              <div>
                <h3 className="font-display font-semibold text-lg text-white leading-snug">
                  {exp.role}
                </h3>
                <p className="text-sm font-medium text-accent-teal mt-0.5">
                  {exp.company}
                </p>
              </div>

              <ul className="space-y-2 text-[14.5px] leading-relaxed text-slate-300">
                {exp.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span className="text-slate-500 select-none">–</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {exp.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-0.5 rounded-full text-xs font-mono text-teal-200/90 bg-teal-400/10"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
