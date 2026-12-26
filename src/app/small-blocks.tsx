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
    if(!window.location.pathname.startsWith("/admin")){
     const st=j.content?.find((x:any)=>x.key==="settings")?.value||{};
     const to=st.textOverrides||{};const io=st.imageOverrides||{};
     if(Object.keys(to).length){const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n:any;
      while(n=w.nextNode()){const t=n.nodeValue.trim();if(to[t]&&to[t]!==t)n.nodeValue=n.nodeValue.replace(t,to[t]);}}
     if(Object.keys(io).length)document.querySelectorAll("img").forEach((im:any)=>{
      const src=im.getAttribute("src")||"";const path=src.startsWith("http")?new URL(src).pathname:src;
      if(io[path]&&io[path]!==path)im.src=io[path];});}
    const isMob=window.innerWidth<=768;const mob=isMob?(loc.mobile||{}):{};
    const eff:any={...loc,offset:{...(loc.offset||{}),...(mob.offset||{})},size:{...(loc.size||{}),...(mob.size||{})},hidden:{...(loc.hidden||{}),...(mob.hidden||{})},radius:{...(loc.radius||{}),...(mob.radius||{})},smallOrder:{...(loc.smallOrder||{}),...(mob.smallOrder||{})},botPos:mob.botPos||loc.botPos,stickyBottom:mob.stickyBottom??loc.stickyBottom};
    discoverSmalls(document).forEach(({el,id}:any)=>{if(id.startsWith("chatbot#")){el.style.transform="";return;}
     const k=page+":"+id;
     if(eff.hidden?.[k]==="yes")el.style.display="none";
     const off=eff.offset?.[k];
     if(off){const ox=isMob?Math.max(-40,Math.min(40,off.x)):off.x;el.style.transform="translate("+ox+"px,"+off.y+"px)";}
     if(eff.radius?.[k]!=null){el.style.borderRadius=Number(eff.radius[k])+"px";el.style.overflow="hidden";}
     const sz=eff.size?.[k];
     if(sz){if(sz.w){el.style.width=(isMob?Math.min(sz.w,window.innerWidth-16):sz.w)+"px";el.style.maxWidth="100%";}if(sz.h)el.style.height=sz.h+"px";}
     const ord=eff.smallOrder?.[k];
     if(ord!=null){el.style.order=String(ord);
      const par=el.parentElement;
      if(par&&getComputedStyle(par).display==="block")par.style.display="flex",par.style.flexDirection="column";}
    });
    document.querySelectorAll("[data-loc]").forEach((el:any)=>{
     const k=page+":"+el.getAttribute("data-loc");const sz=eff.size?.[k];
     if(sz){if(sz.w){el.style.width=sz.w+"px";el.style.maxWidth="none";el.style.marginLeft="auto";el.style.marginRight="auto";}if(sz.h)el.style.height=sz.h+"px";}
     const boff=eff.offset?.[k];if(boff)el.style.transform="translate("+boff.x+"px,"+boff.y+"px)";});
    const bot=document.querySelector('[data-loc="chatbot"] > div') as any;
    if(bot){bot.style.left="";bot.style.top="";bot.style.right="";bot.style.bottom="";}
    if(bot&&eff.hidden?.[page+":chatbot"]==="yes")bot.style.display="none";
    const sticky=document.querySelector('[data-loc="sticky"] > nav') as any;
    if(sticky&&eff.stickyBottom!=null)sticky.style.bottom=eff.stickyBottom+"px";
   };
   apply();window.addEventListener('resize',apply);const t=setTimeout(apply,600);const t2=setTimeout(apply,1600);
   return ()=>{clearTimeout(t);clearTimeout(t2)};
  }).catch(()=>{});
  return ()=>{stop=true};
 },[path]);
 return null;
}
