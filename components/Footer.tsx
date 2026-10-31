

'use client';

import React from 'react';
import { Mail, Phone, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#2c1a1a] text-white pt-16 pb-8 border-t-4 border-[#800000]">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 mb-12 text-center md:text-right">
        
        <div className="space-y-4">
          <h3 className="text-2xl font-black text-[#c5a059]">לרעך כמוך</h3>
          <p className="text-white/80 text-sm leading-relaxed">
            המרכז העולמי להפצת הלכות בין אדם לחברו והחזקת כולל הערב לעילוי נשמת.
          </p>
        </div>

        <div className="space-y-4">
          <h4 className="text-base font-bold border-b border-white/10 pb-2">יצירת קשר מהירה</h4>
          <ul className="space-y-2 text-sm text-white/80">
            <li className="flex items-center justify-center md:justify-start gap-2">
              <Phone size={16} className="text-[#c5a059]" />
              <span dir="ltr">052-7605940</span>
            </li>
            <li className="flex items-center justify-center md:justify-start gap-2">
              <Mail size={16} className="text-[#c5a059]" />
              <span>daf1gmara@gmail.com</span>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-base font-bold border-b border-white/10 pb-2">שמירת הלשון והפצת התורה</h4>
          <p className="text-xs text-white/70 leading-relaxed">
            "מי האיש החפץ חיים... נצור לשונך מרע ושפתיך לדבר מרמה." הצטרפו עוד היום למעגל הלומדים והזוכים.
          </p>
        </div>

      </div>

      <div className="border-t border-white/10 pt-6 text-center text-xs text-white/50">
        <p>© {currentYear} לרעך כמוך. כל הזכויות שמורות.</p>
      </div>
    </footer>
  );
}