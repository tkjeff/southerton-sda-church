"use client";
import {useEffect,useState} from "react";
export default function CmsPage({k,def,children}:any){const [v,setV]=useState<any>(def);
useEffect(()=>{fetch("/api/public").then(r=>r.json()).then(j=>{const c=j.content?.find((x:any)=>x.key===k)?.value;if(c)setV({...def,...c})}).catch(()=>{})},[k]);
return <main className="bg-white text-[#052e16]">
<section className="relative overflow-hidden"><img src={v.heroImage||"/church.jpg"} alt="" className="absolute inset-0 h-full w-full object-cover"/>
<div className="absolute inset-0 bg-gradient-to-r from-[#052e16]/95 to-[#064e2b]/40"/>
<div className="relative mx-auto max-w-[1500px] px-6 py-28 text-white"><p className="font-extrabold tracking-[.35em] text-emerald-300">{v.kicker||"SOUTHERTON SDA CHURCH"}</p>
<h1 className="mt-4 text-6xl font-normal sm:text-7xl">{v.title}</h1><p className="mt-5 max-w-2xl text-xl leading-relaxed text-emerald-100">{v.intro}</p></div></section>
{v.body&&<section className="mx-auto max-w-4xl px-6 py-16">{String(v.body).split(/\n\s*\n/).map((p:string,i:number)=><p key={i} className="mb-6 text-lg leading-loose text-slate-700">{p}</p>)}</section>}
{typeof children==="function"?children(v):children}</main>}
