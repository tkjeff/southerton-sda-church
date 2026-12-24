import {init,sql} from "@/lib/cms";
export const dynamic="force-dynamic";
export async function GET(){try{await init();const s=sql();return Response.json({content:await s`SELECT * FROM content`,events:await s`SELECT * FROM events ORDER BY id DESC`,posts:await s`SELECT * FROM posts WHERE published ORDER BY id DESC`})}catch{return Response.json({content:[],events:[],posts:[]})}}
