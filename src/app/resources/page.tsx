import {Txt} from "../cms-intro";import {init,sql} from "@/lib/cms";export const dynamic="force-dynamic";
import SermonTools from "../sermon-tools";
import CmsItems from "../cms-items";
const sermons:any[]=[
["The Blessed Hope","Prophecy","/sermon-pastor.jpg","John 14:1-3","Jesus promised, I will come again. Adventist preaching centres on the literal, visible, glorious return of Christ, the resurrection of the righteous and the end of suffering."],
["Remember the Sabbath Day","Sabbath","/sermon-congregation.jpg","Exodus 20:8-11","God blessed and sanctified the seventh day at Creation. Sabbath is rest, worship, family, nature and mercy, a sign we are saved by grace not labour."],
["The Three Angels Messages","Prophecy","/sermon-worship.jpg","Revelation 14:6-12","Gods final call to the world: worship the Creator, come out of Babylon, and keep the commandments of God and the faith of Jesus."],
["Jesus Our High Priest","Sanctuary","/sermon-study.jpg","Hebrews 8:1-2","Christ ministers for us in the heavenly sanctuary. The judgment reveals Gods justice and mercy, and our confidence rests in Jesus righteousness."],
["The Great Controversy","Bible Truth","/sermon-choir.jpg","Revelation 12:7-12","Behind earths suffering is a cosmic conflict between Christ and Satan over Gods character, law and love. At the cross, love won."],
["Righteousness by Faith","Salvation","/sermon-pastor.jpg","Romans 3:21-26","We are justified by faith, sanctified daily by the Holy Spirit, and clothed in Christs perfect righteousness, never our own."],
["What Happens When We Die","Bible Truth","/sermon-study.jpg","Ecclesiastes 9:5","The dead rest unconscious, awaiting resurrection. This truth protects us from deception and points our hope to Jesus return."],
["Health: Gods Plan for Wholeness","Health","/sermon-congregation.jpg","3 John 2","Nutrition, exercise, water, sunlight, temperance, air, rest and trust in God: the Adventist health message heals body, mind and spirit."],
["Daniel and Revelation","Prophecy","/sermon-worship.jpg","Daniel 2 and 7","Prophecy shows God controls history: kingdoms rise and fall, but Gods kingdom stands forever. Study Daniel and Revelation together."],
["Baptism: Buried and Risen With Christ","Salvation","/sermon-baptism.jpg","Romans 6:3-4","Baptism by immersion symbolises death to sin, new birth and public union with Christ and His church."],
["The Remnant and Its Mission","Mission","/sermon-youth.jpg","Revelation 14:12","God calls a last-day people to proclaim the everlasting gospel to every nation, tribe, tongue and people, including Zimbabwe."],
["Family, Marriage and the Home","Family Life","/sermon-pathfinders.jpg","Genesis 2:24","Marriage is a lifelong covenant, children are Gods heritage, and family worship builds faith that lasts generations."]];
const series:any[]=[
["Prophecy Series","Daniel, Revelation, signs of the times, mark of the beast, 2300 days and the judgment."],
["Sabbath and Worship","Creation, Sabbath blessing, worship in spirit and truth, music and reverence."],
["Health and Healing","Lifestyle medicine, cooking schools, stress, addiction recovery and wholistic living."],
["Family Life Series","Marriage enrichment, parenting, youth challenges, finances and family worship."],
["Youth and Campus","Pathfinders, Public Campus Ministries, peer pressure, purpose and leadership."],
["Evangelistic Campaigns","Two to three week public meetings ending with baptism, run by Southerton pastors and lay evangelists."]];
export default async function Sermons(){let v:any={};try{await init();const rows=await sql()`SELECT value FROM content WHERE key=\'page_resources\'`;v=rows[0]?.value||{}}catch{}const P=(f:string,d:any)=>v[f]?String(v[f]).split("\n").map((l:string)=>l.split("|").map((x:string)=>x.trim())).filter((x:any)=>x[0]):d;return <main className="relative text-[#064e2b]"><SermonTools/><CmsItems kind="sermons"/>
<div className="fixed inset-0 -z-10 overflow-hidden"><img src="/sermon-congregation.jpg" alt="" className="h-full w-full scale-110 object-cover blur-[3px] motion-img"/><div className="absolute inset-0 bg-white/84"/><img src="/logo.webp" alt="" className="absolute left-1/2 top-1/2 w-[min(80vw,640px)] -translate-x-1/2 -translate-y-1/2 opacity-[0.07] blur-[1px]"/></div>
<section className="relative overflow-hidden"><img src="/sermon-pastor.jpg" alt="Adventist pastor preaching" className="absolute inset-0 h-full w-full object-cover motion-img"/><div className="absolute inset-0 bg-gradient-to-r from-[#052e16]/95 via-[#064e2b]/85 to-transparent"/>
<div className="relative mx-auto max-w-[1300px] px-6 py-28 text-white"><p className="font-extrabold tracking-[.3em] text-emerald-300">SERMONS AND BIBLE STUDIES</p>
<h1 className="mt-5 max-w-3xl text-6xl font-normal leading-tight"><Txt k="page_resources" f="title" d="Preaching the Everlasting Gospel"/></h1>
<p className="mt-6 max-w-2xl text-xl leading-relaxed text-emerald-100">Sabbath sermons, prophecy studies, health messages and family life teachings from Southerton pastors and Adventist media ministries.</p></div></section>

<section className="mx-auto max-w-4xl px-6 py-20 text-center"><h2 className="text-5xl font-normal">Faith Comes by Hearing the Word</h2>
<p className="mt-6 text-lg leading-loose text-slate-600">Every Sabbath, Adventist churches begin with Sabbath School Bible study, then divine worship with music, prayer, Scripture and preaching. Our sermons centre on Jesus: His life, death, resurrection, heavenly ministry and soon return, calling people to repentance, faith and obedience.</p></section>

<section className="mx-auto max-w-[1300px] px-6 pb-20"><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
{sermons.map((s:any)=><article key={s[0]} className="overflow-hidden rounded-3xl bg-white/92 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:shadow-lg">
<img src={s[2]} alt={s[0]} className="h-52 w-full rounded-t-[4rem] object-cover motion-img"/><div className="p-7">
<p className="font-extrabold tracking-widest text-[#16a34a]">{s[1].toUpperCase()}</p><h3 className="mt-2 text-2xl text-[#15803d]">{s[0]}</h3>
<p className="mt-3 leading-relaxed text-slate-600">{s[4]}</p><p className="mt-4 font-extrabold text-[#16a34a]">{s[3]}</p></div></article>)}
</div></section>

<section className="bg-[#f0fdf4]/85 py-16 backdrop-blur-sm"><div className="mx-auto max-w-[1300px] px-6">
<p className="font-extrabold tracking-widest text-[#16a34a]">SERMON SERIES</p><h2 className="mt-2 text-5xl font-normal">Study a Topic Deeply</h2>
<div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{series.map((s:any)=><article key={s[0]} className="rounded-3xl bg-white/92 p-8 shadow-sm"><h3 className="text-2xl text-[#15803d]">{s[0]}</h3><p className="mt-3 leading-relaxed text-slate-600">{s[1]}</p></article>)}</div></div></section>

<section className="mx-auto max-w-[1300px] px-6 py-20"><div className="text-center"><p className="font-extrabold tracking-widest text-[#16a34a]">WORSHIP LIFE</p><h2 className="mt-3 text-5xl font-normal">Inside an Adventist Sabbath</h2></div>
<div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{P("series",[["/sermon-study.jpg","Sabbath School","Small group Bible study for every age."],["/sermon-choir.jpg","Music and Choir","Hymns and special music lifting hearts to God."],["/sermon-pathfinders.jpg","Pathfinders","Youth in uniform learning leadership and service."],["/sermon-baptism.jpg","Baptism","New believers buried and risen with Christ."]]).map((g:any)=><figure key={g[1]} className="overflow-hidden rounded-t-[5rem] rounded-b-3xl bg-white/92 shadow-sm"><img src={g[0]} alt={g[1]} className="h-64 w-full object-cover motion-img"/><figcaption className="p-6"><b className="text-xl text-[#15803d]">{g[1]}</b><p className="mt-2 text-slate-600">{g[2]}</p></figcaption></figure>)}</div>

<div className="mt-16 grid gap-6 md:grid-cols-2">
<div className="rounded-3xl bg-white/92 p-9 shadow-sm"><h3 className="text-3xl text-[#15803d]">Watch Adventist Sermons Online</h3>
<p className="mt-4 leading-relaxed text-slate-600">Trusted Adventist media ministries broadcast sermons and Bible studies daily.</p>
<div className="mt-6 flex flex-wrap gap-3">{P("links",[["Hope Channel","https://www.hopetv.org"],["3ABN","https://3abn.org"],["Amazing Facts","https://www.amazingfacts.org"],["It Is Written","https://itiswritten.com"],["Voice of Prophecy","https://www.voiceofprophecy.com"]]).map((l:any)=><a key={l[0]} href={l[1]} target="_blank" className="rounded-full bg-[#15803d] px-5 py-3 font-black text-white">{l[0]}</a>)}</div></div>
<div className="rounded-3xl bg-[#15803d] p-9 text-white"><h3 className="text-3xl">Request a Bible Study or Speaker</h3>
<p className="mt-4 leading-relaxed text-emerald-100">Want free Bible studies at home, a prophecy seminar at your church, or prayer after a sermon? Contact Southerton and we will connect you.</p>
<div className="mt-6 flex flex-wrap gap-3"><a href="/contact" className="rounded-full bg-white px-6 py-3 font-black text-[#15803d]">Request Bible Study</a><a href="/prayer" className="rounded-full border-2 border-white px-6 py-3 font-black">Request Prayer</a></div></div>
</div></section></main>}
