import { NextResponse } from 'next/server';

const PROTECTED_PREFIXES = ['/dashboard', '/create-trail', '/trail-history'];
const AUTH_PREFIXES = ['/auth/login', '/auth/register'];

export function middleware(request) {
    const { pathname } = request.nextUrl;
    const hasToken = request.cookies.has('access_token');

    const isProtected = PROTECTED_PREFIXES.some((p) => pathname.startsWith(p));
    const isAuthRoute = AUTH_PREFIXES.some((p) => pathname.startsWith(p));

    if (isProtected && !hasToken) {
        return NextResponse.redirect(new URL('/auth/login', request.url));
    }

    if (isAuthRoute && hasToken) {
        return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        '/dashboard/:path*',
        '/create-trail/:path*',
        '/trail-history/:path*',
        '/auth/:path*',
    ],
};
