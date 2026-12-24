"use client";import {usePathname} from "next/navigation";
const links=[["Home","/"],["About Us","/churches"],["Plan Your Visit","/visit"],["Our Beliefs","/beliefs"],["Ministries","/departments"],["Leadership","/leadership"],["Sermons","/resources"],["Events","/events"],["News","/blog"],["Giving","/giving"],["Contact","/contact"]];
export default function Nav(){const path=usePathname();
return <nav className="flex flex-wrap items-center gap-1 text-[14px] font-bold">
{links.map(l=>{const active=l[1]==="/"?path==="/":path.startsWith(l[1]);
return <a key={l[0]} href={l[1]} className={`relative rounded-full px-3 py-2.5 transition-all duration-300 ${active?"bg-[#15803d] text-white shadow-md shadow-emerald-900/20":"text-[#064e2b] hover:bg-emerald-50 hover:text-[#16a34a]"}`}>{l[0]}
<span className={`absolute inset-x-4 -bottom-0.5 h-0.5 origin-left rounded bg-[#22c55e] transition-transform duration-300 ${active?"scale-x-100":"scale-x-0"}`}/></a>})}
<a href="/login" className="ml-1 rounded-full border border-emerald-200 px-3 py-2.5 text-[#15803d] transition hover:border-[#16a34a] hover:bg-emerald-50">Admin Login</a>

</nav>}
