import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';
import { ContactForm } from '../../../components/ContactForm';
import { t } from '../../../lib/dictionaries';
import type { Locale } from '../../../i18n';
import type { Metadata } from 'next';

export const revalidate = 60;

export async function generateMetadata({
  params,
}: { params: { locale: Locale } }): Promise<Metadata> {
  const tr = t(params.locale);
  return {
    title: tr.nav.contact,
    description: tr.form.subtitle,
    alternates: {
      canonical: `/${params.locale}/contact`,
      languages: { en: '/en/contact', tr: '/tr/contact' },
    },
  };
}

export default function ContactPage({ params }: { params: { locale: Locale } }) {
  const locale = params.locale;
  const tr = t(locale);

  return (
    <section className="relative isolate overflow-hidden pt-28 pb-24 md:pt-36">
      <div className="absolute inset-0 -z-10 bg-grid opacity-30 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]" />
      <div className="absolute inset-0 -z-10 bg-radial-fade" />
      <div className="absolute left-1/2 top-0 -z-10 h-[400px] w-[1000px] -translate-x-1/2 rounded-full bg-brand-500/10 blur-[120px]" />

      <div className="container-wide">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: intro + contact info */}
          <div className="lg:col-span-5">
            <div className="eyebrow">
              <MessageSquare className="size-3 text-brand-400" />
              <span>{tr.nav.contact}</span>
            </div>
            <h1 className="mt-7 font-display text-4xl font-bold tracking-tight md:text-5xl">
              <span className="gradient-text-electric">{tr.form.title}</span>
            </h1>
            <p className="mt-5 text-base text-[var(--text-muted)] md:text-lg">{tr.form.subtitle}</p>

            <div className="mt-10 space-y-4">
              <ContactItem icon={<Mail className="size-5" />} label="Email" value="info@krontech.com" />
              <ContactItem icon={<Phone className="size-5" />} label={locale === 'en' ? 'Phone' : 'Telefon'} value="+90 212 211 60 33" />
              <ContactItem
                icon={<MapPin className="size-5" />}
                label={locale === 'en' ? 'Office' : 'Ofis'}
                value={locale === 'en' ? 'Istanbul, Türkiye' : 'İstanbul, Türkiye'}
              />
            </div>

            <div className="mt-10 relative overflow-hidden rounded-2xl border border-[var(--border-soft)] bg-[var(--surface-card)] p-6 corner-brackets">
              <div className="font-mono text-[10.5px] font-medium uppercase tracking-[0.2em] text-brand-300">
                {locale === 'en' ? 'Trusted Globally' : 'Küresel Olarak Güvenilen'}
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                {[
                  { v: '1500+', l: locale === 'en' ? 'Deployments' : 'Kurulum' },
                  { v: '35+', l: locale === 'en' ? 'Countries' : 'Ülke' },
                  { v: '200+', l: locale === 'en' ? 'Partners' : 'Partner' },
                ].map((s) => (
                  <div key={s.l}>
                    <div className="font-display text-2xl font-bold gradient-text">{s.v}</div>
                    <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                      {s.l}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-[var(--border-soft)] bg-[var(--surface-card)] p-8 md:p-10">
              {/* Console-style header */}
              <div className="-mx-8 -mt-8 mb-8 flex items-center justify-between border-b border-[var(--border-soft)] bg-[var(--surface-card)] px-5 py-3 md:-mx-10 md:-mt-10 md:px-6">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-ink-600" />
                  <span className="size-2 rounded-full bg-ink-600" />
                  <span className="size-2 rounded-full bg-brand-400/80" />
                </div>
                <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  <span className="size-1.5 animate-pulse rounded-full bg-signal-400" />
                  <span>request.form / secure</span>
                </div>
              </div>
              <ContactForm locale={locale} formType="demo" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="group flex items-start gap-4 rounded-xl border border-[var(--border-soft)] bg-[var(--surface-card)] p-4 transition-all hover:border-brand-400/25 hover:bg-brand-400/[0.04]">
      <div className="inline-flex size-10 items-center justify-center rounded-lg bg-brand-400/[0.08] text-brand-300 ring-1 ring-inset ring-brand-400/25 transition-all group-hover:scale-110">
        {icon}
      </div>
      <div>
        <div className="font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-[var(--text-muted)]">
          {label}
        </div>
        <div className="mt-1 text-base text-[var(--text-strong)]">{value}</div>
      </div>
    </div>
  );
}
