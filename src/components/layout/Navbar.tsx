"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { treatmentCategories, treatments } from "@/data/treatments";
import { ArrowUpRight } from "lucide-react";

const links = [{label:"Payment Methods",href:"/payment-methods"},{label:"About",href:"/about"},{label:"Gallery",href:"/gallery"},{label:"FAQ",href:"/faq"},{label:"Contact",href:"/contact"}];
export default function Navbar() {
 const [mobileOpen,setMobileOpen]=useState(false);
 const [treatmentsOpen,setTreatmentsOpen]=useState(false);
 const trigger=useRef<HTMLAnchorElement>(null);
 const pathname=usePathname();
 const close=()=>{setMobileOpen(false);setTreatmentsOpen(false)};
 const collections= treatmentCategories.filter(category=>category!=="All");
 return <header className="lusso-header" onKeyDown={event=>{if(event.key==="Escape"){setTreatmentsOpen(false);setMobileOpen(false);trigger.current?.focus()}}}>
  <div className="lusso-nav-inner">
   <Link href="/" onClick={close} className="lusso-header-logo" aria-label="Lusso MedSpa home">
    <Image src="/lusso-logo-dark.png" alt="Lusso MedSpa" width={1696} height={1248} priority />
   </Link>
   <nav className="lusso-desktop-nav" aria-label="Main navigation">
    <Link href="/" onClick={close} aria-current={pathname==="/"?"page":undefined}>Home</Link>
    <div className="lusso-treatment-nav" onMouseEnter={()=>setTreatmentsOpen(true)} onMouseLeave={()=>setTreatmentsOpen(false)} onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget as Node|null))setTreatmentsOpen(false)}}>
     <Link ref={trigger} href="/treatments" aria-expanded={treatmentsOpen} aria-controls="treatment-mega-menu" aria-current={pathname.startsWith("/treatments")?"page":undefined} onClick={close}>Treatments</Link>
     {treatmentsOpen && <div id="treatment-mega-menu" className="lusso-mega-menu">
      <div className="lusso-mega-heading"><div><span className="lusso-menu-eyebrow">THE TREATMENT COLLECTION</span><p>Find the care that speaks to you.</p></div><Link href="/treatments" onClick={close}>Explore all treatments <ArrowUpRight className="inline h-4 w-4 align-[-2px]" aria-hidden="true" /></Link></div>
      <div className="lusso-mega-grid">{collections.map(category=><section key={category}><h2>{category}</h2><ul>{treatments.filter(item=>item.category===category).map(item=><li key={item.slug}><Link href={`/treatments/${item.slug}`} onClick={close}><strong>{item.title}</strong><span>{item.description.split(". ")[0]}.</span></Link></li>)}</ul></section>)}</div>
     </div>}
    </div>
    {links.map(link=><Link key={link.href} href={link.href} onClick={close} aria-current={pathname.startsWith(link.href)?"page":undefined}>{link.label}</Link>)}
   </nav>
   <a className="lusso-nav-book" href={siteConfig.bookingUrl} target="_blank" rel="noopener noreferrer" onClick={close}>Request an Appointment <ArrowUpRight className="inline h-4 w-4 align-[-2px]" aria-hidden="true" /></a>
   <button className="lusso-mobile-toggle" aria-label={mobileOpen?"Close navigation":"Open navigation"} aria-expanded={mobileOpen} aria-controls="mobile-navigation" onClick={()=>setMobileOpen(value=>!value)}>{mobileOpen?"×":"☰"}</button>
  </div>
  {mobileOpen && <nav id="mobile-navigation" className="lusso-mobile-nav" aria-label="Mobile navigation">
    <Link href="/" onClick={close}>Home</Link>
    <details><summary>Treatments</summary><Link href="/treatments" onClick={close}>Explore all treatments <ArrowUpRight className="inline h-4 w-4 align-[-2px]" aria-hidden="true" /></Link>{collections.map(category=><section key={category}><h2>{category}</h2>{treatments.filter(item=>item.category===category).map(item=><Link key={item.slug} href={`/treatments/${item.slug}`} onClick={close}><strong>{item.title}</strong><span>{item.description.split(". ")[0]}.</span></Link>)}</section>)}</details>
    {links.map(link=><Link key={link.href} href={link.href} onClick={close}>{link.label}</Link>)}
    <div className="flex items-center gap-3 py-4"><a href="https://www.instagram.com/lusso_medspa?stkn=MWxhZDI0Ymt4M28zNw==" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-400/60"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".7" fill="currentColor"/></svg></a><a href="https://www.facebook.com/people/Lusso-Medspa/pfbid02EeZRvKyP6V9aXc8P2NS2qo3MdyjDjQwLqc6LMoLgt314T57yKzMQr6KxWGghSmuUl/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-400/60"><svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true"><path d="M14 21v-8h2.7l.4-3H14V8c0-.9.3-1.5 1.6-1.5H17V3.8c-.3 0-1.2-.1-2.3-.1-2.5 0-4.2 1.5-4.2 4.3v2H8v3h2.5v8z"/></svg></a></div>
    <a href="tel:+19166644490">Call us at: {siteConfig.phone}</a>
  </nav>}
 </header>;
}
