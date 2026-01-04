// src/database/master/models/restaurant.ts
import { Sequelize, DataTypes, Model } from 'sequelize';
import {
  RestaurantAttributes,
  RestaurantCreationAttributes,
} from '@/types/master';

export default function defineRestaurant(sequelize: Sequelize) {
  class Restaurant
    extends Model<RestaurantAttributes, RestaurantCreationAttributes>
    implements RestaurantAttributes
  {
    public id!: number;
    public name!: string;
    public subdomain!: string;
    public ownerName!: string | null;
    public ownerEmail!: string | null;

    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;

    static associate(models: any) {
      // Future associations if needed
      // Restaurant.belongsTo(models.User, { as: 'managedBy' });
    }
  }

  Restaurant.init(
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
      subdomain: {
        type: DataTypes.STRING(100),
        unique: true,
        allowNull: false,
      },
      ownerName: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      ownerEmail: {
        type: DataTypes.STRING(150),
        allowNull: true,
        validate: {
          isEmail: true,
        },
      },
    },
    {
      sequelize,
      modelName: 'Restaurant',
      tableName: 'Restaurants',
      timestamps: true,
    }
  );

  return Restaurant;
}