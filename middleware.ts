import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const GONE_PATTERNS = [
  /^\/product(\/.*)?$/i,
  /^\/blog(\/.*)?$/i,
  /^\/checkout(\/.*)?$/i,
  /^\/cart(\/.*)?$/i,
  /^\/shop(\/.*)?$/i,
  /^\/wp-(content|admin|includes|json)(\/.*)?$/i,
  /^\/wp-.*\.php$/i,
  /^\/xmlrpc\.php$/i,
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  for (const pattern of GONE_PATTERNS) {
    if (pattern.test(pathname)) {
      return new NextResponse(null, {
        status: 410,
        statusText: "Gone",
        headers: {
          "X-Robots-Tag": "noindex, nofollow",
          "Cache-Control": "public, max-age=604800, stale-while-revalidate=86400",
        },
      });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|icon.png|apple-icon.png).*)",
  ],
};
