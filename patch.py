import pathlib,json
G={
"Homepage":["A Church Family","for Everyone","Learn More About Us","Plan Your Visit","Learn More","Play","Pastor","Sabbath Sermon","View All Sermons","View All Events","Request Prayer","OneVoice27 and Events","Latest News","Join 40 Days of Prayer","CHURCH ANNOUNCEMENT","MISSION","See Events","NEXT SABBATH DIVINE WORSHIP","Saturday 11:00 AM","WELCOME TO","Southerton","SDA Church","THIS SABBATH","Sabbath School","Divine Worship","9:00","11:00","Come to me, all who are weary, and I will give you rest.","I will refresh the weary and satisfy the faint.","Jeremiah 31:25","Southerton, Harare, Zimbabwe","Sabbath Services Every Saturday"],
"Beliefs":["OUR BELIEFS","The Bible Is Our Only Creed","What Seventh-day Adventists Believe","DISTINCTIVE TRUTHS","Beliefs That Shape Adventist Life","Study the Bible With Us","Request Bible Study","About Southerton"],
"News":["Follow Adventist News","Adventist News","SID News","Southerton Events"],
"Ministries":["Ministry for Every Age and Calling","YOUTH CLUBS","Growing Up Adventist","Find Your Place to Serve","Join a Ministry","Ministry Events"],
"Events":["ONEVOICE27: MISSION FOR ALL","The Largest Evangelistic Initiative of Our Generation","Visit OneVoice27.org","Join Southerton Mission Team","Southerton CALENDAR","Events Throughout the Year","Are You In?","Register Your Interest","Find Your Ministry"],
"Leadership":["SERVANT LEADERSHIP","Leadership Hierarchy","Department Leaders","Need Pastoral Help?","Request prayer, Bible study, visitation or speak to an elder.","Contact Leadership"],
"Sermons":["SERMONS AND BIBLE STUDIES","Faith Comes by Hearing the Word","SERMON SERIES","Study a Topic Deeply","WORSHIP LIFE","Inside an Adventist Sabbath","Watch Adventist Sermons Online","Trusted Adventist media ministries broadcast sermons and Bible studies daily.","Request a Bible Study or Speaker","SERMON LIBRARY","Search Sermons","Show All","LATEST SERMON"],
"Visit":["FIRST TIME HERE","WHAT TO EXPECT","No Pressure. Just Welcome.","Find Us","Get Directions","Meet Leadership"],
"Prayer":["PRAYER REQUESTS","Private by default. Shared only if you tick permission.","Full name *","Phone","Local church","Category","Prayer request *","You may share this with the prayer team / church","Submit Prayer Request"],
"Giving":["Bank Transfer","EcoCash","Mission Projects"],
"Header Footer Bot":["Plan Visit","Worship Service Times","Our Address","WhatsApp Church","Privacy Policy","Terms of Use","Sitemap","Adventist Assistant","Ready to help with your questions","Send","FROM SOUTHERTON DASHBOARD","Watch / Listen","Open"]}
IMGS=["/hero.jpg","/hero1.jpg","/church.jpg","/praying.jpg","/preaching.jpg","/bible-study.jpg","/choir.jpg","/logo.webp","/onevoice27.jpg","/onevoice27-logo.png","/onevoice27-zim.jpg","/impact-zim.jpg","/event-camp.jpg","/event-pathfinder.jpg","/event-women.jpg","/event-youth.jpg","/sermon-baptism.jpg","/sermon-choir.jpg","/sermon-congregation.jpg","/sermon-pastor.jpg","/sermon-pathfinders.jpg","/sermon-study.jpg","/sermon-worship.jpg","/sermon-youth.jpg"]
comp='"use client";\nimport {useEffect,useState} from "react";\nconst G:any='+json.dumps(G)+';\nconst IMGS='+json.dumps(IMGS)+';\n'+r'''
export default function AllBlocks(){
 const [cfg,setCfg]=useState<any>({});const [q,setQ]=useState("");
 useEffect(()=>{fetch("/api/public").then(r=>r.json()).then(j=>setCfg(j.content?.find((x:any)=>x.key==="settings")?.value||{})).catch(()=>{})},[]);
 const save=async(type:string)=>{await fetch("/api/admin",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(type==="draft"?{type:"draft-content",key:"settings",value:cfg}:{type:"publish-content",key:"settings"})});};
 const setT=(orig:string,v:string)=>setCfg((p:any)=>({...p,textOverrides:{...(p.textOverrides||{}),[orig]:v}}));
 const setI=(orig:string,v:string)=>setCfg((p:any)=>({...p,imageOverrides:{...(p.imageOverrides||{}),[orig]:v}}));
 const upload=(orig:string,f:any)=>{if(!f)return;const r=new FileReader();r.onload=()=>setI(orig,String(r.result));r.readAsDataURL(f);};
 const match=(t:string)=>t.toLowerCase().includes(q.toLowerCase());
 return <div className="mt-6 rounded-3xl bg-white p-6 shadow-sm">
  <p className="font-bold text-slate-600">Every statement and picture block on all pages, prefilled with what website shows now. Change it, Save Draft, Publish Live.</p>
  <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search blocks..." className="mt-4 w-full rounded-xl border border-emerald-200 px-4 py-3 font-bold"/>
  {Object.keys(G).map(page=><div key={page} className="mt-8">
   <h3 className="text-2xl font-black text-[#14532d]">{page}</h3>
   <div className="mt-3 grid gap-3 md:grid-cols-2">{G[page].filter(match).map((t:string)=>
    <label key={t} className="block rounded-2xl bg-emerald-50 p-3"><span className="text-xs font-black tracking-wide text-slate-500">SHOWING NOW: {t}</span>
     <input value={cfg.textOverrides?.[t]??t} onChange={e=>setT(t,e.target.value)} className="mt-1 w-full rounded-lg border border-emerald-200 bg-white px-3 py-2 font-bold"/></label>)}</div></div>)}
  <h3 className="mt-10 text-2xl font-black text-[#14532d]">All Pictures</h3>
  <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{IMGS.filter(match).map((src:string)=>
   <div key={src} className="rounded-2xl bg-emerald-50 p-3">
    <img src={cfg.imageOverrides?.[src]||src} alt="" className="h-36 w-full rounded-xl object-cover"/>
    <p className="mt-2 break-all text-xs font-black text-slate-500">{src}</p>
    <input value={cfg.imageOverrides?.[src]&&!String(cfg.imageOverrides[src]).startsWith("data:")?cfg.imageOverrides[src]:src} onChange={e=>setI(src,e.target.value)} className="mt-1 w-full rounded-lg border border-emerald-200 bg-white px-3 py-2 text-sm font-bold"/>
    <input type="file" accept="image/*" onChange={e=>upload(src,e.target.files?.[0])} className="mt-2 w-full text-sm font-bold"/></div>)}</div>
  <div className="sticky bottom-4 mt-8 flex gap-2 rounded-full bg-white/90 p-2 shadow-2xl backdrop-blur">
   <button onClick={()=>save("draft")} className="rounded-full bg-slate-800 px-6 py-3 font-black text-white">Save Draft</button>
   <button onClick={()=>save("publish")} className="rounded-full bg-[#15803d] px-6 py-3 font-black text-white">Publish Live</button></div>
 </div>;
}
'''
pathlib.Path("src/app/admin/all-blocks.tsx").write_text(comp);print("all blocks component")
p=pathlib.Path("src/app/admin/page.tsx");s=p.read_text()
if "All Page Blocks" not in s: s=s.replace('"Pages",','"Pages","All Page Blocks",',1);p.write_text(s)
print("tab added")
p=pathlib.Path("src/app/admin/extras.tsx");s=p.read_text()
if "AllBlocks" not in s:
 s=s.replace('"use client";','"use client";import AllBlocks from "./all-blocks";',1)
 if "AllBlocks" not in s.splitlines()[0]: s='import AllBlocks from "./all-blocks";\n'+s
 s=s.replace('if(tab==="Prayer Inbox")','if(tab==="All Page Blocks")return <AllBlocks/>;\n if(tab==="Prayer Inbox")',1)
 p.write_text(s)
print("extras branch", "AllBlocks" in s)
# website applier for overrides, never dashboard
p=pathlib.Path("src/app/small-blocks.tsx");s=p.read_text()
if "textOverrides" not in s:
 s=s.replace("   const apply=()=>{",
 """   const apply=()=>{
    if(!window.location.pathname.startsWith("/admin")){
     const st=j.content?.find((x:any)=>x.key==="settings")?.value||{};
     const to=st.textOverrides||{};const io=st.imageOverrides||{};
     if(Object.keys(to).length){const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n:any;
      while(n=w.nextNode()){const t=n.nodeValue.trim();if(to[t]&&to[t]!==t)n.nodeValue=n.nodeValue.replace(t,to[t]);}}
     if(Object.keys(io).length)document.querySelectorAll("img").forEach((im:any)=>{
      const src=im.getAttribute("src")||"";const path=src.startsWith("http")?new URL(src).pathname:src;
      if(io[path]&&io[path]!==path)im.src=io[path];});}""",1)
 p.write_text(s)
print("override applier", "textOverrides" in s)
