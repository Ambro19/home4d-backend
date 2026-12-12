import {FastifyInstance} from 'fastify';
import {query} from '../db/pool.js';
export async function moviesRoutes(app:FastifyInstance){app.get('/',async()=>query(`SELECT id,title,genre,duration_ms AS "durationMs" FROM movies ORDER BY title`));}
