import { z } from "zod";
import type { Locale, Localized } from "@/i18n/config";

/**
 * Schéma partagé client / serveur du formulaire de contact.
 * Les valeurs d'objet restent en français (elles sont transmises à CCLC S.A.) ;
 * seuls les libellés affichés et les messages d'erreur sont traduits.
 */
export const contactSubjects = [
  "Information sur le programme",
  "Acquisition d’un logement",
  "Partenariat ou investissement",
  "Diaspora",
  "Presse et médias",
  "Autre demande",
] as const;

export type ContactSubject = (typeof contactSubjects)[number];

export const contactSubjectLabels: Localized<Record<ContactSubject, string>> = {
  fr: Object.fromEntries(contactSubjects.map((s) => [s, s])) as Record<ContactSubject, string>,
  en: {
    "Information sur le programme": "Information about the programme",
    "Acquisition d’un logement": "Buying a home",
    "Partenariat ou investissement": "Partnership or investment",
    Diaspora: "Diaspora",
    "Presse et médias": "Press and media",
    "Autre demande": "Other request",
  },
};

const messages: Localized<Record<string, string>> = {
  fr: {
    nameMin: "Veuillez indiquer votre nom et votre prénom.",
    nameMax: "Le nom est trop long.",
    nameChars: "Le nom contient des caractères non autorisés.",
    phone: "Veuillez indiquer un numéro de téléphone valide.",
    phoneMax: "Numéro de téléphone trop long.",
    emailMax: "Adresse e-mail trop longue.",
    email: "Veuillez indiquer une adresse e-mail valide.",
    subject: "Veuillez choisir l’objet de votre demande.",
    messageMin: "Votre message doit contenir au moins 20 caractères.",
    messageMax: "Votre message ne doit pas dépasser 3 000 caractères.",
    consent: "Votre accord est nécessaire pour traiter votre demande.",
  },
  en: {
    nameMin: "Please enter your full name.",
    nameMax: "The name is too long.",
    nameChars: "The name contains characters that are not allowed.",
    phone: "Please enter a valid phone number.",
    phoneMax: "Phone number is too long.",
    emailMax: "E-mail address is too long.",
    email: "Please enter a valid e-mail address.",
    subject: "Please choose the subject of your request.",
    messageMin: "Your message must contain at least 20 characters.",
    messageMax: "Your message must not exceed 3,000 characters.",
    consent: "Your consent is required to process your request.",
  },
};

// Supprime les caractères de contrôle (hors retours à la ligne et tabulations).
const clean = (v: string) => v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();

export function makeContactSchema(locale: Locale = "fr") {
  const m = messages[locale];
  return z.object({
    fullName: z
      .string()
      .transform(clean)
      .pipe(
        z
          .string()
          .min(2, m.nameMin)
          .max(120, m.nameMax)
          .regex(/^[\p{L}\p{M}' .\-’]+$/u, m.nameChars),
      ),
    phone: z
      .string()
      .transform(clean)
      .pipe(
        z
          .string()
          .min(6, m.phone)
          .max(25, m.phoneMax)
          .regex(/^\+?[0-9 ().\-]{6,25}$/, m.phone),
      ),
    email: z.string().transform(clean).pipe(z.string().max(160, m.emailMax).email(m.email)),
    subject: z.enum(contactSubjects, { message: m.subject }),
    message: z.string().transform(clean).pipe(z.string().min(20, m.messageMin).max(3000, m.messageMax)),
    consent: z.literal(true, { message: m.consent }),
  });
}

/** Schéma français (compatibilité). */
export const contactSchema = makeContactSchema("fr");

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;

/** Champs anti-robot transmis avec le formulaire (non affichés). */
export const antiBotSchema = z.object({
  website: z.string().max(200).optional().default(""), // pot de miel : doit rester vide
  startedAt: z.number().int().positive(), // horodatage d'ouverture du formulaire
  locale: z.enum(["fr", "en"]).optional().default("fr"),
});

export function fieldErrors(error: z.ZodError): Partial<Record<ContactField, string>> {
  const out: Partial<Record<ContactField, string>> = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as ContactField | undefined;
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}
