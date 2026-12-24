"use client";
import {useEffect,useState} from "react";
const L=(name:string,role:string,desc:string,image:string,level:string)=>({name,role,desc,image,level});
const def={title:"Church Leadership",intro:"Christ is Head of the church. Pastor, elders, officers and department leaders serve together in order, accountability and mission.",heroImage:"/preaching.jpg",leaders:[
L("","Church Pastor","Spiritual oversight, preaching, pastoral care, baptism, mission direction.","/sermon-pastor.jpg","pastor"),
L("","Head Elder","Supports pastor, worship leadership, member shepherding.","/preaching.jpg","top"),
L("","Church Elders","Prayer, visitation, Sabbath worship, spiritual nurture.","/praying.jpg","top"),
L("","Church Board","Planning, decisions, finance oversight, mission coordination.","/church.jpg","top"),
L("","Church Clerk","Membership, records, announcements, board minutes.","/bible-study.jpg","officer"),
L("","Treasurer","Tithe, offerings, budget, financial reporting.","/hero.jpg","officer"),
L("","Head Deacon","Church property, ushering, welfare, ordinances support.","/event-pathfinder.jpg","officer"),
L("","Head Deaconess","Communion preparation, hospitality, member care.","/choir.jpg","officer"),
L("","Sabbath School Superintendent","Classes, lesson study, mission offering.","/bible-study.jpg","department"),
L("","Personal Ministries","Evangelism, Bible studies, outreach.","/impact-zim.jpg","department"),
L("","Youth Leader","Pathfinders, Master Guides, Adventurers.","/event-pathfinder.jpg","department"),
L("","Childrens Ministries","Children Sabbath School and VBS.","/sermon-youth.jpg","department"),
L("","Womens Ministries","Women prayer, family, health, mission.","/choir.jpg","department"),
L("","Mens Ministries","Men fellowship, leadership, service.","/preaching.jpg","department"),
L("","Family Ministries","Marriage, parenting, family worship.","/praying.jpg","department"),
L("","Health Ministries","Health talks, screening, wholistic living.","/church.jpg","department"),
L("","Music Ministry","Choir, praise team, special music.","/sermon-choir.jpg","department"),
L("","Communication","Announcements, media, website, social pages.","/sermon-worship.jpg","department"),
L("","Community Services","Welfare, Dorcas, disaster response.","/hero.jpg","department"),
L("","Stewardship","Tithe education, giving, faithfulness.","/praying.jpg","department")]};
function Card({x,main=false}:any){return <article className={"mx-auto w-full max-w-sm overflow-hidden rounded-3xl text-center shadow-sm ring-1 "+(main?"bg-[#14532d] text-white ring-emerald-900":"bg-white ring-emerald-100")}>
<img src={x.image||"/church.jpg"} alt={x.role} className="h-44 w-full object-cover"/><div className="p-6">
<p className={"text-xs font-black tracking-[.25em] "+(main?"text-emerald-300":"text-[#16a34a]")}>{x.role.toUpperCase()}</p>
<h3 className="mt-2 text-2xl font-black">{x.name||x.role}</h3><p className={"mt-2 leading-relaxed "+(main?"text-emerald-100":"text-slate-600")}>{x.desc}</p></div></article>}
const Line=()=><div className="mx-auto h-12 w-1 bg-emerald-300"/>;
export default function Leadership(){const [v,setV]=useState<any>(def);
useEffect(()=>{fetch("/api/public").then(r=>r.json()).then(j=>{const c=j.content?.find((x:any)=>x.key==="leadership")?.value;if(c)setV({...def,...c,leaders:c.leaders?.length?c.leaders:def.leaders})}).catch(()=>{})},[]);
const by=(l:string)=>v.leaders.filter((x:any)=>x.level===l);
return <main className="bg-[#f0fdf4] text-[#052e16]">
<section className="relative overflow-hidden"><img src={v.heroImage} alt="" className="absolute inset-0 h-full w-full object-cover"/>
<div className="absolute inset-0 bg-gradient-to-r from-[#052e16]/95 to-[#064e2b]/40"/>
<div className="relative mx-auto max-w-[1500px] px-6 py-28 text-white"><p className="font-extrabold tracking-[.35em] text-emerald-300">SERVANT LEADERSHIP</p>
<h1 className="mt-4 text-6xl font-normal sm:text-7xl">{v.title}</h1><p className="mt-5 max-w-2xl text-xl leading-relaxed text-emerald-100">{v.intro}</p></div></section>
<section className="mx-auto max-w-[1400px] px-6 py-16"><h2 className="text-center text-5xl font-normal text-[#064e2b]">Leadership Hierarchy</h2>
<div className="mt-14 grid gap-6">{by("pastor").map((x:any,i:number)=><Card key={i} x={x} main/>)}</div><Line/>
<div className="grid gap-6 md:grid-cols-3">{by("top").map((x:any,i:number)=><Card key={i} x={x}/>)}</div><Line/>
<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{by("officer").map((x:any,i:number)=><Card key={i} x={x}/>)}</div><Line/>
<h3 className="text-center text-4xl font-normal text-[#064e2b]">Department Leaders</h3>
<div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{by("department").map((x:any,i:number)=><Card key={i} x={x}/>)}</div>
<div className="mx-auto mt-16 max-w-3xl rounded-3xl bg-[#14532d] p-9 text-center text-white"><h3 className="text-4xl font-black">Need Pastoral Help?</h3>
<p className="mt-3 text-emerald-100">Request prayer, Bible study, visitation or speak to an elder.</p>
<div className="mt-6 flex flex-wrap justify-center gap-3"><a href="/prayer" className="rounded-full bg-white px-7 py-3.5 font-black text-[#14532d]">Request Prayer</a>
<a href="/contact" className="rounded-full bg-[#22c55e] px-7 py-3.5 font-black text-[#052e16]">Contact Leadership</a>
<a href="/visit" className="rounded-full border-2 border-white px-7 py-3.5 font-black">Plan Your Visit</a></div></div>
</section></main>}
