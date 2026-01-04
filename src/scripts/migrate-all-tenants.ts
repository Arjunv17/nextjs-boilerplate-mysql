// src/scripts/migrate-all-tenants.ts
import 'dotenv/config';

import { Sequelize } from 'sequelize';
import mysql2 from 'mysql2';
import { getMasterSequelize } from '../databases/connections';
import * as tenantModels from '../databases/tenant/models/index';

export async function migrateAllTenants() {
  console.log('🚀 Starting migration/sync for all tenant databases...\n');

  const masterSeq = getMasterSequelize();
  const Restaurant = masterSeq.models.Restaurant as any;

  try {
    const restaurants = await Restaurant.findAll();

    if (restaurants.length === 0) {
      console.log('ℹ️  No tenants found. Nothing to migrate.\n');
      return;
    }

    console.log(`Found ${restaurants.length} tenant(s). Starting sync...\n`);

    for (const restaurant of restaurants) {
      const subdomain = restaurant.subdomain;
      const dbName = `${subdomain}_db`;

      console.log(`🔄 Syncing: ${dbName} (subdomain: ${subdomain})`);

      const tenantSeq = new Sequelize({
        database: dbName,
        username: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        host: process.env.DB_HOST || 'localhost',
        port: Number(process.env.DB_PORT) || 3306,
        dialect: 'mysql',
        logging: false,
        dialectModule: mysql2,
      });

      try {
        Object.values(tenantModels).forEach((defineModel: any) => {
          if (typeof defineModel === 'function') {
            defineModel(tenantSeq);
          }
        });

        Object.values(tenantSeq.models).forEach((model: any) => {
          if (model.associate) {
            model.associate(tenantSeq.models);
          }
        });

        await tenantSeq.sync({ alter: true });
        console.log(`✅ Successfully synced: ${dbName}\n`);
      } catch (error: any) {
        console.error(`❌ Failed to sync ${dbName}:`, error.message + '\n');
      } finally {
        await tenantSeq.close();
      }
    }

    console.log('🎉 All tenant databases synced successfully!');
  } catch (error: any) {
    console.error('💥 Error:', error.message);
  } finally {
    await masterSeq.close();
  }
}

migrateAllTenants().catch((err) => {
  console.error('Script failed:', err);
  process.exit(1);
});