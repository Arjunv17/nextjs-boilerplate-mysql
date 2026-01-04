// src/types/global.d.ts

import { Sequelize } from 'sequelize';

// Augment the global scope
declare global {
  var __currentSequelize__: Sequelize | undefined;
}

// Required: Export something (even empty) to make this a module, not a script
export {};