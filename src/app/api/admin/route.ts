import {init,sql,userFrom} from "@/lib/cms";
export async function GET(req:Request){if(!userFrom(req))return Response.json({error:"Login required"},{status:401});await init();const s=sql();
return Response.json({content:await s`SELECT * FROM content`,events:await s`SELECT * FROM events ORDER BY id DESC`,posts:await s`SELECT * FROM posts ORDER BY id DESC`,prayers:await s`SELECT * FROM prayer_requests ORDER BY id DESC LIMIT 100`,users:await s`SELECT id,name,email,role FROM users ORDER BY id`})}
export async function POST(req:Request){const u=userFrom(req);if(!u)return Response.json({error:"Login required"},{status:401});await init();const b=await req.json();const s=sql();
if(b.type==="content")await s`INSERT INTO content(key,value) VALUES(${b.key},${JSON.stringify(b.value)}) ON CONFLICT(key) DO UPDATE SET value=EXCLUDED.value,updated_at=now()`;
if(b.type==="event")await s`INSERT INTO events(title,date,location,description,image) VALUES(${b.title},${b.date},${b.location},${b.description},${b.image})`;
if(b.type==="post")await s`INSERT INTO posts(title,slug,excerpt,body,image) VALUES(${b.title},${b.title.toLowerCase().replace(/[^a-z0-9]+/g,"-")},${b.excerpt},${b.body},${b.image}) ON CONFLICT(slug) DO UPDATE SET title=EXCLUDED.title,excerpt=EXCLUDED.excerpt,body=EXCLUDED.body,image=EXCLUDED.image`;
if(b.type==="delete-event")await s`DELETE FROM events WHERE id=${b.id}`;
if(b.type==="delete-post")await s`DELETE FROM posts WHERE id=${b.id}`;
if(b.type==="role"&&u.role==="admin")await s`UPDATE users SET role=${b.role} WHERE id=${b.id}`;
return Response.json({ok:true})}
