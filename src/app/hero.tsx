"use client";import {useEffect,useState} from "react";
const slides=[
{img:"/hero1.jpg",tag:"PRAYER",line:"Holding hands in prayer, trusting God together."},
{img:"/hero2.jpg",tag:"FAITH",line:"A house of prayer for all people."},
{img:"/hero3.jpg",tag:"THE WORD",line:"Thy word is a lamp unto my feet."},
{img:"/hero4.jpg",tag:"MASTER GUIDES",line:"Pathfinders and Master Guides, trained for service."}];
export default function Hero(){const [i,setI]=useState(0);const [cms,setCms]=useState<any>({});useEffect(()=>{fetch("/api/public").then(r=>r.json()).then(j=>setCms(j.content?.find((c:any)=>c.key==="home")?.value||{})).catch(()=>{})},[]);const bad=(v:any)=>!v||/zimbabwe east|zeuc|seventh-day adventist church/i.test(String(v));const safeTitle=bad(cms.heroTitle)?null:cms.heroTitle;const safeSub=bad(cms.heroSubtitle)?null:cms.heroSubtitle;const parsed=cms.heroSlides?String(cms.heroSlides).split("\n").map((l:string)=>{const a=l.split("|").map(x=>x.trim());return{tag:a[0],line:a[1],img:a[2]}}).filter((x:any)=>x.tag&&x.img):slides;const activeSlides=cms.heroImage?[{...parsed[0],img:cms.heroImage},...parsed.slice(1)]:parsed;
useEffect(()=>{const t=setInterval(()=>setI(v=>(v+1)%activeSlides.length),5200);return ()=>clearInterval(t)},[]);
return <section className="relative overflow-hidden" style={{borderRadius:"0 0 56px 56px",margin:0}}>
{cms.heroVideo?<video src={cms.heroVideo} autoPlay muted loop playsInline className="absolute inset-0 h-full w-full object-cover"/>:activeSlides.map((s,k)=><img data-edit={k===0?"heroImage":undefined} key={s.img} src={s.img} alt={s.tag} className="absolute inset-0 h-full w-full object-cover transition-opacity duration-[1600ms]" style={{opacity:k===i?1:0,animation:k===i?"kenburns 7s ease-in-out both":"none"}}/>)}
<div className="absolute inset-0 bg-gradient-to-r from-[#052e16]/97 via-[#064e2b]/88 to-[#064e2b]/15"/>
<div className="absolute inset-0 bg-gradient-to-t from-[#052e16]/85 via-transparent to-transparent"/>
<div className="relative mx-auto max-w-[1500px] px-6 py-28 lg:py-36"><div className="max-w-3xl">
<p className="font-extrabold tracking-[.35em] text-emerald-300">{cms.heroKicker||"WELCOME TO SOUTHERTON"}</p>
<h1 data-edit="heroTitle" className="mt-4 text-6xl font-normal leading-[1.03] text-white sm:text-7xl lg:text-8xl">{safeTitle||<>Southerton<br/>SDA Church</>}</h1>
<p data-edit="heroSubtitle" className="serif mt-6 text-3xl italic leading-snug text-emerald-100">{safeSub||<>Growing in Faith. Living in Hope.<br/>Sharing Gods Love.</>}</p>
<p key={i} className="mt-6 inline-block rounded-full bg-white/15 px-5 py-2.5 font-extrabold text-white backdrop-blur">{activeSlides[i].tag} | {activeSlides[i].line}</p>
<div className="mt-9 flex flex-wrap gap-4">
<a href={cms.heroBtn1Link||"/churches"} className="rounded-full bg-white px-9 py-4 font-black text-[#14532d] shadow-xl hover:-translate-y-0.5">{cms.heroBtn1Label||"Join Us This Sabbath"}</a>
<a href={cms.heroBtn2Link||"/resources"} className="rounded-full border-2 border-white bg-[#14532d] px-9 py-4 font-black text-white backdrop-blur hover:-translate-y-0.5">{cms.heroBtn2Label||"Watch Sermons"}</a>
<a href={cms.heroBtn3Link||"/events"} className="rounded-full bg-emerald-600 px-9 py-4 font-black text-white shadow-xl hover:-translate-y-0.5">{cms.heroBtn3Label||"OneVoice27"}</a></div>
<div className="mt-12 flex gap-3">{activeSlides.map((s,k)=><button key={s.tag} aria-label={s.tag} onClick={()=>setI(k)} className="h-2 cursor-pointer rounded-full transition-all duration-500" style={{width:k===i?52:22,background:k===i?"#22c55e":"rgba(255,255,255,.45)"}}/>)}</div>
</div></div></section>}
