import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
const base="https://samuelholdings.co.zw";
return ["","/products","/about","/blog","/contact","/privacy","/blog/ai-chatbot-zimbabwe-business","/blog/website-cost-zimbabwe","/blog/hotels-direct-bookings","/blog/whatsapp-business-automation","/blog/clinic-booking-system","/blog/real-estate-leads-zimbabwe"].map(p=>({url:base+p,lastModified:new Date()}));
}


