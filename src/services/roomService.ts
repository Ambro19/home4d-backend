import {query} from '../db/pool.js';
export async function getRoomWithDevices(id:string){const r=await query(`SELECT * FROM rooms WHERE id=$1`,[id]);if(!r[0])return null;const devices=await query(`SELECT * FROM devices WHERE room_id=$1`,[id]);return {...r[0],devices};}
