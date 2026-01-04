'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Add restaurantId column to Users table
    await queryInterface.addColumn('Users', 'restaurantId', {
      type: Sequelize.INTEGER,
      allowNull: true, // Allow null for superadmin/admin users
      references: {
        model: 'Restaurants',
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL',
    });

    // Optional: Add index for better performance
    await queryInterface.addIndex('Users', ['restaurantId']);
  },

  async down(queryInterface, Sequelize) {
    // Remove the column if rolling back
    await queryInterface.removeColumn('Users', 'restaurantId');
  }
};