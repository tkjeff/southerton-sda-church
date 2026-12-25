"use client";
import {useState} from "react";
import MediaUpload from "./upload";
export default function Extras({d,tab,save}:any){
const DEF:any={visit:{title:"Plan Your Visit",intro:"You are welcome exactly as you are. Come for Sabbath School, stay for worship, leave as family.",heroImage:"/hero1.jpg",sabbathSchool:"Saturdays 9:00 AM",divine:"Saturdays 11:00 AM",prayerMeeting:"Wednesdays 6:00 PM",address:"Southerton, Harare, Zimbabwe",mapQuery:"Southerton Harare Zimbabwe"},leadership:{title:"Church Leadership",heroImage:"/hero1.jpg",intro:"Meet the team serving Southerton SDA Church."},bot:{greeting:"Hello, I am Adventist Assistant. How can I help you today?",serviceTimes:"Sabbath School: 9:00 AM\nDivine Worship: 11:00 AM\nPrayer Meeting: Wed 6:00 PM",address:"Southerton, Harare, Zimbabwe"},settings:{churchName:"Southerton SDA Church",logo:"/logo.webp",primaryColor:"#15803d",darkColor:"#052e16",accentColor:"#22c55e",lightColor:"#f0fdf4",logoSize:"56",headingFont:"Georgia",bodyFont:"Arial",buttonRadius:"999",cardRadius:"24",imageRadius:"28",inputRadius:"12",shadowStrength:"14",homeLabel:"HOME",menuLabel:"MENU",loginLabel:"LOGIN",navStyle:"pill",navTextColor:"#064e2b",navActiveBg:"#15803d",navActiveText:"#ffffff",loginBg:"#ffffff",loginText:"#15803d",menuPanelBg:"#14532d",menuLinkColor:"#064e2b",navSize:"15",menuTitle:"Southerton SDA Church",menuSubtitle:"Growing in Faith. Living in Hope. Sharing Gods Love.",menuLinks:"About Us|/churches\nPlan Your Visit|/visit\nOur Beliefs|/beliefs\nMinistries|/departments\nLeadership|/leadership\nSermons|/resources\nEvents|/events\nNews|/blog\nGiving|/giving\nPrayer|/prayer\nContact|/contact",tagline:"Southerton SDA Church",footerText:"A global church, a local family, sharing the everlasting gospel.",email:"southertonsda@example.com",countdownHour:"11",seoTitle:"Southerton SDA Church | Growing in Faith",seoDescription:"Southerton Seventh-day Adventist Church, Harare. Sabbath worship, Bible study, prayer and community.",address:"Southerton, Harare, Zimbabwe",serviceTimes:"Sabbath School: 9:00 AM\nDivine Worship: 11:00 AM\nPrayer Meeting: Wed 6:00 PM"},page_about:{kicker:"ABOUT US",title:"About Southerton SDA Church",heroImage:"/hero1.jpg"},page_contact:{kicker:"CONTACT",title:"Contact Us",heroImage:"/hero1.jpg"},page_giving:{kicker:"GIVING",title:"Give",heroImage:"/hero1.jpg"},page_beliefs:{kicker:"OUR BELIEFS",title:"What We Believe",heroImage:"/hero1.jpg"},page_prayer:{kicker:"PRAYER",title:"Prayer Requests",heroImage:"/hero1.jpg"},page_privacy:{kicker:"PRIVACY",title:"Privacy Policy",heroImage:"/hero1.jpg"}};const clean=(o:any)=>Object.fromEntries(Object.entries(o||{}).filter(([,v])=>v!==""&&v!=null));const get=(k:string)=>({...DEF[k],...clean(d.content?.find((c:any)=>c.key===k)?.value),...clean(d.content?.find((c:any)=>c.key===k+"_draft")?.value)});
const [q,setQ]=useState("");const [filter,setFilter]=useState("all");
const [media,setMedia]=useState<any>({});const [newUser,setNewUser]=useState<any>({role:"admin"});const [pageKey,setPageKey]=useState("page_about");const [pages,setPages]=useState<any>({page_about:get("page_about"),page_contact:get("page_contact"),page_giving:get("page_giving"),page_privacy:get("page_privacy"),page_beliefs:get("page_beliefs"),page_prayer:get("page_prayer")});const [visitPage,setVisitPage]=useState<any>(get("visit"));const [leadPage,setLeadPage]=useState<any>(get("leadership"));const [bot,setBot]=useState<any>(get("bot"));const [set,setSet]=useState<any>(get("settings"));
const field=(obj:any,setObj:any,k:string,label:string,area=false)=><label className="block"><span className="text-sm font-black text-[#14532d]">{label}</span>{area?<textarea rows={4} value={obj[k]||""} onChange={e=>setObj({...obj,[k]:e.target.value})} className="mt-1 w-full rounded-xl border border-emerald-200 p-3"/>:<input value={obj[k]||""} onChange={e=>setObj({...obj,[k]:e.target.value})} className="mt-1 w-full rounded-xl border border-emerald-200 p-3"/>}</label>;
const draftButtons=(key:string,value:any)=><div className="flex flex-wrap gap-2 pt-2">
<button onClick={()=>save({type:"draft-content",key,value},"Draft saved. Not live yet.")} className="rounded-full bg-slate-800 px-6 py-3 font-black text-white">Save Draft</button>
<button onClick={()=>save({type:"publish-content",key},"Published live.")} className="rounded-full bg-[#15803d] px-6 py-3 font-black text-white">Publish Live</button>
<button onClick={()=>save({type:"discard-draft",key},"Draft discarded.")} className="rounded-full bg-red-100 px-6 py-3 font-black text-red-700">Discard</button></div>;

if(tab==="Prayer Inbox"){const list=(d.prayers||[]).filter((x:any)=>(filter==="all"||(x.status||"new")===filter)&&JSON.stringify(x).toLowerCase().includes(q.toLowerCase()));
return <div className="mt-6 rounded-3xl bg-white p-6 shadow-sm">
<div className="flex flex-wrap gap-2"><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search name, phone, request..." className="min-w-64 flex-1 rounded-xl border border-emerald-200 p-3"/>
{["all","new","prayed","contacted"].map(s=><button key={s} onClick={()=>setFilter(s)} className={"rounded-full px-4 py-2 font-black capitalize "+(filter===s?"bg-[#15803d] text-white":"bg-emerald-50 text-[#14532d]")}>{s}</button>)}</div>
<p className="mt-3 text-sm font-bold text-slate-500">{list.length} private request(s). Never shown public.</p>
<div className="mt-4 grid gap-4 md:grid-cols-2">{list.map((x:any)=><article key={x.id} className="rounded-2xl bg-emerald-50 p-5">
<div className="flex justify-between gap-3"><b className="text-lg text-[#14532d]">{x.name||"Anonymous"}</b><span className="rounded-full bg-white px-3 py-1 text-xs font-black uppercase">{x.status||"new"}</span></div>
<p className="text-sm text-slate-600">{x.phone} {x.church} {x.category}</p><p className="mt-3">{x.request}</p>
<p className="mt-2 text-xs text-slate-500">{x.created_at?new Date(x.created_at).toLocaleString():""}</p>
<div className="mt-4 flex flex-wrap gap-2">
{["prayed","contacted","new"].map(s=><button key={s} onClick={()=>save({type:"prayer-status",id:x.id,status:s},"Marked "+s+".")} className="rounded-full bg-white px-4 py-2 text-sm font-black capitalize text-[#14532d]">{s}</button>)}
{x.phone&&<a target="_blank" href={"https://wa.me/"+String(x.phone).replace(/\D/g,"")} className="rounded-full bg-[#15803d] px-4 py-2 text-sm font-black text-white">WhatsApp</a>}
<button onClick={()=>{if(confirm("Delete prayer request?"))save({type:"delete-prayer",id:x.id},"Deleted.")}} className="rounded-full bg-red-100 px-4 py-2 text-sm font-black text-red-700">Delete</button>
</div></article>)}{!list.length&&<p className="font-bold text-slate-600">No requests here.</p>}</div></div>}

if(tab==="Messages")return <div className="mt-6 rounded-3xl bg-white p-6 shadow-sm"><p className="font-bold text-slate-600">Contact, giving and newsletter enquiries from website.</p><div className="mt-4 grid gap-4 md:grid-cols-2">{(d.messages||[]).map((x:any)=><article key={x.id} className="rounded-2xl bg-emerald-50 p-5"><div className="flex justify-between gap-3"><b className="text-lg text-[#14532d]">{x.name}</b><span className="rounded-full bg-white px-3 py-1 text-xs font-black uppercase">{x.type} {x.status}</span></div><p className="text-sm text-slate-600">{x.phone} {x.email}</p><b className="mt-2 block">{x.subject}</b><p className="mt-1">{x.message}</p><div className="mt-4 flex flex-wrap gap-2">{["read","replied","new"].map(st=><button key={st} onClick={()=>save({type:"message-status",id:x.id,status:st},"Marked "+st+".")} className="rounded-full bg-white px-4 py-2 text-sm font-black capitalize">{st}</button>)}{x.phone&&<a target="_blank" href={"https://wa.me/"+String(x.phone).replace(/\D/g,"")} className="rounded-full bg-[#15803d] px-4 py-2 text-sm font-black text-white">WhatsApp</a>}<button onClick={()=>save({type:"delete-message",id:x.id},"Deleted.")} className="rounded-full bg-red-100 px-4 py-2 text-sm font-black text-red-700">Delete</button></div></article>)}{!(d.messages||[]).length&&<p className="font-bold text-slate-600">No messages yet.</p>}</div></div>;

if(tab==="Visit & Leadership"){const leaders=leadPage.leaders||[];
const upd=(i:number,k:string,val:string)=>{const a=[...leaders];a[i]={...a[i],[k]:val};setLeadPage({...leadPage,leaders:a})};
return <div className="mt-6 grid gap-6">
<section className="grid gap-4 rounded-3xl bg-white p-6 shadow-sm md:grid-cols-2">
<h3 className="text-3xl font-black text-[#14532d] md:col-span-2">Plan Your Visit Page</h3>
{field(visitPage,setVisitPage,"title","Visit Title")}{field(visitPage,setVisitPage,"address","Church Address")}
<div className="md:col-span-2">{field(visitPage,setVisitPage,"intro","Visit Intro",true)}</div>
{field(visitPage,setVisitPage,"sabbathSchool","Sabbath School Time")}{field(visitPage,setVisitPage,"divine","Divine Worship Time")}
{field(visitPage,setVisitPage,"prayerMeeting","Prayer Meeting Time")}{field(visitPage,setVisitPage,"mapQuery","Map Search e.g. Southerton Harare")}
<div className="md:col-span-2"><MediaUpload label="Visit Hero Image" value={visitPage.heroImage||""} onChange={(v:string)=>setVisitPage({...visitPage,heroImage:v})}/></div>
<div className="md:col-span-2">{draftButtons("visit",visitPage)}</div></section>

<section className="grid gap-4 rounded-3xl bg-white p-6 shadow-sm md:grid-cols-2">
<h3 className="text-3xl font-black text-[#14532d] md:col-span-2">Leadership Hierarchy Page</h3>
{field(leadPage,setLeadPage,"title","Leadership Title")}
<div><MediaUpload label="Leadership Hero Image" value={leadPage.heroImage||""} onChange={(v:string)=>setLeadPage({...leadPage,heroImage:v})}/></div>
<div className="md:col-span-2">{field(leadPage,setLeadPage,"intro","Leadership Intro",true)}</div>
<div className="grid gap-4 md:col-span-2">{leaders.map((x:any,i:number)=>
<article key={i} className="grid gap-3 rounded-2xl bg-emerald-50 p-5 md:grid-cols-2">
<input placeholder="Leader full name" value={x.name||""} onChange={e=>upd(i,"name",e.target.value)} className="rounded-xl border border-emerald-200 bg-white p-3"/>
<input placeholder="Role" value={x.role||""} onChange={e=>upd(i,"role",e.target.value)} className="rounded-xl border border-emerald-200 bg-white p-3"/>
<select value={x.level||"department"} onChange={e=>upd(i,"level",e.target.value)} className="rounded-xl border border-emerald-200 bg-white p-3">
<option value="pastor">Top: Pastor</option><option value="top">Elders / Board</option><option value="officer">Church Officers</option><option value="department">Department Leaders</option></select>
<MediaUpload label="Leader Photo" value={x.image||""} onChange={(v:string)=>upd(i,"image",v)}/>
<textarea placeholder="Description" rows={2} value={x.desc||""} onChange={e=>upd(i,"desc",e.target.value)} className="rounded-xl border border-emerald-200 bg-white p-3 md:col-span-2"/>
<button onClick={()=>setLeadPage({...leadPage,leaders:leaders.filter((_:any,j:number)=>j!==i)})} className="w-fit rounded-full bg-red-100 px-5 py-2 font-black text-red-700">Remove Leader</button>
</article>)}</div>
<button onClick={()=>setLeadPage({...leadPage,leaders:[...leaders,{name:"",role:"New Leader",desc:"",image:"/church.jpg",level:"department"}]})} className="w-fit rounded-full bg-emerald-100 px-6 py-3 font-black text-[#14532d]">+ Add Leader</button>
<div className="md:col-span-2">{draftButtons("leadership",leadPage)}</div>
<p className="text-sm font-bold text-slate-500 md:col-span-2">First time: leaders list empty in dashboard until you add/save. Public page shows default hierarchy. Add leaders here, Save Draft, Publish Live to replace defaults.</p>
</section></div>}

if(tab==="Pages"){const pg=pages[pageKey]||{};const setPg=(v:any)=>setPages({...pages,[pageKey]:v});
return <div className="mt-6 grid gap-4 rounded-3xl bg-white p-6 shadow-sm md:grid-cols-2">
<h3 className="text-3xl font-black text-[#14532d] md:col-span-2">Edit Website Pages</h3>
<label className="block md:col-span-2"><span className="text-sm font-black text-[#14532d]">Choose Page</span>
<select value={pageKey} onChange={e=>setPageKey(e.target.value)} className="mt-1 w-full rounded-xl border border-emerald-200 p-3 font-bold">
<option value="page_about">About Us</option><option value="page_contact">Contact</option><option value="page_giving">Giving</option>
<option value="page_beliefs">Our Beliefs Intro</option><option value="page_prayer">Prayer Intro</option><option value="page_privacy">Privacy</option></select></label>
{field(pg,setPg,"kicker","Small Top Label")}{field(pg,setPg,"title","Page Title")}
<div className="md:col-span-2">{field(pg,setPg,"intro","Intro",true)}</div>
<div className="md:col-span-2"><MediaUpload label="Hero Image" value={pg.heroImage||""} onChange={(v:string)=>setPg({...pg,heroImage:v})}/></div>
<div className="md:col-span-2">{field(pg,setPg,"body","Page Body (blank line = new paragraph)",true)}</div>
{pageKey==="page_giving"&&<>{field(pg,setPg,"ecocash","EcoCash Details",true)}{field(pg,setPg,"bank","Bank Details",true)}
<div className="md:col-span-2">{field(pg,setPg,"projects","Mission Projects",true)}</div></>}
<div className="md:col-span-2">{draftButtons(pageKey,pg)}</div>
<p className="text-sm font-bold text-slate-500 md:col-span-2">Fields are prefilled with current page content. Edit, Save Draft, Publish Live.</p></div>}
if(tab==="Users")return <div className="mt-6 rounded-3xl bg-white p-6 shadow-sm">
<p className="font-bold text-slate-600">{d.me?.role==="master"?"Master controls everything. Admins edit content only and can add other Admins.":"Admins edit content and can add other Admins."}</p>
<form className="mt-5 grid gap-3 rounded-2xl bg-[#f0fdf4] p-5 md:grid-cols-2" onSubmit={async e=>{e.preventDefault();await save({type:"create-user",...newUser},"User created. They can now login.");setNewUser({role:"admin"})}}>
<h3 className="text-2xl font-black text-[#14532d] md:col-span-2">Add Admin</h3>
<input required placeholder="Full name" value={newUser.name||""} onChange={e=>setNewUser({...newUser,name:e.target.value})} className="rounded-xl border border-emerald-200 bg-white p-3"/>
<input required type="email" placeholder="Email" value={newUser.email||""} onChange={e=>setNewUser({...newUser,email:e.target.value})} className="rounded-xl border border-emerald-200 bg-white p-3"/>
<input required placeholder="Temporary password" value={newUser.password||""} onChange={e=>setNewUser({...newUser,password:e.target.value})} className="rounded-xl border border-emerald-200 bg-white p-3"/>
<select value={newUser.role} onChange={e=>setNewUser({...newUser,role:e.target.value})} className="rounded-xl border border-emerald-200 bg-white p-3 font-bold"><option value="admin">Admin (content only)</option>{d.me?.role==="master"&&<option value="master">Master (full control)</option>}</select>
<button className="rounded-full bg-[#15803d] px-6 py-3 font-black text-white md:col-span-2">Create User</button></form>
<div className="mt-4 grid gap-3">{(d.users||[]).map((x:any)=><div key={x.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-emerald-50 p-5">
<div><b className="text-lg text-[#14532d]">{x.name}</b><p className="text-sm text-slate-600">{x.email}</p>{d.me?.role==="master"&&<p className="text-xs font-bold text-slate-500">Last active: {x.lastActive?new Date(x.lastActive).toLocaleString():"Never"}</p>}</div>
<span className="rounded-full bg-white px-4 py-2 font-black capitalize text-[#15803d]">{x.displayRole||x.role}</span>
<div className="flex gap-2">
{d.me?.role==="master"&&x.role!=="master"&&<button onClick={()=>save({type:"role",id:x.id,role:"master"},"Promoted to Master.")} className="rounded-full bg-[#14532d] px-4 py-2 text-sm font-black text-white">Make Master</button>}
{d.me?.role==="master"&&x.role==="master"&&x.id!==d.me.id&&<button onClick={()=>save({type:"role",id:x.id,role:"admin"},"Changed to Admin.")} className="rounded-full bg-white px-4 py-2 text-sm font-black">Make Admin</button>}
{d.me?.role==="master"&&x.id!==d.me.id&&<button onClick={()=>{if(confirm("Remove user?"))save({type:"delete-user",id:x.id},"User removed.")}} className="rounded-full bg-red-100 px-4 py-2 text-sm font-black text-red-700">Remove</button>}
</div></div>)}</div></div>;

if(tab==="Media")return <div className="mt-6 grid gap-6 xl:grid-cols-[380px_1fr]">
<form className="h-fit grid gap-4 rounded-3xl bg-white p-6 shadow-sm" onSubmit={async e=>{e.preventDefault();await save({type:"media",...media},"Picture added to library.");setMedia({})}}>
<h3 className="text-2xl font-black text-[#14532d]">Add Picture</h3>
{field(media,setMedia,"name","Picture Name")}<MediaUpload label="Picture or Video" video value={media.url||""} onChange={(v:string)=>setMedia({...media,url:v})}/>

<button className="rounded-full bg-[#15803d] px-6 py-3 font-black text-white">Add to Library</button></form>
<div className="rounded-3xl bg-white p-6 shadow-sm"><p className="font-bold text-slate-600">Click Copy URL, paste into Homepage, Event, News, Sermon or Ministry picture field.</p>
<div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{(d.media||[]).map((x:any)=><article key={x.id} className="overflow-hidden rounded-2xl ring-1 ring-emerald-100">
{String(x.url).startsWith("data:video")?<video src={x.url} controls className="h-40 w-full bg-black object-cover"/>:<img src={x.url} alt="" className="h-40 w-full object-cover"/>}<div className="p-4"><b>{x.name}</b>
<div className="mt-3 flex gap-2"><button onClick={()=>{navigator.clipboard.writeText(x.url);alert("Picture URL copied")}} className="rounded-full bg-[#15803d] px-4 py-2 text-sm font-black text-white">Copy URL</button>
<button onClick={()=>save({type:"delete-media",id:x.id},"Picture removed.")} className="rounded-full bg-red-100 px-4 py-2 text-sm font-black text-red-700">Delete</button></div></div></article>)}
{!(d.media||[]).length&&<p className="font-bold text-slate-600">Library empty. Add first picture.</p>}</div></div></div>;

if(tab==="Bot")return <div className="mt-6 grid gap-4 rounded-3xl bg-white p-6 shadow-sm md:grid-cols-2">
{field(bot,setBot,"greeting","Bot Greeting",true)}{field(bot,setBot,"whatsapp","WhatsApp Number")}
{field(bot,setBot,"serviceTimes","Service Times",true)}{field(bot,setBot,"address","Church Address",true)}
{field(bot,setBot,"pastorContact","Pastor / Elder Contact")}{field(bot,setBot,"customQuestion","Custom Question Keyword")}
<div className="md:col-span-2">{field(bot,setBot,"customAnswer","Custom Answer",true)}</div>
<div className="md:col-span-2">{draftButtons("bot",bot)}</div></div>;

return <div className="mt-6 grid gap-4 rounded-3xl bg-white p-6 shadow-sm md:grid-cols-2">
{field(set,setSet,"churchName","Church Name")}{field(set,setSet,"phone","Phone")}
{field(set,setSet,"email","Email")}{field(set,setSet,"whatsapp","WhatsApp")}
{field(set,setSet,"address","Address",true)}{field(set,setSet,"serviceTimes","Service Times",true)}
{field(set,setSet,"tagline","Header Tagline")}{field(set,setSet,"countdownHour","Countdown Worship Hour 24h e.g. 11")}
<div className="md:col-span-2"><MediaUpload label="Church Logo" value={set.logo||""} onChange={(v:string)=>setSet({...set,logo:v})}/></div>
<div className="md:col-span-2">{field(set,setSet,"footerText","Footer Text",true)}</div>
{field(set,setSet,"seoTitle","SEO Title")}{field(set,setSet,"seoDescription","SEO Description",true)}
<div className="grid gap-4 rounded-2xl bg-emerald-50 p-5 md:col-span-2 md:grid-cols-4"><h3 className="font-black text-[#14532d] md:col-span-4">Design (Master Only)</h3>{[["primaryColor","Primary Colour"],["darkColor","Dark / Footer Colour"],["accentColor","Accent Colour"],["lightColor","Light Background"]].map(([k,l]:any)=><label key={k} className="block"><span className="text-sm font-black text-[#14532d]">{l}</span><span className="mt-1 flex items-center gap-2"><input type="color" value={set[k]||"#15803d"} onChange={e=>setSet({...set,[k]:e.target.value})} className="h-11 w-14 cursor-pointer rounded-xl border"/><input value={set[k]||""} onChange={e=>setSet({...set,[k]:e.target.value})} className="w-full rounded-xl border border-emerald-200 p-3"/></span></label>)}<label className="block"><span className="text-sm font-black text-[#14532d]">Heading Font</span><select value={set.headingFont||"Georgia"} onChange={e=>setSet({...set,headingFont:e.target.value})} className="mt-1 w-full rounded-xl border border-emerald-200 p-3"><option>Georgia</option><option>Arial</option><option>Verdana</option><option>Trebuchet MS</option><option>Times New Roman</option></select></label><label className="block"><span className="text-sm font-black text-[#14532d]">Body Font</span><select value={set.bodyFont||"Arial"} onChange={e=>setSet({...set,bodyFont:e.target.value})} className="mt-1 w-full rounded-xl border border-emerald-200 p-3"><option>Arial</option><option>Verdana</option><option>Georgia</option><option>Trebuchet MS</option><option>Tahoma</option></select></label><label className="block"><span className="text-sm font-black text-[#14532d]">Button Roundness {set.buttonRadius||999}px</span><input type="range" min="0" max="999" value={set.buttonRadius||999} onChange={e=>setSet({...set,buttonRadius:e.target.value})} className="mt-4 w-full"/></label>{[["cardRadius","Card Roundness",0,48],["imageRadius","Image Roundness",0,80],["inputRadius","Input Roundness",0,32],["shadowStrength","Shadow Strength",0,40]].map(([k,l,mn,mx]:any)=><label key={k} className="block"><span className="text-sm font-black text-[#14532d]">{l} {set[k]}px</span><input type="range" min={mn} max={mx} value={set[k]||0} onChange={e=>setSet({...set,[k]:e.target.value})} className="mt-4 w-full"/></label>)}<label className="block"><span className="text-sm font-black text-[#14532d]">Logo Size {set.logoSize||56}px</span><input type="range" min="32" max="96" value={set.logoSize||56} onChange={e=>setSet({...set,logoSize:e.target.value})} className="mt-4 w-full"/></label></div><div className="grid gap-4 rounded-2xl bg-emerald-50 p-5 md:col-span-2 md:grid-cols-3"><h3 className="font-black text-[#14532d] md:col-span-3">Navigation Design (Master Only)</h3>{field(set,setSet,"homeLabel","HOME Button Label")}{field(set,setSet,"menuLabel","MENU Button Label")}{field(set,setSet,"loginLabel","LOGIN Button Label")}<label className="block"><span className="text-sm font-black text-[#14532d]">Nav Button Style</span><select value={set.navStyle||"pill"} onChange={e=>setSet({...set,navStyle:e.target.value})} className="mt-1 w-full rounded-xl border border-emerald-200 p-3"><option value="pill">Pill (filled active)</option><option value="outline">Outline</option><option value="text">Text only</option></select></label><label className="block"><span className="text-sm font-black text-[#14532d]">Nav Text Size {set.navSize||15}px</span><input type="range" min="12" max="20" value={set.navSize||15} onChange={e=>setSet({...set,navSize:e.target.value})} className="mt-4 w-full"/></label>{[["navTextColor","Nav Text Colour"],["navActiveBg","Active Button Background"],["navActiveText","Active Button Text"],["loginBg","LOGIN Background"],["loginText","LOGIN Text Colour"],["menuPanelBg","Menu Panel Header Colour"],["menuLinkColor","Menu Link Colour"]].map(([k,l]:any)=><label key={k} className="block"><span className="text-sm font-black text-[#14532d]">{l}</span><span className="mt-1 flex items-center gap-2"><input type="color" value={set[k]||"#15803d"} onChange={e=>setSet({...set,[k]:e.target.value})} className="h-11 w-14 cursor-pointer rounded-xl border"/><input value={set[k]||""} onChange={e=>setSet({...set,[k]:e.target.value})} className="w-full rounded-xl border border-emerald-200 p-3"/></span></label>)}{field(set,setSet,"menuTitle","Menu Panel Title")}<div className="md:col-span-2">{field(set,setSet,"menuSubtitle","Menu Panel Subtitle")}</div><div className="md:col-span-3">{field(set,setSet,"menuLinks","Menu Links (one per line: Label|/path)",true)}</div></div><div className="md:col-span-2">{draftButtons("settings",set)}</div>
<div className="rounded-2xl bg-emerald-50 p-5 md:col-span-2"><h3 className="font-black text-[#14532d]">Recent Activity</h3>
{(d.activity||[]).slice(0,10).map((a:any)=><p key={a.id} className="mt-2 text-sm"><b>{a.action}</b> {a.detail} <span className="text-slate-500">{new Date(a.created_at).toLocaleString()}</span></p>)}</div></div>}
