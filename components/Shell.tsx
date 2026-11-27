'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
const links = [{href:'/',label:'Home'},{href:'/projects',label:'Projects'},{href:'/about',label:'About'},{href:'/skills',label:'Skills'},{href:'/contact',label:'Contact'}];
export default function Shell({children}:{children:React.ReactNode}) {
 const path=usePathname(); const [open,setOpen]=useState(false);
 return <><header className="topbar"><Link href="/" className="brand"><span className="brand-mark">MR</span><span>MUAZZAM<span className="brand-dot">.</span></span></Link><button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button><nav className={open?'nav nav-open':'nav'}>{links.map(l=><Link key={l.href} href={l.href} onClick={()=>setOpen(false)} className={path===l.href?'active':''}>{l.label}</Link>)}<a className="nav-cta" href="mailto:hello@muazzam.dev">Let's talk <ArrowUpRight size={14}/></a></nav></header><main>{children}</main><footer className="footer"><span>© {new Date().getFullYear()} Muazzam Rana</span><span>DESIGNED TO THINK DIFFERENT<span className="brand-dot">.</span></span><a href="mailto:hello@muazzam.dev">GET IN TOUCH ↗</a></footer></>;
}