/* import { defineConfig } from "drizzle-kit";

export default defineConfig({
  out: ".drizzle-out",
  dialect: "sqlite",
  schema: "./src/server/db/schema",
  driver: "d1-http",
  dbCredentials: {
    accountId: process.env.CLOUDFLARE_ACCOUNT_ID!,
    databaseId: process.env.CLOUDFLARE_DATABASE_ID!,
    token: process.env.CLOUDFLARE_D1_TOKEN!,
  },
}); */

import type { Config } from 'drizzle-kit';
import fs from 'fs';
import path from 'path';

// Function to find local D1 SQLite file
const getLocalD1DB = () => {
  try {
    const basePath = path.resolve('.wrangler/state/v3/d1/miniflare-D1DatabaseObject');
    
    if (!fs.existsSync(basePath)) {
      throw new Error(`Local D1 directory not found at ${basePath}. Run "npx wrangler d1 execute DB_NAME --local --command='SELECT 1'" first.`);
    }
    
    const files = fs.readdirSync(basePath, { recursive: true }) as string[];
    const sqliteFile = files.find(file => file.endsWith('.sqlite'));
    
    if (!sqliteFile) {
      throw new Error('No .sqlite file found in local D1 directory');
    }
    
    return path.resolve(basePath, sqliteFile);
  } catch (error) {
    console.error('Error finding local D1 database:', error);
    throw error;
  }
};

// Determine environment
const isProduction = process.env.NODE_ENV === 'production';
const isLocal = process.env.NODE_ENV === 'development' || !process.env.NODE_ENV;

// Configuration based on environment
const getConfig = (): Config => {
  const baseConfig = {
    schema: "./src/server/db/schema",
    out: './drizzle',
  };

  if (isLocal) {
    // Local development configuration
    return {
      ...baseConfig,
      dialect: 'sqlite',
      dbCredentials: {
        url: getLocalD1DB(),
      },
    };
  } else {
    // Production configuration (using D1 HTTP API)
    return {
      ...baseConfig,
      dialect: 'sqlite',
      driver: 'd1-http',
      dbCredentials: {
        accountId: process.env.CLOUDFLARE_ACCOUNT_ID!,
        databaseId: process.env.CLOUDFLARE_DATABASE_ID!,
        token: process.env.CLOUDFLARE_D1_TOKEN!,
      },
    };
  }
};

export default getConfig();
