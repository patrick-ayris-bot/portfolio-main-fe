import {NextResponse} from "next/server";
import type {NextRequest} from "next/server";
import {siteConfig} from "@/site.config";
import type {SectionId} from "@/app/_models/siteConfig";
import {sectionRoutes} from "@/app/sitemap";

/** Path of the root not-found route, which Next.js renders with the full layout and custom not-found page. */
const NOT_FOUND_PATH = "/_not-found";

/** Lowercase section path -> canonical PascalCase route, e.g. "/aboutme" -> "/AboutMe". */
const canonicalRoutesByLowercase = new Map(
    Object.values(sectionRoutes).map((route) => [route.toLowerCase(), route]),
);

const PROJECTS_ROUTE = sectionRoutes.projects;
const LOWERCASE_PROJECTS_PREFIX = `${PROJECTS_ROUTE.toLowerCase()}/`;

/** The section whose route or sub-route is this path (case-insensitive, optional trailing slash), if any. */
export const getSectionForPath = (pathname: string): SectionId | undefined => {
    const path = pathname.toLowerCase().replace(/\/+$/, "");
    return (Object.keys(sectionRoutes) as SectionId[]).find((section) => {
        const route = sectionRoutes[section].toLowerCase();
        return path === route || path.startsWith(`${route}/`);
    });
};

/**
 * The canonical route for an exactly lowercase alias (optional trailing slash), or undefined when the
 * path is already canonical or uses any other casing. The match is case-sensitive on purpose:
 * next.config.js redirects are matched case-insensitively on Vercel's edge, which sent every canonical
 * route to itself in a loop (#400).
 */
export const getCanonicalRedirectPath = (pathname: string): string | undefined => {
    const path = pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;

    const sectionRoute = canonicalRoutesByLowercase.get(path);
    if (sectionRoute) {
        return sectionRoute;
    }

    if (path.startsWith(LOWERCASE_PROJECTS_PREFIX)) {
        const slug = path.slice(LOWERCASE_PROJECTS_PREFIX.length);
        const isSingleSegment = slug.length > 0 && !slug.includes("/");
        return isSingleSegment ? `${PROJECTS_ROUTE}/${slug}` : undefined;
    }

    return undefined;
};

/** Permanent (308) redirect to the canonical path, keeping the query string (including RSC prefetch params). */
const redirectToCanonical = (request: NextRequest, canonicalPath: string): NextResponse => {
    const url = request.nextUrl.clone();
    url.pathname = canonicalPath;
    return NextResponse.redirect(url, 308);
};

/**
 * A switched-off section calls notFound() inside its page. For these prerendered routes Next.js
 * answers with HTTP 404 but an empty error shell, and the page's own metadata replaces the
 * not-found metadata after hydration. Rewriting to the not-found route first serves the same
 * response as an unknown URL: HTTP 404 with the full custom not-found page and its metadata.
 */
export function proxy(request: NextRequest) {
    const {pathname} = request.nextUrl;

    const canonicalPath = getCanonicalRedirectPath(pathname);
    if (canonicalPath) {
        return redirectToCanonical(request, canonicalPath);
    }

    const section = getSectionForPath(pathname);
    if (section && !siteConfig.sections[section]) {
        return NextResponse.rewrite(new URL(NOT_FOUND_PATH, request.url));
    }
    return NextResponse.next();
}

/**
 * Keep aligned with sectionRoutes in src/app/sitemap.ts (plus sub-route wildcards).
 * The matcher is case-sensitive, so each lowercase alias is listed too. Tested in src/proxy.test.ts.
 */
export const config = {
    matcher: [
        "/AboutMe",
        "/Experience",
        "/Projects",
        "/Projects/:path*",
        "/Articles",
        "/Contact",
        "/StyleGuide",
        "/aboutme",
        "/experience",
        "/projects",
        "/projects/:path*",
        "/articles",
        "/contact",
        "/styleguide",
    ],
};
