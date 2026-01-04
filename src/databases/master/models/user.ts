// src/database/master/models/user.ts
import { Sequelize, DataTypes, Model } from 'sequelize';
import {
  MasterUserAttributes,
  MasterUserCreationAttributes,
} from '@/types/master';

export default function defineUser(sequelize: Sequelize) {
  class User
    extends Model<MasterUserAttributes, MasterUserCreationAttributes>
    implements MasterUserAttributes {
    public id!: number;
    public restaurantId!: number | null;
    public name!: string;
    public email!: string;
    public password!: string;
    public role!: 'superadmin' | 'admin' | 'owner';

    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;

    static associate(models: any) {
      // Future: User.hasMany(models.Restaurant) if one admin manages multiple
      User.belongsTo(models.Restaurant, { foreignKey: 'restaurantId' });
    }
  }

  User.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      restaurantId: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING(150),
        unique: true,
        allowNull: false,
        validate: {
          isEmail: true,
        },
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      role: {
        type: DataTypes.ENUM('superadmin', 'admin','owner'),
        allowNull: false,
        defaultValue: 'owner',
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