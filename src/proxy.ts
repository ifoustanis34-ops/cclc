import { NextResponse, type NextRequest } from "next/server";

/**
 * 1. Domaine canonique unique (www / sans www) : redirection 301 vers NEXT_PUBLIC_SITE_URL.
 * 2. Langues :
 *    - /en/…  → version anglaise (route [lang] = "en") ;
 *    - /fr/…  → redirection 301 vers l'URL française sans préfixe (pas de doublon) ;
 *    - tout le reste → réécriture interne vers /fr/… (les URL françaises ne changent pas).
 */
const canonical = process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : null;
const bare = canonical?.host.replace(/^www\./, "");

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (canonical && bare) {
    const host = (request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "").toLowerCase();
    const isVariant = host === bare || host === `www.${bare}`;
    if (isVariant && host !== canonical.host) {
      return NextResponse.redirect(new URL(pathname + search, canonical.origin), 301);
    }
  }

  if (pathname === "/en" || pathname.startsWith("/en/")) return NextResponse.next();

  if (pathname === "/fr" || pathname.startsWith("/fr/")) {
    return NextResponse.redirect(new URL((pathname.slice(3) || "/") + search, publicOrigin(request)), 301);
  }

  return NextResponse.rewrite(internalUrl(request, `/fr${pathname === "/" ? "" : pathname}${search}`));
}

/** Origine publique pour les redirections : domaine officiel, sinon l'hôte demandé par le visiteur. */
function publicOrigin(request: NextRequest): string {
  if (canonical) return canonical.origin;
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!host) return request.nextUrl.origin;
  const proto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() || request.nextUrl.protocol.replace(":", "");
  return `${proto}://${host}`;
}

/**
 * URL de réécriture INTERNE.
 * Next.js ne traite une réécriture comme interne que si son origine est identique à celle qu'il
 * reconstruit pour la requête : protocole déduit de X-Forwarded-Proto + hôte et port d'écoute
 * (`next start -H 127.0.0.1 -p 3030` en production). Or `request.nextUrl` remplace 127.0.0.1 par
 * « localhost » : derrière nginx, l'origine ne correspondait plus et Next.js tentait une requête
 * externe vers https://localhost:3030 (erreur 500). On repart donc de l'adresse d'écoute réelle.
 */
function internalUrl(request: NextRequest, path: string): URL {
  const listen = process.env.__NEXT_PRIVATE_ORIGIN;
  if (!listen) {
    const url = request.nextUrl.clone();
    const target = new URL(path, url.origin);
    return target;
  }
  const base = new URL(listen);
  base.protocol = request.headers.get("x-forwarded-proto")?.includes("https") ? "https:" : "http:";
  return new URL(path, base.origin);
}

export const config = {
  // Exclut l'API, les fichiers internes de Next.js, l'image de partage et tout fichier avec extension
  // (favicon.ico, icon.png, sitemap.xml, robots.txt, manifest.webmanifest, /brand/…, /images/…).
  matcher: ["/((?!api/|_next/|opengraph-image|.*\\.[a-zA-Z0-9]+$).*)"],
};
