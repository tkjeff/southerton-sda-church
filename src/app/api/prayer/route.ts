import { neon } from "@neondatabase/serverless";
const mem:unknown[]=(globalThis as any).__prayers||((globalThis as any).__prayers=[]);
export async function POST(req:Request){
const b=await req.json();
if(!b.name||!b.request) return Response.json({error:"Name and prayer request required"},{status:400});
const row={name:b.name,phone:b.phone||"",church:b.church||"",category:b.category||"General",request:b.request,share:!!b.share,created_at:new Date().toISOString()};
if(process.env.DATABASE_URL){const sql=neon(process.env.DATABASE_URL);
await sql`CREATE TABLE IF NOT EXISTS prayer_requests(id SERIAL PRIMARY KEY,name TEXT,phone TEXT,church TEXT,category TEXT,request TEXT,share BOOLEAN,created_at TIMESTAMPTZ DEFAULT now())`;
await sql`INSERT INTO prayer_requests(name,phone,church,category,request,share) VALUES(${row.name},${row.phone},${row.church},${row.category},${row.request},${row.share})`;
return Response.json({ok:true,stored:"database"})}
mem.unshift(row); return Response.json({ok:true,stored:"demo-memory"})}
export async function GET(){
if(process.env.DATABASE_URL){const sql=neon(process.env.DATABASE_URL);
await sql`CREATE TABLE IF NOT EXISTS prayer_requests(id SERIAL PRIMARY KEY,name TEXT,phone TEXT,church TEXT,category TEXT,request TEXT,share BOOLEAN,created_at TIMESTAMPTZ DEFAULT now())`;
const rows=await sql`SELECT * FROM prayer_requests ORDER BY id DESC LIMIT 100`; return Response.json({rows})}
return Response.json({rows:mem})}
