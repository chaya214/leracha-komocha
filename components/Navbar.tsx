// רכיב ניווט עליון
'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, PackageCheck, Sparkles } from 'lucide-react';

const EMAIL = 'daf1gmara@gmail.com';
const WHATSAPP_URL = 'https://chat.whatsapp.com/J0mNOamOgjFIOAbePx8XoR';

const NAV_LINK_CLASS = 'group relative py-2 transition-colors hover:text-[#c5a059]';
const UNDERLINE_CLASS =
  'absolute bottom-0 right-0 h-0.5 w-0 bg-[#c5a059] transition-all duration-300 group-hover:w-full';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 z-50 w-full border-b border-[#c5a059]/25 bg-white/90 shadow-[0_12px_30px_rgba(42,26,26,0.08)] backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-6">
        {/* ימין: לוגו ושם האתר (ראשון ב-DOM, ולכן בצד ימין ב-RTL) */}
        <Link href="/" className="group flex shrink-0 items-center gap-3">
          <div className="relative h-11 w-11 overflow-hidden rounded-full border-2 border-[#c5a059] bg-[#fdfaf6] shadow-md transition-transform group-hover:scale-105">
            <img src="/logo.png" alt="לרעך כמוך - בין אדם לחברו" className="h-full w-full object-cover" />
          </div>
          <div className="flex flex-col items-end">
            <span className="text-xl font-black tracking-tight text-[#800000] md:text-2xl">
              לרעך <span className="text-[#c5a059]">כמוך</span>
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#c5a059]">
              בין אדם לחברו
            </span>
          </div>
        </Link>

        {/* מרכז: קישורים (מסך גדול) */}
        <div className="hidden items-center gap-6 text-sm font-bold text-[#800000] lg:flex">
          <Link href="/" className={NAV_LINK_CLASS}>
            בית
            <span className={UNDERLINE_CLASS} />
          </Link>

          <Link href="/#join-newsletter" className={NAV_LINK_CLASS}>
            הירשמו להלכה במייל
            <span className={UNDERLINE_CLASS} />
          </Link>

          <a href="#donation-section" className={NAV_LINK_CLASS}>
            שותפות בכולל
            <span className={UNDERLINE_CLASS} />
          </a>

          <Link href="/halacha-package" className={NAV_LINK_CLASS}>
            ערכה להלכה יומית
            <span className={UNDERLINE_CLASS} />
          </Link>

          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className={NAV_LINK_CLASS}>
            קישור לקבוצת הוואטסאפ
            <span className={UNDERLINE_CLASS} />
          </a>
        </div>

        {/* שמאל: מייל וכפתור הרשמה */}
        <div className="flex items-center gap-2">
          <Link
            href="/halacha-package"
            aria-label="בקשת ערכה להלכה היומית"
            className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#c5a059]/40 bg-[#fffaf0] px-3 text-xs font-black text-[#800000] lg:hidden"
          >
            <PackageCheck size={14} className="text-[#c5a059]" />
            ערכה
          </Link>

          <a
            href={`mailto:${EMAIL}`}
            aria-label={`שלחו מייל לכתובת ${EMAIL}`}
            className="hidden items-center gap-2 rounded-full border border-[#c5a059]/40 bg-[#fffaf0] px-4 py-2.5 text-xs font-bold text-[#800000] transition-colors hover:border-[#c5a059] hover:text-[#c5a059] xl:flex"
          >
            <Mail size={14} className="text-[#c5a059]" />
            <span dir="ltr">{EMAIL}</span>
          </a>

          <a
            href={`mailto:${EMAIL}`}
            aria-label="שלחו מייל"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c5a059]/40 bg-[#fffaf0] text-[#800000] lg:hidden"
          >
            <Mail size={16} className="text-[#c5a059]" />
          </a>

          <Link
            href="/#join-newsletter"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#c5a059] via-[#e8cf97] to-[#b08d4b] px-4 py-2.5 text-xs font-black text-[#2c1a1a] shadow-[0_10px_25px_rgba(197,160,89,0.25)] transition-transform hover:-translate-y-0.5 md:px-5 md:py-3"
          >
            <Sparkles size={14} className="text-[#800000]" />
            <span className="sm:hidden">הירשמו</span>
            <span className="hidden sm:inline">הירשמו עכשיו</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}