import {pool} from './pool.js';
await pool.query(`INSERT INTO movies(id,title,genre,duration_ms) VALUES('11111111-1111-1111-1111-111111111111','Storm Chase','Action',6320000) ON CONFLICT DO NOTHING`);
await pool.query(`INSERT INTO timelines(id,movie_id,title,is_public,rating,downloads) VALUES('22222222-2222-2222-2222-222222222222','11111111-1111-1111-1111-111111111111','Storm Chase - Official 4D',true,4.8,1240) ON CONFLICT DO NOTHING`);
await pool.query(`INSERT INTO effects(timeline_id,type,start_time_ms,duration_ms,intensity,device_type) VALUES('22222222-2222-2222-2222-222222222222','wind',130000,4000,70,'fan'),('22222222-2222-2222-2222-222222222222','light',134000,2000,90,'lights'),('22222222-2222-2222-2222-222222222222','bass',330000,3000,80,'controller') ON CONFLICT DO NOTHING`);
console.log('Seeded'); await pool.end();
