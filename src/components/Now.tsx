import { useTranslation } from 'react-i18next';

export default function Now() {
  const { t } = useTranslation();
  const items = t('now.items', { returnObjects: true }) as string[];

  return (
    <section id="agora" aria-label={t('now.title')} className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-display font-bold text-2xl text-white tracking-tight">
          {t('now.title')}
        </h2>
        <span className="text-xs font-mono text-slate-400">
          {t('now.updated')}
        </span>
      </div>

      <ul className="space-y-2.5 text-[15px] leading-relaxed text-slate-300 border-t border-slate-800/80 pt-4">
        {Array.isArray(items) &&
          items.map((item, idx) => (
            <li key={idx} className="flex gap-2.5">
              <span className="text-accent-teal font-mono select-none">→</span>
              <span>{item}</span>
            </li>
          ))}
      </ul>
    </section>
  );
}
