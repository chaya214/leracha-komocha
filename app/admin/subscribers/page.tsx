'use client';

import { useEffect, useState } from 'react';
import { Mail, Phone, UserRound, Clock3, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

type Subscriber = {
  _id: string;
  name: string;
  email?: string;
  whatsapp?: string;
  source?: string;
  createdAt?: string;
};

export default function SubscribersManagementPage() {
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/newsletter')
      .then((response) => response.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setSubscribers(data);
        }
      })
      .catch((error) => console.error('Failed to fetch subscribers:', error))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-[#f8f9fa] pt-32 pb-20 px-6" dir="rtl">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-black tracking-[0.2em] text-[#c5a059]">ניהול</p>
            <h1 className="mt-3 text-4xl font-black text-[#800000]">רשימת תפוצה</h1>
          </div>

          <Link
            href="/admin"
            className="inline-flex items-center gap-2 rounded-full border border-[#c5a059]/30 bg-white px-5 py-3 text-sm font-bold text-[#800000] shadow-sm transition hover:bg-[#f9f1df]"
          >
            <ArrowLeft size={16} />
            חזרה לפאנל
          </Link>
        </header>

        <div className="mb-6 rounded-[2rem] border border-[#c5a059]/20 bg-white p-5 shadow-sm">
          <span className="text-lg font-black text-[#800000]">סה"כ רשומים: {subscribers.length}</span>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#c5a059] border-t-[#800000]" />
          </div>
        ) : subscribers.length === 0 ? (
          <div className="rounded-[2rem] border border-dashed border-[#c5a059]/50 bg-white p-10 text-center text-[#4b2f2f]">
            עדיין אין רשומים ברשימת התפוצה.
          </div>
        ) : (
          <div className="grid gap-5">
            {subscribers.map((subscriber) => (
              <div key={subscriber._id} className="rounded-[2rem] border border-[#c5a059]/20 bg-white p-6 shadow-sm">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f6ebd4] text-[#800000]">
                      <UserRound size={22} />
                    </div>
                    <div>
                      <h2 className="text-xl font-black text-[#800000]">{subscriber.name || 'לומד/ת'}</h2>
                      <div className="mt-1 text-sm text-[#5b403e]">מקור: {subscriber.source || 'דף הבית'}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 rounded-full bg-[#f7f0df] px-3 py-2 text-xs font-bold text-[#71510d]">
                    <Clock3 size={14} />
                    {subscriber.createdAt ? new Date(subscriber.createdAt).toLocaleDateString('he-IL') : 'לא ידוע'}
                  </div>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl bg-[#faf7f2] p-4">
                    <div className="mb-2 flex items-center gap-2 text-sm font-black text-[#800000]">
                      <Mail size={16} className="text-[#c5a059]" />אימייל
                    </div>
                    <div className="text-base text-[#3d2f2f]">{subscriber.email || '—'}</div>
                  </div>

                  <div className="rounded-2xl bg-[#faf7f2] p-4">
                    <div className="mb-2 flex items-center gap-2 text-sm font-black text-[#800000]">
                      <Phone size={16} className="text-[#c5a059]" />וואטסאפ
                    </div>
                    <div className="text-base text-[#3d2f2f]">{subscriber.whatsapp || '—'}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
