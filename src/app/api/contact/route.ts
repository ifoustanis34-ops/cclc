import { NextResponse, type NextRequest } from "next/server";
import { antiBotSchema, fieldErrors, makeContactSchema } from "@/lib/contact-schema";
import { rateLimit } from "@/lib/rate-limit";
import { deliverContactRequest, DeliveryNotConfiguredError } from "@/server/contact/deliver";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 10_000;
const MIN_FILL_MS = 3_000; // un humain met plus de 3 s à remplir le formulaire
const MAX_FILL_MS = 1000 * 60 * 60 * 6;

/** Messages d'erreur selon la langue du formulaire (champ `locale` du corps, défaut : français). */
const errors = {
  fr: {
    origin: "Origine non autorisée.",
    format: "Format de requête non pris en charge.",
    rate: "Trop de demandes envoyées. Veuillez réessayer dans quelques minutes.",
    size: "Message trop volumineux.",
    invalid: "Requête invalide.",
    timing: "Le formulaire a expiré ou a été soumis trop rapidement. Veuillez réessayer.",
    fields: "Certains champs sont invalides.",
    delivery: "Votre message n’a pas pu être transmis pour le moment. Nous vous invitons à nous contacter directement sur WhatsApp.",
  },
  en: {
    origin: "Origin not allowed.",
    format: "Unsupported request format.",
    rate: "Too many requests. Please try again in a few minutes.",
    size: "Message too large.",
    invalid: "Invalid request.",
    timing: "The form has expired or was submitted too quickly. Please try again.",
    fields: "Some fields are invalid.",
    delivery: "Your message could not be sent at the moment. Please contact us directly on WhatsApp.",
  },
} as const;

function json(status: number, body: Record<string, unknown>, headers?: HeadersInit) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

function clientIp(req: NextRequest) {
  const fwd = req.headers.get("x-forwarded-for");
  return fwd?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || null;
}

export async function POST(req: NextRequest) {
  // Langue d'affichage des erreurs (paramètre ?lang=en ajouté par le formulaire anglais).
  const e = errors[req.nextUrl.searchParams.get("lang") === "en" ? "en" : "fr"];

  // 1. Protection CSRF : la requête doit provenir du site lui-même.
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (origin) {
    try {
      if (new URL(origin).host !== host) return json(403, { ok: false, error: e.origin });
    } catch {
      return json(403, { ok: false, error: e.origin });
    }
  }

  if (!req.headers.get("content-type")?.includes("application/json")) {
    return json(415, { ok: false, error: e.format });
  }

  // 2. Limitation du débit par adresse IP.
  const ip = clientIp(req);
  const limit = rateLimit(`contact:${ip ?? "unknown"}`, 5, 10 * 60 * 1000);
  if (!limit.ok) {
    return json(
      429,
      { ok: false, error: e.rate },
      { "Retry-After": String(limit.retryAfter) },
    );
  }

  // 3. Lecture bornée du corps.
  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) return json(413, { ok: false, error: e.size });

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json(400, { ok: false, error: e.invalid });
  }

  // 4. Contrôles anti-robot (pot de miel + délai de remplissage).
  const bot = antiBotSchema.safeParse(body);
  if (!bot.success) return json(400, { ok: false, error: e.invalid });
  const elapsed = Date.now() - bot.data.startedAt;
  if (bot.data.website) {
    // Réponse neutre pour ne pas renseigner le robot.
    return json(200, { ok: true });
  }
  if (elapsed < MIN_FILL_MS || elapsed > MAX_FILL_MS) {
    return json(400, { ok: false, error: e.timing });
  }

  // 5. Validation stricte côté serveur.
  const parsed = makeContactSchema(bot.data.locale).safeParse(body);
  if (!parsed.success) {
    return json(422, { ok: false, error: e.fields, fields: fieldErrors(parsed.error) });
  }

  // 6. Acheminement.
  try {
    await deliverContactRequest({
      ...parsed.data,
      receivedAt: new Date().toISOString(),
      ip,
      userAgent: req.headers.get("user-agent")?.slice(0, 300) ?? null,
    });
  } catch (err) {
    console.error("[contact] Échec d'acheminement :", err instanceof Error ? err.message : err);
    const notConfigured = err instanceof DeliveryNotConfiguredError;
    return json(notConfigured ? 503 : 502, {
      ok: false,
      error: e.delivery,
    });
  }

  return json(200, { ok: true });
}

export function GET() {
  return json(405, { ok: false, error: "Méthode non autorisée." }, { Allow: "POST" });
}
