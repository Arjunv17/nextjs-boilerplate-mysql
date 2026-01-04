import { getMasterSequelize } from '@/databases/connections';
// src/databases/current.ts
import { Sequelize } from 'sequelize';

// This will be set by middleware on each request
declare global {
  var __currentSequelize__: Sequelize | undefined;
}

let currentSequelize: Sequelize;

if (global.__currentSequelize__) {
  currentSequelize = global.__currentSequelize__;
} else {
  // Fallback for non-request contexts (e.g., scripts)
  // You can change this to master by default
  currentSequelize = getMasterSequelize();
  global.__currentSequelize__ = currentSequelize;
}

// Export models directly
export const User = currentSequelize.models.User as any;
export const Restaurant = currentSequelize.models.Restaurant as any;
// Tenant models (only available on tenant requests)
export const TenantUser = currentSequelize.models.TenantUser as any; // rename if needed
export const Order = currentSequelize.models.Order as any;
export const Menu = currentSequelize.models.Menu as any;
// Add more as needed

// Optional: export the sequelize instance if you need raw queries
export const sequelize = currentSequelize;

// Helper to force master DB (for admin APIs)
export function useMaster() {
  const master = getMasterSequelize();
  global.__currentSequelize__ = master;
  return {
    User: master.models.User,
    Restaurant: master.models.Restaurant,
  };
}

export default {
  User,
  Restaurant,
  TenantUser,
  Order,
  Menu,
  sequelize,
  useMaster,
};