import pg from 'pg';
const { Pool } = pg;
export const pool = new Pool({ connectionString: process.env.DATABASE_URL || 'postgres://minicrm:minicrm_dev_only@localhost:5432/minicrm' });
export async function initDb() {
 await pool.query(`CREATE TABLE IF NOT EXISTS users(id SERIAL PRIMARY KEY,email TEXT UNIQUE NOT NULL,password_hash TEXT NOT NULL,role TEXT NOT NULL CHECK(role IN ('admin','manager')),created_at TIMESTAMPTZ DEFAULT now());
 CREATE TABLE IF NOT EXISTS clients(id SERIAL PRIMARY KEY,name TEXT NOT NULL,email TEXT NOT NULL,phone TEXT NOT NULL,company TEXT DEFAULT '',status TEXT NOT NULL DEFAULT 'lead' CHECK(status IN ('lead','active','inactive')),created_by INT REFERENCES users(id),created_at TIMESTAMPTZ DEFAULT now());
 CREATE TABLE IF NOT EXISTS tasks(id SERIAL PRIMARY KEY,title TEXT NOT NULL,description TEXT DEFAULT '',status TEXT NOT NULL DEFAULT 'new' CHECK(status IN ('new','in_progress','done')),due_date DATE,client_id INT REFERENCES clients(id) ON DELETE CASCADE,created_by INT REFERENCES users(id),created_at TIMESTAMPTZ DEFAULT now());`);
 const bcrypt = await import('bcryptjs');
 for (const u of [{email:'admin@example.test',password:'Admin123!',role:'admin'},{email:'manager@example.test',password:'Manager123!',role:'manager'}]) { const hash=await bcrypt.default.hash(u.password,10); await pool.query('INSERT INTO users(email,password_hash,role) VALUES($1,$2,$3) ON CONFLICT(email) DO NOTHING',[u.email,hash,u.role]); }
}
