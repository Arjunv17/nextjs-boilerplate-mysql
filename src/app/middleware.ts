// src/app/middleware.ts
import { NextRequest, NextResponse } from 'next/server';
import { getMasterSequelize, getTenantSequelize } from '@/databases/connections';

export async function middleware(req: NextRequest) {
  const hostname = req.headers.get('host') || 'localhost:3000';
  const subdomain = hostname.split('.')[0].toLowerCase();

  let sequelize;

  try {
    if (!subdomain || ['localhost', 'www'].includes(subdomain)) {
      sequelize = getMasterSequelize();
    } else {
      sequelize = await getTenantSequelize(subdomain);
    }

    // Set the global — type is already defined in global.d.ts
    global.__currentSequelize__ = sequelize;

    return NextResponse.next();
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Tenant not found or database error', details: error.message },
      { status: 404 }
    );
  }
}

export const config = {
  matcher: '/api/:path*',
};