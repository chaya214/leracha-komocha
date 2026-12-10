'use client';

import { useEffect, useState } from 'react';
import { ArrowLeft, Clock3, Mail, MapPin, PackageCheck, Phone, UserRound } from 'lucide-react';
import Link from 'next/link';

type DonationRequest = {
  _id: string;
  donationType: 'kollel' | 'halacha';
  orderType?: 'donation' | 'free_package' | 'monthly_package';
  amount: number;
  donorName?: string;
  dedication?: string;
  wantsPackage: boolean;
  deliveryMethod?: 'pickup' | 'delivery';
  packageAddress?: string;
  contactEmail?: string;
  contactPhone?: string;
  createdAt?: string;
};

export default function DonationRequestsPage() {
  const [requests, setRequests] = useState<DonationRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/donation-request')
      .then((response) => response.json())
      .then((data) => Array.isArray(data) && setRequests(data))
      .catch((error) => console.error('Failed to fetch donation requests:', error))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-[#f8f9fa] px-6 pb-20 pt-32" dir="rtl">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-black tracking-[0.2em] text-[#c5a059]">ניהול</p>
            <h1 className="mt-3 text-4xl font-black text-[#800000]">בקשות תרומה וערכות</h1>
          </div>
          <Link href="/admin" className="inline-flex items-center gap-2 rounded-full border border-[#c5a059]/30 bg-white px-5 py-3 text-sm font-bold text-[#800000] shadow-sm">
            <ArrowLeft size={16} />חזרה לפאנל
          </Link>
        </header>

        <div className="mb-6 rounded-[2rem] border border-[#c5a059]/20 bg-white p-5 shadow-sm">
          <span className="text-lg font-black text-[#800000]">סה״כ בקשות: {requests.length}</span>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#c5a059] border-t-[#800000]" />
          </div>
        ) : requests.length === 0 ? (
          <div className="rounded-[2rem] border border-dashed border-[#c5a059]/50 bg-white p-10 text-center text-[#4b2f2f]">
            עדיין לא התקבלו בקשות תרומה.
          </div>
        ) : (
          <div className="grid gap-5">
            {requests.map((request) => (
              <article key={request._id} className="rounded-[2rem] border border-[#c5a059]/20 bg-white p-6 shadow-sm">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f6ebd4] text-[#800000]">
                      <UserRound size={22} />
                    </div>
                    <div>
                      <h2 className="text-xl font-black text-[#800000]">{request.donorName || 'תורם/ת אנונימ/ית'}</h2>
                      <p className="mt-1 text-sm text-[#5b403e]">
                        {request.orderType === 'free_package'
                          ? 'בקשת ערכה ללא תשלום'
                          : request.orderType === 'monthly_package'
                            ? `מנוי חודשי לערכה · ₪${request.amount} · ${request.deliveryMethod === 'delivery' ? 'משלוח לבית' : 'איסוף מנקודת תפוצה'}`
                            : `${request.donationType === 'kollel' ? 'תרומה לכולל' : 'הלכה יומית והערכה'} · ₪${request.amount}`}
                      </p>
                    </div>
                  </div>
                  <div className={`inline-flex items-center gap-2 self-start rounded-full px-3 py-2 text-xs font-bold ${request.wantsPackage ? 'bg-[#eaf6ed] text-[#246b34]' : 'bg-[#f2f2f2] text-[#666]'}`}>
                    {request.wantsPackage ? <PackageCheck size={14} /> : null}
                    {request.wantsPackage ? 'רוצה ערכה לבית' : 'לא ביקש ערכה לבית'}
                  </div>
                </div>

                {request.dedication ? (
                  <p className="mt-5 rounded-2xl bg-[#faf7f2] p-4 text-sm text-[#3d2f2f]"><strong>הקדשה:</strong> {request.dedication}</p>
                ) : null}

                {request.wantsPackage && (
                  <div className="mt-5 grid gap-4 md:grid-cols-3">
                    <div className="rounded-2xl bg-[#faf7f2] p-4">
                      <div className="mb-2 flex items-center gap-2 text-sm font-black text-[#800000]"><Mail size={16} />מייל</div>
                      <div className="break-all text-sm">{request.contactEmail || '—'}</div>
                    </div>
                    <div className="rounded-2xl bg-[#faf7f2] p-4">
                      <div className="mb-2 flex items-center gap-2 text-sm font-black text-[#800000]"><Phone size={16} />טלפון</div>
                      <div className="text-sm">{request.contactPhone || '—'}</div>
                    </div>
                    <div className="rounded-2xl bg-[#faf7f2] p-4">
                      <div className="mb-2 flex items-center gap-2 text-sm font-black text-[#800000]"><MapPin size={16} />כתובת</div>
                      <div className="text-sm">
                        {request.deliveryMethod === 'pickup'
                          ? 'איסוף מנקודת תפוצה'
                          : request.packageAddress || '—'}
                      </div>
                    </div>
                  </div>
                )}

                <div className="mt-5 flex items-center gap-2 text-xs font-bold text-[#71510d]">
                  <Clock3 size={14} />
                  {request.createdAt ? new Date(request.createdAt).toLocaleString('he-IL') : 'תאריך לא ידוע'}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
