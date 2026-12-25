"use client";
import {useEffect} from "react";
import {usePathname} from "next/navigation";
const MAP:any={"/":"home","/churches":"about","/visit":"visit","/departments":"departments","/events":"events","/resources":"resources","/giving":"giving","/beliefs":"beliefs","/leadership":"leadership","/blog":"blog","/contact":"contact","/login":"login","/prayer":"prayer"};
export const SMALL_SEL="a,button,h1,h2,h3,h4,p,img,video,input,textarea,select,article,figure,li,label";
export function discoverSmalls(doc:any){
 const out:any[]=[];
 doc.querySelectorAll("[data-loc]").forEach((big:any)=>{
  const bigId=big.getAttribute("data-loc");
  let els=[...big.querySelectorAll(SMALL_SEL)].filter((el:any)=>el.offsetParent!==null||el.getBoundingClientRect().height>0);
  els=els.filter((el:any)=>!els.some((o:any)=>o!==el&&o.contains(el)&&["ARTICLE","FIGURE"].includes(o.tagName)||o!==el&&o.contains(el)&&o.tagName==="A"&&o.querySelector("img")));
  els.forEach((el:any,i:number)=>{
   const slug=(el.textContent||el.alt||el.placeholder||"").trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").slice(0,24);
   const id=bigId+"#"+i+"#"+el.tagName.toLowerCase()+"#"+slug;
   el.dataset.small=id;out.push({el,id,bigId});});});
 return out;
}
export default function SmallBlocks(){
 const path=usePathname()||"/";const page=MAP[path]||"about";
 useEffect(()=>{
  let stop=false;
  fetch("/api/public").then(r=>r.json()).then(j=>{
   if(stop)return;
   const loc=j.content?.find((x:any)=>x.key==="location")?.value||{};
   const apply=()=>{
    discoverSmalls(document).forEach(({el,id}:any)=>{
     const k=page+":"+id;
     if(loc.hidden?.[k]==="yes")el.style.display="none";
     const off=loc.offset?.[k];
     if(off)el.style.transform="translate("+off.x+"px,"+off.y+"px)";
     if(loc.radius?.[k]!=null){el.style.borderRadius=Number(loc.radius[k])+"px";el.style.overflow="hidden";}
     const sz=loc.size?.[k];
     if(sz){if(sz.w){el.style.width=sz.w+"px";el.style.maxWidth="none";}if(sz.h)el.style.height=sz.h+"px";}
     const ord=loc.smallOrder?.[k];
     if(ord!=null){el.style.order=String(ord);
      const par=el.parentElement;
      if(par&&getComputedStyle(par).display==="block")par.style.display="flex",par.style.flexDirection="column";}
    });
    document.querySelectorAll("[data-loc]").forEach((el:any)=>{
     const k=page+":"+el.getAttribute("data-loc");const sz=loc.size?.[k];
     if(sz){if(sz.w){el.style.width=sz.w+"px";el.style.maxWidth="none";el.style.marginLeft="auto";el.style.marginRight="auto";}if(sz.h)el.style.height=sz.h+"px";}
     const boff=loc.offset?.[k];if(boff)el.style.transform="translate("+boff.x+"px,"+boff.y+"px)";});
    const bot=document.querySelector('[data-loc="chatbot"] > div') as any;
    if(bot&&loc.botPos){bot.style.left=loc.botPos.left+"%";bot.style.top=loc.botPos.top+"%";bot.style.right="auto";bot.style.bottom="auto";}
    if(bot&&loc.hidden?.[page+":chatbot"]==="yes")bot.style.display="none";
    const sticky=document.querySelector('[data-loc="sticky"] > nav') as any;
    if(sticky&&loc.stickyBottom!=null)sticky.style.bottom=loc.stickyBottom+"px";
   };
   apply();const t=setTimeout(apply,600);const t2=setTimeout(apply,1600);
   return ()=>{clearTimeout(t);clearTimeout(t2)};
  }).catch(()=>{});
  return ()=>{stop=true};
 },[path]);
 return null;
}
