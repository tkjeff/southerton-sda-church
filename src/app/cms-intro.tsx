"use client";
import {useEffect,useState} from "react";
export default function CmsIntro({k,title}:any){const [v,setV]=useState<any>(null);
useEffect(()=>{fetch("/api/public").then(r=>r.json()).then(j=>setV(j.content?.find((x:any)=>x.key===k)?.value||null)).catch(()=>{})},[k]);
if(!v?.title&&!v?.intro)return null;
return <section className="bg-[#14532d] px-6 py-14 text-center text-white">
{v.heroImage&&<img src={v.heroImage} alt="" className="mx-auto mb-6 h-56 w-full max-w-4xl rounded-3xl object-cover"/>}
<h2 className="text-5xl font-normal">{v.title||title}</h2>{v.intro&&<p className="mx-auto mt-4 max-w-3xl text-lg text-emerald-100">{v.intro}</p>}
{v.body&&<p className="mx-auto mt-4 max-w-3xl leading-relaxed text-emerald-100">{v.body}</p>}</section>}

export function Txt({k,f,d}:any){const [v,setV]=useState<any>(null);
useEffect(()=>{fetch("/api/public").then(r=>r.json()).then(j=>setV(j.content?.find((x:any)=>x.key===k)?.value||null)).catch(()=>{})},[k]);
return <>{v?.[f]||d}</>}

export function Arr({k,f,d,children}:any){const [v,setV]=useState<any>(null);
useEffect(()=>{fetch("/api/public").then(r=>r.json()).then(j=>setV(j.content?.find((x:any)=>x.key===k)?.value||null)).catch(()=>{})},[k]);
const rows=v?.[f]?String(v[f]).split("\n").map((l:string)=>l.split("|").map((x:string)=>x.trim())).filter((x:any)=>x[0]):d;
return <>{children(rows)}</>}
