import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const { pathname } = req.nextUrl;

    const publicRoutes = ["/", "/login", "/signup"];

    // ❌ NOT LOGGED IN → block everything except public routes
    if (!token && !publicRoutes.includes(pathname)) {
      return NextResponse.redirect(new URL("/login", req.url));
    }

    // ❌ LOGGED IN → block login & signup
    if (token && (pathname === "/login" || pathname === "/signup")) {
      return NextResponse.redirect(new URL("/", req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: () => true, // we handle logic manually
    },
  }
);

export const config = {
  matcher: [
    "/",
    "/login",
    "/signup",
    "/cart",
    "/wishlist",
    "/profile",
    "/checkout",
  ],
};