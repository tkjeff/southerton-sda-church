import {init,sql,hash,sign} from "@/lib/cms";
export async function POST(req:Request){await init();const b=await req.json();const s=sql();
if(b.action==="register"){const c=await s`SELECT COUNT(*)::int n FROM users`;if(c[0].n>0)return Response.json({error:"Registration closed. Ask church Admin to create your account."},{status:403});const role="admin";
try{const r=await s`INSERT INTO users(name,email,password,role) VALUES(${b.name},${b.email.toLowerCase()},${hash(b.password)},${role}) RETURNING id,role`;
return new Response(JSON.stringify({ok:true,role}),{headers:{"Content-Type":"application/json","Set-Cookie":`southerton_session=${sign(r[0].id,r[0].role)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800`}})}catch{return Response.json({error:"Email already registered"},{status:400})}}
const r=await s`SELECT * FROM users WHERE email=${b.email.toLowerCase()} AND password=${hash(b.password)}`;
if(!r.length)return Response.json({error:"Wrong email or password"},{status:401});
return new Response(JSON.stringify({ok:true,role:r[0].role}),{headers:{"Content-Type":"application/json","Set-Cookie":`southerton_session=${sign(r[0].id,r[0].role)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800`}})}
