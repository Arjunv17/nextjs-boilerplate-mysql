'use strict';

import bcrypt from 'bcryptjs';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash('admin123', saltRounds);

    return queryInterface.bulkInsert('Users', [
      {
        name: 'Super Admin',
        email: 'admin@example.com',
        password: hashedPassword,
        role: 'superadmin',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    return queryInterface.bulkDelete('Users', {
      email: 'admin@example.com',
    });
  },
};