import {neon} from "@neondatabase/serverless";
import crypto from "crypto";
export const sql=()=>neon(process.env.DATABASE_URL!);
export async function init(){const s=sql();
await s`CREATE TABLE IF NOT EXISTS users(id SERIAL PRIMARY KEY,name TEXT,email TEXT UNIQUE,password TEXT,role TEXT DEFAULT 'editor',created_at TIMESTAMPTZ DEFAULT now())`;
await s`CREATE TABLE IF NOT EXISTS content(key TEXT PRIMARY KEY,value JSONB,updated_at TIMESTAMPTZ DEFAULT now())`;
await s`CREATE TABLE IF NOT EXISTS events(id SERIAL PRIMARY KEY,title TEXT,date TEXT,location TEXT,description TEXT,image TEXT,created_at TIMESTAMPTZ DEFAULT now())`;
await s`CREATE TABLE IF NOT EXISTS posts(id SERIAL PRIMARY KEY,title TEXT,slug TEXT UNIQUE,excerpt TEXT,body TEXT,image TEXT,published BOOLEAN DEFAULT true,created_at TIMESTAMPTZ DEFAULT now())`;
await s`CREATE TABLE IF NOT EXISTS prayer_requests(id SERIAL PRIMARY KEY,name TEXT,phone TEXT,church TEXT,category TEXT,request TEXT,share BOOLEAN,created_at TIMESTAMPTZ DEFAULT now())`;}
export const hash=(p:string)=>crypto.createHash("sha256").update(p+"southerton-salt").digest("hex");
export const sign=(id:number,role:string)=>{const d=id+"."+role;return d+"."+crypto.createHmac("sha256",process.env.DATABASE_URL||"southerton").update(d).digest("hex")};
export function userFrom(req:Request){const c=req.headers.get("cookie")||"";const m=c.match(/southerton_session=([^;]+)/);if(!m)return null;const p=decodeURIComponent(m[1]).split(".");if(p.length!==3)return null;const ok=crypto.createHmac("sha256",process.env.DATABASE_URL||"southerton").update(p[0]+"."+p[1]).digest("hex");return ok===p[2]?{id:+p[0],role:p[1]}:null}
