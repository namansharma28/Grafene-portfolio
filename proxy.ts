import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const AUTH_PATHS = new Set([
  "/auth/signin",
  "/auth/signup",
  "/auth/forgot-password",
  "/auth/reset-password",
  "/auth/verify-otp",
  "/login",
  "/signup",
  "/register",
]);

export function proxy(request: NextRequest) {
  const host = request.headers.get("host") || "grafene.in";
  const isLocalhost = host.startsWith("localhost") || host.startsWith("127.0.0.1");
  const { pathname, searchParams } = request.nextUrl;

  // On localhost, route /auth/signup to local /auth/signin so dev sign-in works without 404.
  if (isLocalhost && pathname.toLowerCase() === "/auth/signup") {
    const localSignIn = new URL("/auth/signin", request.url);
    localSignIn.search = request.nextUrl.search;
    return NextResponse.redirect(localSignIn, 307);
  }

  // In production, redirect auth routes to central signin.grafene.in.
  // On localhost, allow local /auth/signin so dev sessions work with the shared DB.
  if (!isLocalhost && AUTH_PATHS.has(pathname.toLowerCase())) {
    const signinBase = process.env.NEXT_PUBLIC_SIGNIN_URL || "https://signin.grafene.in";
    const originHost = `https://${host}`;

    const rawCallback = searchParams.get("callbackUrl");
    let callbackUrl = originHost;
    if (rawCallback && rawCallback !== "/") {
      callbackUrl = rawCallback.startsWith("/") ? `${originHost}${rawCallback}` : rawCallback;
    }

    const mappedPath =
      pathname.toLowerCase() === "/signup" || pathname.toLowerCase() === "/register"
        ? "/auth/signup"
        : pathname.toLowerCase() === "/login"
          ? "/auth/signin"
          : pathname;

    const targetUrl = new URL(mappedPath, signinBase);
    targetUrl.searchParams.set("callbackUrl", callbackUrl);

    searchParams.forEach((value, key) => {
      if (key !== "callbackUrl") {
        targetUrl.searchParams.set(key, value);
      }
    });

    return NextResponse.redirect(targetUrl, 307);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
