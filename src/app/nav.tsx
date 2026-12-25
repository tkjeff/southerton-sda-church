"use client";import {usePathname} from "next/navigation";import {useState} from "react";import {useSettings} from "./site-settings";
const DEF=[["About Us","/churches"],["Plan Your Visit","/visit"],["Our Beliefs","/beliefs"],["Ministries","/departments"],["Leadership","/leadership"],["Sermons","/resources"],["Events","/events"],["News","/blog"],["Giving","/giving"],["Prayer","/prayer"],["Contact","/contact"]];
export default function Nav(){const s=useSettings();const path=usePathname();const [open,setOpen]=useState(false);
const links=s.menuLinks?String(s.menuLinks).split("\n").map((l:string)=>l.split("|").map(x=>x.trim())).filter((l:any)=>l[0]&&l[1]):DEF;
const size=Number(s.navSize||15),style=s.navStyle||"pill";
const btn=(active:boolean)=>"px-6 py-3 font-black tracking-wide transition "+(style==="text"?(active?"underline underline-offset-8":""):style==="outline"?"rounded-full border-2":"rounded-full "+(active?"shadow-md":"hover:bg-emerald-50"));
const btnStyle=(active:boolean):any=>({fontSize:size,color:active?(s.navActiveText||"#ffffff"):(s.navTextColor||"#064e2b"),background:active&&style!=="text"?(s.navActiveBg||"#15803d"):"transparent",borderColor:s.navActiveBg||"#15803d"});
return <nav className="relative flex items-center gap-2" style={{fontSize:size}}>
<a href="/" style={btnStyle(path==="/")} className={btn(path==="/")}>{s.homeLabel||"HOME"}</a>
<button onClick={()=>setOpen(!open)} className={btn(open||links.some((l:any)=>path.startsWith(l[1])))+" cursor-pointer"} style={btnStyle(open||links.some((l:any)=>path.startsWith(l[1])))}>{open?"CLOSE":(s.menuLabel||"MENU")}</button>
<a href="/login" style={{background:s.loginBg||"#ffffff",color:s.loginText||"#15803d",borderColor:s.loginText||"#15803d"}} className={style==="text"?"px-6 py-3 font-black tracking-wide text-[#15803d]":"rounded-full border-2 border-[#15803d] px-6 py-2.5 font-black tracking-wide text-[#15803d] transition hover:bg-[#15803d] hover:text-white"}>{s.loginLabel||"LOGIN"}</a>
{open&&<div className="absolute right-0 top-[calc(100%+14px)] z-[90] w-[min(92vw,560px)] overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-emerald-100">
<div style={{background:s.menuPanelBg||"#14532d"}} className="px-7 py-5 text-white"><b className="text-xl">{s.menuTitle||"Southerton SDA Church"}</b><p className="text-sm text-emerald-200">{s.menuSubtitle||"Growing in Faith. Living in Hope. Sharing Gods Love."}</p></div>
<div className="grid gap-1 p-4 sm:grid-cols-2">{links.map((l:any)=>
<a key={l[0]+l[1]} href={l[1]} onClick={()=>setOpen(false)} className={"rounded-2xl px-5 py-3.5 font-extrabold transition "+(path.startsWith(l[1])?"bg-[#15803d] text-white":"text-[#064e2b] hover:bg-emerald-50")}>{l[0]}</a>)}
</div>
<div className="grid grid-cols-2 gap-3 bg-[#f0fdf4] p-4">
<a href="/visit" className="rounded-full bg-white px-5 py-3 text-center font-black text-[#14532d]">Plan Visit</a>
<a href="/prayer" className="rounded-full bg-[#22c55e] px-5 py-3 text-center font-black text-[#052e16]">Request Prayer</a></div>
</div>}
</nav>}
