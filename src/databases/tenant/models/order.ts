// src/database/tenant/models/order.ts
import { Sequelize, DataTypes, Model } from 'sequelize';
import {
  OrderAttributes,
  OrderCreationAttributes,
} from '@/types/tenant';

export default function defineOrder(sequelize: Sequelize) {
  class Order
    extends Model<OrderAttributes, OrderCreationAttributes>
    implements OrderAttributes
  {
    public id!: number;
    public tableNumber!: string | null;
    public customerName!: string | null;
    public customerPhone!: string | null;
    public status!:
      | 'pending'
      | 'confirmed'
      | 'preparing'
      | 'ready'
      | 'served'
      | 'completed'
      | 'cancelled';
    public totalAmount!: number;
    public notes!: string | null;
    public placedByUserId!: number | null;

    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;

    static associate(models: any) {
      Order.belongsTo(models.User, {
        foreignKey: 'placedByUserId',
        as: 'placedBy',
      });
    }
  }

  Order.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      tableNumber: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      customerName: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      customerPhone: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      status: {
        type: DataTypes.ENUM(
          'pending',
          'confirmed',
          'preparing',
          'ready',
          'served',
          'completed',
          'cancelled'
        ),
        defaultValue: 'pending',
      },
      totalAmount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },
      notes: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      placedByUserId: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: 'Order',
      tableName: 'Orders',
      timestamps: true,
    }
  );

  return Order;
}