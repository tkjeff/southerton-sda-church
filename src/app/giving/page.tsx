import ContactForm from "../contact-form";
export const metadata={title:"Giving Tithe and Offerings | Southerton SDA Church",description:"Return tithe, give offerings and support mission projects at Southerton SDA Church."};
export default function Giving(){return <main className="bg-white text-[#052e16]">
<section className="relative overflow-hidden"><img src="/praying.jpg" alt="Hands in prayer and giving" className="absolute inset-0 h-full w-full object-cover"/>
<div className="absolute inset-0 bg-gradient-to-r from-[#052e16]/95 to-[#064e2b]/40"/>
<div className="relative mx-auto max-w-[1500px] px-6 py-28 text-white"><p className="font-extrabold tracking-[.35em] text-emerald-300">STEWARDSHIP</p>
<h1 className="mt-4 text-6xl font-normal sm:text-7xl">Tithe & Offerings</h1>
<p className="mt-5 max-w-2xl text-xl leading-relaxed text-emerald-100">Bring ye all the tithes into the storehouse. Giving is worship, gratitude and partnership in mission.</p></div></section>
<section className="mx-auto grid max-w-[1500px] gap-6 px-6 py-16 md:grid-cols-3">
{[["Tithe","10 percent returned to God","Supports pastors, evangelism and church mission through conference storehouse system."],
["Local Church Offering","Keep church running","Worship, utilities, maintenance, Sabbath School, youth and community service."],
["Mission Projects","OneVoice27 and outreach","Evangelism, Pathfinders, welfare, building and special mission projects."]].map(x=>
<article key={x[0]} className="rounded-3xl bg-[#f0fdf4] p-8"><h2 className="text-3xl font-black text-[#064e2b]">{x[0]}</h2>
<p className="mt-2 font-black text-[#16a34a]">{x[1]}</p><p className="mt-3 leading-relaxed text-slate-600">{x[2]}</p></article>)}
</section>
<section className="mx-auto max-w-4xl px-6 pb-6 text-center"><h2 className="text-5xl font-normal text-[#064e2b]">How To Give</h2>
<p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">Church admin will publish official EcoCash, bank and reference details here after confirmation by treasurer. For demo, send giving enquiry below and church office responds with verified details. Never send money to unverified numbers.</p>
<div className="mt-8 grid gap-4 sm:grid-cols-3">{["EcoCash","Bank Transfer","At Church"].map(x=><div key={x} className="rounded-3xl border border-emerald-100 p-6 font-black text-[#14532d]">{x}<p className="mt-2 text-sm font-normal text-slate-500">Details confirmed by treasurer</p></div>)}</div></section>
<ContactForm/></main>}
