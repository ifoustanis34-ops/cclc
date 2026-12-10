import "server-only";
import type { ContactInput } from "@/lib/contact-schema";

/**
 * Acheminement des demandes de contact.
 * Conçu pour évoluer : lorsque le backend (Spring Boot + PostgreSQL) et l'espace
 * d'administration seront en place, il suffira de définir CONTACT_FORWARD_URL.
 *
 * Ordre de priorité :
 *   1. CONTACT_FORWARD_URL   → POST JSON vers le backend métier
 *   2. RESEND_API_KEY        → e-mail vers CONTACT_TO_EMAIL
 *   3. développement         → journal console
 *   4. production sans config → erreur explicite (aucune perte silencieuse)
 */
export type ContactRequest = ContactInput & { receivedAt: string; ip: string | null; userAgent: string | null };

export class DeliveryNotConfiguredError extends Error {}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

async function forwardToBackend(url: string, req: ContactRequest) {
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(process.env.CONTACT_FORWARD_TOKEN ? { Authorization: `Bearer ${process.env.CONTACT_FORWARD_TOKEN}` } : {}),
    },
    body: JSON.stringify(req),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Backend responded ${res.status}`);
}

async function sendWithResend(apiKey: string, req: ContactRequest) {
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!to || !from) throw new DeliveryNotConfiguredError("CONTACT_TO_EMAIL / CONTACT_FROM_EMAIL manquants");

  const rows: [string, string][] = [
    ["Nom et prénom", req.fullName],
    ["Téléphone", req.phone],
    ["E-mail", req.email],
    ["Objet", req.subject],
    ["Reçu le", req.receivedAt],
  ];
  const html = `
    <h2 style="font-family:Arial,sans-serif;color:#0b3a1f">Nouvelle demande — site CCLC S.A.</h2>
    <table style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">
      ${rows.map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#5f6b64">${k}</td><td style="padding:4px 0"><strong>${escapeHtml(v)}</strong></td></tr>`).join("")}
    </table>
    <p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap;border-top:1px solid #e3e2da;padding-top:12px">${escapeHtml(req.message)}</p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: req.email,
      subject: `[Site CCLC] ${req.subject} — ${req.fullName}`.slice(0, 200),
      html,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Resend responded ${res.status}`);
}

export async function deliverContactRequest(req: ContactRequest) {
  const forwardUrl = process.env.CONTACT_FORWARD_URL;
  if (forwardUrl) return forwardToBackend(forwardUrl, req);

  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) return sendWithResend(resendKey, req);

  if (process.env.NODE_ENV !== "production") {
    console.info("[contact] Demande reçue (mode développement, aucun transport configuré) :", {
      ...req,
      message: req.message.slice(0, 200),
    });
    return;
  }
  throw new DeliveryNotConfiguredError("Aucun transport de contact configuré");
}
