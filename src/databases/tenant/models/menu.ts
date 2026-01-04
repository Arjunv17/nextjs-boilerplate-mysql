// src/database/tenant/models/menu.ts
import { Sequelize, DataTypes, Model } from 'sequelize';
import {
  MenuAttributes,
  MenuCreationAttributes,
} from '@/types/tenant';

export default function defineMenu(sequelize: Sequelize) {
  class Menu
    extends Model<MenuAttributes, MenuCreationAttributes>
    implements MenuAttributes
  {
    public id!: number;
    public name!: string;
    public description!: string | null;
    public price!: number;
    public imageUrl!: string | null;
    public isAvailable!: boolean;
    public categoryId!: number;

    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;

    static associate(models: any) {
      Menu.belongsTo(models.MenuCategory, {
        foreignKey: 'categoryId',
        as: 'category',
      });
    }
  }

  Menu.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING(150),
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },
      imageUrl: {
        type: DataTypes.STRING(500),
        allowNull: true,
      },
      isAvailable: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
      categoryId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'Menu',
      tableName: 'Menus',
      timestamps: true,
    }
  );

  return Menu;
}