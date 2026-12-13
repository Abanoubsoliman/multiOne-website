'use client';
import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { useLang } from '@/lib/i18n';
import { SITE } from '@/lib/site';

const SERVICE = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

type Status = 'idle' | 'sending' | 'sent' | 'fallback';

const EMPTY = { name: '', email: '', phone: '', subject: '', message: '', company: '' };

export default function ContactForm() {
  const { t } = useLang();
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<Status>('idle');

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  /** Opens the visitor's mail app with everything they typed, so a failed send never loses the message. */
  const openMailClient = () => {
    const body = [
      `${t.contact.name}: ${form.name}`,
      `${t.contact.email}: ${form.email}`,
      form.phone ? `${t.contact.phone}: ${form.phone}` : '',
      '',
      form.message,
    ]
      .filter(Boolean)
      .join('\n');
    const href = `mailto:${SITE.email}?subject=${encodeURIComponent(form.subject || `${SITE.name} — website enquiry`)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setStatus('fallback');
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.company) return; // honeypot: bots fill it, people never see it
    setStatus('sending');
    if (!SERVICE || !TEMPLATE || !KEY) {
      openMailClient();
      return;
    }
    try {
      await emailjs.send(
        SERVICE,
        TEMPLATE,
        {
          from_name: form.name,
          from_email: form.email,
          reply_to: form.email,
          phone: form.phone,
          subject: form.subject,
          message: form.message,
        },
        KEY,
      );
      setStatus('sent');
      setForm(EMPTY);
    } catch {
      openMailClient();
    }
  };

  const field =
    'w-full rounded-xl border border-line bg-bg1 px-4 py-3 text-fg placeholder:text-fg/35 outline-none transition focus:border-volt focus-visible:outline-none';
  const label = 'mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-fg/50';

  return (
    <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2" noValidate={false}>
      <div>
        <label className={label} htmlFor="cf-name">
          {t.contact.name}
        </label>
        <input id="cf-name" name="name" required autoComplete="name" className={field} value={form.name} onChange={set('name')} />
      </div>
      <div>
        <label className={label} htmlFor="cf-email">
          {t.contact.email}
        </label>
        <input id="cf-email" name="email" type="email" required autoComplete="email" inputMode="email" className={field} value={form.email} onChange={set('email')} />
      </div>
      <div>
        <label className={label} htmlFor="cf-phone">
          {t.contact.phone} <span className="font-normal normal-case tracking-normal text-fg/35">({t.contact.optional})</span>
        </label>
        <input id="cf-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" className={field} value={form.phone} onChange={set('phone')} />
      </div>
      <div>
        <label className={label} htmlFor="cf-subject">
          {t.contact.subject}
        </label>
        <input id="cf-subject" name="subject" required className={field} value={form.subject} onChange={set('subject')} />
      </div>
      <div className="sm:col-span-2">
        <label className={label} htmlFor="cf-message">
          {t.contact.message}
        </label>
        <textarea id="cf-message" name="message" required rows={6} className={field} value={form.message} onChange={set('message')} />
      </div>

      {/* Honeypot: hidden from people and from screen readers, catches naive bots. */}
      <div className="hidden" aria-hidden>
        <label htmlFor="cf-company">Company</label>
        <input id="cf-company" name="company" tabIndex={-1} autoComplete="off" value={form.company} onChange={set('company')} />
      </div>

      <div className="sm:col-span-2">
        <button type="submit" disabled={status === 'sending'} className="btn btn-primary w-full disabled:opacity-60">
          {status === 'sending' ? t.contact.sending : t.contact.send}
        </button>
        <p className="mt-3 text-xs text-fg/45">{t.contact.formNote}</p>
        <p role="status" aria-live="polite" className="mt-2 text-sm">
          {status === 'sent' && <span className="text-emerald-600">{t.contact.ok}</span>}
          {status === 'fallback' && <span className="text-amber-600">{t.contact.err}</span>}
        </p>
      </div>
    </form>
  );
}
