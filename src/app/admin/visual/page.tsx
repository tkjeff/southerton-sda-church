"use client";
import {useEffect,useRef,useState} from "react";
const FIELDS=[
 ["heroTitle","Hero Title","text"],["heroSubtitle","Hero Subtitle","area"],
 ["heroImage","Hero Picture","image"],["welcomeTitle","Welcome Title","text"],
 ["welcomeText","Welcome Text","area"],["prayingImage","Welcome Picture","image"],
 ["announcementTitle","Announcement Title","text"],["announcementText","Announcement Text","area"],
 ["oneVoiceTitle","OneVoice / Mission Title","text"],["oneVoiceText","OneVoice / Mission Text","area"],
 ["oneVoiceImage","OneVoice Picture","image"],["heroVideo","Hero Background Video","text"],
] as const;
const DEFAULTS:any={heroTitle:"Southerton SDA Church",heroSubtitle:"Growing in Faith. Living in Hope. Sharing Gods Love.",heroImage:"/hero1.jpg",welcomeTitle:"A Church Family for Everyone",welcomeText:"We are a community of believers committed to following Jesus, studying the Bible, and serving our community. Whether you are exploring faith or looking for a church home, there is a place for you here.",prayingImage:"/praying.jpg"};
export default function VisualEditor(){
 const frame=useRef<HTMLIFrameElement>(null);
 const [home,setHome]=useState<any>(DEFAULTS);
 const [active,setActive]=useState("heroTitle");
 const [device,setDevice]=useState("100%");
 const [msg,setMsg]=useState("Loading current live content...");
 useEffect(()=>{fetch("/api/admin").then(async r=>{if(r.status===401){location.href="/login";return}const j=await r.json();
  const draft=j.content?.find((c:any)=>c.key==="home_draft")?.value;
  const live=j.content?.find((c:any)=>c.key==="home")?.value;
  const clean=(o:any)=>Object.fromEntries(Object.entries(o||{}).filter(([,v])=>v!==""&&v!=null));setHome({...DEFAULTS,...clean(live),...clean(draft)});
  setMsg(draft?"Draft loaded. Not live yet.":"Live content loaded in every input.");
 }).catch(()=>setMsg("Could not load content."))},[]);
 function sync(key:string,value:string){
  setHome((h:any)=>({...h,[key]:value}));
  const doc=frame.current?.contentDocument; if(!doc) return;
  doc.querySelectorAll(`[data-edit="${key}"]`).forEach((el:any)=>{ if(el.tagName==="IMG") el.src=value; else if(el.innerText!==value) el.innerText=value; });
 }
 function setup(){
  const doc=frame.current?.contentDocument; if(!doc) return;
  const style=doc.createElement("style");
  style.textContent="[data-edit]{cursor:pointer!important}[data-edit]:hover{outline:3px solid #22c55e!important;outline-offset:3px}.ve-sel{outline:4px solid #f59e0b!important;outline-offset:3px}";
  doc.head.appendChild(style);
  doc.querySelectorAll("[data-edit]").forEach((el:any)=>{
   const key=el.getAttribute("data-edit");
   if(el.tagName!=="IMG") el.contentEditable="true";
   el.addEventListener("click",(e:any)=>{e.preventDefault();e.stopPropagation();
    doc.querySelectorAll(".ve-sel").forEach((x:any)=>x.classList.remove("ve-sel")); el.classList.add("ve-sel");
    setActive(key); setTimeout(()=>document.getElementById("field-"+key)?.scrollIntoView({behavior:"smooth",block:"center"}),50);
   },true);
   el.addEventListener("input",()=>{ if(el.tagName!=="IMG") setHome((h:any)=>({...h,[key]:el.innerText})); });
  });
  // apply loaded values to preview
  Object.entries(home).forEach(([k,v]:any)=>{doc.querySelectorAll(`[data-edit="${k}"]`).forEach((el:any)=>{if(el.tagName==="IMG")el.src=v;else el.innerText=v})});
 }
 async function save(body:any){const r=await fetch("/api/admin",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});return r.ok}
 async function draft(){setMsg(await save({type:"draft-content",key:"home",value:home})?"Draft saved. Not live yet.":"Draft failed.")}
 async function publish(){ if(await save({type:"draft-content",key:"home",value:home}) && await save({type:"publish-content",key:"home"})){setMsg("Published live. Refreshing preview..."); frame.current?.contentWindow?.location.reload();} else setMsg("Publish failed."); }
 function upload(key:string,e:any){const f=e.target.files?.[0]; if(!f)return; const r=new FileReader(); r.onload=()=>sync(key,String(r.result)); r.readAsDataURL(f);}
 return <main className="flex h-screen flex-col bg-[#052e16] text-white">
  <header className="flex flex-wrap items-center gap-3 px-5 py-3">
   <b className="text-lg">Visual Editor ? Southerton</b><span className="text-sm font-bold text-emerald-200">{msg}</span>
   <div className="ml-auto flex flex-wrap gap-2">
    {["100%","768px","390px"].map(w=><button key={w} onClick={()=>setDevice(w)} className={"rounded-full px-4 py-2 text-sm font-black "+(device===w?"bg-[#22c55e] text-[#052e16]":"bg-white/10")}>{w==="100%"?"Desktop":w==="768px"?"Tablet":"Mobile"}</button>)}
    <button onClick={draft} className="rounded-full bg-slate-800 px-5 py-2 text-sm font-black">Save Draft</button>
    <button onClick={publish} className="rounded-full bg-[#22c55e] px-5 py-2 text-sm font-black text-[#052e16]">Publish Live</button>
    <a href="/admin" className="rounded-full bg-white px-4 py-2 text-sm font-black text-[#14532d]">Admin</a>
   </div>
  </header>
  <div className="flex min-h-0 flex-1">
   <div className="flex flex-1 justify-center overflow-auto bg-[#d1fae5] p-3">
    <iframe ref={frame} onLoad={setup} src="/" title="Southerton visual preview" className="h-full bg-white shadow-2xl transition-all" style={{width:device}}/>
   </div>
   <aside className="w-[340px] shrink-0 overflow-auto bg-white p-4 text-[#052e16]">
    <h2 className="px-1 text-lg font-black">Click page OR edit input</h2>
    <p className="px-1 pb-3 text-sm text-slate-500">Every input already contains current live/draft content. Orange outline = area you are editing.</p>
    {FIELDS.map(([key,label,type])=>(
     <div key={key} id={"field-"+key} onClick={()=>setActive(key)} className={"mb-3 rounded-2xl border-2 p-3 transition "+(active===key?"border-amber-500 bg-amber-50 shadow":"border-slate-100 bg-slate-50")}>
      <label className="text-xs font-black tracking-widest text-[#15803d]">{label.toUpperCase()}{active===key?"  ? EDITING THIS AREA":""}</label>
      {type==="image" ? <>
       {home[key]&&<img src={home[key]} alt="" className="mt-2 h-32 w-full rounded-xl object-cover"/>}
       <input value={home[key]||""} onChange={e=>sync(key,e.target.value)} placeholder="Image URL" className="mt-2 w-full rounded-xl border px-3 py-2 text-sm"/>
       <label className="mt-2 block cursor-pointer rounded-full bg-[#15803d] px-4 py-2.5 text-center text-sm font-black text-white">Replace / Upload<input type="file" accept="image/*" className="hidden" onChange={e=>upload(key,e)}/></label>
       <button onClick={()=>sync(key,"")} className="mt-2 w-full rounded-full border border-red-200 py-2 text-sm font-black text-red-600">Delete Image</button>
      </> : type==="area" ?
       <textarea value={home[key]||""} onChange={e=>sync(key,e.target.value)} rows={4} className="mt-2 w-full rounded-xl border px-3 py-2 font-bold"/>
      : <input value={home[key]||""} onChange={e=>sync(key,e.target.value)} className="mt-2 w-full rounded-xl border px-3 py-2 font-bold"/>}
     </div>))}
   </aside>
  </div>
 </main>
}
