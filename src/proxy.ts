import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyToken } from '@/lib/auth';

const PROTECTED_ROUTES = ['/dashboard', '/orders', '/wallet', '/admin'];
const AUTH_ROUTES = ['/auth'];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('sublike_auth_token')?.value;

  const isProtectedRoute = PROTECTED_ROUTES.some(route => pathname.startsWith(route));
  const isAuthRoute = AUTH_ROUTES.some(route => pathname.startsWith(route));

  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL('/auth', request.url));
  }

  if (isAuthRoute && token) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  if (isProtectedRoute && token) {
    const decoded = await verifyToken(token);
    if (!decoded) {
      // Invalidate token cookie
      const response = NextResponse.redirect(new URL('/auth', request.url));
      response.cookies.delete('sublike_auth_token');
      return response;
    }

    // Role-based protection: /admin requires ADMIN role
    if (pathname.startsWith('/admin') && (decoded as any).role !== 'ADMIN') {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/orders/:path*',
    '/wallet/:path*',
    '/admin/:path*',
    '/auth/:path*',
  ],
};
