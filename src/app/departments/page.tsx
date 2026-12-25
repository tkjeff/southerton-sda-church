import {Txt} from "../cms-intro";
import CmsItems from "../cms-items";
const cats:any[]=[
["Nurture and Discipleship","Growing believers of every age into mature followers of Jesus.",[
["Sabbath School","The heartbeat of Adventist Bible study every Saturday morning, with classes for children, youth and adults studying the quarterly lesson together.","Bible study classes, mission offerings, fellowship, outreach planning"],
["Childrens Ministries","Nurturing children from birth to 14 into a loving, serving relationship with Jesus through Sabbath School, Vacation Bible School and family worship resources.","Childrens Sabbath School, VBS, child protection, parent training"],
["Youth Ministries","Empowering young people to live for Christ through Adventurers, Pathfinders, Ambassadors, Young Adults and Public Campus Ministries.","Pathfinder camporees, youth congresses, campus associations, leadership training"],
["Family Ministries","Strengthening marriages, parenting and family worship, because strong families build strong churches.","Couples retreats, premarital counselling, parenting seminars"],
["Womens Ministries","Encouraging women in spiritual growth, leadership, mentoring and compassionate service.","Womens conventions, prayer breakfasts, Dorcas welfare, mentoring"],
["Mens Ministries","Building men of faith, integrity and responsibility in home, church and community.","Mens conventions, fatherhood training, community projects"]]],
["Outreach and Mission","Sharing the everlasting gospel with every person in our territory.",[
["Personal Ministries and Evangelism","Equipping every member to witness through Bible studies, small groups, public campaigns and personal evangelism.","Evangelistic campaigns, Bible study interests, small groups"],
["Publishing Ministries","Literature evangelists share books, magazines and health literature door to door, sowing seeds of truth.","Book sales, Adventist Book Centre, literature evangelist training"],
["Communication","Telling the story of Gods work through media, social platforms, photography, video and church news.","Media training, live streaming, news reporting, social media"],
["Public Affairs and Religious Liberty","Defending freedom of conscience and building respectful relationships with civic leaders and other faiths.","Religious liberty advocacy, civic engagement, PARL seminars"],
["Adventist Chaplaincy Ministries","Pastoral care in hospitals, prisons, schools, universities and workplaces where people face crisis and need hope.","Hospital visitation, prison ministry, school chaplaincy"],
["Community Services and ADRA","Practical compassion: food, clothing, disaster relief and development work serving people regardless of faith.","Relief distribution, community projects, disaster response"]]],
["Support and Development","Equipping churches, schools and leaders for effective ministry.",[
["Education","Adventist schools provide wholistic education, academic excellence with spiritual values, preparing learners for service.","Primary and secondary schools, teacher training, school chaplaincy"],
["Health Ministries","Promoting wholistic health of body, mind and spirit through lifestyle education, clinics and health expos.","Health expos, cooking schools, HIV awareness, lifestyle programmes"],
["Stewardship and Church Development","Building a culture of faithfulness and sacrifice in time, talents and resources, and developing church infrastructure.","Tithe education, church building projects, trust services"],
["Ministerial Association","Supporting, training and mentoring pastors and their families for faithful, effective ministry.","Pastor training, ministerial spouses, evangelism coaching"],
["Public Campus Ministries","Supporting Adventist students at public universities and colleges to stand for faith and serve their campuses.","Student associations, peer educator training, campus outreach"],
["Possibility Ministries","Affirming the dignity and gifts of people with disabilities, the deaf, blind, orphans and vulnerable groups.","Accessibility, sign language ministry, support groups"]]]];
export default function Ministries(){return <main className="relative text-[#064e2b]"><CmsItems kind="ministries"/>
<div className="fixed inset-0 -z-10 overflow-hidden"><img src="/choir.jpg" alt="" className="h-full w-full scale-110 object-cover blur-[3px] motion-img"/><div className="absolute inset-0 bg-white/84"/><img src="/logo.webp" alt="" className="absolute left-1/2 top-1/2 w-[min(80vw,640px)] -translate-x-1/2 -translate-y-1/2 opacity-[0.07] blur-[1px]"/></div>
<section className="relative overflow-hidden"><img src="/hero.jpg" alt="Church family serving together" className="absolute inset-0 h-full w-full object-cover motion-img"/><div className="absolute inset-0 bg-gradient-to-r from-[#052e16]/95 via-[#064e2b]/85 to-transparent"/>
<div className="relative mx-auto max-w-[1300px] px-6 py-28 text-white"><p className="font-extrabold tracking-[.3em] text-emerald-300"><Txt k="page_departments" f="kicker" d="MINISTRIES AND DEPARTMENTS"/></p>
<h1 className="mt-5 max-w-3xl text-6xl font-normal leading-tight"><Txt k="page_departments" f="title" d="Every Member Involved, Every Gift in Service"/></h1>
<p className="mt-6 max-w-2xl text-xl leading-relaxed text-emerald-100">Southerton ministries nurture believers, reach communities and support churches across Southerton community in Harare.</p></div></section>

<section className="mx-auto max-w-4xl px-6 py-20 text-center"><h2 className="text-5xl font-normal">Ministry for Every Age and Calling</h2>
<p className="mt-6 text-lg leading-loose text-slate-600">The Seventh-day Adventist Church believes ministry is not only for pastors. Children, youth, women, men, families, students, professionals and retirees all have a place to serve. Our departments organise that service so the gospel reaches homes, schools, hospitals, campuses and whole communities.</p>
<div className="mt-10 grid gap-5 sm:grid-cols-3">{[["2","Local Conferences: Southerton, Harare"],["18+","Departments and Ministries"],["All Ages","From Adventurers to Senior Adults"]].map(s=><div key={s[1]} className="rounded-3xl bg-white/92 p-7 shadow-sm backdrop-blur"><b className="text-4xl text-[#15803d]">{s[0]}</b><p className="mt-2 font-bold text-slate-600">{s[1]}</p></div>)}</div></section>

{cats.map((c:any,ci:number)=><section key={c[0]} className={ci%2?"bg-[#f0fdf4]/85 py-16 backdrop-blur-sm":"py-16"}><div className="mx-auto max-w-[1300px] px-6">
<p className="font-extrabold tracking-widest text-[#16a34a]">MINISTRY AREA {ci+1} OF 3</p><h2 className="mt-2 text-5xl font-normal">{c[0]}</h2><p className="mt-3 text-xl text-slate-600">{c[1]}</p>
<div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{c[2].map((m:any)=><article key={m[0]} className="rounded-3xl bg-white/92 p-8 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:shadow-lg">
<h3 className="text-2xl text-[#15803d]">{m[0]}</h3><p className="mt-3 leading-relaxed text-slate-600">{m[1]}</p>
<p className="mt-5 border-t border-emerald-100 pt-4 text-sm font-bold leading-relaxed text-[#16a34a]">{m[2]}</p></article>)}</div></div></section>)}

<section className="mx-auto max-w-[1300px] px-6 py-20"><div className="text-center"><p className="font-extrabold tracking-widest text-[#16a34a]">YOUTH CLUBS</p><h2 className="mt-3 text-5xl font-normal">Growing Up Adventist</h2></div>
<div className="mt-12 grid gap-6 md:grid-cols-3">{[["Adventurers","Ages 4 to 9","/praying.jpg","A family club where parents and children learn Bible stories, nature, crafts and service together, building faith from the earliest years."],["Pathfinders","Ages 10 to 15","/hero.jpg","Camping, marching, honours, community service and Bible study training young people for leadership and service to humanity."],["Ambassadors and Young Adults","Ages 16 and above","/choir.jpg","Youth congresses, campus ministries and mission trips empowering young adults to own their faith and lead in church and society."]].map(y=><article key={y[0]} className="overflow-hidden rounded-3xl bg-white/92 shadow-sm backdrop-blur"><img src={y[2]} alt={y[0]} className="h-56 w-full object-cover motion-img"/><div className="p-8"><p className="font-extrabold text-[#16a34a]">{y[1]}</p><h3 className="mt-2 text-3xl text-[#15803d]">{y[0]}</h3><p className="mt-3 leading-relaxed text-slate-600">{y[3]}</p></div></article>)}</div>
<div className="mt-16 rounded-3xl bg-[#15803d] p-10 text-center text-white"><h2 className="text-4xl">Find Your Place to Serve</h2>
<p className="mx-auto mt-4 max-w-2xl text-lg text-emerald-100">Tell us your age, gifts and interests, and we will connect you with a ministry at a church near you.</p>
<div className="mt-8 flex flex-wrap justify-center gap-4"><a href="/contact" className="rounded-full bg-white px-8 py-4 font-black text-[#15803d]">Join a Ministry</a><a href="/events" className="rounded-full border-2 border-white px-8 py-4 font-black">Ministry Events</a><a href="/prayer" className="rounded-full border-2 border-white px-8 py-4 font-black">Request Prayer</a></div></div>
</section></main>}
