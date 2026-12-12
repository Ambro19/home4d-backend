import pg from 'pg';
import 'dotenv/config';
export const pool=new pg.Pool({connectionString:process.env.DATABASE_URL||'postgres://postgres:postgres@localhost:5432/home4d'});
export async function query<T=any>(text:string,params?:any[]){const r=await pool.query(text,params);return r.rows as T[];}
