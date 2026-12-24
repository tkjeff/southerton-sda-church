import {init,sql} from "@/lib/cms";
export async function POST(req:Request){await init();const b=await req.json();const s=sql();
await s`CREATE TABLE IF NOT EXISTS messages(id SERIAL PRIMARY KEY,type TEXT,name TEXT,phone TEXT,email TEXT,subject TEXT,message TEXT,status TEXT DEFAULT 'new',created_at TIMESTAMPTZ DEFAULT now())`;
await s`INSERT INTO messages(type,name,phone,email,subject,message) VALUES(${b.type||"contact"},${b.name||""},${b.phone||""},${b.email||""},${b.subject||""},${b.message||""})`;
return Response.json({ok:true})}
