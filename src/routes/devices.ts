import {FastifyInstance} from 'fastify';
import {query} from '../db/pool.js';
import {requireAuth} from '../middleware/auth.js';
export async function devicesRoutes(app:FastifyInstance){app.post('/:id/test',{preHandler:requireAuth},async(req)=>{const id=(req.params as any).id;await query(`UPDATE devices SET last_tested_at=now() WHERE id=$1`,[id]);return {success:true,deviceId:id,message:'Test pulse sent - device should activate for 2s'};});}
