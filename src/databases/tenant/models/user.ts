// src/database/tenant/models/user.ts
import { Sequelize, DataTypes, Model, Optional } from 'sequelize';
import {
  TenantUserAttributes,
  TenantUserCreationAttributes,
} from '@/types/tenant';

export default function defineUser(sequelize: Sequelize) {
  class User
    extends Model<TenantUserAttributes, TenantUserCreationAttributes>
    implements TenantUserAttributes
  {
    public id!: number;
    public name!: string;
    public email!: string;
    public password!: string;
    public role!: 'owner' | 'staff' | 'chef' | 'waiter';
    public phone!: string | null;
    public isActive!: boolean;

    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;

    static associate(models: any) {
      // Example: User.hasMany(models.Order, { as: 'placedOrders', foreignKey: 'placedByUserId' });
    }
  }

  User.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING(150),
        unique: true,
        allowNull: false,
        validate: { isEmail: true },
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      role: {
        type: DataTypes.ENUM('owner', 'staff', 'chef', 'waiter'),
        allowNull: false,
        defaultValue: 'staff',
      },
      phone: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      isActive: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
    },
    {
      sequelize,
      modelName: 'User',
      tableName: 'Users',
      timestamps: true,
    }
  );

  return User;
}