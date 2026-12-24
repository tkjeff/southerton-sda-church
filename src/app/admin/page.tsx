"use client";
import {useEffect,useState} from "react";
const tabs=["Overview","Preview Website","Homepage","Events","News","Sermons","Ministries","Prayer Inbox","Users","Bot","Media","Settings"];
const pages=[["Home","/"],["About","/about"],["Beliefs","/beliefs"],["Ministries","/ministries"],["Sermons","/sermons"],["Events","/events"],["News","/news"],["Contact","/contact"]];
export default function Admin(){
const [d,setD]=useState<any>(null);const [tab,setTab]=useState("Overview");const [msg,setMsg]=useState("");
const [path,setPath]=useState("/");const [device,setDevice]=useState("desktop");const [home,setHome]=useState<any>({});
async function load(){const r=await fetch("/api/admin");if(r.status===401){location.href="/login";return}const j=await r.json();setD(j);
const draft=j.content?.find((c:any)=>c.key==="home_draft")?.value;const live=j.content?.find((c:any)=>c.key==="home")?.value;setHome(draft||live||{})}
useEffect(()=>{load()},[]);
async function save(body:any,text="Saved"){const r=await fetch("/api/admin",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});const j=await r.json().catch(()=>({}));setMsg(r.ok?text:(j.error||"Failed"));await load()}
if(!d)return <main className="min-h-screen bg-[#f0fdf4] p-10 text-[#14532d]"><h1 className="text-4xl font-black">Loading Southerton Control Centre...</h1></main>;
const drafts=(d.events||[]).filter((x:any)=>x.status==="draft").length+(d.posts||[]).filter((x:any)=>x.status==="draft").length+(d.content||[]).some((c:any)=>c.key.endsWith("_draft"))?1:0;
const stats=[["Events",(d.events||[]).length],["News Stories",(d.posts||[]).length],["Prayer Requests",(d.prayers||[]).length],["Users",(d.users||[]).length],["Drafts Waiting",drafts],["Sermons",(d.sermons||[]).length]];
const field=(k:string,label:string,area=false)=><label className="block"><span className="text-sm font-black text-[#14532d]">{label}</span>{area?<textarea rows={4} value={home[k]||""} onChange={e=>setHome({...home,[k]:e.target.value})} className="mt-1 w-full rounded-xl border border-emerald-200 bg-white p-3 text-slate-800"/>:<input value={home[k]||""} onChange={e=>setHome({...home,[k]:e.target.value})} className="mt-1 w-full rounded-xl border border-emerald-200 bg-white p-3 text-slate-800"/>}</label>;
return <main className="min-h-screen bg-[#f0fdf4] text-slate-800 lg:flex">
<aside className="bg-[#14532d] p-5 text-white lg:min-h-screen lg:w-72 lg:shrink-0">
<p className="text-xs font-black tracking-[.25em] text-emerald-300">SOUTHERTON SDA</p>
<h1 className="mt-2 text-3xl font-black leading-tight">Church Control Centre</h1>
<p className="mt-2 text-sm text-emerald-100">Role: <b className="capitalize">{d.me?.role}</b></p>
<nav className="mt-6 flex gap-2 overflow-x-auto lg:grid">{tabs.map(t=><button key={t} onClick={()=>setTab(t)} className={"whitespace-nowrap rounded-xl px-4 py-3 text-left font-bold "+(tab===t?"bg-white text-[#14532d]":"bg-white/10 text-white hover:bg-white/20")}>{t}</button>)}</nav>
<button onClick={async()=>{await save({type:"logout"},"Logged out");location.href="/login"}} className="mt-6 w-full rounded-xl bg-red-600 px-4 py-3 font-black text-white">Logout</button>
</aside>
<section className="min-w-0 flex-1 p-5 md:p-8">
<div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-4xl font-black text-[#14532d]">{tab}</h2><p className="text-slate-600">Draft first. Preview. Then publish live.</p></div>
{drafts>0&&<span className="rounded-full bg-amber-100 px-4 py-2 font-black text-amber-800">{drafts} draft waiting</span>}</div>
{msg&&<p className="mt-4 rounded-xl bg-emerald-100 p-4 font-bold text-[#14532d]">{msg}</p>}

{tab==="Overview"&&<><div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{stats.map(([a,b]:any)=><button key={a} onClick={()=>setTab(a==="News Stories"?"News":a==="Prayer Requests"?"Prayer Inbox":a==="Drafts Waiting"?"Homepage":a)} className="rounded-3xl bg-white p-6 text-left shadow-sm ring-1 ring-emerald-100"><p className="text-5xl font-black text-[#15803d]">{b}</p><p className="mt-1 font-bold text-slate-600">{a}</p></button>)}</div>
<div className="mt-6 grid gap-4 lg:grid-cols-2"><div className="rounded-3xl bg-white p-6 shadow-sm"><h3 className="text-2xl font-black text-[#14532d]">Quick Actions</h3><div className="mt-4 flex flex-wrap gap-2">{["Homepage","Events","News","Preview Website"].map(t=><button key={t} onClick={()=>setTab(t)} className="rounded-full bg-[#15803d] px-5 py-3 font-black text-white">{t}</button>)}</div></div>
<div className="rounded-3xl bg-white p-6 shadow-sm"><h3 className="text-2xl font-black text-[#14532d]">Recent Activity</h3>{(d.activity||[]).length?(d.activity||[]).slice(0,6).map((a:any)=><p key={a.id} className="mt-3 border-b border-slate-100 pb-2"><b>{a.action}</b> {a.detail}<span className="block text-xs text-slate-500">{new Date(a.created_at).toLocaleString()}</span></p>):<p className="mt-3 text-slate-600">No activity yet. Save a draft to start.</p>}</div></div></>}

{tab==="Preview Website"&&<div className="mt-6 rounded-3xl bg-white p-4 shadow-sm">
<div className="flex flex-wrap gap-2">{pages.map(([n,p])=><button key={p} onClick={()=>setPath(p)} className={"rounded-full px-4 py-2 font-bold "+(path===p?"bg-[#15803d] text-white":"bg-emerald-50 text-[#14532d]")}>{n}</button>)}
<span className="mx-2 hidden h-8 w-px bg-slate-200 md:block"/>
<button onClick={()=>setDevice("desktop")} className={"rounded-full px-4 py-2 font-bold "+(device==="desktop"?"bg-[#14532d] text-white":"bg-slate-100")}>Desktop</button>
<button onClick={()=>setDevice("mobile")} className={"rounded-full px-4 py-2 font-bold "+(device==="mobile"?"bg-[#14532d] text-white":"bg-slate-100")}>Mobile</button>
<a href={path} target="_blank" className="rounded-full bg-amber-100 px-4 py-2 font-black text-amber-900">Open Live Page</a></div>
<div className="mt-4 flex justify-center overflow-auto rounded-2xl bg-slate-100 p-3"><iframe key={path+device} src={path} title="Website preview" className="h-[720px] rounded-xl bg-white shadow" style={{width:device==="mobile"?"390px":"100%",maxWidth:"100%"}}/></div></div>}

{tab==="Homepage"&&<div className="mt-6 grid gap-6 xl:grid-cols-2">
<div className="grid gap-4 rounded-3xl bg-white p-6 shadow-sm">
{field("heroTitle","Hero Title")}{field("heroSubtitle","Hero Subtitle",true)}{field("heroImage","Hero Picture URL")}
{field("welcomeTitle","Welcome Title")}{field("welcomeText","Welcome Text",true)}
{field("prayingImage","Praying Picture URL")}{field("studyImage","Bible Study Picture URL")}{field("preachingImage","Preaching Picture URL")}{field("choirImage","Choir Picture URL")}
<div className="flex flex-wrap gap-2 pt-2">
<button onClick={()=>save({type:"draft-content",key:"home",value:home},"Draft saved. Not live yet.")} className="rounded-full bg-slate-800 px-6 py-3 font-black text-white">Save Draft</button>
<button onClick={()=>save({type:"publish-content",key:"home"},"Published live on website.")} className="rounded-full bg-[#15803d] px-6 py-3 font-black text-white">Publish Live</button>
<button onClick={()=>save({type:"discard-draft",key:"home"},"Draft discarded.")} className="rounded-full bg-red-100 px-6 py-3 font-black text-red-700">Discard Draft</button></div>
<p className="text-sm text-slate-500">Editors save drafts. Only Admin publishes.</p></div>
<div><p className="mb-2 font-black text-[#14532d]">Draft Preview</p><div className="overflow-hidden rounded-3xl bg-[#14532d] text-white shadow">
{home.heroImage?<img src={home.heroImage} alt="" className="h-72 w-full object-cover"/>:<div className="flex h-72 items-center justify-center bg-emerald-800 font-bold">Hero picture preview</div>}
<div className="p-7"><h3 className="text-4xl font-black">{home.heroTitle||"Southerton SDA Church"}</h3><p className="mt-3 text-emerald-100">{home.heroSubtitle||"Welcome home."}</p>
<h4 className="mt-6 text-2xl font-black">{home.welcomeTitle||"Welcome"}</h4><p className="mt-2 text-emerald-100">{home.welcomeText||""}</p></div></div>
<div className="mt-4 rounded-3xl bg-white p-5 shadow-sm"><h3 className="font-black text-[#14532d]">Version History</h3>{(d.revisions||[]).filter((r:any)=>r.key==="home").slice(0,5).map((r:any)=><p key={r.id} className="mt-2 flex justify-between gap-3 text-sm"><span>{new Date(r.created_at).toLocaleString()}</span><button onClick={()=>save({type:"rollback",key:"home",id:r.id},"Rolled back live homepage.")} className="font-black text-[#15803d]">Rollback</button></p>)||<p>No versions yet.</p>}</div></div></div>}

{!["Overview","Preview Website","Homepage"].includes(tab)&&<div className="mt-6 rounded-3xl bg-white p-6 shadow-sm">
<h3 className="text-2xl font-black text-[#14532d]">{tab} Manager</h3>
<p className="mt-2 text-slate-600">Foundation ready in database. Full add, edit, delete, duplicate and publish controls come in next batch.</p>
<div className="mt-5 grid gap-3">
{tab==="Events"&&(d.events||[]).map((x:any)=><p key={x.id} className="rounded-xl bg-emerald-50 p-4"><b>{x.title}</b> <span className="ml-2 rounded-full bg-white px-3 py-1 text-xs font-black uppercase">{x.status||"published"}</span><span className="block text-sm text-slate-600">{x.date} {x.location}</span></p>)}
{tab==="News"&&(d.posts||[]).map((x:any)=><p key={x.id} className="rounded-xl bg-emerald-50 p-4"><b>{x.title}</b> <span className="ml-2 rounded-full bg-white px-3 py-1 text-xs font-black uppercase">{x.status||"published"}</span></p>)}
{tab==="Sermons"&&(d.sermons||[]).map((x:any)=><p key={x.id} className="rounded-xl bg-emerald-50 p-4"><b>{x.title}</b> {x.preacher}</p>)}
{tab==="Ministries"&&(d.ministries||[]).map((x:any)=><p key={x.id} className="rounded-xl bg-emerald-50 p-4"><b>{x.name}</b> {x.leader}</p>)}
{tab==="Prayer Inbox"&&(d.prayers||[]).map((x:any)=><div key={x.id} className="rounded-xl bg-emerald-50 p-4"><b>{x.name}</b> {x.phone}<p>{x.request}</p></div>)}
{tab==="Users"&&(d.users||[]).map((x:any)=><p key={x.id} className="rounded-xl bg-emerald-50 p-4"><b>{x.name}</b> {x.email} <span className="font-black capitalize text-[#15803d]">{x.role}</span></p>)}
{tab==="Media"&&(d.media||[]).map((x:any)=><p key={x.id} className="rounded-xl bg-emerald-50 p-4"><b>{x.name}</b> {x.url}</p>)}
{["Bot","Settings"].includes(tab)&&<p className="rounded-xl bg-emerald-50 p-4">Settings editor next batch, saved as draft then published.</p>}
</div></div>}
</section></main>}
