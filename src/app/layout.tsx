import Sticky from "./sticky";import Nav from "./nav";import Chatbot from "./chatbot";import {HeaderBrand,FooterInfo,FooterWrap,DesignVars} from "./site-settings";
import "./globals.css";
const church="Seventh"+"-day Adventist Church";
export const metadata={title:{default:"Southerton SDA Church | Growing in Faith",template:"%s | Southerton SDA Church"},description:"Southerton Seventh-day Adventist Church, Harare. Sabbath worship, Bible study, sermons, ministries, prayer, events and OneVoice27 mission.",keywords:["Southerton SDA","Seventh-day Adventist","Harare church","Sabbath","sermons","Pathfinders","OneVoice27"],icons:{icon:"/logo.webp"},openGraph:{title:"Southerton SDA Church",description:"Growing in Faith. Living in Hope. Sharing Gods Love. Join us this Sabbath in Southerton, Harare.",type:"website",images:[{url:"/hero1.jpg",width:1200,height:630,alt:"Southerton SDA Church"}]},twitter:{card:"summary_large_image",title:"Southerton SDA Church",description:"Join us this Sabbath. Sermons, ministries, prayer and events.",images:["/hero1.jpg"]}};
const links=[["Home","/"],["About Us","/churches"],["Plan Your Visit","/visit"],["Giving","/giving"],["Our Beliefs","/beliefs"],["Ministries","/departments"],["Leadership","/leadership"],["Sermons","/resources"],["Events","/events"],["News","/blog"],["Admin Login","/login"],["Contact","/contact"]];
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>
<DesignVars/><header className="sticky top-0 z-50 bg-white text-[#064e2b] shadow-sm"><div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-4 px-6 py-3">
<HeaderBrand/>
<Nav/></div></header>
{children}<Chatbot/>
<FooterWrap><div className="mx-auto grid max-w-[1500px] gap-10 px-6 py-14 md:grid-cols-5">

<div><b className="text-white">Quick Links</b>{links.slice(0,6).map(l=><a key={l[0]} href={l[1]} className="mt-3 block hover:text-white">{l[0]}</a>)}</div>
<FooterInfo/>

<div><p className="serif text-3xl italic leading-snug text-white">Reaching People.<br/>Changing Lives.</p></div>
</div><div className="border-t border-white/10 px-6 py-5 text-center text-sm">2026 {church}. All Rights Reserved. <span className="float-right">Privacy Policy | Terms of Use | Sitemap</span></div></FooterWrap>
<Sticky/></body></html>}
