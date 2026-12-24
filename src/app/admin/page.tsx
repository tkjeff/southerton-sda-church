"use client";import {useEffect,useState} from "react";
export default function Admin(){const [d,setD]=useState<any>(null);const [f,setF]=useState<any>({});const [m,setM]=useState("");
async function load(){const r=await fetch("/api/admin");if(r.status===401){location.href="/login";return}setD(await r.json())}
useEffect(()=>{load()},[]);
async function save(body:any){await fetch("/api/admin",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});setM("Saved. Refresh website to see changes.");load()}
if(!d)return <main className="p-10 text-white">Loading dashboard...</main>;
const input=(k:string,p:string)=><input placeholder={p} className="mt-3 w-full rounded-xl p-3.5" onChange={e=>setF({...f,[k]:e.target.value})}/>;
return <main className="mx-auto max-w-7xl px-5 py-14 text-white"><h1 className="text-6xl">Southerton Dashboard</h1><p className="mt-3 text-emerald-200">{m}</p>
<div className="mt-10 grid gap-6 lg:grid-cols-3">
<section className="rounded-3xl bg-[#14532d] p-7"><h2 className="text-3xl">Pictures and Text</h2>
{input("heroTitle","Hero title")}{input("heroImage","Hero picture URL")}{input("prayingImage","Praying picture URL")}{input("studyImage","Bible study picture URL")}{input("preachingImage","Preaching picture URL")}{input("choirImage","Choir picture URL")}
<button onClick={()=>save({type:"content",key:"home",value:f})} className="mt-5 rounded-full bg-white px-7 py-3.5 font-black text-[#15803d]">Save Pictures</button></section>
<section className="rounded-3xl bg-[#14532d] p-7"><h2 className="text-3xl">Add Event</h2>
{input("title","Event title")}{input("date","Date e.g. 12 April 2026")}{input("location","Location")}{input("description","Description")}{input("image","Event picture URL")}
<button onClick={()=>save({type:"event",...f})} className="mt-5 rounded-full bg-white px-7 py-3.5 font-black text-[#15803d]">Publish Event</button>
{d.events.map((e:any)=><p key={e.id} className="mt-4">{e.title} <button onClick={()=>save({type:"delete-event",id:e.id})} className="text-red-300">Delete</button></p>)}</section>
<section className="rounded-3xl bg-[#14532d] p-7"><h2 className="text-3xl">Add Blog / News</h2>
{input("title","Blog title")}{input("excerpt","Short summary")}<textarea placeholder="Full story" className="mt-3 w-full rounded-xl p-3.5" rows={5} onChange={e=>setF({...f,body:e.target.value})}/>{input("image","Blog picture URL")}
<button onClick={()=>save({type:"post",...f})} className="mt-5 rounded-full bg-white px-7 py-3.5 font-black text-[#15803d]">Publish Blog</button>
{d.posts.map((p:any)=><p key={p.id} className="mt-4">{p.title} <button onClick={()=>save({type:"delete-post",id:p.id})} className="text-red-300">Delete</button></p>)}</section>
</div>
<section className="mt-6 rounded-3xl bg-[#14532d] p-7"><h2 className="text-3xl">Prayer Requests (private)</h2>{d.prayers.map((p:any)=><div key={p.id} className="mt-4 border-b border-white/10 pb-4"><b>{p.name}</b> {p.phone} {p.church}<p className="text-emerald-100">{p.request}</p></div>)}</section>
<section className="mt-6 rounded-3xl bg-[#14532d] p-7"><h2 className="text-3xl">Admins and Editors</h2>{d.users.map((u:any)=><p key={u.id} className="mt-3">{u.name} {u.email} <b>{u.role}</b> <button onClick={()=>save({type:"role",id:u.id,role:"admin"})} className="text-emerald-300">Promote to Admin</button> <button onClick={()=>save({type:"role",id:u.id,role:"editor"})} className="text-emerald-300">Make Editor</button></p>)}</section>
</main>}
