export const metadata={title:"Plan Your Visit | Southerton SDA Church",description:"Service times, what to expect, children, parking and directions for visiting Southerton SDA Church."};
const leaders=[
["Church Pastor","Spiritual leadership, preaching, pastoral care and mission direction.","/sermon-pastor.jpg"],
["Head Elder","Worship leadership, member care and supporting the pastor in shepherding the flock.","/preaching.jpg"],
["Church Clerk","Membership records, announcements and church administration.","/bible-study.jpg"],
["Treasurer","Faithful stewardship of tithe, offerings and church resources.","/church.jpg"],
["Youth Leader","Pathfinders, Master Guides, Adventurers and youth mission.","/event-pathfinder.jpg"],
["Womens Ministries Leader","Prayer, family life, health and women serving in mission.","/choir.jpg"]];
export default function Visit(){return <main className="bg-white text-[#052e16]">
<section className="relative overflow-hidden"><img src="/hero1.jpg" alt="Prayer at Southerton" className="absolute inset-0 h-full w-full object-cover"/>
<div className="absolute inset-0 bg-gradient-to-r from-[#052e16]/95 to-[#064e2b]/40"/>
<div className="relative mx-auto max-w-[1500px] px-6 py-28 text-white"><p className="font-extrabold tracking-[.35em] text-emerald-300">FIRST TIME HERE</p>
<h1 className="mt-4 text-6xl font-normal sm:text-7xl">Plan Your Visit</h1>
<p className="mt-5 max-w-2xl text-xl leading-relaxed text-emerald-100">You are welcome exactly as you are. Come for Sabbath School, stay for worship, leave as family.</p></div></section>

<section className="mx-auto grid max-w-[1500px] gap-6 px-6 py-16 md:grid-cols-3">
{[["Sabbath School","Saturdays 9:00 AM","Bible study classes for children, youth and adults. Come early, find a class, meet friends."],
["Divine Worship","Saturdays 11:00 AM","Singing, prayer, Scripture reading, childrens story and sermon. About 90 minutes."],
["Prayer Meeting","Wednesdays 6:00 PM","Midweek prayer, testimony and Bible encouragement for the whole family."]].map(x=>
<article key={x[0]} className="rounded-3xl bg-[#f0fdf4] p-8"><h2 className="text-3xl font-black text-[#064e2b]">{x[0]}</h2>
<p className="mt-2 text-xl font-black text-[#16a34a]">{x[1]}</p><p className="mt-3 leading-relaxed text-slate-600">{x[2]}</p></article>)}
</section>

<section className="mx-auto grid max-w-[1500px] gap-10 px-6 pb-16 lg:grid-cols-2">
<div><p className="font-extrabold tracking-widest text-[#16a34a]">WHAT TO EXPECT</p>
<h2 className="mt-3 text-5xl font-normal text-[#064e2b]">No Pressure. Just Welcome.</h2>
<div className="mt-8 grid gap-4">{[
["Arrive and park","Ushers will greet you and help you find a seat. Parking guidance available at entrance."],
["Children are loved","Childrens Sabbath School, childrens story in worship, Pathfinder and Adventurer clubs."],
["Dress comfortably","Many wear Sabbath best, others smart casual. Come respectful and comfortable."],
["Bible based worship","Bring a Bible if you have one. Hymns, prayer and preaching centred on Jesus."],
["After service","Stay, meet elders, ask questions, request prayer or Bible study."]].map((x,i)=>
<div key={x[0]} className="flex gap-4 rounded-3xl border border-emerald-100 p-6"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#15803d] font-black text-white">{i+1}</span>
<div><b className="text-xl text-[#064e2b]">{x[0]}</b><p className="mt-1 leading-relaxed text-slate-600">{x[1]}</p></div></div>)}
</div></div>
<div className="overflow-hidden rounded-3xl border border-emerald-100">
<iframe title="Map to Southerton SDA Church" src="https://www.google.com/maps?q=Southerton%20Harare%20Zimbabwe&output=embed" className="h-[420px] w-full" loading="lazy"/>
<div className="p-8"><h3 className="text-3xl font-black text-[#064e2b]">Find Us in Southerton, Harare</h3>
<p className="mt-3 leading-relaxed text-slate-600">Use directions button, arrive 15 minutes early for Sabbath School. Need help finding us, contact church office.</p>
<div className="mt-6 flex flex-wrap gap-3">
<a target="_blank" href="https://www.google.com/maps/search/?api=1&query=Southerton+Harare+Zimbabwe" className="rounded-full bg-[#15803d] px-7 py-3.5 font-black text-white">Get Directions</a>
<a href="/contact" className="rounded-full bg-emerald-50 px-7 py-3.5 font-black text-[#14532d]">Contact Church</a>
<a href="/prayer" className="rounded-full bg-emerald-50 px-7 py-3.5 font-black text-[#14532d]">Request Prayer</a></div></div></div>
</section>

<section className="bg-[#f0fdf4] px-6 py-16"><div className="mx-auto max-w-[1500px]">
<p className="text-center font-extrabold tracking-widest text-[#16a34a]">CHURCH LEADERSHIP</p>
<h2 className="mt-3 text-center text-5xl font-normal text-[#064e2b]">Servant Leaders</h2>
<p className="mx-auto mt-4 max-w-2xl text-center text-slate-600">Names and photos can be updated by church admin. <a href="/leadership" className="font-black text-[#15803d]">View full leadership hierarchy</a></p>
<div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{leaders.map(x=>
<article key={x[0]} className="overflow-hidden rounded-3xl bg-white shadow-sm"><img src={x[2]} alt={x[0]} className="h-56 w-full object-cover"/>
<div className="p-6"><h3 className="text-2xl font-black text-[#064e2b]">{x[0]}</h3><p className="mt-2 leading-relaxed text-slate-600">{x[1]}</p></div></article>)}
</div></div></section>
</main>}
