import ContactForm from "../contact-form";
export default function Page(){return <main className="mx-auto max-w-[1300px] px-6 py-20"><ContactForm/>
<p className="font-extrabold tracking-[.3em] text-[#15803d]">CONTACT US</p>
<h1 className="mt-4 text-6xl font-normal">Visit Southerton SDA Church</h1>
<p className="mt-6 max-w-3xl text-xl leading-relaxed text-slate-600">You are welcome this Sabbath. Come for Bible study, worship, prayer and fellowship. No membership needed to visit.</p>
<div className="mt-12 grid gap-6 md:grid-cols-3">
{[["Sabbath Worship","Saturdays","Sabbath School 9:00 AM, Divine Worship 11:00 AM, afternoon youth and family programmes."],["Prayer Meeting","Wednesdays 6:00 PM","Midweek prayer, Bible study and encouragement for the whole family."],["Find Us","Southerton, Harare","Southerton SDA Church, Southerton, Harare, Zimbabwe. Ask Adventist Assistant for directions help."]].map(c=><div key={c[0]} className="rounded-[2rem] bg-white p-8 shadow-lg"><p className="font-extrabold tracking-widest text-[#15803d]">{c[1]}</p><h2 className="mt-3 text-3xl">{c[0]}</h2><p className="mt-4 leading-relaxed text-slate-600">{c[2]}</p></div>)}
</div>
<div className="mt-10 grid gap-6 md:grid-cols-2">
<img src="/praying.jpg" alt="Church family praying" className="h-80 w-full rounded-t-[7rem] rounded-b-[2rem] object-cover motion-img"/>
<div className="rounded-[2rem] bg-[#052e16] p-9 text-white"><h2 className="text-4xl text-white">Need Prayer or Bible Study?</h2>
<p className="mt-5 text-lg leading-relaxed text-emerald-100">Send a private prayer request, ask for Bible studies, baptism preparation, Pathfinders, or a pastor visit. Our team will respond with care.</p>
<div className="mt-8 flex flex-wrap gap-4"><a href="/prayer" className="rounded-full bg-white px-8 py-4 font-black text-[#14532d]">Prayer Request</a><a href="/beliefs" className="rounded-full border-2 border-white px-8 py-4 font-black text-white">Our Beliefs</a><a href="/events" className="rounded-full bg-emerald-600 px-8 py-4 font-black text-white">Events</a></div></div>
</div></main>}
