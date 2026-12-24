"use client";
export default function MediaUpload({label,value,onChange,video=false}:any){
async function pick(file:File){
 if(file.type.startsWith("video/")){
  if(file.size>3500000){alert("Video too big for free demo storage. Upload sermon to YouTube, then paste YouTube link.");return}
  const r=new FileReader();r.onload=()=>onChange(r.result);r.readAsDataURL(file);return}
 const img=new Image();const url=URL.createObjectURL(file);
 img.onload=()=>{const scale=Math.min(1,1600/img.width);const c=document.createElement("canvas");
 c.width=Math.round(img.width*scale);c.height=Math.round(img.height*scale);
 c.getContext("2d")?.drawImage(img,0,0,c.width,c.height);
 onChange(c.toDataURL("image/jpeg",0.82));URL.revokeObjectURL(url)};
 img.src=url}
const isVideo=value&&(String(value).startsWith("data:video")||/\.(mp4|webm|mov)(\?|$)/i.test(value));
return <div className="block"><span className="text-sm font-black text-[#14532d]">{label}</span>
<label className="mt-1 flex cursor-pointer items-center justify-center rounded-2xl border-2 border-dashed border-emerald-300 bg-emerald-50 p-5 text-center font-black text-[#14532d] hover:bg-emerald-100">
{video?"Upload Video or Image":"Upload Image from Phone / Laptop"}
<input type="file" accept={video?"image/*,video/*":"image/*"} className="hidden" onChange={e=>e.target.files?.[0]&&pick(e.target.files[0])}/></label>
{value&&!isVideo&&<img src={value} alt="" className="mt-3 h-44 w-full rounded-2xl object-cover"/>}
{value&&isVideo&&<video src={value} controls className="mt-3 h-44 w-full rounded-2xl bg-black object-cover"/>}
<input value={value&&String(value).startsWith("data:")?"":value||""} placeholder="Or paste image / YouTube link" onChange={e=>onChange(e.target.value)} className="mt-2 w-full rounded-xl border border-emerald-200 p-3"/>
{value&&<button type="button" onClick={()=>onChange("")} className="mt-2 rounded-full bg-red-100 px-4 py-2 text-sm font-black text-red-700">Remove Media</button>}
</div>}
