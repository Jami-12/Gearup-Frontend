import { NextResponse, type NextRequest } from "next/server";
export function middleware(request: NextRequest) { const token = request.cookies.get("accessToken")?.value; if (!token) { const url = new URL("/auth/login", request.url); url.searchParams.set("next", request.nextUrl.pathname); return NextResponse.redirect(url); } return NextResponse.next(); }
export const config = { matcher: ["/dashboard/:path*"] };
