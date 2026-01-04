// src/types/master.ts

export interface MasterUserAttributes {
  id: number;
  restaurantId?: number | null;
  name: string;
  email: string;
  password: string;
  role: 'superadmin' | 'admin' | 'owner';
  createdAt?: Date;
  updatedAt?: Date;
}

export interface MasterUserCreationAttributes extends Omit<MasterUserAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

export interface RestaurantAttributes {
  id: number;
  name: string;
  ownerName: string | null;
  ownerEmail: string | null;
  subdomain?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface RestaurantCreationAttributes extends Omit<RestaurantAttributes, 'id' | 'createdAt' | 'updatedAt'> {}