"use client";
import CmsPage from "../cms-page";
export default function Page(){return <CmsPage k="page_about" def={{kicker:"ABOUT US",title:"About Southerton SDA",intro:"A Seventh-day Adventist family in Southerton, Harare, growing in faith, living in hope, sharing Gods love.",heroImage:"/church.jpg",body:"Our Mission\n\nTo make disciples of Jesus Christ who live as His loving witnesses and proclaim to all people the everlasting gospel of the Three Angels Messages in preparation for His soon return.\n\nOur Vision\n\nIn harmony with Bible revelation, Seventh-day Adventists see as the climax of Gods plan the restoration of all His creation to full harmony with His perfect will and righteousness.\n\nJoin us every Sabbath for Bible study, worship, fellowship and mission in the community."}}>
<section className="mx-auto grid max-w-[1200px] gap-6 px-6 pb-20 md:grid-cols-3">
{[["Worship","Sabbath School 9 AM, Divine Worship 11 AM.","/visit"],["Leadership","Meet pastor, elders, officers and department leaders.","/leadership"],["Ministries","Youth, women, health, family, music and mission.","/departments"]].map(x=>
<a key={x[0]} href={x[2]} className="rounded-3xl bg-[#f0fdf4] p-8"><h2 className="text-3xl font-black text-[#064e2b]">{x[0]}</h2><p className="mt-3 text-slate-600">{x[1]}</p><b className="mt-4 block text-[#15803d]">Open</b></a>)}
</section></CmsPage>}
