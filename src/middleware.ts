import { NextResponse } from "next/server";
import { getCookie } from "cookies-next";
import { NextRequest } from "next/server";
import { COOKIE_KEYS } from "./constants/shared";
import {
  AUTH_PAGE_URLS,
  COMMON_PAGE_URLS,
  CUSTOM_SEARCH_PARAMS,
} from "./constants/pageUrls";

const adminStartPath = "/admin";
const authStartPath = "/auth";

interface JWTPayload {
  role?: string;
  [key: string]: any;
}

const isAdminOnlyRoute = (pathname: string): boolean =>
  pathname.startsWith(adminStartPath);

const isAfterLoggedInRestrictedRoute = (pathname: string): boolean =>
  pathname.startsWith(authStartPath);

const decodeJWTPayload = (token: string): JWTPayload | null => {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const json = atob(base64);
    return JSON.parse(json);
  } catch (error) {
    console.error("Failed to decode JWT payload:", error);
    return null;
  }
};

export async function middleware(req: NextRequest) {
  const token = await getCookie(COOKIE_KEYS.TOKEN, { req });
  const url = req.nextUrl.clone();
  const pathname = url.pathname;

  if (token && isAfterLoggedInRestrictedRoute(pathname)) {
    return NextResponse.redirect(new URL(COMMON_PAGE_URLS.HOME, req.url));
  }

  if (!token) {
    if (isAfterLoggedInRestrictedRoute(pathname)) {
      return NextResponse.next(); // allow /auth/* for guests
    }
    const signInUrl = new URL(AUTH_PAGE_URLS.SIGN_IN, req.url);
    signInUrl.searchParams.set(CUSTOM_SEARCH_PARAMS.REDIRECT, pathname);
    return NextResponse.redirect(signInUrl);
  }

  const payloadObject = decodeJWTPayload(token);
  const role = payloadObject?.role;

  if (isAdminOnlyRoute(pathname) && role !== "admin") {
    url.pathname = "/not-found";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/tools/:path*",
    "/admin/:path*",
    "/auth/:path*",
  ],
};
