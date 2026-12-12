import fs from 'node:fs';
import {pool} from './pool.js';
const sql=fs.readFileSync(new URL('./schema.sql',import.meta.url),'utf-8');
await pool.query(sql); console.log('Migrations applied'); await pool.end();
