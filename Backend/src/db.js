import dotenv from 'dotenv'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import pg from 'pg'

dotenv.config()

const { Pool } = pg

const hasDiscreteConfig =
  process.env.DB_HOST ||
  process.env.DB_PORT ||
  process.env.DB_USER ||
  process.env.DB_PASSWORD ||
  process.env.DB_NAME

const poolConfig = hasDiscreteConfig
  ? {
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT || 5432),
      user: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD ?? '',
      database: process.env.DB_NAME || 'eventify_lite',
    }
  : {
      connectionString: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/eventify_lite',
    }

const pool = new Pool(poolConfig)

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export async function initializeDatabase() {
  const schemaPath = path.join(__dirname, 'sql', 'schema.sql')
  const schemaSql = fs.readFileSync(schemaPath, 'utf-8')
  await pool.query(schemaSql)
}

export default pool
