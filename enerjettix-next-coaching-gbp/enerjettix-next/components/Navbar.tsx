
'use client';
import Link from 'next/link';
import { useState } from 'react';
import clsx from 'clsx';

export default function Navbar(){
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 backdrop-blur bg-[rgba(6,10,18,.75)]">
      <div className="container flex items-center justify-between py-3">
        <Link href="/" className="flex items-center gap-3 font-extrabold">
          <img src="/logo.png" alt="Enerjettix Get.Fit" className="w-9 h-9" />
          <span>Enerjettix<span className="text-brand">•</span>Get.Fit</span>
        </Link>
        <nav className={clsx("gap-5 items-center hidden md:flex", open && "flex")}>
          <Link href="/coaching">Coaching</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/#bmi">BMI</Link>
          <Link href="/checkout" className="btn text-sm px-3 py-2">Join</Link>
        </nav>
        <button className="md:hidden" onClick={()=>setOpen(!open)} aria-label="Toggle menu">
          <div className="w-6 h-[2px] bg-white mb-1"></div>
          <div className="w-6 h-[2px] bg-white mb-1"></div>
          <div className="w-6 h-[2px] bg-white"></div>
        </button>
      </div>
    </header>
  );
}
