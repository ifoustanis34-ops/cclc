import { NextResponse, type NextRequest } from "next/server";

/**
 * Domaine canonique unique.
 * Si NEXT_PUBLIC_SITE_URL vaut https://www.domaine.cm, toute requête reçue sur
 * domaine.cm est redirigée (301) vers www.domaine.cm — et inversement.
 * Les autres hôtes (localhost, aperçus de déploiement) ne sont pas touchés.
 */
const canonical = process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : null;
const bare = canonical?.host.replace(/^www\./, "");

export function proxy(request: NextRequest) {
  if (!canonical || !bare) return NextResponse.next();
  const host = (request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "").toLowerCase();
  const isVariant = host === bare || host === `www.${bare}`;
  if (isVariant && host !== canonical.host) {
    const url = new URL(request.nextUrl.pathname + request.nextUrl.search, canonical.origin);
    return NextResponse.redirect(url, 301);
  }
  return NextResponse.next();
}

export const config = {
  // Exclut les fichiers statiques et l'optimiseur d'images.
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
