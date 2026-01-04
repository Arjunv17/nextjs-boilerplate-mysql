// src/app/api/test-db/route.ts
import { NextResponse } from 'next/server';
import db from '@/databases/current';
import { migrateAllTenants } from '@/scripts/migrate-all-tenants';

export async function GET() {
  try {
await migrateAllTenants()
    // Example: Fetch some data to prove everything works
    const users = await db.User.findAll({
      attributes: ['id', 'name', 'email', 'role'],
      limit: 5,
    });

    const restaurants = await db.Restaurant.findAll({
      limit: 10,
    });

    return NextResponse.json({
      success: true,
      message: 'Master database connected and ready!',
      database: process.env.MASTER_DB_NAME,
      stats: {
        usersCount: users.length,
        restaurantsCount: restaurants.length,
      },
      sampleUsers: users,
      sampleRestaurants: restaurants,
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: 'Database connection or query failed',
        details: error.message,
      },
      { status: 500 }
    );
  }
}