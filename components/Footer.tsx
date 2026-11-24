'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, MessageCircle, Heart } from 'lucide-react';

const EMAIL = 'daf1gmara@gmail.com';
const MAILTO_URL = `mailto:${EMAIL}`;
const WHATSAPP_URL = 'https://chat.whatsapp.com/J0mNOamOgjFIOAbePx8XoR';
const BUILDER_URL = 'https://thelobby.co.il/';

const QUICK_LINKS = [
  { label: 'דף הבית', href: '/' },
  { label: 'הירשמו להלכה היומית', href: '/#join-newsletter' },
  { label: 'שותפות בכולל', href: '/#donation-section' },
  { label: 'ערכה להלכה היומית', href: '/halacha-package' },
];

const COLUMN_TITLE_CLASS = 'mb-6 flex items-center justify-center gap-2 text-sm font-black tracking-wide text-white md:justify-start';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#2c1a1a] text-white">
      {/* קו זהב עליון ותאורת רקע עדינה */}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-l from-transparent via-[#c5a059] to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_95%_0%,rgba(197,160,89,0.12),transparent_40%),radial-gradient(circle_at_0%_100%,rgba(128,0,0,0.35),transparent_45%)]" />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-6 pb-14 pt-20 text-center md:grid-cols-3 md:text-right">
        {/* עמודה 1: זהות הארגון */}
        <div className="space-y-5">
          <h3 className="text-3xl font-black text-[#c5a059]">לרעך כמוך</h3>
          <p className="mx-auto max-w-xs text-sm leading-relaxed text-white/75 md:mx-0">
            המרכז העולמי להפצת הלכות בין אדם לחברו.
          </p>
          <span className="mx-auto block h-px w-12 bg-[#c5a059]/60 md:mx-0" />
        </div>

        {/* עמודה 2: ניווט מהיר */}
        <div>
          <h4 className={COLUMN_TITLE_CLASS}>
            <span className="text-[#c5a059]">//</span>
            ניווט מהיר
          </h4>
          <ul className="space-y-3 text-sm">
            {QUICK_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="group inline-flex items-center gap-2 text-white/75 transition-colors hover:text-[#f3e5ab]"
                >
                  <span className="h-px w-0 bg-[#c5a059] transition-all duration-300 group-hover:w-4" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* עמודה 3: יצירת קשר והצטרפות */}
        <div>
          <h4 className={COLUMN_TITLE_CLASS}>
            <span className="text-[#c5a059]">//</span>
            יצירת קשר
          </h4>
          <ul className="space-y-3 text-sm">
            <li>
              <a
                href={MAILTO_URL}
                className="inline-flex items-center gap-3 text-white/75 transition-colors hover:text-[#f3e5ab]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#c5a059]/30 bg-white/5">
                  <Mail size={16} className="text-[#c5a059]" />
                </span>
                <span dir="ltr">{EMAIL}</span>
              </a>
            </li>
            <li>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 text-white/75 transition-colors hover:text-[#f3e5ab]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#c5a059]/30 bg-white/5">
                  <MessageCircle size={16} className="text-[#c5a059]" />
                </span>
                קבוצת הוואטסאפ
              </a>
            </li>
          </ul>

          <p className="mt-6 inline-flex items-center gap-2 text-xs leading-relaxed text-white/65">
            <Heart size={12} className="text-[#c5a059]" />
            הצטרפו עוד היום למעגל הלומדים והזוכים.
          </p>
        </div>
      </div>

      {/* שורה תחתונה: זכויות וחתימה */}
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-6 py-7 md:flex-row">
          <p className="text-xs text-white/55">
            © {currentYear} לרעך כמוך. כל הזכויות שמורות.
          </p>

          <a
            href={BUILDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full border border-[#c5a059]/30 bg-white/5 px-4 py-2 text-xs text-white/75 transition-all hover:border-[#c5a059] hover:bg-white/10"
          >
            <span dir="ltr" className="font-mono text-[10px] tracking-widest text-[#c5a059]">
              // BUILT_BY
            </span>
            <span>
              נבנה על ידי{' '}
              <strong className="font-black text-[#f3e5ab] group-hover:underline">הלובי מערכות</strong>
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}