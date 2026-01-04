// src/app/redirect/page.tsx
import { getServerSession } from 'next-auth';
import { authConfig } from '@/app/api/auth/[...nextauth]/route';
import { redirect } from 'next/navigation';
import db from '@/databases/current';

export default async function RedirectPage() {
  const session = await getServerSession(authConfig);

  // If no session → go to login
  if (!session?.user) {
    redirect('/login');
    return null; // Needed for TypeScript
  }

  const role = session.user.role;
  const restaurantId = session.user.restaurantId;

  // CASE 1: Superadmin → go to main admin dashboard
  if (role === 'superadmin') {
    redirect('/admin/dashboard');
    return null;
  }

  // CASE 2: Tenant user (owner, staff, chef, etc.) → go to their subdomain
  if (restaurantId) {

    const restaurant = await db.Restaurant.findByPk(restaurantId);

    if (restaurant?.subdomain) {
      // Redirect to tenant's own subdomain dashboard
      redirect(`http://${restaurant.subdomain}.localhost:3000/dashboard`);
    } else {
      // Fallback if subdomain not found (should not happen)
      redirect('/dashboard');
    }
  }

  // CASE 3: Fallback (e.g., old user without restaurantId)
  redirect('/dashboard');
}