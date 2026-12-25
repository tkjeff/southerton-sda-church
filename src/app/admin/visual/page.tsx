"use client";
import {useRef,useState} from "react";
export default function VisualEditor(){
 const frame=useRef<HTMLIFrameElement>(null);
 const [sel,setSel]=useState<any>(null);
 const [device,setDevice]=useState("100%");
 function setup(){
  const doc=frame.current?.contentDocument; if(!doc) return;
  const style=doc.createElement("style");
  style.textContent=".ve-hover{outline:3px solid #22c55e!important;outline-offset:2px;cursor:pointer!important}.ve-sel{outline:3px solid #14532d!important;outline-offset:2px}";
  doc.head.appendChild(style);
  doc.querySelectorAll("h1,h2,h3,h4,p,span,img,a,button,section").forEach((el:any)=>{
   el.addEventListener("mouseenter",()=>el.classList.add("ve-hover"));
   el.addEventListener("mouseleave",()=>el.classList.remove("ve-hover"));
   el.addEventListener("click",(e:any)=>{
    e.preventDefault(); e.stopPropagation();
    doc.querySelectorAll(".ve-sel").forEach((x:any)=>x.classList.remove("ve-sel"));
    el.classList.add("ve-sel");
    const isImg=el.tagName==="IMG";
    if(!isImg && ["H1","H2","H3","H4","P","SPAN"].includes(el.tagName)) el.contentEditable="true";
    setSel({el,tag:el.tagName,isImg,text:el.innerText||"",src:el.src||""});
   },true);
  });
 }
 function size(d:number){ if(!sel) return; const s=parseFloat(getComputedStyle(sel.el).fontSize)||16; sel.el.style.fontSize=(s+d)+"px"; }
 function upload(e:any){ const f=e.target.files?.[0]; if(!f||!sel) return; sel.el.src=URL.createObjectURL(f); setSel({...sel,src:sel.el.src}); }
 return <main className="flex h-screen flex-col bg-[#052e16] text-white">
  <header className="flex flex-wrap items-center gap-3 px-5 py-3">
   <b className="text-lg">Visual Editor ? Southerton</b>
   <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold">PHASE 1: CLICK TO EDIT PREVIEW</span>
   <div className="ml-auto flex gap-2">
    {["100%","768px","390px"].map(w=><button key={w} onClick={()=>setDevice(w)} className={"rounded-full px-4 py-2 text-sm font-black "+(device===w?"bg-[#22c55e] text-[#052e16]":"bg-white/10")}>{w==="100%"?"Desktop":w==="768px"?"Tablet":"Mobile"}</button>)}
    <a href="/admin" className="rounded-full bg-white px-4 py-2 text-sm font-black text-[#14532d]">Back to Admin</a>
   </div>
  </header>
  <div className="flex min-h-0 flex-1">
   <div className="flex flex-1 justify-center overflow-auto bg-[#d1fae5] p-3">
    <iframe ref={frame} onLoad={setup} src="/" title="Southerton visual preview" className="h-full bg-white shadow-2xl transition-all" style={{width:device}}/>
   </div>
   <aside className="w-[320px] shrink-0 overflow-auto bg-white p-5 text-[#052e16]">
    {!sel && <><h2 className="text-xl font-black">Click anything</h2><p className="mt-3 leading-relaxed text-slate-600">Scroll the real homepage. Click text to type. Click an image to replace it. Options for that item appear here.</p></>}
    {sel && <>
     <p className="text-xs font-black tracking-widest text-[#15803d]">SELECTED: {sel.tag}</p>
     {sel.isImg ? <>
      <img src={sel.src} alt="" className="mt-4 w-full rounded-2xl object-cover"/>
      <label className="mt-5 block cursor-pointer rounded-full bg-[#15803d] px-5 py-3 text-center font-black text-white">Replace / Upload Image<input type="file" accept="image/*" className="hidden" onChange={upload}/></label>
      <button onClick={()=>{sel.el.style.display="none";setSel(null)}} className="mt-3 w-full rounded-full border-2 border-red-200 px-5 py-3 font-black text-red-600">Delete Image</button>
     </> : <>
      <p className="mt-3 rounded-2xl bg-[#f0fdf4] p-4 font-bold">{sel.text||"(empty text)"}</p>
      <p className="mt-3 text-sm text-slate-500">Type directly on the page text.</p>
      <div className="mt-5 grid grid-cols-4 gap-2">
       <button onClick={()=>sel.el.style.fontWeight=sel.el.style.fontWeight==="900"?"":"900"} className="rounded-xl bg-[#14532d] py-3 font-black text-white">B</button>
       <button onClick={()=>sel.el.style.fontStyle=sel.el.style.fontStyle==="italic"?"":"italic"} className="rounded-xl bg-[#14532d] py-3 font-black italic text-white">I</button>
       <button onClick={()=>size(2)} className="rounded-xl bg-[#14532d] py-3 font-black text-white">A+</button>
       <button onClick={()=>size(-2)} className="rounded-xl bg-[#14532d] py-3 font-black text-white">A?</button>
      </div>
      <div className="mt-4 flex gap-2">{["#14532d","#15803d","#052e16","#ffffff","#b45309"].map(c=><button key={c} onClick={()=>sel.el.style.color=c} className="h-10 flex-1 rounded-xl ring-1 ring-slate-200" style={{background:c}}/>)}
      </div>
      <button onClick={()=>{sel.el.style.display="none";setSel(null)}} className="mt-5 w-full rounded-full border-2 border-red-200 px-5 py-3 font-black text-red-600">Delete Text</button>
     </>}
    </>}
    <p className="mt-8 border-t pt-4 text-xs leading-relaxed text-slate-400">Phase 1 preview only. Save Draft / Publish to CMS is next batch, after click editing is confirmed working.</p>
   </aside>
  </div>
 </main>
}
