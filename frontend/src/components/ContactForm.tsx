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

type FieldErrors = Partial<Record<'name' | 'email' | 'phone' | 'message' | 'kvkkConsent', string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s-]{7,}$/;

interface Messages {
    required: string;
    emailInvalid: string;
    phoneInvalid: string;
    messageMin: string;
    nameMin: string;
}

const MESSAGES: Record<Locale, Messages> = {
    en: {
        required: 'This field is required.',
        emailInvalid: 'Please enter a valid email address.',
        phoneInvalid: 'Please enter a valid phone number.',
        messageMin: 'Message must be at least 10 characters.',
        nameMin: 'Name must be at least 2 characters.',
    },
    tr: {
        required: 'Bu alan zorunludur.',
        emailInvalid: 'Lütfen geçerli bir e-posta adresi girin.',
        phoneInvalid: 'Lütfen geçerli bir telefon numarası girin.',
        messageMin: 'Mesaj en az 10 karakter olmalıdır.',
        nameMin: 'Ad en az 2 karakter olmalıdır.',
    },
};

export function ContactForm({ locale, formType = 'contact' }: ContactFormProps) {
    const tr = t(locale);
    const msg = MESSAGES[locale];
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [errorMsg, setErrorMsg] = useState('');
    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

    const validate = (data: FormData, kvkk: boolean): FieldErrors => {
        const errors: FieldErrors = {};
        const name = String(data.get('name') ?? '').trim();
        const email = String(data.get('email') ?? '').trim();
        const phone = String(data.get('phone') ?? '').trim();
        const message = String(data.get('message') ?? '').trim();

        if (!name) errors.name = msg.required;
        else if (name.length < 2) errors.name = msg.nameMin;

        if (!email) errors.email = msg.required;
        else if (!EMAIL_RE.test(email)) errors.email = msg.emailInvalid;

        if (phone && !PHONE_RE.test(phone)) errors.phone = msg.phoneInvalid;

        if (message && message.length > 0 && message.length < 10) {
            errors.message = msg.messageMin;
        }

        if (!kvkk) errors.kvkkConsent = tr.form.kvkkRequired;

        return errors;
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const data = new FormData(form);
        const kvkk = data.get('kvkkConsent') === 'on';

        const errors = validate(data, kvkk);
        if (Object.keys(errors).length > 0) {
            setFieldErrors(errors);
            setStatus('error');
            setErrorMsg('');
            // Focus first invalid field for accessibility
            const firstKey = Object.keys(errors)[0];
            const el = form.querySelector<HTMLElement>(`[name="${firstKey}"]`);
            el?.focus();
            return;
        }

        setFieldErrors({});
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
        } catch {
            setStatus('error');
            setErrorMsg(tr.form.error);
        }
    };

    const clearError = (name: keyof FieldErrors) => {
        if (fieldErrors[name]) {
            setFieldErrors((prev) => {
                const next = { ...prev };
                delete next[name];
                return next;
            });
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
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

            <div className="grid gap-5 sm:grid-cols-2">
                <Field
                    label={tr.form.name}
                    name="name"
                    required
                    error={fieldErrors.name}
                    onChange={() => clearError('name')}
                />
                <Field
                    label={tr.form.email}
                    name="email"
                    type="email"
                    required
                    error={fieldErrors.email}
                    onChange={() => clearError('email')}
                />
                <Field label={tr.form.company} name="company" />
                <Field
                    label={tr.form.phone}
                    name="phone"
                    type="tel"
                    error={fieldErrors.phone}
                    onChange={() => clearError('phone')}
                />
            </div>

            <div>
                <label htmlFor="message" className="mb-2 block font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-[var(--text-muted)]">
                    {tr.form.message}
                </label>
                <textarea
                    id="message"
                    name="message"
                    rows={4}
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={fieldErrors.message ? 'message-error' : undefined}
                    onChange={() => clearError('message')}
                    className={`w-full rounded-xl border bg-[var(--surface-card)] px-4 py-3 text-sm text-[var(--text-strong)] placeholder:text-[var(--text-muted)] transition-all focus:outline-none focus:ring-2 ${
                        fieldErrors.message
                            ? 'border-red-400 focus:border-red-400 focus:ring-red-400/20'
                            : 'border-[var(--border-soft)] focus:border-brand-400 focus:bg-[var(--surface-raised)] focus:ring-brand-400/20'
                    }`}
                />
                {fieldErrors.message && (
                    <p id="message-error" className="mt-1.5 text-xs text-red-500">
                        {fieldErrors.message}
                    </p>
                )}
            </div>

            <label className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 text-sm transition-all ${
                fieldErrors.kvkkConsent
                    ? 'border-red-400 bg-red-50'
                    : 'border-[var(--border-soft)] bg-[var(--surface-card)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-raised)]'
            }`}>
                <input
                    type="checkbox"
                    name="kvkkConsent"
                    className="mt-0.5 size-4 cursor-pointer accent-brand-400"
                    onChange={() => clearError('kvkkConsent')}
                />
                <span className="text-[var(--text-body)]">
            {tr.form.kvkkLabel}
                    {fieldErrors.kvkkConsent && (
                        <span className="mt-1 block text-xs font-medium text-red-600">
                  {fieldErrors.kvkkConsent}
                </span>
                    )}
          </span>
            </label>

            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[var(--border-soft)] bg-[var(--surface-card)] p-4 text-sm transition-all hover:border-[var(--border-strong)] hover:bg-[var(--surface-raised)]">
                <input
                    type="checkbox"
                    name="marketingConsent"
                    className="mt-0.5 size-4 cursor-pointer accent-brand-400"
                />
                <span className="text-[var(--text-body)]">{tr.form.marketingLabel}</span>
            </label>

            {status === 'error' && errorMsg && (
                <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-3 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700"
                    role="alert"
                >
                    <AlertCircle className="size-4 flex-shrink-0" />
                    <span>{errorMsg}</span>
                </motion.div>
            )}

            <Button type="submit" disabled={status === 'loading'} size="lg" icon className="w-full sm:w-auto">
                {status === 'loading' ? tr.form.submitting : tr.form.submit}
            </Button>
        </form>
    );
}

interface FieldProps {
    label: string;
    name: string;
    type?: string;
    required?: boolean;
    error?: string;
    onChange?: () => void;
}

function Field({ label, name, type = 'text', required = false, error, onChange }: FieldProps) {
    return (
        <div>
            <label htmlFor={name} className="mb-2 block font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-[var(--text-muted)]">
                {label} {required && <span className="text-brand-600">*</span>}
            </label>
            <input
                id={name}
                name={name}
                type={type}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${name}-error` : undefined}
                onChange={onChange}
                className={`h-11 w-full rounded-xl border bg-[var(--surface-card)] px-4 text-sm text-[var(--text-strong)] placeholder:text-[var(--text-muted)] transition-all focus:outline-none focus:ring-2 ${
                    error
                        ? 'border-red-400 focus:border-red-400 focus:ring-red-400/20'
                        : 'border-[var(--border-soft)] focus:border-brand-400 focus:bg-[var(--surface-raised)] focus:ring-brand-400/20'
                }`}
            />
            {error && (
                <p id={`${name}-error`} className="mt-1.5 text-xs text-red-500">
                    {error}
                </p>
            )}
        </div>
    );
}