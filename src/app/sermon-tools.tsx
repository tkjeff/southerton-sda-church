"use client";
import {useEffect,useState} from "react";
export default function SermonTools(){
const [q,setQ]=useState("");const [latest,setLatest]=useState<any>(null);
useEffect(()=>{fetch("/api/public").then(r=>r.json()).then(j=>setLatest((j.sermons||[])[0]||null)).catch(()=>{})},[]);
useEffect(()=>{document.querySelectorAll("article").forEach((a:any)=>{a.style.display=a.innerText.toLowerCase().includes(q.toLowerCase())?"":"none"})},[q]);
const yt=latest?.link?.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/live\/)([\w-]+)/)?.[1];
return <section className="mx-auto max-w-[1500px] px-6 pt-14">
<div className="rounded-3xl bg-[#14532d] p-7 text-white">
<p className="font-extrabold tracking-[.3em] text-emerald-300">SERMON LIBRARY</p>
<h2 className="mt-2 text-4xl font-black">Search Sermons</h2>
<input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search title, scripture, topic, preacher..." className="mt-5 w-full rounded-full bg-white p-4 text-lg text-slate-800"/>
<div className="mt-4 flex flex-wrap gap-2">{["Sabbath","Prophecy","Prayer","Faith","Family","Health","Second Coming"].map(x=><button key={x} onClick={()=>setQ(x)} className="rounded-full bg-white/15 px-4 py-2 font-bold">{x}</button>)}
{q&&<button onClick={()=>setQ("")} className="rounded-full bg-white px-4 py-2 font-black text-[#14532d]">Show All</button>}</div></div>
{latest&&<div className="mt-8 overflow-hidden rounded-3xl bg-[#f0fdf4] shadow-sm">
{yt?<iframe title={latest.title} src={"https://www.youtube.com/embed/"+yt} className="aspect-video w-full" allowFullScreen/>:
latest.link&&String(latest.link).startsWith("data:video")?<video src={latest.link} controls className="aspect-video w-full bg-black"/>:
latest.image&&<img src={latest.image} alt="" className="h-80 w-full object-cover"/>}
<div className="p-7"><p className="font-extrabold tracking-widest text-[#16a34a]">LATEST SERMON</p>
<h3 className="mt-2 text-4xl font-black text-[#064e2b]">{latest.title}</h3>
<p className="mt-2 font-bold text-slate-600">{[latest.preacher,latest.date,latest.scripture].filter(Boolean).join(" | ")}</p>
<p className="mt-3 leading-relaxed text-slate-600">{latest.description}</p></div></div>}
</section>}
