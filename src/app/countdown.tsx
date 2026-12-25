"use client";
import {useEffect,useState} from "react";
export default function Countdown(){
const [t,setT]=useState("");const [hour,setHour]=useState(11);const [cfg,setCfg]=useState<any>({});useEffect(()=>{fetch("/api/public").then(r=>r.json()).then(j=>{const v=j.content?.find((x:any)=>x.key==="settings")?.value;if(v){setCfg(v);if(v.countdownHour)setHour(parseInt(v.countdownHour)||11)}}).catch(()=>{})},[hour]);
useEffect(()=>{function tick(){const now=new Date();const next=new Date(now);next.setHours(hour,0,0,0);
let add=(6-now.getDay()+7)%7;if(add===0&&now>next)add=7;next.setDate(now.getDate()+add);
const d=next.getTime()-now.getTime();const days=Math.floor(d/86400000);const hrs=Math.floor(d/3600000)%24;const min=Math.floor(d/60000)%60;const sec=Math.floor(d/1000)%60;
setT(days+" days "+hrs+" hrs "+min+" min "+sec+" sec")}tick();const id=setInterval(tick,1000);return ()=>clearInterval(id)},[]);
return <section className="bg-[#14532d] px-6 py-8 text-center text-white">
<p className="font-extrabold tracking-[.3em] text-emerald-300">{cfg.countdownTitle||"NEXT SABBATH DIVINE WORSHIP"}</p>
<p className="mt-2 text-3xl font-black sm:text-5xl">{t||"Saturday 11:00 AM"}</p>
<div className="mt-5 flex flex-wrap justify-center gap-3">
<a href="/visit" className="rounded-full bg-white px-7 py-3 font-black text-[#14532d]">{cfg.countdownBtn1||"Plan Your Visit"}</a>
<a href="/resources" className="rounded-full bg-[#22c55e] px-7 py-3 font-black text-[#052e16]">{cfg.countdownBtn2||"Watch Sermons"}</a>
<a href="/prayer" className="rounded-full border-2 border-white px-7 py-3 font-black">{cfg.countdownBtn3||"Request Prayer"}</a></div></section>}
