// src/database/tenant/models/menuCategory.ts
import { Sequelize, DataTypes, Model } from 'sequelize';
import {
  MenuCategoryAttributes,
  MenuCategoryCreationAttributes,
} from '@/types/tenant';

export default function defineMenuCategory(sequelize: Sequelize) {
  class MenuCategory
    extends Model<MenuCategoryAttributes, MenuCategoryCreationAttributes>
    implements MenuCategoryAttributes
  {
    public id!: number;
    public name!: string;
    public description!: string | null;
    public displayOrder!: number;
    public isActive!: boolean;

    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;

    static associate(models: any) {
      MenuCategory.hasMany(models.Menu, {
        foreignKey: 'categoryId',
        onDelete: 'CASCADE',
        as: 'menus',
      });
    }
  }

  MenuCategory.init(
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
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      displayOrder: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      isActive: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
    },
    {
      sequelize,
      modelName: 'MenuCategory',
      tableName: 'MenuCategories',
      timestamps: true,
    }
  );

  return MenuCategory;
}