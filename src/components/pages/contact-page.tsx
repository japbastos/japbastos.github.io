'use client';

import { useState } from 'react';
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import {
  GoogleReCaptchaProvider,
  useGoogleReCaptcha
} from 'react-google-recaptcha-v3';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { siteCopy } from '@/content/site-copy';
import type { Locale } from '@/lib/i18n';

function ContactForm({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale].contact.form;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>(
    'idle'
  );
  const [errorMessage, setErrorMessage] = useState('');
  const { executeRecaptcha } = useGoogleReCaptcha();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!executeRecaptcha) {
      setStatus('error');
      setErrorMessage(copy.errorFallback);
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      const recaptchaToken = await executeRecaptcha('contact_form');
      const googleScriptUrl = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL;

      if (!googleScriptUrl) {
        throw new Error(copy.errorFallback);
      }

      await fetch(googleScriptUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=UTF-8'
        },
        body: JSON.stringify({
          name,
          email,
          message,
          recaptchaToken
        })
      });

      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
    } catch (error: any) {
      setStatus('error');
      setErrorMessage(error.message || copy.errorFallback);
    }
  };

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center animate-in fade-in zoom-in duration-500">
        <div className="mb-6 rounded-full bg-green-500/10 p-4 shadow-[0_0_20px_rgba(34,197,94,0.2)]">
          <CheckCircle2 className="h-12 w-12 text-green-500" />
        </div>
        <h2 className="text-2xl font-bold">{copy.successTitle}</h2>
        <p className="mt-2 text-zinc-400">{copy.successBody}</p>
        <Button
          onClick={() => setStatus('idle')}
          variant="outline"
          className="mt-8 border-purple-500/30 text-purple-300 hover:bg-purple-500/10"
        >
          {copy.successAnother}
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 w-full max-w-md space-y-6">
      {status === 'error' && (
        <div className="flex items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <p>{errorMessage}</p>
        </div>
      )}

      <div className="space-y-4">
        <div>
          <label
            htmlFor="name"
            className="mb-2 block text-sm font-medium text-zinc-600 dark:text-zinc-300"
          >
            {copy.name}
          </label>
          <Input
            id="name"
            placeholder={copy.namePlaceholder}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="border-zinc-200 bg-zinc-100 transition-colors focus:border-purple-500/50 dark:border-white/10 dark:bg-zinc-900/50"
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-medium text-zinc-600 dark:text-zinc-300"
          >
            {copy.email}
          </label>
          <Input
            id="email"
            type="email"
            placeholder={copy.emailPlaceholder}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="border-zinc-200 bg-zinc-100 transition-colors focus:border-purple-500/50 dark:border-white/10 dark:bg-zinc-900/50"
          />
        </div>
        <div>
          <label
            htmlFor="message"
            className="mb-2 block text-sm font-medium text-zinc-600 dark:text-zinc-300"
          >
            {copy.message}
          </label>
          <Textarea
            id="message"
            placeholder={copy.messagePlaceholder}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            rows={5}
            className="resize-none border-zinc-200 bg-zinc-100 transition-colors focus:border-purple-500/50 dark:border-white/10 dark:bg-zinc-900/50"
          />
        </div>
      </div>

      <div className="flex justify-center md:justify-start">
        <Button
          type="submit"
          disabled={status === 'loading'}
          className="h-auto w-full rounded-xl bg-brand-secondary px-6 py-3 text-base font-semibold text-white shadow-[0_0_20px_rgba(151,74,170,0.3)] transition-all transform hover:scale-[1.02] hover:bg-purple-600 active:scale-95 disabled:opacity-70 md:w-auto"
        >
          {status === 'loading' ? (
            <span className="flex items-center gap-2">
              <Loader2 className="h-5 w-5 animate-spin" />
              {copy.sending}
            </span>
          ) : (
            copy.submit
          )}
        </Button>
      </div>

      <p className="mt-4 text-center text-[10px] text-zinc-500">
        {copy.recaptchaPrefix}{' '}
        <a
          href="https://policies.google.com/privacy"
          className="underline hover:text-zinc-400"
        >
          {copy.privacyPolicy}
        </a>{' '}
        {copy.recaptchaAnd}{' '}
        <a
          href="https://policies.google.com/terms"
          className="underline hover:text-zinc-400"
        >
          {copy.termsOfService}
        </a>{' '}
        {copy.recaptchaSuffix}
      </p>
    </form>
  );
}

export function ContactPage({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale].contact;

  return (
    <GoogleReCaptchaProvider
      reCaptchaKey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || ''}
      scriptProps={{
        async: true,
        defer: true,
        appendTo: 'head'
      }}
    >
      <section className="centred container px-6 py-6 md:py-10">
        <div className="space-y-4 text-center">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            {copy.title}
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-zinc-600 dark:text-zinc-400 md:text-xl">
            {copy.subtitle}
          </p>
        </div>

        <ContactForm locale={locale} />
      </section>
    </GoogleReCaptchaProvider>
  );
}
