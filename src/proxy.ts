import { NextResponse, type NextRequest } from "next/server";
import { projects } from "@/data/content";

/**
 * Returns a real HTTP 404 for unknown project URLs (e.g. /projects/typo).
 * Without this, the prerendered page shell would be sent with status 200
 * before the page can decide the project does not exist ("soft 404").
 * Runs only on /projects/* (see matcher).
 */
const slugs = new Set(projects.map((p) => p.slug));

export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (slug && !slugs.has(slug)) {
    // rewrite to a path that does not exist → Next renders not-found.tsx with status 404
    return NextResponse.rewrite(new URL("/404", request.url), { status: 404 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/projects/:slug",
};
