import {Txt} from "../cms-intro";import {init,sql} from "@/lib/cms";export const dynamic="force-dynamic";
import CmsItems from "../cms-items";
const events:any[]=[
["Impact Zimbabwe 2027","Evangelism","/impact-zim.jpg","2027 - Zimbabwe wide","The Southern Africa-Indian Ocean Division flagship campaign comes to Zimbabwe. Over 35,000 attended the launch, with more than 12,000 preaching sites planned nationwide and Southerton of them in Southerton territory. Every church, school and ministry joins with a mission component."],
["Annual Camp Meeting","Camp Meeting","/event-camp.jpg","August - Districts across Southerton","A week under tents of preaching, Sabbath School, youth and childrens programmes, health talks, music and baptisms. Families camp together for spiritual renewal, the highlight of the Adventist year in Zimbabwe."],
["Pathfinder Camporee","Youth","/event-pathfinder.jpg","April - Glen City, Harare","Over 2,300 Pathfinders gathered for the Southerton district Camporee, with drills, honours, skills, technology exhibits and 51 baptisms. Young people learn leadership, nature and service."],
["Southerton Youth Congress","Youth","/event-youth.jpg","Easter Weekend - Glen City Campsite","Youth from across Southerton gather for preaching, workshops, sports, music and mission training, equipping a generation to stand for Christ in schools, campuses and workplaces."],
["Womens Congress","Women","/event-women.jpg","Annual - Conference venues","Thousands of women in purple and white gather for prayer, Bible study, health, family life and mission, returning home to serve churches and communities."],
["Mens Convention","Men","/sermon-congregation.jpg","Annual","Building men of faith and integrity: fatherhood, marriage, business, health and spiritual leadership in home and church."],
["Couples and Family Big Sabbath","Family","/sermon-study.jpg","Annual","Marriage enrichment, parenting seminars and family worship training, because strong families build strong churches."],
["Teachers Convention","Education","/sermon-worship.jpg","April","Hundreds of Adventist educators gather for spiritual renewal and professional development under themes like Inspiring Minds, Shaping Futures."],
["ASI Tri-Union Convention","Professionals","/sermon-choir.jpg","November - Mutare","Adventist businesspeople, professionals and entrepreneurs from East, West and Central Zimbabwe Unions bridge faith, enterprise and mission, with a special youth business track."],
["Public Campus Ministries Seminar","Students","/sermon-youth.jpg","Annual - Universities","Adventist students at public universities trained as peer educators and campus missionaries, integrating their studies with service and outreach."],
["Health Expo and Community Service","Health","/hero.jpg","Throughout the year","Free health screening, cooking demonstrations, lifestyle education and community clean-ups, opening doors to share Christs love practically."],
["Evangelistic Campaigns and Baptisms","Evangelism","/sermon-baptism.jpg","Throughout the year","Two to three week public preaching series in halls, tents and open grounds, ending with baptisms by immersion as new believers join the church family."]];
export default async function Events(){let v:any={};try{await init();const rows=await sql()`SELECT value FROM content WHERE key=\'page_events\'`;v=rows[0]?.value||{}}catch{}const P=(f:string,d:any)=>v[f]?String(v[f]).split("\n").map((l:string)=>l.split("|").map((x:string)=>x.trim())).filter((x:any)=>x[0]):d;return <main className="relative text-[#064e2b]"><CmsItems kind="events"/>
<div className="fixed inset-0 -z-10 overflow-hidden"><img src="/event-camp.jpg" alt="" className="h-full w-full scale-110 object-cover blur-[3px] motion-img"/><div className="absolute inset-0 bg-white/84"/><img src="/logo.webp" alt="" className="absolute left-1/2 top-1/2 w-[min(80vw,640px)] -translate-x-1/2 -translate-y-1/2 opacity-[0.07] blur-[1px]"/></div>
<section className="relative overflow-hidden"><img src="/onevoice27-zim.jpg" alt="OneVoice27 launch in Zimbabwe" className="absolute inset-0 h-full w-full object-cover motion-img"/><div className="absolute inset-0 bg-gradient-to-r from-[#052e16]/95 via-[#064e2b]/80 to-transparent"/>
<div className="relative mx-auto max-w-[1300px] px-6 py-28 text-white"><p className="font-extrabold tracking-[.3em] text-emerald-300"><Txt k="page_events" f="kicker" d="FEATURED EVENT"/></p>
<img src="/onevoice27-logo.png" alt="OneVoice27 Mission for All" className="mt-6 w-[min(90vw,560px)] rounded-2xl bg-white/95 p-4"/>
<h1 className="mt-6 max-w-3xl text-6xl font-normal leading-tight"><Txt k="page_events" f="title" d="All Things New: Hope Starts Here"/></h1>
<p className="mt-6 max-w-2xl text-xl leading-relaxed text-emerald-100">In September 2027, 2,000 years after Jesus baptism, Seventh-day Adventists in every nation will proclaim the Messiah together, through every medium, with one voice.</p></div></section>

<section className="mx-auto max-w-[1300px] px-6 py-20"><div className="grid items-center gap-10 lg:grid-cols-2">
<div className="rounded-3xl bg-white/92 p-9 shadow-sm backdrop-blur"><p className="font-extrabold tracking-widest text-[#16a34a]">ONEVOICE27: MISSION FOR ALL</p>
<h2 className="mt-3 text-5xl font-normal">The Largest Evangelistic Initiative of Our Generation</h2>
<p className="mt-5 text-lg leading-loose text-slate-600">Voted at the General Conference Annual Council in October 2025 and launched worldwide on 5 September 2026, OneVoice27 unites media ministries, local churches and every member around one message, so interest raised online leads to Bible study and a church family. In Zimbabwe it connects with Impact Zimbabwe 2027 and thousands of preaching sites, including Southerton in Southerton.</p>
<p className="mt-4 text-lg leading-loose text-slate-600">Preparation includes studying Daniel and Revelation, reading The Desire of Ages, sharing the 2027 Missionary Book, digital missionary training for youth, and small groups in every community.</p></div>
<img src="/impact-zim.jpg" alt="Impact Zimbabwe 2027" className="h-[480px] w-full rounded-t-[10rem] rounded-b-3xl object-cover shadow-xl motion-img"/></div>

<div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{P("timeline",[["5 Sept 2026","Global Launch","Churches announce OneVoice27 on every media platform."],["23 July - 31 Aug 2027","40 Days of Prayer","The world church unites in prayer and consecration."],["September 2027","Global Outreach","Every nation, tribe, tongue and people hears the gospel."],["25 Sept 2027","Global Harvest","A united harvest Sabbath of baptisms worldwide."]]).map((t:any)=><article key={t[1]} className="rounded-3xl bg-[#15803d] p-7 text-white shadow-sm"><p className="font-extrabold text-emerald-300">{t[0]}</p><h3 className="mt-2 text-2xl">{t[1]}</h3><p className="mt-3 leading-relaxed text-emerald-100">{t[2]}</p></article>)}</div>
<div className="mt-8 flex flex-wrap gap-4"><a href="https://onevoice27.org" target="_blank" className="rounded-full bg-[#15803d] px-8 py-4 font-black text-white">Visit OneVoice27.org</a><a href="/contact" className="rounded-full border-2 border-[#15803d] px-8 py-4 font-black text-[#15803d]">Join Southerton Mission Team</a><a href="/prayer" className="rounded-full border-2 border-[#15803d] px-8 py-4 font-black text-[#15803d]">Join 40 Days of Prayer</a></div>
</section>

<section className="bg-[#f0fdf4]/85 py-16 backdrop-blur-sm"><div className="mx-auto max-w-[1300px] px-6">
<p className="font-extrabold tracking-widest text-[#16a34a]">Southerton CALENDAR</p><h2 className="mt-2 text-5xl font-normal">Events Throughout the Year</h2>
<p className="mt-3 text-lg text-slate-600">Typical Southerton and conference events. Final dates and venues are confirmed by Southerton and your local conference.</p>
<div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{events.map((e:any)=><article key={e[0]} className="overflow-hidden rounded-3xl bg-white/92 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
<img src={e[2]} alt={e[0]} className="h-52 w-full rounded-t-[4rem] object-cover motion-img"/><div className="p-7">
<p className="font-extrabold tracking-widest text-[#16a34a]">{e[1].toUpperCase()}</p><h3 className="mt-2 text-2xl text-[#15803d]">{e[0]}</h3>
<p className="mt-2 font-bold text-slate-500">{e[3]}</p><p className="mt-3 leading-relaxed text-slate-600">{e[4]}</p></div></article>)}</div></div></section>

<section className="mx-auto max-w-[1300px] px-6 py-20"><div className="rounded-3xl bg-[#15803d] p-10 text-center text-white">
<h2 className="text-4xl">Are You In?</h2><p className="mx-auto mt-4 max-w-2xl text-lg text-emerald-100">Heaven is in. God is in. Join Southerton in prayer, Bible study and mission as we prepare for OneVoice27 and Impact Zimbabwe 2027.</p>
<div className="mt-8 flex flex-wrap justify-center gap-4"><a href="/contact" className="rounded-full bg-white px-8 py-4 font-black text-[#15803d]">Register Your Interest</a><a href="/departments" className="rounded-full border-2 border-white px-8 py-4 font-black">Find Your Ministry</a></div></div></section>
</main>}
