// src/app/middleware.ts
import { NextRequest, NextResponse } from 'next/server';
import { getMasterSequelize, getTenantSequelize } from '@/databases/connections';

export async function proxy(req: NextRequest) {
  const url = req.nextUrl.clone();
  const pathname = url.pathname;
  const hostname = req.headers.get('host') || 'localhost:3000';
  const subdomain = hostname.split('.')[0].toLowerCase();

  // Block direct access to /login on main domain (localhost or www)
  if (pathname === '/login') {
    if (!subdomain || subdomain === 'localhost' || subdomain === 'www') {
      url.pathname = '/login-error'; // or redirect to admin login
      return NextResponse.redirect(url);
    }
    // Allow /login only on tenant subdomains
  }

  let sequelize;
  try {
    if (!subdomain || ['localhost', 'www'].includes(subdomain)) {
      sequelize = getMasterSequelize();
    } else {
      sequelize = await getTenantSequelize(subdomain);
    }

    global.__currentSequelize__ = sequelize;
    return NextResponse.next();
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Tenant not found', message: error.message },
      { status: 404 }
    );
  }
}

export const config = {
  matcher: [
    '/login',
    '/dashboard/:path*',
    '/api/:path*',
  ],
};