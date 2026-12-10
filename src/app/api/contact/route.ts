import { NextResponse, type NextRequest } from "next/server";
import { antiBotSchema, contactSchema, fieldErrors } from "@/lib/contact-schema";
import { rateLimit } from "@/lib/rate-limit";
import { deliverContactRequest, DeliveryNotConfiguredError } from "@/server/contact/deliver";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 10_000;
const MIN_FILL_MS = 3_000; // un humain met plus de 3 s à remplir le formulaire
const MAX_FILL_MS = 1000 * 60 * 60 * 6;

function json(status: number, body: Record<string, unknown>, headers?: HeadersInit) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

function clientIp(req: NextRequest) {
  const fwd = req.headers.get("x-forwarded-for");
  return fwd?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || null;
}

export async function POST(req: NextRequest) {
  // 1. Protection CSRF : la requête doit provenir du site lui-même.
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (origin) {
    try {
      if (new URL(origin).host !== host) return json(403, { ok: false, error: "Origine non autorisée." });
    } catch {
      return json(403, { ok: false, error: "Origine non autorisée." });
    }
  }

  if (!req.headers.get("content-type")?.includes("application/json")) {
    return json(415, { ok: false, error: "Format de requête non pris en charge." });
  }

  // 2. Limitation du débit par adresse IP.
  const ip = clientIp(req);
  const limit = rateLimit(`contact:${ip ?? "unknown"}`, 5, 10 * 60 * 1000);
  if (!limit.ok) {
    return json(
      429,
      { ok: false, error: "Trop de demandes envoyées. Veuillez réessayer dans quelques minutes." },
      { "Retry-After": String(limit.retryAfter) },
    );
  }

  // 3. Lecture bornée du corps.
  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) return json(413, { ok: false, error: "Message trop volumineux." });

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json(400, { ok: false, error: "Requête invalide." });
  }

  // 4. Contrôles anti-robot (pot de miel + délai de remplissage).
  const bot = antiBotSchema.safeParse(body);
  if (!bot.success) return json(400, { ok: false, error: "Requête invalide." });
  const elapsed = Date.now() - bot.data.startedAt;
  if (bot.data.website) {
    // Réponse neutre pour ne pas renseigner le robot.
    return json(200, { ok: true });
  }
  if (elapsed < MIN_FILL_MS || elapsed > MAX_FILL_MS) {
    return json(400, { ok: false, error: "Le formulaire a expiré ou a été soumis trop rapidement. Veuillez réessayer." });
  }

  // 5. Validation stricte côté serveur.
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return json(422, { ok: false, error: "Certains champs sont invalides.", fields: fieldErrors(parsed.error) });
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
      error:
        "Votre message n’a pas pu être transmis pour le moment. Nous vous invitons à nous contacter directement sur WhatsApp.",
    });
  }

  return json(200, { ok: true });
}

export function GET() {
  return json(405, { ok: false, error: "Méthode non autorisée." }, { Allow: "POST" });
}
