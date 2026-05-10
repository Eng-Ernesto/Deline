import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './schema';

// Fetch the database URL from environment variables
// The '!' tells TypeScript that this environment variable will definitely exist at runtime.
const sql = neon(process.env.DATABASE_URL!);

// Export the Drizzle instance to be used across the application
export const db = drizzle(sql, { schema });
