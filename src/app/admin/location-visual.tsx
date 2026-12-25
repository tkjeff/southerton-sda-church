"use client";
import {useRef,useState} from "react";
const PAGES:any={home:["Home","/"],about:["About","/churches"],visit:["Visit","/visit"],departments:["Ministries","/departments"],events:["Events","/events"],resources:["Sermons","/resources"],giving:["Giving","/giving"],beliefs:["Beliefs","/beliefs"],leadership:["Leadership","/leadership"],blog:["News","/blog"],contact:["Contact","/contact"],login:["Login","/login"],prayer:["Prayer","/prayer"]};
const LABELS:any={header:"Navigation Header",hero:"Hero",countdown:"Countdown",homeExtra:"Announcement / OneVoice",welcome:"Welcome + Service Times",ministries:"Ministries",sermonsEvents:"Sermons + Events",faith:"Faith Cards",cta:"Call To Action",verse:"Verse",impact:"Impact / OneVoice27",newsletter:"Newsletter / Contact",content:"Page Content",chatbot:"Chatbot Button",footer:"Footer",sticky:"Sticky Bar"};
export default function LocationVisual({loc,setLoc,draftButtons}:any){
 const [page,setPage]=useState("home");const [sel,setSel]=useState("");const [reload,setReload]=useState(0);
 const frame=useRef<any>(null);
 const blocks:string[]=loc.pages?.[page]||[];
 const setProp=(prop:string,id:string,v:any)=>setLoc((p:any)=>({...p,[prop]:{...(p[prop]||{}),[page+":"+id]:v}}));
 const reorder=(from:string,to:string,after:boolean)=>{
  setLoc((p:any)=>{const a=[...(p.pages?.[page]||[])];const i=a.indexOf(from);if(i<0||from===to)return p;
  a.splice(i,1);let j=a.indexOf(to);if(after)j++;a.splice(j,0,from);
  return {...p,pages:{...p.pages,[page]:a}};});};
 const setup=()=>{
  const doc=frame.current?.contentDocument;if(!doc)return;
  const els=([...doc.querySelectorAll("[data-loc]")] as any[]).filter((el:any)=>!["chatbot","sticky"].includes(el.getAttribute("data-loc")));
  els.forEach((el:any)=>{
   const id=el.getAttribute("data-loc");
   if(el.dataset.locReady)return;el.dataset.locReady="1";
   el.style.cursor="grab";
   if(!el.style.position)el.style.position="relative";
   el.addEventListener("mouseover",(e:any)=>{e.stopPropagation();el.style.outline="4px solid #22c55e";el.style.outlineOffset="-4px"});
   el.addEventListener("mouseout",()=>{el.style.outline=""});
   el.addEventListener("click",(e:any)=>{e.preventDefault();e.stopPropagation()},true);
   el.addEventListener("mousedown",(e:any)=>{
    if(e.target?.dataset?.handle)return;
    e.preventDefault();e.stopPropagation();setSel(id);
    const startY=e.clientY;let moved=false;let target="";let after=false;
    const line=doc.createElement("div");
    line.style.cssText="position:fixed;left:0;right:0;height:6px;background:#f59e0b;z-index:99999;pointer-events:none;display:none";
    doc.body.appendChild(line);el.style.opacity=".65";
    const mm=(ev:any)=>{
     if(Math.abs(ev.clientY-startY)>6)moved=true;if(!moved)return;
     const under=els.filter((x:any)=>x!==el).map((x:any)=>({x,r:x.getBoundingClientRect()}))
      .find(({r}:any)=>r.height>10&&ev.clientY>=r.top&&ev.clientY<=r.bottom);
     if(under){target=under.x.getAttribute("data-loc");after=ev.clientY>(under.r.top+under.r.height/2);
      line.style.display="block";line.style.top=(after?under.r.bottom-3:under.r.top-3)+"px";}};
    const mu=()=>{doc.removeEventListener("mousemove",mm);doc.removeEventListener("mouseup",mu);
     line.remove();el.style.opacity="";if(moved&&target)reorder(id,target,after);};
    doc.addEventListener("mousemove",mm);doc.addEventListener("mouseup",mu);});
   const h=doc.createElement("div");h.dataset.handle="1";h.textContent="?";
   h.title="Drag: shape roundness. Shift+drag: width";
   h.style.cssText="position:absolute;right:6px;bottom:6px;z-index:99998;background:#14532d;color:#fff;width:34px;height:34px;border-radius:999px;display:flex;align-items:center;justify-content:center;cursor:nwse-resize;font-size:18px;box-shadow:0 4px 14px rgba(0,0,0,.35)";
   h.addEventListener("mousedown",(e:any)=>{
    e.preventDefault();e.stopPropagation();setSel(id);
    const sx=e.clientX;const key=page+":"+id;
    const startR=Number(loc.radius?.[key]??24);const startW=Number(loc.widthPct?.[key]??100);
    const mm=(ev:any)=>{const dx=ev.clientX-sx;
     if(ev.shiftKey){const w=Math.max(35,Math.min(100,startW+dx/6));el.style.maxWidth=w+"%";el.style.width="calc(100% - 32px)";el.dataset.w=String(Math.round(w));}
     else{const r=Math.max(0,Math.min(160,startR+dx));el.style.borderRadius=r+"px";el.style.overflow="hidden";el.dataset.r=String(Math.round(r));}};
    const mu=()=>{doc.removeEventListener("mousemove",mm);doc.removeEventListener("mouseup",mu);
     if(el.dataset.r)setProp("radius",id,Number(el.dataset.r));
     if(el.dataset.w)setProp("widthPct",id,Number(el.dataset.w));};
    doc.addEventListener("mousemove",mm);doc.addEventListener("mouseup",mu);});
   el.appendChild(h);
   const tag=doc.createElement("div");tag.textContent=LABELS[id]||id;
   tag.style.cssText="position:absolute;left:6px;top:6px;z-index:99998;background:#14532d;color:#fff;padding:4px 12px;border-radius:999px;font:700 12px sans-serif;pointer-events:none";
   el.appendChild(tag);});};
 const key=page+":"+sel;const hid=loc.hidden?.[key]==="yes";
 const selCls="rounded-lg border border-emerald-200 bg-white px-2 py-2 text-sm font-bold";
 return <div className="mt-6 rounded-3xl bg-white p-5 shadow-sm">
  <p className="font-bold text-slate-600">Master only. Real webpage below. Cling a block and drag up/down, orange line shows drop place. Pull green ? corner for shape, Shift+pull for width. Chatbot/Sticky select by chip. Save Draft, then Publish Live.</p>
  <div className="mt-4 flex flex-wrap gap-2">{Object.keys(PAGES).map(k=>
   <button key={k} onClick={()=>{setPage(k);setSel("")}} className={"rounded-full px-4 py-2 font-black "+(page===k?"bg-[#14532d] text-white":"bg-emerald-50 text-[#14532d]")}>{PAGES[k][0]}</button>)}
   <button onClick={()=>setReload(reload+1)} className="rounded-full bg-slate-800 px-4 py-2 font-black text-white">Reload Preview</button></div>
  <div className="mt-3 flex flex-wrap gap-2">{blocks.map((b:string)=>
   <button key={b} onClick={()=>setSel(b)} className={"rounded-full px-3 py-1 text-sm font-black "+(sel===b?"bg-amber-500 text-white":"bg-slate-100 text-slate-700")}>{LABELS[b]||b}{loc.hidden?.[page+":"+b]==="yes"?" (removed)":""}</button>)}</div>
  {sel&&<div className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl bg-emerald-50 p-3">
   <b className="mr-2 text-[#14532d]">Selected: {LABELS[sel]||sel}</b>
   <select value={loc.shape?.[key]||"rounded"} onChange={e=>setProp("shape",sel,e.target.value)} className={selCls}>
    <option value="rounded">Rounded</option><option value="square">Square</option><option value="pill">Pill</option><option value="arch">Arch Top</option><option value="soft">Soft Shadow</option><option value="flat">Flat</option></select>
   <select value={loc.width?.[key]||"full"} onChange={e=>setProp("width",sel,e.target.value)} className={selCls}>
    <option value="full">Full Width</option><option value="boxed">Boxed</option><option value="narrow">Narrow</option></select>
   <select value={loc.align?.[key]||"center"} onChange={e=>setProp("align",sel,e.target.value)} className={selCls}>
    <option value="left">Left</option><option value="center">Center</option><option value="right">Right</option></select>
   <button onClick={()=>setProp("hidden",sel,hid?"no":"yes")} className={"rounded-full px-4 py-2 font-black text-white "+(hid?"bg-[#15803d]":"bg-red-600")}>{hid?"Show Block":"Remove Block"}</button>
   <span className="text-sm font-bold text-slate-600">Order: {blocks.map((b:string)=>LABELS[b]||b).join(" ? ")}</span></div>}
  <iframe key={page+reload} ref={frame} src={PAGES[page][1]} onLoad={setup} title="Visual location editor" className="mt-4 h-[780px] w-full rounded-2xl border-4 border-emerald-100 bg-white"/>
  <div className="mt-4">{draftButtons("location",loc)}</div>
 </div>; }
