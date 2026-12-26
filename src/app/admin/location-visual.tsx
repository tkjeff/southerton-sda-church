"use client";
import {useRef,useState} from "react";
import {discoverSmalls} from "../small-blocks";
const PAGES:any={home:["Home","/"],about:["About","/churches"],visit:["Visit","/visit"],departments:["Ministries","/departments"],events:["Events","/events"],resources:["Sermons","/resources"],giving:["Giving","/giving"],beliefs:["Beliefs","/beliefs"],leadership:["Leadership","/leadership"],blog:["News","/blog"],contact:["Contact","/contact"],login:["Login","/login"],prayer:["Prayer","/prayer"]};
const LABELS:any={header:"Navigation Header",hero:"Hero",countdown:"Countdown",homeExtra:"Announcement / OneVoice",welcome:"Welcome + Service Times",ministries:"Ministries",sermonsEvents:"Sermons + Events",faith:"Faith Cards",cta:"Call To Action",verse:"Verse",impact:"Impact / OneVoice27",newsletter:"Newsletter / Contact",content:"Page Content",chatbot:"Chatbot",footer:"Footer",sticky:"Sticky Bar"};
export default function LocationVisual({loc,setLoc,draftButtons}:any){
 const [page,setPage]=useState("home");const [sel,setSel]=useState("");const [reload,setReload]=useState(0);const [device,setDevice]=useState("desktop");
 const frame=useRef<any>(null);
 const blocks:string[]=(device==="mobile"?(loc.mobile?.pages?.[page]||loc.pages?.[page]):loc.pages?.[page])||[];
 const getVal=(prop:string,id:string)=>device==="mobile"?(loc.mobile?.[prop]?.[page+":"+id]??loc[prop]?.[page+":"+id]):loc[prop]?.[page+":"+id];
 const setProp=(prop:string,id:string,v:any)=>setLoc((p:any)=>device==="mobile"?{...p,mobile:{...(p.mobile||{}),[prop]:{...(p.mobile?.[prop]||{}),[page+":"+id]:v}}}:{...p,[prop]:{...(p[prop]||{}),[page+":"+id]:v}});
 const reorderBig=(from:string,to:string,after:boolean)=>setLoc((p:any)=>{
  const src=device==="mobile"?(p.mobile?.pages?.[page]||p.pages?.[page]||[]):(p.pages?.[page]||[]);const a=[...src];const i=a.indexOf(from);if(i<0||from===to)return p;
  a.splice(i,1);let j=a.indexOf(to);if(after)j++;a.splice(j,0,from);
  return device==="mobile"?{...p,mobile:{...(p.mobile||{}),pages:{...(p.mobile?.pages||{}),[page]:a}}}:{...p,pages:{...p.pages,[page]:a}};});
 const corner=(doc:any,el:any,id:string)=>{
  doc.querySelectorAll("[data-corner]").forEach((x:any)=>x.remove());
  if(getComputedStyle(el).position==="static")el.style.position="relative";
  const h=doc.createElement("div");h.dataset.corner="1";h.dataset.handle="1";h.textContent="?";
  h.title="Drag: shape roundness";
  h.style.cssText="position:absolute;right:2px;bottom:2px;z-index:99999;background:#f59e0b;color:#fff;width:30px;height:30px;border-radius:999px;display:flex;align-items:center;justify-content:center;cursor:nwse-resize;font-size:16px;box-shadow:0 4px 14px rgba(0,0,0,.35)";
  h.addEventListener("pointerdown",(e:any)=>{
   e.preventDefault();e.stopPropagation();
   const sx=e.clientX;const startR=Number(getVal("radius",id)??24);
   const mm=(ev:any)=>{const r=Math.max(0,Math.min(160,startR+ev.clientX-sx));
    el.style.borderRadius=r+"px";el.style.overflow="hidden";el.dataset.r=String(Math.round(r));};
   const mu=()=>{doc.removeEventListener("pointermove",mm);doc.removeEventListener("pointerup",mu);doc.removeEventListener("pointercancel",mu);
    if(el.dataset.r)setProp("radius",id,Number(el.dataset.r));};
   doc.addEventListener("pointermove",mm);doc.addEventListener("pointerup",mu);doc.addEventListener("pointercancel",mu);});
  el.appendChild(h);};

 const edgeOf=(el:any,e:any)=>{const r=el.getBoundingClientRect();const m=6;
  const L=Math.abs(e.clientX-r.left)<m,R=Math.abs(e.clientX-r.right)<m,T=Math.abs(e.clientY-r.top)<m,B=Math.abs(e.clientY-r.bottom)<m;
  if(!L&&!R&&!T&&!B)return "";return (T?"n":B?"s":"")+(L?"w":R?"e":"");};
 const edgeResize=(doc:any)=>{
  if(doc.body.dataset.edgeReady)return;doc.body.dataset.edgeReady="1";
  doc.addEventListener("pointermove",(e:any)=>{
   const el=e.target.closest?.("[data-small]")||e.target.closest?.("[data-loc]");
   if(!el||e.target.dataset?.handle)return;
   const ed=edgeOf(el,e);
   el.style.cursor=ed?ed+"-resize":"grab";},true);
  doc.addEventListener("pointerdown",(e:any)=>{
   if(e.target.dataset?.handle)return;
   const el=e.target.closest?.("[data-small]")||e.target.closest?.("[data-loc]");
   if(!el)return;const ed=edgeOf(el,e);if(!ed)return;
   e.preventDefault();e.stopPropagation();
   const id=el.dataset.small||el.getAttribute("data-loc");setSel(id);
   const r=el.getBoundingClientRect();const sx=e.clientX,sy=e.clientY;
   const mm=(ev:any)=>{
    let w=r.width,h=r.height;
    if(ed.includes("e"))w=r.width+(ev.clientX-sx);
    if(ed.includes("w"))w=r.width-(ev.clientX-sx);
    if(ed.includes("s"))h=r.height+(ev.clientY-sy);
    if(ed.includes("n"))h=r.height-(ev.clientY-sy);
    w=Math.max(30,w);h=Math.max(20,h);
    el.style.width=w+"px";el.style.maxWidth="none";el.style.height=h+"px";
    el.dataset.w=String(Math.round(w));el.dataset.h=String(Math.round(h));};
   const mu=()=>{doc.removeEventListener("pointermove",mm);doc.removeEventListener("pointerup",mu);doc.removeEventListener("pointercancel",mu);
    if(el.dataset.w)setProp("size",id,{w:Number(el.dataset.w),h:Number(el.dataset.h)});};
   doc.addEventListener("pointermove",mm);doc.addEventListener("pointerup",mu);doc.addEventListener("pointercancel",mu);},true);};
 const setup=()=>{
  const doc=frame.current?.contentDocument;if(!doc)return;edgeResize(doc);
  if(!doc.getElementById("loc-touch")){const st=doc.createElement("style");st.id="loc-touch";
   st.textContent="[data-small],[data-small] *,[data-handle],[data-loc=chatbot] *,[data-loc=sticky] *{touch-action:none!important;-webkit-user-select:none;user-select:none;-webkit-user-drag:none}img{-webkit-user-drag:none}";doc.head.appendChild(st);}
  const bigs=([...doc.querySelectorAll("[data-loc]")] as any[]).filter((el:any)=>!["chatbot","sticky"].includes(el.getAttribute("data-loc")));
  bigs.forEach((el:any)=>{
   const id=el.getAttribute("data-loc");
   if(el.dataset.locReady)return;el.dataset.locReady="1";
   if(!el.style.position)el.style.position="relative";
   const tag=doc.createElement("div");tag.textContent="? "+(LABELS[id]||id);tag.dataset.handle="1";
   tag.title="Cling label to drag whole block";
   tag.style.cssText="position:absolute;left:6px;top:6px;z-index:99998;background:#14532d;color:#fff;padding:5px 14px;border-radius:999px;font:800 12px sans-serif;cursor:grab;box-shadow:0 4px 14px rgba(0,0,0,.3)";
   tag.addEventListener("pointerdown",(e:any)=>{
    e.preventDefault();e.stopPropagation();setSel(id);corner(doc,el,id);
    const startY=e.clientY;const startX=e.clientX;const baseOff=getVal("offset",id)||{x:0,y:0};let target="";let after=false;
    const line=doc.createElement("div");
    line.style.cssText="position:fixed;left:0;right:0;height:6px;background:#f59e0b;z-index:99999;pointer-events:none;display:none";
    doc.body.appendChild(line);el.style.opacity=".7";
    const mm=(ev:any)=>{
     if(!ev.shiftKey)el.style.transform="translate("+(baseOff.x+ev.clientX-startX)+"px,"+(baseOff.y+ev.clientY-startY)+"px)";
     const under=bigs.filter((x:any)=>x!==el).map((x:any)=>({x,r:x.getBoundingClientRect()}))
      .find(({r}:any)=>r.height>10&&ev.clientY>=r.top&&ev.clientY<=r.bottom);
     if(under){target=under.x.getAttribute("data-loc");after=ev.clientY>(under.r.top+under.r.height/2);
      line.style.display="block";line.style.top=(after?under.r.bottom-3:under.r.top-3)+"px";}};
    const mu=(ev:any)=>{doc.removeEventListener("pointermove",mm);doc.removeEventListener("pointerup",mu);doc.removeEventListener("pointercancel",mu);
     line.remove();el.style.opacity="";if(ev.shiftKey&&target)reorderBig(id,target,after);else if(!ev.shiftKey)setProp("offset",id,{x:Math.round(baseOff.x+ev.clientX-startX),y:Math.round(baseOff.y+ev.clientY-startY)});};
    doc.addEventListener("pointermove",mm);doc.addEventListener("pointerup",mu);doc.addEventListener("pointercancel",mu);});
   el.appendChild(tag);});
  const applyDraft=()=>{
   const mob=device==="mobile"?(loc.mobile||{}):{};
   const eff:any={offset:{...(loc.offset||{}),...(mob.offset||{})},size:{...(loc.size||{}),...(mob.size||{})},hidden:{...(loc.hidden||{}),...(mob.hidden||{})},radius:{...(loc.radius||{}),...(mob.radius||{})},smallOrder:{...(loc.smallOrder||{}),...(mob.smallOrder||{})},botPos:mob.botPos||loc.botPos,stickyBottom:mob.stickyBottom??loc.stickyBottom};
   discoverSmalls(doc).forEach(({el,id}:any)=>{const k=page+":"+id;
    if(eff.hidden[k]==="yes")el.style.display="none";
    if(eff.offset[k])el.style.transform="translate("+eff.offset[k].x+"px,"+eff.offset[k].y+"px)";
    if(eff.size[k]?.w){el.style.width=eff.size[k].w+"px";el.style.maxWidth="100%";}
    if(eff.size[k]?.h)el.style.height=eff.size[k].h+"px";
    if(eff.radius[k]!=null){el.style.borderRadius=eff.radius[k]+"px";el.style.overflow="hidden";}
    if(eff.smallOrder[k]!=null)el.style.order=String(eff.smallOrder[k]);});
   doc.querySelectorAll("[data-loc]").forEach((el:any)=>{const k=page+":"+el.getAttribute("data-loc");
    if(eff.offset[k])el.style.transform="translate("+eff.offset[k].x+"px,"+eff.offset[k].y+"px)";
    if(eff.size[k]?.w){el.style.width=eff.size[k].w+"px";el.style.maxWidth="100%";}
    if(eff.size[k]?.h)el.style.height=eff.size[k].h+"px";});
   const b=doc.querySelector('[data-loc="chatbot"] > div') as any;
   if(b&&eff.botPos){b.style.left=eff.botPos.left+"%";b.style.top=eff.botPos.top+"%";b.style.right="auto";b.style.bottom="auto";}
   const st2=doc.querySelector('[data-loc="sticky"] > nav') as any;
   if(st2&&eff.stickyBottom!=null)st2.style.bottom=eff.stickyBottom+"px";};
  applyDraft();setTimeout(applyDraft,700);
  doc.querySelectorAll("img").forEach((im:any)=>{im.draggable=false;im.style.touchAction="none";});
  const smalls=discoverSmalls(doc);
  smalls.forEach(({el,id}:any)=>{
   if(el.dataset.smallReady)return;el.dataset.smallReady="1";
   el.style.cursor="grab";
   el.addEventListener("mouseover",(e:any)=>{e.stopPropagation();el.style.outline="3px solid #f59e0b";el.style.outlineOffset="2px"});
   el.addEventListener("mouseout",()=>{el.style.outline=""});
   el.addEventListener("click",(e:any)=>{e.preventDefault();e.stopPropagation()},true);
   el.addEventListener("pointerdown",(e:any)=>{
    if(e.target?.dataset?.handle)return;
    e.preventDefault();e.stopPropagation();setSel(id);corner(doc,el,id);
    const sx=e.clientX,sy=e.clientY;
    const base=getVal("offset",id)||{x:0,y:0};
    const siblings=smalls.filter((s:any)=>s.el.parentElement===el.parentElement&&s.el!==el);
    let sibTarget:any=null;let moved=false;
    const mm=(ev:any)=>{
     const dx=ev.clientX-sx,dy=ev.clientY-sy;
     if(Math.abs(dx)+Math.abs(dy)>5)moved=true;if(!moved)return;
     el.style.transform="translate("+(base.x+dx)+"px,"+(base.y+dy)+"px)";
     el.style.zIndex="99997";el.style.position=el.style.position||"relative";
     sibTarget=siblings.map((s:any)=>({s,r:s.el.getBoundingClientRect()}))
      .find(({r}:any)=>ev.clientX>=r.left&&ev.clientX<=r.right&&ev.clientY>=r.top&&ev.clientY<=r.bottom)?.s||null;
     siblings.forEach((s:any)=>s.el.style.outline=s===sibTarget?"4px solid #22c55e":"");};
    const mu=(ev:any)=>{
     doc.removeEventListener("pointermove",mm);doc.removeEventListener("pointerup",mu);doc.removeEventListener("pointercancel",mu);
     siblings.forEach((s:any)=>s.el.style.outline="");
     if(!moved)return;
     const par=el.parentElement;const disp=par?getComputedStyle(par).display:"";
     if(ev.shiftKey&&sibTarget&&(disp==="grid"||disp==="flex")){
      const group=smalls.filter((s:any)=>s.el.parentElement===par);
      const ids=group.map((s:any)=>s.id);
      const from=ids.indexOf(id),to=ids.indexOf(sibTarget.id);
      ids.splice(from,1);ids.splice(to,0,id);
      el.style.transform="";
      setLoc((p:any)=>{const b=device==="mobile"?(p.mobile||{}):p;const so={...(b.smallOrder||{})};const off={...(b.offset||{})};
       ids.forEach((x:string,i:number)=>so[page+":"+x]=i+1);delete off[page+":"+id];
       return device==="mobile"?{...p,mobile:{...b,smallOrder:so,offset:off}}:{...p,smallOrder:so,offset:off};});
     }else{
      setProp("offset",id,{x:Math.round(base.x+ev.clientX-sx),y:Math.round(base.y+ev.clientY-sy)});}};
    doc.addEventListener("pointermove",mm);doc.addEventListener("pointerup",mu);doc.addEventListener("pointercancel",mu);});});
  const bot=doc.querySelector('[data-loc="chatbot"] > div') as any;
  if(bot&&!bot.dataset.botReady){bot.dataset.botReady="1";bot.style.cursor="not-allowed";bot.style.outline="3px solid #14532d";bot.title="Bot locked";
   bot.addEventListener("click",(e:any)=>{e.preventDefault();e.stopPropagation()},true);
   bot.addEventListener("pointerdown-locked",(e:any)=>{
    e.preventDefault();e.stopPropagation();setSel("chatbot");
    const r=bot.getBoundingClientRect();const dx=e.clientX-r.left,dy=e.clientY-r.top;let moved=false;
    const mm=(ev:any)=>{moved=true;
     bot.style.left=(ev.clientX-dx)+"px";bot.style.top=(ev.clientY-dy)+"px";bot.style.right="auto";bot.style.bottom="auto";};
    const mu=()=>{doc.removeEventListener("pointermove",mm);doc.removeEventListener("pointerup",mu);doc.removeEventListener("pointercancel",mu);
     if(moved){const rr=bot.getBoundingClientRect();
      setLoc((p:any)=>device==="mobile"?{...p,mobile:{...(p.mobile||{}),botPos:{left:Math.round(rr.left/doc.documentElement.clientWidth*1000)/10,top:Math.round(rr.top/doc.documentElement.clientHeight*1000)/10}}}:{...p,botPos:{left:Math.round(rr.left/doc.documentElement.clientWidth*1000)/10,top:Math.round(rr.top/doc.documentElement.clientHeight*1000)/10}});}};
    doc.addEventListener("pointermove",mm);doc.addEventListener("pointerup",mu);doc.addEventListener("pointercancel",mu);});}
  const sticky=doc.querySelector('[data-loc="sticky"] > nav') as any;
  if(sticky&&!sticky.dataset.stickyReady){sticky.dataset.stickyReady="1";sticky.style.outline="3px dashed #f59e0b";
   sticky.addEventListener("pointerdown",(e:any)=>{
    if(e.target!==sticky)return;
    e.preventDefault();setSel("sticky");const sy=e.clientY;const base=Number((device==="mobile"?(loc.mobile?.stickyBottom??loc.stickyBottom):loc.stickyBottom)??12);
    const mm=(ev:any)=>{sticky.style.bottom=Math.max(0,base+sy-ev.clientY)+"px";};
    const mu=(ev:any)=>{doc.removeEventListener("pointermove",mm);doc.removeEventListener("pointerup",mu);doc.removeEventListener("pointercancel",mu);
     setLoc((p:any)=>device==="mobile"?{...p,mobile:{...(p.mobile||{}),stickyBottom:Math.max(0,Math.round(base+sy-ev.clientY))}}:{...p,stickyBottom:Math.max(0,Math.round(base+sy-ev.clientY))});};
    doc.addEventListener("pointermove",mm);doc.addEventListener("pointerup",mu);doc.addEventListener("pointercancel",mu);});}
 };
 const key=page+":"+sel;const hid=getVal("hidden",sel)==="yes";const isSmall=sel.includes("#");
 const selCls="rounded-lg border border-emerald-200 bg-white px-2 py-2 text-sm font-bold";
 return <div className="mt-6 rounded-3xl bg-white p-5 shadow-sm">
  <p className="font-bold text-slate-600">Master only. Desktop edits flow to mobile automatically. Mobile Preview edits affect mobile only, never desktop. Real webpage. <b>Small block:</b> cling title, text, button, link, picture or card and drag it, it stays at new position. Shift+drop on brother card/link only if swapping order. Shift+drag green label only if reordering sections. <b>Big block:</b> cling green ? label. <b>Bot:</b> locked bottom-right. Edge of any box = minimise/resize, drag edge shrink or grow. Orange corner = shape. Save Draft, Publish Live.</p>
  <div className="mt-4 flex flex-wrap gap-2">{Object.keys(PAGES).map(k=>
   <button key={k} onClick={()=>{setPage(k);setSel("")}} className={"rounded-full px-4 py-2 font-black "+(page===k?"bg-[#14532d] text-white":"bg-emerald-50 text-[#14532d]")}>{PAGES[k][0]}</button>)}
   <button onClick={()=>setDevice("desktop")} className={"rounded-full px-4 py-2 font-black "+(device==="desktop"?"bg-[#14532d] text-white":"bg-emerald-50 text-[#14532d]")}>Desktop</button><button onClick={()=>setDevice("mobile")} className={"rounded-full px-4 py-2 font-black "+(device==="mobile"?"bg-[#14532d] text-white":"bg-emerald-50 text-[#14532d]")}>Mobile Preview</button><button onClick={()=>setReload(reload+1)} className="rounded-full bg-slate-800 px-4 py-2 font-black text-white">Reload Preview</button></div>
  <div className="mt-3 flex flex-wrap gap-2">{blocks.map((b:string)=>
   <button key={b} onClick={()=>setSel(b)} className={"rounded-full px-3 py-1 text-sm font-black "+(sel===b?"bg-amber-500 text-white":"bg-slate-100 text-slate-700")}>{LABELS[b]||b}{getVal("hidden",b)==="yes"?" (removed)":""}</button>)}</div>
  {sel&&<div className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl bg-emerald-50 p-3">
   <b className="mr-2 text-[#14532d]">Selected: {isSmall?sel.split("#").slice(2).join(" "):(LABELS[sel]||sel)}</b>
   {!isSmall&&<><select value={getVal("shape",sel)||"rounded"} onChange={e=>setProp("shape",sel,e.target.value)} className={selCls}>
    <option value="rounded">Rounded</option><option value="square">Square</option><option value="pill">Pill</option><option value="arch">Arch Top</option><option value="soft">Soft Shadow</option><option value="flat">Flat</option></select>
   <select value={getVal("width",sel)||"full"} onChange={e=>setProp("width",sel,e.target.value)} className={selCls}>
    <option value="full">Full Width</option><option value="boxed">Boxed</option><option value="narrow">Narrow</option></select>
   <select value={getVal("align",sel)||"center"} onChange={e=>setProp("align",sel,e.target.value)} className={selCls}>
    <option value="left">Left</option><option value="center">Center</option><option value="right">Right</option></select></>}
   <label className="text-sm font-bold">Roundness <input type="range" min="0" max="160" value={Number(getVal("radius",sel)??24)} onChange={e=>setProp("radius",sel,Number(e.target.value))}/></label>
   {isSmall&&<button onClick={()=>setProp("offset",sel,{x:0,y:0})} className="rounded-full bg-white px-4 py-2 font-black">Reset Position</button>}
   <button onClick={()=>setProp("hidden",sel,hid?"no":"yes")} className={"rounded-full px-4 py-2 font-black text-white "+(hid?"bg-[#15803d]":"bg-red-600")}>{hid?"Show":"Remove"}</button>
  </div>}
  <iframe key={page+reload+device} ref={frame} src={PAGES[page][1]} onLoad={setup} title="Visual location editor" style={device==="mobile"?{width:390,maxWidth:"100%",marginLeft:"auto",marginRight:"auto",display:"block"}:undefined} className="mt-4 h-[780px] w-full rounded-2xl border-4 border-emerald-100 bg-white"/>
  <div className="mt-4">{draftButtons("location",loc)}</div>
 </div>; }
