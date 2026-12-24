import {neon} from "@neondatabase/serverless";
import crypto from "crypto";
export const sql=()=>neon(process.env.DATABASE_URL!);
export async function init(){const s=sql();
await s`CREATE TABLE IF NOT EXISTS users(id SERIAL PRIMARY KEY,name TEXT,email TEXT UNIQUE,password TEXT,role TEXT DEFAULT 'editor',created_at TIMESTAMPTZ DEFAULT now())`;
await s`CREATE TABLE IF NOT EXISTS content(key TEXT PRIMARY KEY,value JSONB,updated_at TIMESTAMPTZ DEFAULT now())`;
await s`CREATE TABLE IF NOT EXISTS events(id SERIAL PRIMARY KEY,title TEXT,date TEXT,location TEXT,description TEXT,image TEXT,created_at TIMESTAMPTZ DEFAULT now())`;
await s`CREATE TABLE IF NOT EXISTS posts(id SERIAL PRIMARY KEY,title TEXT,slug TEXT UNIQUE,excerpt TEXT,body TEXT,image TEXT,published BOOLEAN DEFAULT true,created_at TIMESTAMPTZ DEFAULT now())`;
await s`CREATE TABLE IF NOT EXISTS prayer_requests(id SERIAL PRIMARY KEY,name TEXT,phone TEXT,church TEXT,category TEXT,request TEXT,share BOOLEAN,created_at TIMESTAMPTZ DEFAULT now())`;
await s`ALTER TABLE events ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'published'`;
await s`ALTER TABLE events ADD COLUMN IF NOT EXISTS featured BOOLEAN DEFAULT false`;
await s`ALTER TABLE posts ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'published'`;
await s`ALTER TABLE posts ADD COLUMN IF NOT EXISTS category TEXT DEFAULT 'News'`;
await s`ALTER TABLE prayer_requests ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'new'`;
await s`ALTER TABLE events ADD COLUMN IF NOT EXISTS video TEXT`;
await s`ALTER TABLE posts ADD COLUMN IF NOT EXISTS video TEXT`;
await s`ALTER TABLE ministries ADD COLUMN IF NOT EXISTS video TEXT`;
await s`CREATE TABLE IF NOT EXISTS sermons(id SERIAL PRIMARY KEY,title TEXT,preacher TEXT,date TEXT,scripture TEXT,description TEXT,image TEXT,link TEXT,status TEXT DEFAULT 'draft',created_at TIMESTAMPTZ DEFAULT now())`;
await s`CREATE TABLE IF NOT EXISTS ministries(id SERIAL PRIMARY KEY,name TEXT,leader TEXT,description TEXT,image TEXT,meeting TEXT,status TEXT DEFAULT 'draft',created_at TIMESTAMPTZ DEFAULT now())`;
await s`CREATE TABLE IF NOT EXISTS media(id SERIAL PRIMARY KEY,name TEXT,url TEXT,created_at TIMESTAMPTZ DEFAULT now())`;
await s`CREATE TABLE IF NOT EXISTS revisions(id SERIAL PRIMARY KEY,key TEXT,value JSONB,created_by INT,created_at TIMESTAMPTZ DEFAULT now())`;
await s`CREATE TABLE IF NOT EXISTS messages(id SERIAL PRIMARY KEY,type TEXT,name TEXT,phone TEXT,email TEXT,subject TEXT,message TEXT,status TEXT DEFAULT 'new',created_at TIMESTAMPTZ DEFAULT now())`;
await s`CREATE TABLE IF NOT EXISTS activity(id SERIAL PRIMARY KEY,user_id INT,action TEXT,detail TEXT,created_at TIMESTAMPTZ DEFAULT now())`;}
export const hash=(p:string)=>crypto.createHash("sha256").update(p+"southerton-salt").digest("hex");
export const sign=(id:number,role:string)=>{const d=id+"."+role;return d+"."+crypto.createHmac("sha256",process.env.DATABASE_URL||"southerton").update(d).digest("hex")};
export function userFrom(req:Request){const c=req.headers.get("cookie")||"";const m=c.match(/southerton_session=([^;]+)/);if(!m)return null;const p=decodeURIComponent(m[1]).split(".");if(p.length!==3)return null;const ok=crypto.createHmac("sha256",process.env.DATABASE_URL||"southerton").update(p[0]+"."+p[1]).digest("hex");return ok===p[2]?{id:+p[0],role:p[1]}:null}
