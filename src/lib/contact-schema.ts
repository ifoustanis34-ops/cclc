import { z } from "zod";

/** Schéma partagé client / serveur du formulaire de contact. */
export const contactSubjects = [
  "Information sur le programme",
  "Acquisition d’un logement",
  "Partenariat ou investissement",
  "Diaspora",
  "Presse et médias",
  "Autre demande",
] as const;

// Supprime les caractères de contrôle (hors retours à la ligne et tabulations).
const clean = (v: string) => v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();

export const contactSchema = z.object({
  fullName: z
    .string()
    .transform(clean)
    .pipe(
      z
        .string()
        .min(2, "Veuillez indiquer votre nom et votre prénom.")
        .max(120, "Le nom est trop long.")
        .regex(/^[\p{L}\p{M}' .\-’]+$/u, "Le nom contient des caractères non autorisés."),
    ),
  phone: z
    .string()
    .transform(clean)
    .pipe(
      z
        .string()
        .min(6, "Veuillez indiquer un numéro de téléphone valide.")
        .max(25, "Numéro de téléphone trop long.")
        .regex(/^\+?[0-9 ().\-]{6,25}$/, "Veuillez indiquer un numéro de téléphone valide."),
    ),
  email: z
    .string()
    .transform(clean)
    .pipe(z.string().max(160, "Adresse e-mail trop longue.").email("Veuillez indiquer une adresse e-mail valide.")),
  subject: z.enum(contactSubjects, { message: "Veuillez choisir l’objet de votre demande." }),
  message: z
    .string()
    .transform(clean)
    .pipe(
      z
        .string()
        .min(20, "Votre message doit contenir au moins 20 caractères.")
        .max(3000, "Votre message ne doit pas dépasser 3 000 caractères."),
    ),
  consent: z.literal(true, { message: "Votre accord est nécessaire pour traiter votre demande." }),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;

/** Champs anti-robot transmis avec le formulaire (non affichés). */
export const antiBotSchema = z.object({
  website: z.string().max(200).optional().default(""), // pot de miel : doit rester vide
  startedAt: z.number().int().positive(), // horodatage d'ouverture du formulaire
});

export function fieldErrors(error: z.ZodError): Partial<Record<ContactField, string>> {
  const out: Partial<Record<ContactField, string>> = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as ContactField | undefined;
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}
