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
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 301);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/fr${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Exclut l'API, les fichiers internes de Next.js, l'image de partage et tout fichier avec extension
  // (favicon.ico, icon.png, sitemap.xml, robots.txt, manifest.webmanifest, /brand/…, /images/…).
  matcher: ["/((?!api/|_next/|opengraph-image|.*\\.[a-zA-Z0-9]+$).*)"],
};
