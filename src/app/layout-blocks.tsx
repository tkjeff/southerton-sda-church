"use client";
import {useEffect,useState} from "react";
import {usePathname} from "next/navigation";
const MAP:any={"/":"home","/churches":"about","/visit":"visit","/departments":"departments","/events":"events","/resources":"resources","/giving":"giving","/beliefs":"beliefs","/leadership":"leadership","/blog":"blog","/contact":"contact","/login":"login","/prayer":"prayer"};
export function shapeStyle(loc:any,page:string,id:string):any{
 const k=page+":"+id;const sh=loc?.shape?.[k]||"rounded";const w=loc?.width?.[k]||"full";const al=loc?.align?.[k]||"center";
 return {borderRadius:loc?.radius?.[k]!=null?Number(loc.radius[k])+"px":sh==="square"||sh==="flat"?0:sh==="pill"?"999px":sh==="arch"?"999px 999px 24px 24px":"24px",
 boxShadow:sh==="soft"?"0 24px 60px rgba(5,46,22,.22)":undefined,overflow:sh==="flat"?undefined:"hidden",
 maxWidth:loc?.widthPct?.[k]?loc.widthPct[k]+"%":w==="boxed"?"1300px":w==="narrow"?"860px":undefined,width:w==="full"?"100%":"calc(100% - 32px)",
 marginLeft:al==="left"?"16px":"auto",marginRight:al==="right"?"16px":"auto"};
}
export default function LayoutBlocks({header,footer,chatbot,sticky,children}:any){
 const path=usePathname()||"/";const page=MAP[path]||"about";
 const [loc,setLoc]=useState<any>(null);
 useEffect(()=>{fetch("/api/public").then(r=>r.json()).then(j=>setLoc(j.content?.find((x:any)=>x.key==="location")?.value||{})).catch(()=>setLoc({}))},[]);
 const list:string[]=loc?.pages?.[page]||["header","content","chatbot","footer","sticky"];
 const ord=(id:string,d:number)=>{const i=list.indexOf(id);return i<0?d:i+1};
 const hid=(id:string)=>loc?.hidden?.[page+":"+id]==="yes";
 const wrap=(id:string,d:number,node:any,plain=false)=><div key={id} data-loc={id} style={{order:ord(id,d),display:hid(id)?"none":undefined,...(plain?{}:shapeStyle(loc,page,id))}}>{node}</div>;
 const contentOrder=page==="home"?ord("hero",2):ord("content",2);
 return <div className="flex flex-col">
 {wrap("header",1,header)}
 <div data-loc={page==="home"?undefined:"content"} style={{order:contentOrder,display:hid("content")?"none":page==="home"?"contents":undefined,...(page==="home"?{}:shapeStyle(loc,page,"content"))}}>{children}</div>
 {wrap("chatbot",90,chatbot,true)}
 {wrap("footer",91,footer)}
 {wrap("sticky",92,sticky,true)}
 </div>;
}
