"use client";
import CmsPage from "../cms-page";import ContactForm from "../contact-form";
export default function Page(){return <CmsPage k="page_giving" def={{kicker:"STEWARDSHIP",title:"Tithe & Offerings",intro:"Bring ye all the tithes into the storehouse. Giving is worship, gratitude and partnership in mission.",heroImage:"/praying.jpg",body:"Tithe supports pastors, evangelism and church mission. Local offering keeps church running. Mission projects support OneVoice27, Pathfinders, welfare and outreach.\n\nNever send money to unverified numbers. Confirm details with church treasurer.",ecocash:"Details confirmed by treasurer",bank:"Details confirmed by treasurer",projects:"OneVoice27, Pathfinders, welfare, building and mission projects"}}>
{(v:any)=><><section className="mx-auto grid max-w-[1200px] gap-6 px-6 pb-6 md:grid-cols-3">
{[[v.ecocashLabel||"EcoCash",v.ecocash],[v.bankLabel||"Bank Transfer",v.bank],[v.projectsLabel||"Mission Projects",v.projects]].map(x=>
<article key={x[0]} className="rounded-3xl bg-[#f0fdf4] p-8"><h2 className="text-3xl font-black text-[#064e2b]">{x[0]}</h2><p className="mt-3 leading-relaxed text-slate-600">{x[1]}</p></article>)}
</section><ContactForm/></>}</CmsPage>}
