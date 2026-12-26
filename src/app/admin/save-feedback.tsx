"use client";
import {useEffect,useState} from "react";
export default function SaveFeedback(){
 const [msg,setMsg]=useState("");const [kind,setKind]=useState("ok");
 useEffect(()=>{
  let label="Saving";
  const click=(e:any)=>{
   const b=e.target.closest?.("button");if(!b)return;
   const t=(b.textContent||"").trim();
   if(/save draft/i.test(t))label="Saving draft";
   else if(/publish/i.test(t))label="Publishing live";
   else return;
   b.dataset.orig=b.dataset.orig||t;b.disabled=true;b.textContent=label+"...";
   setKind("wait");setMsg(label+"...");
   setTimeout(()=>{b.disabled=false;if(b.dataset.orig)b.textContent=b.dataset.orig;},4000);};
  document.addEventListener("click",click,true);
  const orig=window.fetch;
  if(!(window as any).__saveFeedback){
   (window as any).__saveFeedback=true;
   window.fetch=async(...args:any[])=>{
    const url=String(args[0]?.url||args[0]||"");
    const method=String(args[1]?.method||args[0]?.method||"GET").toUpperCase();
    const isSave=url.includes("/api/")&&method!=="GET";
    try{
     const res=await (orig as any).apply(window,args);
     if(isSave){
      const time=new Date().toLocaleTimeString();
      if(res.ok){setKind("ok");setMsg((label==="Publishing live"?"Published Live":"Draft Saved")+" ? "+time);}
      else{setKind("err");setMsg("Failed ? server said "+res.status+" - try again");}
      setTimeout(()=>setMsg(""),5000);}
     return res;
    }catch(err){
     if(isSave){setKind("err");setMsg("Failed ? no connection - try again");setTimeout(()=>setMsg(""),5000);}
     throw err;}};}
  return ()=>document.removeEventListener("click",click,true);
 },[]);
 if(!msg)return null;
 return <div className={"fixed bottom-6 left-1/2 z-[9999] -translate-x-1/2 rounded-full px-7 py-4 font-black text-white shadow-2xl "+(kind==="err"?"bg-red-600":kind==="wait"?"bg-slate-800":"bg-[#15803d]")}>{msg}</div>;
}
