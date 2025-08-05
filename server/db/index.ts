import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import { config } from "dotenv";

// Load environment variables
config({ path: ".env" });

// Get database URL with fallback for development
const getDatabaseUrl = () => {
  const dbUrl = process.env.DATABASE_URL;
  
  if (!dbUrl) {
    console.warn('DATABASE_URL not found. Using mock database for development.');
    return null;
  }
  
  return dbUrl;
};

const databaseUrl = getDatabaseUrl();

// Create Neon SQL client only if DATABASE_URL is available
const sql = databaseUrl ? neon(databaseUrl) : null;

// Create Drizzle instance with neon-http adapter
export const db = sql ? drizzle({ client: sql }) : null;

export const isDatabaseAvailable = !!sql;
