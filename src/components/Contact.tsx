import { useState } from 'react';
import { Mail, Send, CheckCircle, XCircle, Loader2, ArrowUpRight } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { useTranslation } from 'react-i18next';

const SERVICE_ID = 'service_tzdgm8n';
const TEMPLATE_ID = 'template_y1ood09';
const PUBLIC_KEY = 'f9Czu2_2-J0lSKJ4B';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

export default function Contact() {
  const [form, setForm] = useState({ from_name: '', from_email: '', subject: '', message: '' });
  const [status, setStatus] = useState<FormStatus>('idle');
  const { t } = useTranslation();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, form, PUBLIC_KEY);
      setStatus('success');
      setForm({ from_name: '', from_email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  const inputClass =
    'px-3.5 py-2.5 rounded-lg bg-bg-darker border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-accent-teal transition-colors w-full';

  return (
    <section id="contato" aria-label={t('contact.title')} className="space-y-6">
      <div className="space-y-2">
        <h2 className="font-display font-bold text-2xl text-white tracking-tight">
          {t('contact.title')}
        </h2>
        <p className="text-[15px] text-slate-300 max-w-[60ch]">
          {t('contact.infoDesc')}
        </p>
      </div>

      {/* Direct links */}
      <div className="flex flex-wrap gap-2.5">
        <a
          href="mailto:brenocmesquita@gmail.com"
          className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-lg text-sm font-medium text-slate-200 bg-bg-surface border border-slate-800 hover:border-accent-teal/60 transition-colors"
        >
          <Mail className="w-4 h-4 text-accent-teal" />
          brenocmesquita@gmail.com
        </a>
        <a
          href={`https://wa.me/5585988335991?text=${encodeURIComponent(t('contact.waMsg'))}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-lg text-sm font-medium text-emerald-300 bg-emerald-950/40 border border-emerald-500/30 hover:border-emerald-400 transition-colors"
        >
          WhatsApp
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
        <a
          href="https://www.linkedin.com/in/breno-camelo"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-lg text-sm font-medium text-slate-200 bg-bg-surface border border-slate-800 hover:border-slate-600 transition-colors"
        >
          LinkedIn
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
        <a
          href="https://github.com/brenocmlo"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-lg text-sm font-medium text-slate-200 bg-bg-surface border border-slate-800 hover:border-slate-600 transition-colors"
        >
          GitHub
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Compact Contact Form */}
      <form
        onSubmit={handleSubmit}
        className="p-5 sm:p-6 rounded-xl bg-bg-surface/70 border border-slate-800/90 space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="from_name" className="block text-xs font-mono text-slate-400">
              {t('contact.formName')}
            </label>
            <input
              type="text"
              id="from_name"
              name="from_name"
              value={form.from_name}
              onChange={handleChange}
              placeholder={t('contact.formNamePlaceholder')}
              className={inputClass}
              required
              disabled={status === 'sending'}
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="from_email" className="block text-xs font-mono text-slate-400">
              {t('contact.formEmail')}
            </label>
            <input
              type="email"
              id="from_email"
              name="from_email"
              value={form.from_email}
              onChange={handleChange}
              placeholder={t('contact.formEmailPlaceholder')}
              className={inputClass}
              required
              disabled={status === 'sending'}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="subject" className="block text-xs font-mono text-slate-400">
            {t('contact.formSubject')}
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={form.subject}
            onChange={handleChange}
            placeholder={t('contact.formSubjectPlaceholder')}
            className={inputClass}
            required
            disabled={status === 'sending'}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="message" className="block text-xs font-mono text-slate-400">
            {t('contact.formMessage')}
          </label>
          <textarea
            id="message"
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={4}
            placeholder={t('contact.formMessagePlaceholder')}
            className={`${inputClass} resize-none`}
            required
            disabled={status === 'sending'}
          />
        </div>

        {status === 'success' && (
          <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm">
            <CheckCircle className="w-4 h-4 shrink-0" />
            {t('contact.formSuccess')}
          </div>
        )}
        {status === 'error' && (
          <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-sm">
            <XCircle className="w-4 h-4 shrink-0" />
            {t('contact.formError')}
          </div>
        )}

        <button
          type="submit"
          disabled={status === 'sending' || status === 'success'}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-lg text-sm font-semibold text-bg-dark bg-accent-teal hover:bg-teal-300 disabled:opacity-60 transition-colors cursor-pointer"
        >
          {status === 'sending' ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              {t('contact.btnSending')}
            </>
          ) : status === 'success' ? (
            <>
              <CheckCircle className="w-4 h-4" />
              {t('contact.btnSent')}
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              {t('contact.btnSend')}
            </>
          )}
        </button>
      </form>

      <footer className="pt-8 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500">
        <span>{t('contact.footerRights', { year: new Date().getFullYear() })}</span>
        <span>{t('contact.footerBuiltWith')}</span>
      </footer>
    </section>
  );
}
