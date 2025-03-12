import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

console.log("DATABASE_URL:", process.env.POSTGRES_URL);

const connectionString = process.env.POSTGRES_URL!

// Disable prefetch as it is not supported for "Transaction" pool mode
export const client = postgres(connectionString, { prepare: false })
export const db = drizzle(client);