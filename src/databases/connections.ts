// src/databases/connection.ts
import { Sequelize } from 'sequelize';
import slugify from 'slugify';
import mysql2 from 'mysql2';  // ← ADD THIS IMPORT
import * as masterModels from '@/databases/master/models';
import * as tenantModels from '@/databases/tenant/models';  // ← Fixed
import dotenv from 'dotenv';
dotenv.config();
const connections = new Map<string, Sequelize>();

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  username: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  dialect: 'mysql' as const,
  logging: false,
};

export function getMasterSequelize(): Sequelize {
  if (!connections.has('master')) {
    const sequelize = new Sequelize({
      ...dbConfig,
      database: process.env.MASTER_DB_NAME!,
      dialectModule: mysql2,
    });

    initModels(sequelize, masterModels);

    sequelize.authenticate().then(() => {
      console.log('Master DB connected:', process.env.MASTER_DB_NAME);
    }).catch((err: any) => {
      console.error('Unable to connect to Master DB:', err.message);
    });

    connections.set('master', sequelize);
  }
  return connections.get('master')!;
}
export async function getTenantSequelize(subdomain: string): Promise<Sequelize> {
  const key = `tenant_${subdomain}`;
  if (connections.has(key)) {
    return connections.get(key)!;
  }

  const master = getMasterSequelize();
  const Restaurant = (master.models as any).Restaurant;

  const restaurant = await Restaurant.findOne({ where: { subdomain } });
  if (!restaurant) {
    throw new Error(`Tenant not found for subdomain: ${subdomain}`);
  }

  const tenantDbName = `${subdomain}_db`;

  const sequelize = new Sequelize({
    ...dbConfig,
    database: tenantDbName,
    dialectModule: mysql2,  // ← ADD THIS LINE
  });

  try {
    await sequelize.authenticate();
    console.log(`Tenant DB connected: ${tenantDbName} (subdomain: ${subdomain})`);
  } catch (err: any) {
    console.error(`Failed to connect to tenant DB: ${tenantDbName}`, err.message);
    throw err;
  }

  initModels(sequelize, tenantModels);
  connections.set(key, sequelize);

  return sequelize;
}

// Also add it in createTenantDatabase
export async function createTenantDatabase(restaurantName: string): Promise<string> {
  const subdomain = slugify(restaurantName, { lower: true, strict: true });
  const dbName = `${subdomain}_db`;

  const adminSeq = new Sequelize({
    ...dbConfig,
    dialectModule: mysql2,  // ← ADD HERE TOO
  });
  await adminSeq.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\``);
  await adminSeq.close();

  console.log(`Created new tenant database: ${dbName}`);

  const tenantSeq = new Sequelize({
    ...dbConfig,
    database: dbName,
    dialectModule: mysql2,  // ← AND HERE
  });
  initModels(tenantSeq, tenantModels);
  await tenantSeq.sync({ alter: true });
  console.log(`Tenant DB initialized: ${dbName}`);
  await tenantSeq.close();

  return subdomain;
}
function initModels(sequelize: Sequelize, modelsModule: any) {
  Object.values(modelsModule).forEach((defineModel: any) => {
    if (typeof defineModel === 'function') {
      defineModel(sequelize);
    }
  });

  // Setup associations
  Object.values(sequelize.models).forEach((model: any) => {
    if (model.associate) {
      model.associate(sequelize.models);
    }
  });
}
