'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { api } from '../lib/api';
import { Button } from './ui/Button';
import type { Locale } from '../i18n';
import { t } from '../lib/dictionaries';

interface ContactFormProps {
  locale: Locale;
  formType?: 'contact' | 'demo';
}

export function ContactForm({ locale, formType = 'contact' }: ContactFormProps) {
  const tr = t(locale);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const kvkk = data.get('kvkkConsent') === 'on';
    if (!kvkk) {
      setErrorMsg(tr.form.kvkkRequired);
      setStatus('error');
      return;
    }

    setStatus('loading');
    setErrorMsg('');

    try {
      const payload = {
        formType,
        name: String(data.get('name') ?? ''),
        email: String(data.get('email') ?? ''),
        company: String(data.get('company') ?? ''),
        phone: String(data.get('phone') ?? ''),
        message: String(data.get('message') ?? ''),
        kvkkConsent: kvkk,
        marketingConsent: data.get('marketingConsent') === 'on',
        locale,
        website: String(data.get('website') ?? ''),
      };
      await api.submitForm(payload);
      setStatus('success');
      form.reset();
    } catch (err) {
      setStatus('error');
      setErrorMsg(tr.form.error);
    }
  };

  if (status === 'success') {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-2xl border border-signal-500/25 bg-signal-500/[0.05] p-10 text-center"
        >
          <div className="mx-auto mb-5 inline-flex size-16 items-center justify-center rounded-full bg-signal-500/20 text-signal-400 ring-1 ring-signal-500/40">
            <CheckCircle2 className="size-8" />
          </div>
          <h3 className="font-display text-2xl font-semibold text-[var(--text-strong)]">
            {locale === 'en' ? 'Message received' : 'Mesajınız alındı'}
          </h3>
          <p className="mt-3 text-[var(--text-muted)]">{tr.form.success}</p>
        </motion.div>
    );
  }

  return (
      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        {/* Honeypot */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label={tr.form.name} name="name" required />
          <Field label={tr.form.email} name="email" type="email" required />
          <Field label={tr.form.company} name="company" />
          <Field label={tr.form.phone} name="phone" />
        </div>

        <div>
          <label htmlFor="message" className="mb-2 block font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-[var(--text-muted)]">
            {tr.form.message}
          </label>
          <textarea
              id="message"
              name="message"
              rows={4}
              className="w-full rounded-xl border border-[var(--border-soft)] bg-[var(--surface-card)] px-4 py-3 text-sm text-[var(--text-strong)] placeholder:text-[var(--text-muted)] transition-all focus:border-brand-400 focus:bg-[var(--surface-raised)] focus:outline-none focus:ring-2 focus:ring-brand-400/20"
          />
        </div>

        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[var(--border-soft)] bg-[var(--surface-card)] p-4 text-sm transition-all hover:border-white/[0.12] hover:bg-[var(--surface-raised)]">
          <input
              type="checkbox"
              name="kvkkConsent"
              className="mt-0.5 size-4 cursor-pointer accent-brand-400"
              required
          />
          <span className="text-[var(--text-body)]">{tr.form.kvkkLabel}</span>
        </label>

        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[var(--border-soft)] bg-[var(--surface-card)] p-4 text-sm transition-all hover:border-white/[0.12] hover:bg-[var(--surface-raised)]">
          <input
              type="checkbox"
              name="marketingConsent"
              className="mt-0.5 size-4 cursor-pointer accent-brand-400"
          />
          <span className="text-[var(--text-body)]">{tr.form.marketingLabel}</span>
        </label>

        {status === 'error' && (
            <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 rounded-xl border border-red-500/25 bg-red-500/[0.06] px-4 py-3 text-sm text-red-300"
            >
              <AlertCircle className="size-4 flex-shrink-0" />
              <span>{errorMsg || tr.form.error}</span>
            </motion.div>
        )}

        <Button type="submit" disabled={status === 'loading'} size="lg" icon className="w-full sm:w-auto">
          {status === 'loading' ? tr.form.submitting : tr.form.submit}
        </Button>
      </form>
  );
}

function Field({
                 label,
                 name,
                 type = 'text',
                 required = false,
               }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
      <div>
        <label htmlFor={name} className="mb-2 block font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-[var(--text-muted)]">
          {label} {required && <span className="text-brand-300">*</span>}
        </label>
        <input
            id={name}
            name={name}
            type={type}
            required={required}
            className="h-11 w-full rounded-xl border border-[var(--border-soft)] bg-[var(--surface-card)] px-4 text-sm text-[var(--text-strong)] placeholder:text-[var(--text-muted)] transition-all focus:border-brand-400 focus:bg-[var(--surface-raised)] focus:outline-none focus:ring-2 focus:ring-brand-400/20"
        />
      </div>
  );
}
