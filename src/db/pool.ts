import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

type PoolClient = {
  query: (text: string) => Promise<any>;
  release: () => void;
};

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT),
});

// ─── Connect ──────────────────────────────────────────────────
const connectDB = async (): Promise<void> => {
  let client: PoolClient | null = null;
  try {
    client = await pool.connect();
    await client.query("SELECT NOW()");
    console.log("✅ PostgreSQL Connected");
  } catch (error) {
    console.error("❌ PostgreSQL Connection Error");
    console.error((error as Error).message);
    process.exit(1);
  } finally {
    if (client) client.release();
  }
};

export { pool, connectDB };