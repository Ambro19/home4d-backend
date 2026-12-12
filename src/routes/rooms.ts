import {FastifyInstance} from 'fastify';
import {query} from '../db/pool.js';
import {requireAuth} from '../middleware/auth.js';
import {roomCreateSchema} from '../utils/validate.js';
import {getRoomWithDevices} from '../services/roomService.js';
export async function roomsRoutes(app:FastifyInstance){app.post('/',{preHandler:requireAuth},async(req,reply)=>{const p=roomCreateSchema.parse(req.body);const user=(req.user as any);const rows=await query(`INSERT INTO rooms(user_id,name,calibration_delay_ms,fan_power,water_enabled,strobe_enabled) VALUES($1,$2,$3,$4,$5,$6) RETURNING id`,[user.sub,p.name,p.calibrationDelayMs,p.fanPower,p.waterEnabled,p.strobeEnabled]);const id=rows[0].id;for(const d of p.devices||[]){await query(`INSERT INTO devices(room_id,type,provider,name,external_id,is_connected) VALUES($1,$2,$3,$4,$5,$6)`,[id,d.type,d.provider,d.name,d.externalId||null,d.isConnected]);}return reply.code(201).send(await getRoomWithDevices(id));});app.get('/:id',{preHandler:requireAuth},async(req,reply)=>{const r=await getRoomWithDevices((req.params as any).id);if(!r)return reply.code(404).send({error:'Room not found'});return r;});}
