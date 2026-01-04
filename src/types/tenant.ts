// src/types/tenant.ts

export interface TenantUserAttributes {
  id: number;
  name: string;
  email: string;
  password: string;
  role: 'owner' | 'staff' | 'chef' | 'waiter';
  phone?: string | null;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface TenantUserCreationAttributes extends Omit<TenantUserAttributes, 'id' | 'isActive' | 'createdAt' | 'updatedAt'> {
  isActive?: boolean;
}

export interface MenuCategoryAttributes {
  id: number;
  name: string;
  description?: string | null;
  displayOrder: number;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface MenuCategoryCreationAttributes extends Omit<MenuCategoryAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

export interface MenuAttributes {
  id: number;
  name: string;
  description?: string | null;
  price: number;
  imageUrl?: string | null;
  isAvailable: boolean;
  categoryId: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface MenuCreationAttributes extends Omit<MenuAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

export interface OrderAttributes {
  id: number;
  tableNumber?: string | null;
  customerName?: string | null;
  customerPhone?: string | null;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'served' | 'completed' | 'cancelled';
  totalAmount: number;
  notes?: string | null;
  placedByUserId?: number | null;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface OrderCreationAttributes extends Omit<OrderAttributes, 'id' | 'createdAt' | 'updatedAt'> {}