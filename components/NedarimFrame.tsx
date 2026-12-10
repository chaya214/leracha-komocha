





// "use client";

// import React from 'react';
// import { X } from 'lucide-react';

// interface NedarimFrameProps {
//   amount: number | null;
//   donorName: string;
//   dedication: string;
//   onClose: () => void;
// }

// export default function NedarimFrame({ amount, donorName, dedication, onClose }: NedarimFrameProps) {
//   if (amount === null) return null;

//   const mosadId = "7008763";
//   // שילוב השם וההקדשה יחד שיופיעו לקופאי
//   const fullNameForNedarim = dedication ? `${donorName} - ${dedication}` : donorName;
  
//   // בניית הקישור על בסיס הקישור המדויק שנתת, פלוס הזרקת השם והסכום דינמית
//   const nedarimUrl = `https://www.matara.pro/nedarimplus/online/?mosad=${mosadId}&Groupe=%D7%94%D7%A7%D7%9E%D7%AA%20%D7%9B%D7%95%D7%9C%D7%9C%20%D7%9C%D7%A2%22%D7%A0%20%D7%A8%27%20%D7%99%D7%A6%D7%97%D7%A7%20%D7%90%D7%99%D7%99%D7%96%D7%99%D7%A7%20%D7%9E%D7%A0%D7%A6%D7%A8&language=he&Amount=${amount}&ClientName=${encodeURIComponent(fullNameForNedarim || 'מוקיר תורה')}`;

//   return (
//     <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 bg-black/80 backdrop-blur-sm">
      
//       {/* שכבת רקע כהה שסוגרת את המודאל בלחיצה מחוץ לחלון */}
//       <div className="absolute inset-0 cursor-pointer" onClick={onClose} />

//       {/* חלון התשלום הצף */}
//       <div className="relative w-full max-w-4xl bg-[#0b1424] border border-slate-800 rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.5)] flex flex-col h-[85vh] max-h-[800px] z-10 text-right animate-scale-up" dir="rtl">
        
//         {/* בר עליון ניהולי של החלון הצף */}
//         <div className="bg-[#090f1b] px-6 py-4 border-b border-amber-500/20 flex items-center justify-between">
//           <div className="flex items-center gap-2">
//             <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse shadow-[0_0_10px_rgba(251,191,36,0.8)]"></span>
//             <span className="text-sm font-bold text-slate-200">
//               קופת תשלום מאובטחת: שותפות בסך ₪{amount}
//             </span>
//           </div>
          
//           <button 
//             onClick={onClose}
//             className="text-slate-400 hover:text-white transition-colors bg-slate-800/80 hover:bg-slate-700 p-2 rounded-xl flex items-center justify-center cursor-pointer"
//             aria-label="סגור חלון"
//           >
//             <X size={20} />
//           </button>
//         </div>

//         {/* ה-Iframe נטען פה בפנים */}
//         <div className="w-full flex-1 bg-white relative">
//           <iframe 
//             src={nedarimUrl}
//             className="w-full h-full border-none absolute inset-0"
//             title="קופת תשלום נדרים פלוס"
//             allow="payment"
//           />
//         </div>
//       </div>
//     </div>
//   );
// }


'use client';

import React, { useEffect, useRef, useState } from 'react';

interface NedarimFrameProps {
  amount: number | null;
  donorName: string;
  dedication: string;
  donationType: 'kollel' | 'halacha';
  wantsPackage: boolean;
  packageAddress: string;
  contactEmail: string;
  contactPhone: string;
  requestId: string;
  paymentType?: 'one_time' | 'monthly';
}

const MOSAD_ID = '7019850';
const API_VALID = '2SScVz7lA8';

export default function NedarimFrame({
  amount,
  donorName,
  dedication,
  donationType,
  wantsPackage,
  packageAddress,
  contactEmail,
  contactPhone,
  requestId,
  paymentType = 'one_time',
}: NedarimFrameProps) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [frameHeight, setFrameHeight] = useState(900);
  const selectedAmount = amount && amount > 0 ? amount : 100;
  const cleanText = (value: string) =>
    value
      .replace(/[<>]/g, '')
      .replace(/&#/gi, '')
      .replace(/https?:\/\/|www\.|<img|src=/gi, '')
      .trim();
  const clientName = cleanText(donorName) || 'שותף תורה';
  const dedicationText = cleanText(dedication);
  const groupName = donationType === 'kollel'
    ? 'תרומה לכולל לרעך כמוך'
    : 'תרומה להלכה יומית והערכה';
  const commentParts = [dedicationText, wantsPackage ? 'בקשת ערכה לבית' : ''].filter(Boolean);

  const nedarimUrl = 'https://www.matara.pro/nedarimplus/iframe/v3/?language=he';

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== 'https://www.matara.pro') return;
      if (typeof event.data !== 'object' || event.data === null) return;
      if (event.data.Name === 'Height' && Number.isFinite(Number(event.data.Value))) {
        setFrameHeight(Math.max(700, Number(event.data.Value) + 15));
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const requestHeight = () => {
    if (!frameRef.current?.contentWindow) return;
    frameRef.current.contentWindow.postMessage({ Name: 'GetHeight' }, 'https://www.matara.pro');
    frameRef.current?.contentWindow?.postMessage({
      Name: 'StartPayment',
      Value: {
        Mosad: MOSAD_ID,
        ApiValid: API_VALID,
        PaymentType: paymentType === 'monthly' ? 'HK' : 'Ragil',
        Amount: String(selectedAmount),
        Currency: '1',
        Tashlumim: paymentType === 'monthly' ? '' : '1',
        FirstName: clientName,
        Phone: wantsPackage ? cleanText(contactPhone) : '',
        Mail: wantsPackage ? cleanText(contactEmail).toLowerCase() : '',
        Street: wantsPackage ? cleanText(packageAddress) : '',
        Groupe: groupName,
        Comment: commentParts.join(' | ').slice(0, 300),
        Param2: requestId,
        ButtonText: paymentType === 'monthly' ? 'הצטרפות למנוי' : 'תרומה',
      },
    }, 'https://www.matara.pro');
  };

  return (
    <div id="inline-payment" className="mt-8 overflow-hidden rounded-2xl border border-secondary/25 bg-white" dir="rtl">
      <div className="border-b border-secondary/20 bg-primary px-5 py-4 text-right">
        <div className="flex items-center gap-2 text-sm font-bold text-white">
          <span className="h-2.5 w-2.5 rounded-full bg-success" />
          {paymentType === 'monthly' ? 'מנוי חודשי מאובטח' : 'תשלום מאובטח'}: ₪{selectedAmount}
        </div>
      </div>
      <iframe
        ref={frameRef}
        src={nedarimUrl}
        title="תשלום מאובטח בנדרים פלוס"
        allow="payment"
        onLoad={requestHeight}
        className="block w-full border-0"
        style={{ height: frameHeight }}
        scrolling="no"
      />
    </div>
  );
}