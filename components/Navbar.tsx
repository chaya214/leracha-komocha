// רכיב ניווט עליון
'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Sparkles } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 z-50 w-full border-b border-[#c5a059]/25 bg-white/88 backdrop-blur-md shadow-[0_12px_30px_rgba(42,26,26,0.08)]">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-6">
        <div className="flex items-center gap-3">
          <a
            href="#join-newsletter"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#c5a059] via-[#e8cf97] to-[#b08d4b] px-5 py-3 text-xs font-black text-[#2c1a1a] shadow-[0_10px_25px_rgba(197,160,89,0.25)] transition-transform hover:-translate-y-0.5"
          >
            <Sparkles size={14} className="text-[#800000]" />
            הצטרפות למייל
          </a>
        </div>

        <div className="hidden items-center gap-8 text-sm font-bold text-[#800000] md:flex">
          <Link href="/" className="group relative py-2 transition-colors hover:text-[#c5a059]">
            בית
            <span className="absolute bottom-0 right-0 h-0.5 w-0 bg-[#c5a059] transition-all group-hover:w-full" />
          </Link>
          
          <a
            href="https://chat.whatsapp.com/J0mNOamOgjFIOAbePx8XoR"
            target="_blank"
            rel="noreferrer"
            className="group relative py-2 transition-colors hover:text-[#c5a059]"
          >
            וואטסאפ יומי
            <span className="absolute bottom-0 right-0 h-0.5 w-0 bg-[#c5a059] transition-all group-hover:w-full" />
          </a>
        </div>

        <Link href="/" className="group flex items-center gap-3">
          <div className="relative h-11 w-11 overflow-hidden rounded-full border-2 border-[#c5a059] bg-[#fdfaf6] shadow-md transition-transform group-hover:scale-105">
            <Image src="/logo.png" alt="לרעך כמוך - בין אדם לחברו" fill className="object-cover" />
          </div>
          <div className="flex flex-col items-end">
            <span className="text-2xl font-black tracking-tight text-[#800000]">
              לרעך <span className="text-[#c5a059]">כמוך</span>
            </span>
            <span className="text-[10px] font-bold tracking-[0.25em] text-[#c5a059] uppercase">
              בין אדם לחברו
            </span>
          </div>
        </Link>
      </div>
    </nav>
  );
}
