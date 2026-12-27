import { useTranslation } from 'react-i18next';

export default function About() {
  const { t } = useTranslation();

  const skillRows = [
    {
      label: t('about.stackWeb'),
      items: ['TypeScript', 'React', 'Next.js', 'Node.js', 'Vite', 'Tailwind CSS'],
    },
    {
      label: t('about.stackData'),
      items: ['SQL Server', 'R (RStudio)', 'Power BI', 'Data Manager', t('about.skills.etl')],
    },
    {
      label: t('about.stackAi'),
      items: ['n8n', t('about.skills.localLlm'), 'Gemini API', 'RESTful APIs'],
    },
    {
      label: t('about.stackInfra'),
      items: ['PostgreSQL', 'Supabase', 'Prisma ORM', 'GitHub Actions', 'Vercel'],
    },
  ];

  return (
    <section id="sobre" aria-label={t('about.title')} className="space-y-8">
      <h2 className="font-display font-bold text-2xl text-white tracking-tight">
        {t('about.title')}
      </h2>

      <div className="flex flex-col sm:flex-row items-start gap-5">
        <img
          src="/breno-avatar.webp"
          alt="Avatar ilustrado de Breno Tabosa"
          width={96}
          height={96}
          loading="lazy"
          decoding="async"
          className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-teal-400/40 bg-bg-darker shrink-0 object-cover"
        />
        <div className="space-y-4 text-[15.5px] leading-relaxed text-slate-300 max-w-[65ch]">
          <p>{t('about.bio1')}</p>
          <p>
            {t('about.bio2Prefix')}
            <strong className="font-semibold text-white">Gogroup Brasil</strong>
            {t('about.bio2Mid1')}
            <strong className="font-semibold text-white">Banco do Nordeste (BNB)</strong>
            {t('about.bio2Mid2')}
            <strong className="font-semibold text-white">Obraminds</strong>
            {t('about.bio2Suffix')}
          </p>
        </div>
      </div>

      {/* Compact typographic skills list (replaces heavy stacked cards) */}
      <div className="pt-4 border-t border-slate-800/80 space-y-3">
        <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-slate-400">
          {t('about.skillsTitle')}
        </h3>
        <dl className="divide-y divide-slate-800/60">
          {skillRows.map((row) => (
            <div key={row.label} className="py-3 sm:grid sm:grid-cols-12 sm:gap-4 items-baseline">
              <dt className="text-sm font-medium text-slate-200 sm:col-span-4 mb-1.5 sm:mb-0">
                {row.label}
              </dt>
              <dd className="sm:col-span-8 flex flex-wrap gap-1.5">
                {row.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-0.5 rounded-md text-xs font-mono text-slate-300 bg-slate-800/70 border border-slate-700/60"
                  >
                    {skill}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
