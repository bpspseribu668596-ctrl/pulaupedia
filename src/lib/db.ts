import { Pool } from 'pg';

const connectionString = process.env.DATABASE_URL!;

// Supabase (baik Direct maupun Pooler) membutuhkan SSL.
// Koneksi lokal (localhost / 127.0.0.1) tidak perlu SSL.
// Deployment Docker (host `db`) dan jaringan lokal lain: set DB_SSL=false.
const isLocal =
  connectionString.includes('localhost') ||
  connectionString.includes('127.0.0.1');

const needsSsl =
  process.env.DB_SSL !== 'false' &&
  process.env.DB_SSL !== 'off' &&
  !isLocal;

const pool = new Pool({
  connectionString,
  ssl: needsSsl ? { rejectUnauthorized: false } : false,
});

export default pool;
