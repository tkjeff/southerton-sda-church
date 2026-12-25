"use client";
import {Txt} from "../cms-intro";
import CmsIntro from "../cms-intro";
import { useState } from "react";
export default function Page(){
const [f,setF]=useState({name:"",phone:"",church:"",category:"Family",request:"",share:false});
const [msg,setMsg]=useState("");
const input="mt-2 block w-full rounded-2xl bg-white px-4 py-3.5 font-semibold text-slate-950 placeholder:text-slate-500 outline-none ring-emerald-200 focus:ring-4 border border-slate-300";
const set=(k:string,v:any)=>setF({...f,[k]:v});
const submit=async()=>{const r=await fetch("/api/prayer",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(f)});
const d=await r.json(); setMsg(r.ok?"Thank you. Your prayer request has been received. Our prayer team will pray with you.":d.error)};
return(<main className="mx-auto max-w-7xl px-5 py-16"><p className="font-extrabold tracking-widest text-emerald-700">PRAYER REQUESTS</p>
<h1 className="mt-4 text-5xl font-black sm:text-7xl"><Txt k="page_prayer" f="title" d="We will pray with you."/></h1>
<p className="mt-5 max-w-3xl text-xl text-slate-600">Private by default. Shared only if you tick permission.</p>
<section className="glass mt-10 max-w-3xl rounded-3xl p-7 sm:p-9">
<div className="grid gap-5 sm:grid-cols-2">
<label className="font-bold">Full name *<input className={input} value={f.name} onChange={e=>set("name",e.target.value)} placeholder="Your name"/></label>
<label className="font-bold">Phone<input className={input} value={f.phone} onChange={e=>set("phone",e.target.value)} placeholder="+263 ..."/></label>
<label className="font-bold">Local church<input className={input} value={f.church} onChange={e=>set("church",e.target.value)} placeholder="e.g. Southerton SDA"/></label>
<label className="font-bold">Category<select className={input} value={f.category} onChange={e=>set("category",e.target.value)}>{["Family","Health","Spiritual","Work","Youth","Thanksgiving","Other"].map(o=><option key={o}>{o}</option>)}</select></label></div>
<label className="mt-6 block font-bold">Prayer request *<textarea rows={6} className={input} value={f.request} onChange={e=>set("request",e.target.value)} placeholder="Write your request..."/></label>
<label className="mt-5 flex gap-3 font-semibold"><input type="checkbox" checked={f.share} onChange={e=>set("share",e.target.checked)}/> You may share this with the prayer team / church</label>
<button onClick={submit} className="mt-8 w-full rounded-full bg-[#0b2a4a] px-7 py-4 text-lg font-black text-white">Submit Prayer Request</button>
{msg&&<p className="mt-5 rounded-2xl bg-emerald-100 p-4 font-bold text-emerald-900">{msg}</p>}
</section></main>)}
