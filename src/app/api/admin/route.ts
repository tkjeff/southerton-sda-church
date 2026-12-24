import {init,sql,userFrom,hash} from "@/lib/cms";
export async function GET(req:Request){const u=userFrom(req);if(!u)return Response.json({error:"Login required"},{status:401});await init();const s=sql();
return Response.json({me:u,content:await s`SELECT * FROM content`,events:await s`SELECT * FROM events ORDER BY id DESC`,posts:await s`SELECT * FROM posts ORDER BY id DESC`,sermons:await s`SELECT * FROM sermons ORDER BY id DESC`,ministries:await s`SELECT * FROM ministries ORDER BY id DESC`,media:await s`SELECT * FROM media ORDER BY id DESC`,revisions:await s`SELECT id,key,created_by,created_at FROM revisions ORDER BY id DESC LIMIT 30`,activity:await s`SELECT * FROM activity ORDER BY id DESC LIMIT 30`,prayers:await s`SELECT * FROM prayer_requests ORDER BY id DESC LIMIT 100`,users:await s`SELECT id,name,email,role,created_at FROM users ORDER BY id`,messages:await s`SELECT * FROM messages ORDER BY id DESC LIMIT 100`})}
export async function POST(req:Request){const u=userFrom(req);if(!u)return Response.json({error:"Login required"},{status:401});await init();const b=await req.json();const s=sql();
const log=async(a:string,d="")=>{try{await s`INSERT INTO activity(user_id,action,detail) VALUES(${u.id},${a},${d})`}catch{}};
if(b.type==="draft-content"){await s`INSERT INTO content(key,value) VALUES(${b.key+"_draft"},${JSON.stringify(b.value)}) ON CONFLICT(key) DO UPDATE SET value=EXCLUDED.value,updated_at=now()`;await log("Save draft",b.key)}
if(b.type==="publish-content"){if(u.role!=="admin")return Response.json({error:"Only Admin can publish"},{status:403});const old=await s`SELECT value FROM content WHERE key=${b.key}`;if(old.length)await s`INSERT INTO revisions(key,value,created_by) VALUES(${b.key},${JSON.stringify(old[0].value)},${u.id})`;const d=await s`SELECT value FROM content WHERE key=${b.key+"_draft"}`;if(d.length)await s`INSERT INTO content(key,value) VALUES(${b.key},${JSON.stringify(d[0].value)}) ON CONFLICT(key) DO UPDATE SET value=EXCLUDED.value,updated_at=now()`;await log("Publish",b.key)}
if(b.type==="discard-draft"){await s`DELETE FROM content WHERE key=${b.key+"_draft"}`;await log("Discard draft",b.key)}
if(b.type==="rollback"&&u.role==="admin"){const r=await s`SELECT value FROM revisions WHERE id=${b.id}`;if(r.length)await s`INSERT INTO content(key,value) VALUES(${b.key},${JSON.stringify(r[0].value)}) ON CONFLICT(key) DO UPDATE SET value=EXCLUDED.value,updated_at=now()`;await log("Rollback",b.key)}
if(b.type==="event"){if(b.id)await s`UPDATE events SET title=${b.title},date=${b.date},location=${b.location},description=${b.description},image=${b.image},video=${b.video||""},status=${b.status||"draft"},featured=${!!b.featured} WHERE id=${b.id}`;else await s`INSERT INTO events(title,date,location,description,image,video,status,featured) VALUES(${b.title},${b.date},${b.location},${b.description},${b.image},${b.video||""},${b.status||"draft"},${!!b.featured})`;await log("Save event",b.title)}
if(b.type==="publish-event"&&u.role==="admin")await s`UPDATE events SET status='published' WHERE id=${b.id}`;
if(b.type==="duplicate-event")await s`INSERT INTO events(title,date,location,description,image,status) SELECT title||' Copy',date,location,description,image,'draft' FROM events WHERE id=${b.id}`;
if(b.type==="delete-event")await s`DELETE FROM events WHERE id=${b.id}`;
if(b.type==="post"){const slug=(b.title||"news").toLowerCase().replace(/[^a-z0-9]+/g,"-");await s`INSERT INTO posts(title,slug,excerpt,body,image,video,category,status,published) VALUES(${b.title},${slug},${b.excerpt},${b.body},${b.image},${b.video||""},${b.category||"News"},${b.status||"draft"},${b.status==="published"}) ON CONFLICT(slug) DO UPDATE SET title=EXCLUDED.title,excerpt=EXCLUDED.excerpt,body=EXCLUDED.body,image=EXCLUDED.image,video=EXCLUDED.video,category=EXCLUDED.category,status=EXCLUDED.status,published=EXCLUDED.published`;await log("Save news",b.title)}
if(b.type==="publish-post"&&u.role==="admin")await s`UPDATE posts SET status='published',published=true WHERE id=${b.id}`;
if(b.type==="duplicate-post")await s`INSERT INTO posts(title,slug,excerpt,body,image,category,status,published) SELECT title||' Copy',slug||'-copy-'||id,excerpt,body,image,category,'draft',false FROM posts WHERE id=${b.id}`;
if(b.type==="delete-post")await s`DELETE FROM posts WHERE id=${b.id}`;
if(b.type==="sermon"){if(b.id)await s`UPDATE sermons SET title=${b.title},preacher=${b.preacher},date=${b.date},scripture=${b.scripture},description=${b.description},image=${b.image},link=${b.link},status=${b.status||"draft"} WHERE id=${b.id}`;else await s`INSERT INTO sermons(title,preacher,date,scripture,description,image,link,status) VALUES(${b.title},${b.preacher},${b.date},${b.scripture},${b.description},${b.image},${b.link},${b.status||"draft"})`}
if(b.type==="publish-sermon"&&u.role==="admin")await s`UPDATE sermons SET status='published' WHERE id=${b.id}`;
if(b.type==="delete-sermon")await s`DELETE FROM sermons WHERE id=${b.id}`;
if(b.type==="ministry"){if(b.id)await s`UPDATE ministries SET name=${b.name},leader=${b.leader},description=${b.description},image=${b.image},video=${b.video||""},meeting=${b.meeting},status=${b.status||"draft"} WHERE id=${b.id}`;else await s`INSERT INTO ministries(name,leader,description,image,video,meeting,status) VALUES(${b.name},${b.leader},${b.description},${b.image},${b.video||""},${b.meeting},${b.status||"draft"})`}
if(b.type==="publish-ministry"&&u.role==="admin")await s`UPDATE ministries SET status='published' WHERE id=${b.id}`;
if(b.type==="delete-ministry")await s`DELETE FROM ministries WHERE id=${b.id}`;
if(b.type==="media")await s`INSERT INTO media(name,url) VALUES(${b.name},${b.url})`;
if(b.type==="delete-media")await s`DELETE FROM media WHERE id=${b.id}`;
if(b.type==="prayer-status")await s`UPDATE prayer_requests SET status=${b.status} WHERE id=${b.id}`;
if(b.type==="delete-prayer")await s`DELETE FROM prayer_requests WHERE id=${b.id}`;
if(b.type==="create-user"&&u.role==="admin"){try{await s`INSERT INTO users(name,email,password,role) VALUES(${b.name},${String(b.email).toLowerCase()},${hash(b.password)},${b.role==="admin"?"admin":"editor"})`;await log("Create user",b.email)}catch{return Response.json({error:"Email already exists"},{status:400})}}
if(b.type==="reset-password"&&u.role==="admin")await s`UPDATE users SET password=${hash(b.password)} WHERE id=${b.id}`;
if(b.type==="role"&&u.role==="admin"){await s`UPDATE users SET role=${b.role} WHERE id=${b.id}`;await log("Change role",String(b.id))}
if(b.type==="delete-user"&&u.role==="admin"&&b.id!==u.id)await s`DELETE FROM users WHERE id=${b.id}`;
if(b.type==="message-status")await s`UPDATE messages SET status=${b.status} WHERE id=${b.id}`;
if(b.type==="delete-message")await s`DELETE FROM messages WHERE id=${b.id}`;
if(b.type==="logout")return new Response(JSON.stringify({ok:true}),{headers:{"Content-Type":"application/json","Set-Cookie":"southerton_session=; Path=/; HttpOnly; Max-Age=0"}});
return Response.json({ok:true})}
