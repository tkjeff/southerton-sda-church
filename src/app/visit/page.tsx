"use client";
import {useEffect,useState} from "react";
const def={title:"Plan Your Visit",intro:"You are welcome exactly as you are. Come for Sabbath School, stay for worship, leave as family.",heroImage:"/hero1.jpg",sabbathSchool:"Saturdays 9:00 AM",divine:"Saturdays 11:00 AM",prayerMeeting:"Wednesdays 6:00 PM",address:"Southerton, Harare, Zimbabwe",mapQuery:"Southerton Harare Zimbabwe"};
export default function Visit(){const [v,setV]=useState<any>(def);
useEffect(()=>{fetch("/api/public").then(r=>r.json()).then(j=>{const c=j.content?.find((x:any)=>x.key==="visit")?.value;if(c)setV({...def,...c})}).catch(()=>{})},[]);
const cards=[["Sabbath School",v.sabbathSchool,"Bible study classes for children, youth and adults. Come early, find a class, meet friends."],["Divine Worship",v.divine,"Singing, prayer, Scripture reading, childrens story and sermon. About 90 minutes."],["Prayer Meeting",v.prayerMeeting,"Midweek prayer, testimony and Bible encouragement for the whole family."]];
return <main className="bg-white text-[#052e16]">
<section className="relative overflow-hidden"><img src={v.heroImage} alt="" className="absolute inset-0 h-full w-full object-cover"/>
<div className="absolute inset-0 bg-gradient-to-r from-[#052e16]/95 to-[#064e2b]/40"/>
<div className="relative mx-auto max-w-[1500px] px-6 py-28 text-white"><p className="font-extrabold tracking-[.35em] text-emerald-300">FIRST TIME HERE</p>
<h1 className="mt-4 text-6xl font-normal sm:text-7xl">{v.title}</h1><p className="mt-5 max-w-2xl text-xl leading-relaxed text-emerald-100">{v.intro}</p></div></section>
<section className="mx-auto grid max-w-[1500px] gap-6 px-6 py-16 md:grid-cols-3">{cards.map(x=>
<article key={x[0]} className="rounded-3xl bg-[#f0fdf4] p-8"><h2 className="text-3xl font-black text-[#064e2b]">{x[0]}</h2><p className="mt-2 text-xl font-black text-[#16a34a]">{x[1]}</p><p className="mt-3 leading-relaxed text-slate-600">{x[2]}</p></article>)}</section>
<section className="mx-auto grid max-w-[1500px] gap-10 px-6 pb-16 lg:grid-cols-2">
<div><p className="font-extrabold tracking-widest text-[#16a34a]">WHAT TO EXPECT</p><h2 className="mt-3 text-5xl font-normal text-[#064e2b]">No Pressure. Just Welcome.</h2>
<div className="mt-8 grid gap-4">{(v.expectations?String(v.expectations).split("\n").map((l:string)=>l.split("|").map((x:string)=>x.trim())).filter((x:any)=>x[0]):[["Arrive and park","Ushers greet you and help you find a seat."],["Children are loved","Childrens Sabbath School, childrens story, Pathfinders and Adventurers."],["Dress comfortably","Sabbath best or smart casual. Come respectful and comfortable."],["Bible based worship","Hymns, prayer and preaching centred on Jesus."],["After service","Meet elders, ask questions, request prayer or Bible study."]]).map((x:any,i:number)=>
<div key={x[0]} className="flex gap-4 rounded-3xl border border-emerald-100 p-6"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#15803d] font-black text-white">{i+1}</span><div><b className="text-xl text-[#064e2b]">{x[0]}</b><p className="mt-1 text-slate-600">{x[1]}</p></div></div>)}</div></div>
<div className="overflow-hidden rounded-3xl border border-emerald-100">
<iframe title="Map" src={"https://www.google.com/maps?q="+encodeURIComponent(v.mapQuery)+"&output=embed"} className="h-[420px] w-full" loading="lazy"/>
<div className="p-8"><h3 className="text-3xl font-black text-[#064e2b]">Find Us</h3><p className="mt-3 text-slate-600">{v.address}</p>
<div className="mt-6 flex flex-wrap gap-3"><a target="_blank" href={"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(v.mapQuery)} className="rounded-full bg-[#15803d] px-7 py-3.5 font-black text-white">Get Directions</a>
<a href="/leadership" className="rounded-full bg-emerald-50 px-7 py-3.5 font-black text-[#14532d]">Meet Leadership</a>
<a href="/prayer" className="rounded-full bg-emerald-50 px-7 py-3.5 font-black text-[#14532d]">Request Prayer</a></div></div></div></section></main>}
