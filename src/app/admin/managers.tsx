"use client";
import {useState} from "react";
export default function Managers({d,tab,save}:any){
const [f,setF]=useState<any>({status:"draft"});const [q,setQ]=useState("");
const cfg:any={
"Events":{list:d.events||[],type:"event",del:"delete-event",pub:"publish-event",dup:"duplicate-event",title:"title",fields:[["title","Event Title"],["date","Date e.g. 12 April 2026"],["location","Location"],["description","Description"],["image","Picture URL"]]},
"News":{list:d.posts||[],type:"post",del:"delete-post",pub:"publish-post",dup:"duplicate-post",title:"title",fields:[["title","News Title"],["excerpt","Short Summary"],["body","Full Story"],["category","Category"],["image","Picture URL"]]},
"Sermons":{list:d.sermons||[],type:"sermon",del:"delete-sermon",pub:"publish-sermon",title:"title",fields:[["title","Sermon Title"],["preacher","Preacher"],["date","Date"],["scripture","Scripture"],["description","Description"],["link","Video / Audio Link"],["image","Picture URL"]]},
"Ministries":{list:d.ministries||[],type:"ministry",del:"delete-ministry",pub:"publish-ministry",title:"name",fields:[["name","Ministry Name"],["leader","Leader"],["meeting","Meeting Time"],["description","Description"],["image","Picture URL"]]}
};
if(!cfg[tab])return <div className="mt-6 rounded-3xl bg-white p-6 shadow-sm"><h3 className="text-2xl font-black text-[#14532d]">{tab}</h3><p className="mt-2 text-slate-600">Full controls next batch.</p>
<div className="mt-5 grid gap-3">
{tab==="Prayer Inbox"&&(d.prayers||[]).map((x:any)=><div key={x.id} className="rounded-xl bg-emerald-50 p-4"><b>{x.name}</b> {x.phone}<p>{x.request}</p></div>)}
{tab==="Users"&&(d.users||[]).map((x:any)=><p key={x.id} className="rounded-xl bg-emerald-50 p-4"><b>{x.name}</b> {x.email} <b className="capitalize text-[#15803d]">{x.role}</b></p>)}
{tab==="Media"&&(d.media||[]).map((x:any)=><p key={x.id} className="rounded-xl bg-emerald-50 p-4"><b>{x.name}</b> {x.url}</p>)}
</div></div>;
const c=cfg[tab];const list=c.list.filter((x:any)=>JSON.stringify(x).toLowerCase().includes(q.toLowerCase()));
return <div className="mt-6 grid gap-6 xl:grid-cols-[420px_1fr]">
<form className="h-fit rounded-3xl bg-white p-6 shadow-sm" onSubmit={async e=>{e.preventDefault();await save({type:c.type,...f},f.id?"Updated.":"Saved as "+(f.status||"draft")+".");setF({status:"draft"})}}>
<h3 className="text-2xl font-black text-[#14532d]">{f.id?"Edit":"Add"} {tab.slice(0,-1)}</h3>
{c.fields.map(([k,label]:any)=><label key={k} className="mt-4 block"><span className="text-sm font-black text-[#14532d]">{label}</span>
{k==="description"||k==="body"||k==="excerpt"?<textarea rows={4} value={f[k]||""} onChange={e=>setF({...f,[k]:e.target.value})} className="mt-1 w-full rounded-xl border border-emerald-200 p-3"/>:
<input value={f[k]||""} onChange={e=>setF({...f,[k]:e.target.value})} className="mt-1 w-full rounded-xl border border-emerald-200 p-3"/>}</label>)}
<label className="mt-4 block"><span className="text-sm font-black text-[#14532d]">Status</span>
<select value={f.status||"draft"} onChange={e=>setF({...f,status:e.target.value})} className="mt-1 w-full rounded-xl border border-emerald-200 bg-white p-3">
<option value="draft">Draft, not live</option><option value="published">Published live, Admin only</option></select></label>
{f.image&&<img src={f.image} alt="" className="mt-4 h-44 w-full rounded-2xl object-cover"/>}
<div className="mt-5 flex gap-2"><button className="rounded-full bg-[#15803d] px-6 py-3 font-black text-white">{f.id?"Update":"Save"}</button>
{f.id&&<button type="button" onClick={()=>setF({status:"draft"})} className="rounded-full bg-slate-100 px-6 py-3 font-black">Cancel Edit</button>}</div>
</form>
<div className="rounded-3xl bg-white p-6 shadow-sm">
<input value={q} onChange={e=>setQ(e.target.value)} placeholder={"Search "+tab.toLowerCase()+"..."} className="w-full rounded-xl border border-emerald-200 p-3"/>
<p className="mt-3 text-sm font-bold text-slate-500">{list.length} item(s)</p>
<div className="mt-4 grid gap-4 md:grid-cols-2">{list.map((x:any)=><article key={x.id} className="overflow-hidden rounded-2xl ring-1 ring-emerald-100">
{x.image&&<img src={x.image} alt="" className="h-40 w-full object-cover"/>}
<div className="p-4"><span className={"rounded-full px-3 py-1 text-xs font-black uppercase "+((x.status||"published")==="published"?"bg-emerald-100 text-emerald-800":"bg-amber-100 text-amber-800")}>{x.status||"published"}</span>
<h4 className="mt-2 text-xl font-black text-[#14532d]">{x[c.title]}</h4>
<p className="mt-1 line-clamp-3 text-sm text-slate-600">{x.description||x.excerpt||x.body||""}</p>
<p className="mt-1 text-sm text-slate-500">{x.date||""} {x.location||x.preacher||x.leader||""}</p>
<div className="mt-4 flex flex-wrap gap-2">
<button onClick={()=>setF({...x})} className="rounded-full bg-[#14532d] px-4 py-2 text-sm font-black text-white">Edit</button>
{(x.status||"published")!=="published"&&<button onClick={()=>save({type:c.pub,id:x.id},"Published live.")} className="rounded-full bg-[#15803d] px-4 py-2 text-sm font-black text-white">Publish</button>}
{c.dup&&<button onClick={()=>save({type:c.dup,id:x.id},"Duplicated as draft.")} className="rounded-full bg-slate-100 px-4 py-2 text-sm font-black">Duplicate</button>}
<button onClick={()=>{if(confirm("Delete permanently?"))save({type:c.del,id:x.id},"Deleted.")}} className="rounded-full bg-red-100 px-4 py-2 text-sm font-black text-red-700">Delete</button>
</div></div></article>)}
{!list.length&&<p className="rounded-xl bg-emerald-50 p-5 font-bold text-slate-600">Nothing yet. Add first one on left.</p>}
</div></div></div>}
