import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  if (pathname.startsWith("/news/")) {
    const id = pathname.slice("/news/".length);
    return NextResponse.redirect(new URL(`/stories/${id}`, request.url), 308);
  }

  const number = searchParams.get("no");
  if (pathname === "/story.php" && number) {
    return NextResponse.redirect(new URL(`/stories/${number}`, request.url), 308);
  }

  const response =
    pathname === "/mela"
      ? NextResponse.rewrite(new URL("/events/winter-mela", request.url))
      : NextResponse.next();
  response.headers.set("x-served-by", "new-site");
  return response;
}
