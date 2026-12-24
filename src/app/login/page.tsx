"use client";import {useState} from "react";
export default function Login(){const [f,setF]=useState({name:"",email:"",password:""});const [m,setM]=useState("");const [mode,setMode]=useState("login");const [show,setShow]=useState(false);const [busy,setBusy]=useState(false);
async function go(){if(mode==="register"&&!f.name.trim())return setM("Please enter your full name");if(!f.email.includes("@"))return setM("Please enter a valid email address");if(f.password.length<6)return setM("Password must be at least 6 characters");
setBusy(true);setM("Please wait...");
try{const r=await fetch("/api/auth",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...f,action:mode})});
const d=await r.json().catch(()=>({error:"Server error "+r.status}));
if(d.ok){setM("Success, opening admin dashboard...");location.href="/admin"}else{setM(d.error||"Failed");setBusy(false)}}catch(e:any){setM("Network error: "+e.message);setBusy(false)}}
const inp="w-full rounded-2xl border-2 border-emerald-100 bg-[#f0fdf4] p-4 text-lg text-[#064e2b] outline-none placeholder:text-slate-500 focus:border-[#16a34a] focus:bg-white";
return <main className="relative z-50 grid min-h-[calc(100vh-80px)] lg:grid-cols-2">
<section className="relative hidden overflow-hidden lg:block"><img src="/onevoice27-zim.jpg" alt="Southerton mission" className="absolute inset-0 h-full w-full object-cover motion-img"/>
<div className="absolute inset-0 bg-gradient-to-t from-[#052e16]/95 via-[#064e2b]/55 to-transparent"/>
<div className="relative flex h-full flex-col justify-end p-12 text-white"><img src="/logo.webp" alt="Southerton logo" className="mb-6 w-24 rounded-full bg-white p-2"/>
<p className="font-extrabold tracking-[.3em] text-emerald-300">SOUTHERTON SDA CHURCH</p>
<h1 className="mt-4 text-6xl font-normal leading-tight">Serve the Mission.<br/>Manage the Message.</h1>
<p className="mt-5 max-w-xl text-xl leading-relaxed text-emerald-100">Update news, events, sermons, pictures and pages for Southerton SDA Church, preparing for OneVoice27.</p>
<div className="mt-8 grid max-w-xl grid-cols-3 gap-4 text-center">{[["Southerton","Southerton Mission Territory"],["2","Conferences"],["2027","OneVoice27"]].map(s=><div key={s[1]} className="rounded-3xl bg-white/15 p-4 backdrop-blur"><b className="text-3xl">{s[0]}</b><p className="mt-1 text-sm font-bold text-emerald-100">{s[1]}</p></div>)}</div>
</div></section>

<section className="relative flex items-center justify-center overflow-hidden bg-[#f0fdf4] px-5 py-16">
<img src="/sermon-congregation.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-15 motion-img"/>
<div className="relative w-full max-w-lg rounded-[2.5rem] bg-white p-8 shadow-2xl sm:p-11">
<div className="text-center"><img src="/logo.webp" alt="Southerton logo" className="mx-auto w-20 rounded-full bg-[#f0fdf4] p-2"/>
<p className="mt-4 font-extrabold tracking-[.25em] text-[#16a34a]">ADMIN PORTAL</p>
<h2 className="mt-2 text-4xl font-normal text-[#064e2b]">{mode==="login"?"Welcome Back":"Create Account"}</h2>
<p className="mt-3 leading-relaxed text-[#14532d]">{mode==="login"?"Login to update the Southerton website.":"First registered user becomes Admin. Others join as Editors until promoted."}</p></div>

<div className="mt-8 grid grid-cols-2 rounded-full bg-[#e6f1f8] p-1.5">
<button type="button" onClick={()=>{setMode("login");setM("")}} className={`cursor-pointer rounded-full py-3 font-black transition ${mode==="login"?"bg-[#15803d] text-white shadow":"text-[#15803d]"}`}>Login</button>
<button type="button" onClick={()=>{setMode("register");setM("")}} className={`cursor-pointer rounded-full py-3 font-black transition ${mode==="register"?"bg-[#15803d] text-white shadow":"text-[#15803d]"}`}>Register</button></div>

<div className="mt-7 space-y-5">
{mode==="register"&&<label className="block"><span className="mb-2 block font-extrabold text-[#064e2b]">Full Name</span>
<input value={f.name} onChange={e=>setF({...f,name:e.target.value})} placeholder="e.g. Pastor John Moyo" className={inp}/></label>}
<label className="block"><span className="mb-2 block font-extrabold text-[#064e2b]">Email Address</span>
<input type="email" value={f.email} onChange={e=>setF({...f,email:e.target.value})} placeholder="you@example.com" className={inp}/></label>
<label className="block"><span className="mb-2 block font-extrabold text-[#064e2b]">Password</span>
<div className="relative"><input type={show?"text":"password"} value={f.password} onChange={e=>setF({...f,password:e.target.value})} onKeyDown={e=>e.key==="Enter"&&go()} placeholder="Enter your password" className={inp}/>
<button type="button" onClick={()=>setShow(!show)} className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer font-black text-[#16a34a]">{show?"Hide":"Show"}</button></div></label>
</div>

<p className="mt-5 min-h-6 text-center font-extrabold text-[#b45309]">{m}</p>
<button type="button" disabled={busy} onClick={go} className="mt-2 w-full cursor-pointer rounded-full bg-gradient-to-r from-[#15803d] to-[#16a34a] py-4 text-lg font-black text-white shadow-lg transition hover:-translate-y-0.5 disabled:opacity-60">{busy?"Please wait...":mode==="login"?"Login to Dashboard":"Register and Open Dashboard"}</button>
<p className="mt-6 text-center leading-relaxed text-[#14532d]">{mode==="login"?"New to Southerton admin? ":"Already registered? "}
<button type="button" onClick={()=>setMode(mode==="login"?"register":"login")} className="cursor-pointer font-black text-[#16a34a] underline">{mode==="login"?"Create an account":"Login here"}</button></p>
<p className="mt-6 border-t border-emerald-100 pt-5 text-center text-sm font-bold text-[#2c4a63]">Secure admin access for authorised Southerton communication team members.</p>
</div></section></main>}
