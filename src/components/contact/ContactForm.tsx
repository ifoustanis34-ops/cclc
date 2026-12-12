"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { AnimatePresence, m } from "framer-motion";
import { CircleAlert, CircleCheck, LoaderCircle, Send } from "lucide-react";
import { contactSubjectLabels, contactSubjects, fieldErrors, makeContactSchema, type ContactField } from "@/lib/contact-schema";
import { localePath, type Locale, type Localized } from "@/i18n/config";
import { WhatsAppButton } from "@/components/ui/whatsapp";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";

type Status = "idle" | "submitting" | "success" | "error";

const copy: Localized<Record<string, string>> = {
  fr: {
    genericError: "Une erreur est survenue. Veuillez réessayer.",
    network: "Connexion impossible. Vérifiez votre connexion Internet et réessayez.",
    successTitle: "Votre message a bien été transmis",
    successText:
      "Nous vous remercions de l’intérêt que vous portez au programme. Votre demande sera étudiée par les équipes de CCLC S.A., qui reviendront vers vous dans les meilleurs délais.",
    another: "Envoyer un autre message",
    requiredBefore: "Les champs marqués d’un",
    requiredAfter: "sont obligatoires.",
    fullName: "Nom et prénom",
    phone: "Numéro de téléphone",
    phoneHint: "Ex. : +237 6XX XX XX XX",
    email: "Adresse e-mail",
    subject: "Objet de la demande",
    choose: "Sélectionnez un objet",
    message: "Message",
    messageHint: "20 caractères minimum, 3 000 maximum.",
    honeypot: "Ne pas remplir ce champ",
    consentBefore: "J’accepte que mes données soient utilisées par CCLC S.A. pour répondre à ma demande, conformément à la",
    consentLink: "politique de confidentialité",
    sending: "Envoi en cours…",
    send: "Envoyer le message",
  },
  en: {
    genericError: "An error occurred. Please try again.",
    network: "Unable to connect. Please check your Internet connection and try again.",
    successTitle: "Your message has been sent",
    successText:
      "Thank you for your interest in the programme. Your request will be reviewed by the CCLC S.A. team, who will get back to you as soon as possible.",
    another: "Send another message",
    requiredBefore: "Fields marked with an",
    requiredAfter: "are required.",
    fullName: "Full name",
    phone: "Phone number",
    phoneHint: "E.g. +237 6XX XX XX XX",
    email: "E-mail address",
    subject: "Subject",
    choose: "Select a subject",
    message: "Message",
    messageHint: "Minimum 20 characters, maximum 3,000.",
    honeypot: "Do not fill in this field",
    consentBefore: "I agree that CCLC S.A. may use my data to respond to my request, in accordance with the",
    consentLink: "privacy policy",
    sending: "Sending…",
    send: "Send message",
  },
};

const inputClass =
  "block w-full rounded-sm border bg-white px-4 py-3.5 text-[0.9375rem] text-ink placeholder:text-muted/60 transition-colors focus:border-forest-600 focus:ring-2 focus:ring-forest-600/15 focus:outline-none";

function Field({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: ContactField;
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-ink">
        {label} <span aria-hidden className="text-brand-red">*</span>
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-brand-red">
          <CircleAlert aria-hidden className="size-3.5" />
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const schema = makeContactSchema(locale);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const startedAt = useRef<number>(Date.now());
  const formRef = useRef<HTMLFormElement>(null);

  // Au montage du message de confirmation (après l'animation de sortie du formulaire) :
  // on le ramène dans le champ de vision et on lui donne le focus (lecteurs d'écran).
  const revealSuccess = (el: HTMLDivElement | null) => {
    if (!el) return;
    el.focus({ preventScroll: true });
    el.scrollIntoView({ block: "center", behavior: "smooth" });
  };

  const aria = (id: ContactField, hint = false) => ({
    "aria-invalid": errors[id] ? true : undefined,
    "aria-describedby": errors[id] ? `${id}-error` : hint ? `${id}-hint` : undefined,
  });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    setServerError(null);

    const fd = new FormData(e.currentTarget);
    const values = {
      fullName: String(fd.get("fullName") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      email: String(fd.get("email") ?? ""),
      subject: String(fd.get("subject") ?? ""),
      message: String(fd.get("message") ?? ""),
      consent: fd.get("consent") === "on",
    };

    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const errs = fieldErrors(parsed.error);
      setErrors(errs);
      const first = Object.keys(errs)[0];
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setErrors({});
    setStatus("submitting");

    try {
      const res = await fetch(`/api/contact?lang=${locale}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...parsed.data, website: String(fd.get("website") ?? ""), startedAt: startedAt.current, locale }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: typeof errors };
      if (res.ok && data.ok) {
        track("generate_lead", { form_name: "contact", subject: parsed.data.subject });
        setStatus("success");
        formRef.current?.reset();
        return;
      }
      if (data.fields) setErrors(data.fields);
      setServerError(data.error ?? t.genericError);
      setStatus("error");
    } catch {
      setServerError(t.network);
      setStatus("error");
    }
  }

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <m.div
            key="success"
            ref={revealSuccess}
            tabIndex={-1}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            role="status"
            className="rounded-sm border border-forest-600/30 bg-forest-50 p-8 outline-none sm:p-10"
          >
            <CircleCheck aria-hidden className="size-10 text-forest-600" strokeWidth={1.5} />
            <h3 className="mt-5 text-2xl font-bold">{t.successTitle}</h3>
            <p className="mt-3 leading-relaxed text-ink-soft">{t.successText}</p>
            <button
              type="button"
              onClick={() => {
                startedAt.current = Date.now();
                setStatus("idle");
              }}
              className="mt-8 text-xs font-bold tracking-[0.1em] text-forest-700 uppercase underline-offset-4 hover:underline"
            >
              {t.another}
            </button>
          </m.div>
        ) : (
          <m.form
            key="form"
            ref={formRef}
            onSubmit={onSubmit}
            noValidate
            initial={false}
            exit={{ opacity: 0 }}
            className="space-y-6"
            aria-describedby="form-required-note"
          >
            <p id="form-required-note" className="text-xs text-muted">
              {t.requiredBefore} <span className="text-brand-red">*</span> {t.requiredAfter}
            </p>

            <div className="grid gap-6 sm:grid-cols-2">
              <Field id="fullName" label={t.fullName} error={errors.fullName}>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  maxLength={120}
                  required
                  className={cn(inputClass, errors.fullName ? "border-brand-red" : "border-line-strong")}
                  {...aria("fullName")}
                />
              </Field>
              <Field id="phone" label={t.phone} error={errors.phone} hint={t.phoneHint}>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  maxLength={25}
                  required
                  className={cn(inputClass, errors.phone ? "border-brand-red" : "border-line-strong")}
                  {...aria("phone", true)}
                />
              </Field>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <Field id="email" label={t.email} error={errors.email}>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={160}
                  required
                  className={cn(inputClass, errors.email ? "border-brand-red" : "border-line-strong")}
                  {...aria("email")}
                />
              </Field>
              <Field id="subject" label={t.subject} error={errors.subject}>
                <select
                  id="subject"
                  name="subject"
                  required
                  defaultValue=""
                  className={cn(inputClass, "appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10", errors.subject ? "border-brand-red" : "border-line-strong")}
                  style={{
                    backgroundImage:
                      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%230f4d29' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
                  }}
                  {...aria("subject")}
                >
                  <option value="" disabled>
                    {t.choose}
                  </option>
                  {contactSubjects.map((s) => (
                    <option key={s} value={s}>
                      {contactSubjectLabels[locale][s]}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <Field id="message" label={t.message} error={errors.message} hint={t.messageHint}>
              <textarea
                id="message"
                name="message"
                rows={6}
                maxLength={3000}
                required
                className={cn(inputClass, "resize-y", errors.message ? "border-brand-red" : "border-line-strong")}
                {...aria("message", true)}
              />
            </Field>

            {/* Pot de miel anti-robot : invisible pour les humains */}
            <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label htmlFor="website">{t.honeypot}</label>
              <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div>
              <label className="flex cursor-pointer gap-3 text-sm leading-relaxed text-ink-soft">
                <input
                  type="checkbox"
                  name="consent"
                  required
                  className="mt-1 size-4 shrink-0 accent-forest-700"
                  aria-invalid={errors.consent ? true : undefined}
                  aria-describedby={errors.consent ? "consent-error" : undefined}
                />
                <span>
                  {t.consentBefore}{" "}
                  <Link
                    href={localePath(locale, "/politique-de-confidentialite")}
                    className="font-semibold text-forest-700 underline underline-offset-2"
                  >
                    {t.consentLink}
                  </Link>
                  . <span aria-hidden className="text-brand-red">*</span>
                </span>
              </label>
              {errors.consent && (
                <p id="consent-error" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-brand-red">
                  <CircleAlert aria-hidden className="size-3.5" />
                  {errors.consent}
                </p>
              )}
            </div>

            <div aria-live="polite">
              {serverError && (
                <div className="flex flex-col gap-4 rounded-sm border border-brand-red/25 bg-brand-red/5 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="flex gap-2 text-sm text-ink">
                    <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-red" />
                    {serverError}
                  </p>
                  <WhatsAppButton locale={locale} label="WhatsApp" className="shrink-0 px-4! py-2.5!" />
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-sm bg-forest-700 px-8 py-4 text-[0.8125rem] font-semibold tracking-[0.08em] text-white uppercase transition-colors hover:bg-forest-800 disabled:cursor-wait disabled:opacity-70 sm:w-auto"
            >
              {status === "submitting" ? (
                <>
                  <LoaderCircle aria-hidden className="size-4 animate-spin" />
                  {t.sending}
                </>
              ) : (
                <>
                  {t.send}
                  <Send aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </button>
          </m.form>
        )}
      </AnimatePresence>
    </div>
  );
}
