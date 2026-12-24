export const metadata={title:"Church Leadership Hierarchy | Southerton SDA Church",description:"Pastor, elders, officers and department leaders serving Southerton SDA Church."};
function Card({role,desc,img,main=false}:any){return <article className={"mx-auto w-full max-w-sm overflow-hidden rounded-3xl text-center shadow-sm ring-1 "+(main?"bg-[#14532d] text-white ring-emerald-900":"bg-white ring-emerald-100")}>
<img src={img} alt={role} className="h-44 w-full object-cover"/>
<div className="p-6"><p className={"text-xs font-black tracking-[.25em] "+(main?"text-emerald-300":"text-[#16a34a]")}>SOUTHERTON SDA</p>
<h3 className="mt-2 text-2xl font-black">{role}</h3><p className={"mt-2 leading-relaxed "+(main?"text-emerald-100":"text-slate-600")}>{desc}</p></div></article>}
function Line(){return <div className="mx-auto h-12 w-1 bg-emerald-300"/>}
export default function Leadership(){return <main className="bg-[#f0fdf4] text-[#052e16]">
<section className="relative overflow-hidden"><img src="/preaching.jpg" alt="Church leadership preaching" className="absolute inset-0 h-full w-full object-cover"/>
<div className="absolute inset-0 bg-gradient-to-r from-[#052e16]/95 to-[#064e2b]/40"/>
<div className="relative mx-auto max-w-[1500px] px-6 py-28 text-white"><p className="font-extrabold tracking-[.35em] text-emerald-300">SERVANT LEADERSHIP</p>
<h1 className="mt-4 text-6xl font-normal sm:text-7xl">Church Leadership</h1>
<p className="mt-5 max-w-2xl text-xl leading-relaxed text-emerald-100">Christ is Head of the church. Pastor, elders, officers and department leaders serve together in order, accountability and mission.</p></div></section>

<section className="mx-auto max-w-[1400px] px-6 py-16">
<h2 className="text-center text-5xl font-normal text-[#064e2b]">Leadership Hierarchy</h2>
<p className="mx-auto mt-4 max-w-2xl text-center text-slate-600">Names and photos updated by church admin once leadership confirmed.</p>

<div className="mt-14"><Card main role="Church Pastor" desc="Spiritual oversight, preaching, pastoral care, baptism, mission direction." img="/sermon-pastor.jpg"/></div>
<Line/>
<div className="grid gap-6 md:grid-cols-3">
<Card role="Head Elder" desc="Supports pastor, worship leadership, member shepherding." img="/preaching.jpg"/>
<Card role="Church Elders" desc="Prayer, visitation, Sabbath worship, spiritual nurture." img="/praying.jpg"/>
<Card role="Church Board" desc="Planning, decisions, finance oversight, mission coordination." img="/church.jpg"/>
</div>
<Line/>
<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
<Card role="Church Clerk" desc="Membership, records, announcements, board minutes." img="/bible-study.jpg"/>
<Card role="Treasurer" desc="Tithe, offerings, budget, financial reporting." img="/hero.jpg"/>
<Card role="Head Deacon" desc="Church property, ushering, welfare, ordinances support." img="/event-pathfinder.jpg"/>
<Card role="Head Deaconess" desc="Communion preparation, hospitality, member care." img="/choir.jpg"/>
</div>
<Line/>
<h3 className="text-center text-4xl font-normal text-[#064e2b]">Department Leaders</h3>
<div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
{[
["Sabbath School Superintendent","Classes, lesson study, mission offering.","/bible-study.jpg"],
["Personal Ministries","Evangelism, Bible studies, outreach.","/impact-zim.jpg"],
["Youth Leader","Pathfinders, Master Guides, Adventurers.","/event-pathfinder.jpg"],
["Childrens Ministries","Children Sabbath School and VBS.","/sermon-youth.jpg"],
["Womens Ministries","Women prayer, family, health, mission.","/choir.jpg"],
["Mens Ministries","Men fellowship, leadership, service.","/preaching.jpg"],
["Family Ministries","Marriage, parenting, family worship.","/praying.jpg"],
["Health Ministries","Health talks, screening, wholistic living.","/church.jpg"],
["Music Ministry","Choir, praise team, special music.","/sermon-choir.jpg"],
["Communication","Announcements, media, website, social pages.","/sermon-worship.jpg"],
["Community Services","Welfare, Dorcas, disaster response.","/hero.jpg"],
["Stewardship","Tithe education, giving, faithfulness.","/praying.jpg"]
].map(x=><Card key={x[0]} role={x[0]} desc={x[1]} img={x[2]}/>)}
</div>

<div className="mx-auto mt-16 max-w-3xl rounded-3xl bg-[#14532d] p-9 text-center text-white">
<h3 className="text-4xl font-black">Need Pastoral Help?</h3>
<p className="mt-3 text-emerald-100">Request prayer, Bible study, visitation or speak to an elder.</p>
<div className="mt-6 flex flex-wrap justify-center gap-3">
<a href="/prayer" className="rounded-full bg-white px-7 py-3.5 font-black text-[#14532d]">Request Prayer</a>
<a href="/contact" className="rounded-full bg-[#22c55e] px-7 py-3.5 font-black text-[#052e16]">Contact Leadership</a>
<a href="/visit" className="rounded-full border-2 border-white px-7 py-3.5 font-black">Plan Your Visit</a>
</div></div>
</section></main>}
