
// 'use client';

// import React, { useState } from 'react';
// import Image from 'next/image';
// import {
//   MessageCircle,
//   Video,
//   Sun,
//   ShieldCheck,
//   Heart,
//   Smartphone,
//   BookOpen,
//   Users,
//   Star,
//   Quote,
//   Check,
//   Mail,
// } from 'lucide-react';
// import NedarimFrame from '@/components/NedarimFrame';

// /* ============================================================
//    הגדרות קבועות - תוכן וקישורים
//    ============================================================ */

// const WHATSAPP_URL = 'https://chat.whatsapp.com/J0mNOamOgjFIOAbePx8XoR';
// const AMOUNTS = [100, 180, 360, 720];

// const IMAGES = {
//   logo: '/logo.png',
//   series: '/סדרת הספרים.png',
// };

// const HALACHA_SCREENS = [
//   { src: '/halacha-yomit (5).png', alt: 'דוגמה להלכה היומית - מסך ראשון' },
//   { src: '/halacha-yomit (2).png', alt: 'דוגמה להלכה היומית - מסך שני' },
//   { src: '/halacha-yomit (7).png', alt: 'דוגמה להלכה היומית - מסך שלישי' },
//   { src: '/halacha-yomit (11).png', alt: 'דוגמה להלכה היומית - מסך רביעי' },
//   { src: '/halacha-yomit (9).png', alt: 'דוגמה להלכה היומית - מסך חמישי' },
// ];

// const FEATURES = [
//   {
//     icon: Sun,
//     title: 'הלכה יומית',
//     text: 'הלכה קצרה ומעשית שמגיעה אליכם מדי יום.',
//   },
//   {
//     icon: MessageCircle,
//     title: 'דוגמא מעשית',
//     text: 'דוגמא מעשית מחיי היום יום בהלכות בין אדם לחברו, בהתאם להלכה.',
//   },
//   {
//     icon: Video,
//     title: 'המחשה וויזואלית',
//     text: 'ההלכות מסודרות בצורה בהירה המסבירה את הנאמר .',
//   },
// ];

// const STEPS = [
//   { n: '1', title: 'מצטרפים', text: 'מצטרפים לערוץ ההלכה היומית בוואטסאפ או במייל.' },
//   { n: '2', title: 'מקבלים הלכה', text: 'הלכה קצרה ופשוטה מגיעה אליכם מדי יום.' },
//   { n: '3', title: 'לומדים ומתקדמים', text: 'הלכות מומחשות וברורות, שתוכלו לקרוא כל יום בצורה ברורה ומענינת.' },
// ];

// const TESTIMONIALS = [
//   {
//     quote: 'ההלכה היומית בוואטסאפ פשוט תענוג. קצרה, בהירה, מוגשת בצורה נקייה ונותנת המון לכל היום.',
//     name: 'ר\' אברהם מילר',
//     place: 'ירושלים',
//   },
//   {
//     quote: 'זכיתי להצטרף למבצע שמירת הלשון ולתמוך בכולל הערב. אין זכות עצומה מזו להרים את קרן התורה בעם ישראל.',
//     name: 'משפחת כהן',
//     place: 'בני ברק',
//   },
//   {
//     quote: 'הספרים של \'לרעך כמוך\' יושבים אצלי על השולחן כל הזמן וכולם לומדים מהם. העיצוב והבהירות פשוט אין דברים כאלה.',
//     name: 'יצחק ש.',
//     place: 'בית שמש',
//   },
// ];

// const FIELD_CLASS =
//   'w-full rounded-2xl border border-secondary/30 bg-[#fffdfb] px-4 py-3.5 text-right text-foreground outline-none transition placeholder:text-foreground/40 focus:border-secondary focus:ring-4 focus:ring-secondary/15';

// const LABEL_CLASS = 'mb-2 block text-sm font-bold text-primary';

// /* ============================================================
//    רכיבי עזר
//    ============================================================ */

// function SectionHeader({
//   eyebrow,
//   title,
//   description,
//   light = false,
// }: {
//   eyebrow: string;
//   title: string;
//   description?: string;
//   light?: boolean;
// }) {
//   return (
//     <div className="mx-auto mb-14 max-w-2xl text-center">
//       <div className={`mb-4 inline-flex items-center gap-3 text-sm font-bold tracking-[0.2em] ${light ? 'text-secondary' : 'text-accent'}`}>
//         <span className="h-px w-8 bg-secondary" />
//         {eyebrow}
//         <span className="h-px w-8 bg-secondary" />
//       </div>
//       <h2 className={`mb-4 text-3xl font-black leading-tight md:text-4xl ${light ? 'text-white' : 'text-primary'}`}>
//         {title}
//       </h2>
//       {description && (
//         <p className={`text-lg leading-relaxed ${light ? 'text-white/80' : 'text-foreground/75'}`}>
//           {description}
//         </p>
//       )}
//     </div>
//   );
// }

// /* ============================================================
//    הדף
//    ============================================================ */

// export default function HomePage() {
//   const [selectedAmount, setSelectedAmount] = useState<number>(180);
//   const [customAmount, setCustomAmount] = useState('');
//   const [donorName, setDonorName] = useState('');
//   const [dedication, setDedication] = useState('');
//   const [paymentAmount, setPaymentAmount] = useState<number | null>(null);
//   const [newsletterName, setNewsletterName] = useState('');
//   const [newsletterEmail, setNewsletterEmail] = useState('');
//   const [newsletterWhatsapp, setNewsletterWhatsapp] = useState('');
//   const [newsletterSubmitting, setNewsletterSubmitting] = useState(false);
//   const [newsletterMessage, setNewsletterMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

//   const finalAmount = customAmount ? Number(customAmount) : selectedAmount;
//   const isAmountValid = Number.isFinite(finalAmount) && finalAmount > 0;

//   const openPayment = () => {
//     if (!isAmountValid) return;
//     setPaymentAmount(finalAmount);
//   };

//   const handleNewsletterSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
//     event.preventDefault();
//     setNewsletterMessage(null);

//     const payload = {
//       name: newsletterName,
//       email: newsletterEmail,
//       whatsapp: newsletterWhatsapp,
//       source: 'homepage',
//     };

//     setNewsletterSubmitting(true);
//     try {
//       const response = await fetch('/api/newsletter', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(payload),
//       });

//       const data = await response.json();
//       if (!response.ok) {
//         throw new Error(data?.error || 'ההרשמה נכשלה');
//       }

//       setNewsletterMessage({ type: 'success', text: data?.message || 'נרשמת בהצלחה לרשימת התפוצה' });
//       setNewsletterName('');
//       setNewsletterEmail('');
//       setNewsletterWhatsapp('');
//     } catch (error) {
//       const message = error instanceof Error ? error.message : 'ההרשמה נכשלה';
//       setNewsletterMessage({ type: 'error', text: message });
//     } finally {
//       setNewsletterSubmitting(false);
//     }
//   };

//   return (
//     <div className="overflow-hidden pb-24 md:pb-0">
//       {/* ================= HERO ================= */}
//       <section className="relative overflow-hidden bg-primary text-white">
//         <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(197,160,89,0.28),transparent_45%),radial-gradient(circle_at_10%_90%,rgba(197,160,89,0.18),transparent_40%)]" />
//         <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-l from-transparent via-secondary to-transparent" />

//         <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 pb-24 pt-36 md:grid-cols-12 md:pb-32 md:pt-44">
//           <div className="space-y-7 text-center md:col-span-7 md:text-right">
//             <span className="inline-flex items-center gap-2 rounded-full border border-secondary/50 bg-white/5 px-4 py-1.5 text-xs font-bold tracking-[0.18em] text-secondary backdrop-blur">
//               המרכז להלכות בין אדם לחברו
//             </span>

//             <h1 className="text-6xl font-black leading-[1.05] text-white md:text-7xl">
//               לרעך <span className="text-gradient-gold">כמוך</span>
//             </h1>

//             <p className="mx-auto max-w-xl text-lg leading-relaxed text-white/85 md:mx-0 md:text-xl">
//               הלכות בין אדם לחברו בשפה ברורה ונגישה. שאלות ותשובות, הלכה יומית
//               ושיעורים, כדי שנדע איך לנהוג בכל יום מחדש.
//             </p>

//             <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-bold text-white/90 md:justify-start">
//               {['הלכה יומית', 'שאלות ותשובות'].map((item) => (
//                 <li key={item} className="flex items-center gap-2">
//                   <span className="flex h-5 w-5 items-center justify-center rounded-full bg-secondary text-primary">
//                     <Check size={12} strokeWidth={3} />
//                   </span>
//                   {item}
//                 </li>
//               ))}
//             </ul>

//             <div className="flex flex-col justify-center gap-4 pt-2 sm:flex-row md:justify-start">
//               <a
//                 href={WHATSAPP_URL}
//                 target="_blank"
//                 rel="noreferrer"
//                 className="group inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-8 py-4 font-black text-primary shadow-[0_10px_30px_rgba(197,160,89,0.35)] transition-all hover:-translate-y-0.5 hover:bg-[#d4b273]"
//               >
//                 <Smartphone size={18} />
//                 הצטרפו להלכה היומית
//               </a>
//               <a
//                 href="#donation-section"
//                 className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/40 px-8 py-4 font-bold text-white transition-all hover:border-secondary hover:text-secondary"
//               >
//                 <Heart size={18} />
//                 שותפות בכולל
//               </a>
//             </div>
//           </div>

//           <div className="relative mx-auto w-full max-w-sm md:col-span-5 md:max-w-md">
//             <div className="absolute -inset-8 rounded-[3rem] bg-secondary/25 blur-3xl" />
//             <div className="relative rounded-[2.25rem] border border-secondary/50 bg-gradient-to-b from-[#fffdf5] to-[#f3e5ab] p-4 shadow-2xl">
//               <div className="rounded-[1.75rem] border border-secondary/30 bg-white p-8">
//                 <Image
//                   src={IMAGES.logo}
//                   alt="לוגו לרעך כמוך"
//                   width={800}
//                   height={800}
//                   priority
//                   className="h-auto w-full"
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

      

//       {/* ================= BENEFITS ================= */}
//       <section className="bg-white py-24">
//         <div className="mx-auto max-w-6xl px-6">
//           <SectionHeader
//             eyebrow="מה תמצאו כאן"
//             title="לימוד הלכה שמלווה אתכם יום-יום"
//           />

//           <div className="grid gap-8 md:grid-cols-3">
//             {FEATURES.map((f, i) => (
//               <div
//                 key={f.title}
//                 className="group relative overflow-hidden rounded-[2rem] border border-secondary/20 bg-background p-8 transition-all duration-300 hover:-translate-y-1 hover:border-secondary/60 hover:shadow-[0_20px_50px_rgba(128,0,0,0.10)]"
//               >
//                 <span className="absolute -top-4 -left-2 text-[7rem] font-black leading-none text-secondary/10 select-none">
//                   {i + 1}
//                 </span>
//                 <div className="relative mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-secondary shadow-lg transition-transform duration-300 group-hover:scale-105">
//                   <f.icon size={28} />
//                 </div>
//                 <h3 className="relative mb-3 text-xl font-black text-primary">{f.title}</h3>
//                 <p className="relative leading-relaxed text-foreground/75">{f.text}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ================= DAILY HALACHA ================= */}
//       <section className="bg-background py-24">
//         <div className="mx-auto max-w-6xl px-6">
//           <div className="mb-16 grid items-center gap-12 md:grid-cols-2">
//             <div className="space-y-5 text-center md:text-right">
//               <p className="text-sm font-bold tracking-[0.2em] text-accent">הלכה יומית</p>
//               <h2 className="text-3xl font-black leading-tight text-primary md:text-4xl">
//                 הלכה אחת ביום, שנשמרת לכל היום
//               </h2>
//               <p className="text-lg leading-relaxed text-foreground/80">
//                 ההלכה היומית מגיעה אליכם בצורה קצרה וברורה, כך שאפשר לקרוא אותה בדקה
//                 ולהתחיל את היום עם מחשבה טובה ומעשה נכון.
//               </p>
//             </div>

//             <ol className="relative space-y-6 text-right">
//               <span className="absolute bottom-6 right-5 top-6 w-px bg-secondary/40" />
//               {STEPS.map((s) => (
//                 <li key={s.n} className="relative flex items-start gap-5">
//                   <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-black text-secondary shadow-md ring-4 ring-background">
//                     {s.n}
//                   </span>
//                   <div className="pt-1">
//                     <h4 className="mb-1 text-lg font-black text-primary">{s.title}</h4>
//                     <p className="leading-relaxed text-foreground/70">{s.text}</p>
//                   </div>
//                 </li>
//               ))}
//             </ol>
//           </div>

//           <div className="grid grid-cols-2 gap-5 md:grid-cols-5 md:gap-6">
//             {HALACHA_SCREENS.map((img, i) => (
//               <div
//                 key={img.src}
//                 className={`group rounded-[1.75rem] border border-secondary/30 bg-white p-2.5 shadow-[0_15px_40px_rgba(44,26,26,0.12)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_25px_50px_rgba(128,0,0,0.18)] ${
//                   i % 2 === 1 ? 'md:translate-y-6' : ''
//                 }`}
//               >
//                 <Image
//                   src={img.src}
//                   alt={img.alt}
//                   width={800}
//                   height={800}
//                   className="h-auto w-full rounded-2xl"
//                 />
//               </div>
//             ))}
//           </div>

//           <div className="mt-16 text-center">
//             <a
//               href={WHATSAPP_URL}
//               target="_blank"
//               rel="noreferrer"
//               className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-9 py-4 font-bold text-white shadow-lg shadow-[#25d366]/30 transition-all hover:-translate-y-0.5 hover:bg-[#1ebe5b]"
//             >
//               <MessageCircle size={18} />
//               הצטרפו לערוץ ההלכה היומית
//             </a>
//           </div>
//         </div>
//       </section>



//       {/* ================= NEWSLETTER ================= */}
//       <section id="join-newsletter" className="scroll-mt-24 bg-background py-24">
//         <div className="mx-auto max-w-5xl px-6">
//           <div className="grid gap-10 overflow-hidden rounded-[2.5rem] border border-secondary/25 bg-white p-8 shadow-[0_25px_70px_rgba(128,0,0,0.10)] md:grid-cols-[1.1fr_0.9fr] md:p-12">
//             <div className="space-y-6 text-center md:text-right">
//               <p className="text-sm font-bold tracking-[0.2em] text-accent">הצטרפו לרשימת התפוצה</p>
//               <h2 className="text-3xl font-black leading-tight text-primary md:text-4xl">
//                 קבלו את ההלכה היומית ישירות אליכם
//               </h2>
//               <p className="text-lg leading-relaxed text-foreground/75">
//                 הירשמו במייל או בוואטסאפ ותקבלו מדי יום מחשבה תורנית קצרה, ברורה ומעשית.
//               </p>
//               <div className="flex flex-wrap justify-center gap-3 text-sm font-bold text-primary md:justify-start">
//                 <span className="inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-[#fffaf0] px-4 py-2">
//                   <Mail size={14} className="text-secondary" /> מייל
//                 </span>
//                 <span className="inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-[#fffaf0] px-4 py-2">
//                   <MessageCircle size={14} className="text-secondary" /> וואטסאפ
//                 </span>
//                 <span className="inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-[#fffaf0] px-4 py-2">
//                   <Check size={14} className="text-secondary" /> ללא עומס
//                 </span>
//               </div>
//             </div>

//             <form
//               onSubmit={handleNewsletterSubmit}
//               className="space-y-5 rounded-[2rem] border border-secondary/20 bg-gradient-to-b from-[#fffdf8] to-[#f8f1e3] p-6 md:p-7"
//             >
//               <div>
//                 <label htmlFor="newsletterName" className={LABEL_CLASS}>שם (לא חובה)</label>
//                 <input
//                   id="newsletterName"
//                   type="text"
//                   value={newsletterName}
//                   onChange={(e) => setNewsletterName(e.target.value)}
//                   placeholder="הקלידו שם"
//                   className={FIELD_CLASS}
//                 />
//               </div>

//               <div>
//                 <label htmlFor="newsletterEmail" className={LABEL_CLASS}>אימייל</label>
//                 <input
//                   id="newsletterEmail"
//                   type="email"
//                   value={newsletterEmail}
//                   onChange={(e) => setNewsletterEmail(e.target.value)}
//                   placeholder="name@example.com"
//                   className={FIELD_CLASS}
//                 />
//               </div>

//               <div>
//                 <label htmlFor="newsletterWhatsapp" className={LABEL_CLASS}>מספר וואטסאפ</label>
//                 <input
//                   id="newsletterWhatsapp"
//                   type="tel"
//                   value={newsletterWhatsapp}
//                   onChange={(e) => setNewsletterWhatsapp(e.target.value)}
//                   placeholder="05x-xxx-xxxx"
//                   className={FIELD_CLASS}
//                 />
//               </div>

//               {newsletterMessage && (
//                 <div
//                   className={`rounded-2xl border px-4 py-3 text-sm font-bold ${
//                     newsletterMessage.type === 'success'
//                       ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
//                       : 'border-red-200 bg-red-50 text-red-700'
//                   }`}
//                 >
//                   {newsletterMessage.text}
//                 </div>
//               )}

//               <button
//                 type="submit"
//                 disabled={newsletterSubmitting}
//                 className="w-full rounded-2xl bg-primary px-5 py-4 text-lg font-black text-white shadow-lg transition hover:bg-[#600000] disabled:cursor-not-allowed disabled:opacity-70"
//               >
//                 {newsletterSubmitting ? 'שולח...' : 'הצטרפות לרשימת התפוצה'}
//               </button>
//             </form>
//           </div>
//         </div>
//       </section>

//       {/* ================= TESTIMONIALS ================= */}
//       <section className="bg-white py-24">
//         <div className="mx-auto max-w-6xl px-6">
//           <SectionHeader
//             eyebrow="עדויות"
//             title="מה אומרים המשתמשים והלומדים?"
//             description="התרשמויות ממקבלי ההלכה היומית ושותפי הדרך"
//           />

//           <div className="grid gap-6 md:grid-cols-3">
//             {TESTIMONIALS.map((t) => (
//               <figure
//                 key={t.name}
//                 className="relative flex flex-col rounded-[2rem] border border-secondary/20 bg-background p-8 shadow-sm transition hover:shadow-lg"
//               >
//                 <Quote size={36} className="mb-5 text-secondary/60" />
//                 <div className="mb-5 flex gap-1 text-secondary">
//                   {[...Array(5)].map((_, i) => (
//                     <Star key={i} size={15} fill="currentColor" />
//                   ))}
//                 </div>
//                 <blockquote className="flex-1 text-base italic leading-relaxed text-foreground/80">
//                   {t.quote}
//                 </blockquote>
//                 <figcaption className="mt-6 flex items-center gap-3 border-t border-secondary/20 pt-5">
//                   <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-black text-secondary">
//                     {t.name.charAt(0)}
//                   </span>
//                   <span>
//                     <span className="block text-sm font-black text-primary">{t.name}</span>
//                     <span className="block text-xs text-foreground/60">{t.place}</span>
//                   </span>
//                 </figcaption>
//               </figure>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ================= BOOK SERIES ================= */}
//       <section className="relative overflow-hidden bg-primary py-24 text-white">
//         <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(197,160,89,0.22),transparent_40%),radial-gradient(circle_at_90%_90%,rgba(197,160,89,0.15),transparent_40%)]" />
//         <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 md:grid-cols-2">
//           <div className="order-2 space-y-6 text-center md:order-1 md:text-right">
//             <p className="text-sm font-bold tracking-[0.2em] text-secondary">סדרת הספרים</p>
//             <h2 className="text-3xl font-black leading-tight text-white md:text-4xl">
//               סדרת <span className="text-gradient-gold">לרעך כמוך</span>
//             </h2>
//             <p className="text-lg leading-relaxed text-white/85">
//               סדרה של כרכים המעמידה לפני הקורא את הלכות בין אדם לחברו בסדר מסודר
//               ובשפה ברורה, לעיון, ללימוד ולשימוש יומיומי.
//             </p>
//             <ul className="space-y-4 pt-2 text-white/90">
//               <li className="flex items-center justify-center gap-4 md:justify-start">
//                 <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-secondary/40 bg-white/5">
//                   <BookOpen size={18} className="text-secondary" />
//                 </span>
//                 לימוד שיטתי לפי נושאים
//               </li>
//               <li className="flex items-center justify-center gap-4 md:justify-start">
//                 <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-secondary/40 bg-white/5">
//                   <Users size={18} className="text-secondary" />
//                 </span>
//                 מתאים ללומדים מכל הרמות
//               </li>
//             </ul>
//           </div>

//           <div className="order-1 mx-auto w-full max-w-sm md:order-2">
//             <div className="relative rounded-[2.25rem] border border-secondary/50 bg-white/5 p-3 shadow-2xl backdrop-blur">
//               <Image
//                 src={IMAGES.series}
//                 alt="כרכי סדרת לרעך כמוך"
//                 width={600}
//                 height={600}
//                 className="h-auto w-full rounded-[1.75rem]"
//               />
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ================= DONATION ================= */}
//       <section id="donation-section" className="scroll-mt-24 bg-background py-24">
//         <div className="mx-auto max-w-3xl px-6">
//           <SectionHeader
//             eyebrow="שותפות"
//             title="שותפות בכולל הערב"
//             description="כל שותפות מאפשרת להמשיך להפיץ את הלכות בין אדם לחברו, ללמוד ולהעמיק. בחרו סכום או הזינו סכום אחר."
//           />

//           <div className="overflow-hidden rounded-[2.5rem] border border-secondary/25 bg-white shadow-[0_25px_70px_rgba(128,0,0,0.10)]">
//             <div className="h-1.5 bg-gradient-to-l from-accent via-secondary to-primary" />

//             <div className="p-8 md:p-12">
//               <p className="mb-4 text-sm font-bold text-primary">בחרו סכום</p>
//               <div className="mb-4 grid grid-cols-2 gap-3 md:grid-cols-4">
//                 {AMOUNTS.map((amt) => {
//                   const active = selectedAmount === amt && !customAmount;
//                   return (
//                     <button
//                       key={amt}
//                       type="button"
//                       onClick={() => {
//                         setSelectedAmount(amt);
//                         setCustomAmount('');
//                       }}
//                       aria-pressed={active}
//                       className={`rounded-2xl border-2 py-4 text-lg font-black transition-all ${
//                         active
//                           ? 'border-primary bg-primary text-white shadow-lg ring-4 ring-secondary/30'
//                           : 'border-secondary/30 bg-white text-primary hover:-translate-y-0.5 hover:border-secondary'
//                       }`}
//                     >
//                       ₪{amt}
//                     </button>
//                   );
//                 })}
//               </div>

//               <div className="relative">
//                 <input
//                   type="number"
//                   min={1}
//                   inputMode="numeric"
//                   placeholder="סכום אחר"
//                   value={customAmount}
//                   onChange={(e) => setCustomAmount(e.target.value)}
//                   className="w-full rounded-2xl border-2 border-secondary/30 bg-[#fffdfb] px-5 py-4 text-center text-lg font-bold text-primary outline-none transition placeholder:font-normal placeholder:text-foreground/40 focus:border-secondary focus:ring-4 focus:ring-secondary/15"
//                 />
//                 <span className="pointer-events-none absolute end-5 top-1/2 -translate-y-1/2 font-black text-secondary">
//                   ₪
//                 </span>
//               </div>

//               <div className="mt-8 grid gap-4 md:grid-cols-2">
//                 <div>
//                   <label htmlFor="donorName" className={LABEL_CLASS}>שם התורם</label>
//                   <input
//                     id="donorName"
//                     type="text"
//                     value={donorName}
//                     onChange={(e) => setDonorName(e.target.value)}
//                     className={FIELD_CLASS}
//                   />
//                 </div>
//                 <div>
//                   <label htmlFor="dedication" className={LABEL_CLASS}>הקדשה (לא חובה)</label>
//                   <input
//                     id="dedication"
//                     type="text"
//                     value={dedication}
//                     onChange={(e) => setDedication(e.target.value)}
//                     className={FIELD_CLASS}
//                   />
//                 </div>
//               </div>

//               <button
//                 type="button"
//                 onClick={openPayment}
//                 disabled={!isAmountValid}
//                 className="mt-8 w-full rounded-2xl bg-accent py-4 text-lg font-black text-white shadow-[0_12px_30px_rgba(180,83,9,0.30)] transition-all hover:-translate-y-0.5 hover:bg-[#92400e] disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
//               >
//                 {isAmountValid ? `המשך לתשלום של ₪${finalAmount}` : 'יש לבחור סכום'}
//               </button>

//               <p className="mt-5 flex items-center justify-center gap-2 text-xs text-foreground/60">
//                 <ShieldCheck size={14} className="text-success" />
//                 התשלום מתבצע בדף מאובטח של נדרים פלוס
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ================= FINAL CTA ================= */}
//       <section className="relative overflow-hidden bg-primary py-24 text-white">
//         <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(197,160,89,0.25),transparent_55%)]" />
//         <div className="relative mx-auto max-w-3xl space-y-7 px-6 text-center">
//           <span className="mx-auto block h-px w-16 bg-secondary" />
//           <h2 className="text-3xl font-black leading-tight text-white md:text-5xl">
//             מוזמנים להצטרף<br />למעגל הלומדים
//           </h2>
//           <p className="mx-auto max-w-xl text-lg leading-relaxed text-white/85">
//             התחילו היום. הצטרפות לערוץ לוקחת שניות, וההלכה היומית כבר מחכה לכם.
//           </p>
//           <a
//             href={WHATSAPP_URL}
//             target="_blank"
//             rel="noreferrer"
//             className="inline-flex items-center gap-2 rounded-full bg-secondary px-10 py-4 font-black text-primary shadow-[0_10px_30px_rgba(197,160,89,0.35)] transition-all hover:-translate-y-0.5 hover:bg-[#d4b273]"
//           >
//             <Smartphone size={18} />
//             להצטרפות לערוץ
//           </a>
//         </div>
//       </section>

//       {/* ================= MOBILE STICKY CTA ================= */}
//       <div className="fixed inset-x-0 bottom-0 z-40 border-t border-secondary/30 bg-white/95 p-3 backdrop-blur md:hidden">
//         <a
//           href="#donation-section"
//           className="flex items-center justify-center gap-2 rounded-xl bg-accent py-3.5 text-center font-black text-white shadow-lg"
//         >
//           <Heart size={16} />
//           שותפות בכולל
//         </a>
//       </div>

//       {/* ================= PAYMENT MODAL ================= */}
//       {paymentAmount !== null && (
//         <NedarimFrame
//           amount={paymentAmount}
//           donorName={donorName}
//           dedication={dedication}
//           onClose={() => setPaymentAmount(null)}
//         />
//       )}
//     </div>
//   );
// }



'use client';

import React, { useEffect, useState } from 'react';
import {
  MessageCircle,
  Video,
  Sun,
  ShieldCheck,
  Heart,
  Smartphone,
  BookOpen,
  Users,
  Star,
  Quote,
  Check,
  Mail,
  ClipboardList,
  HelpCircle,
  ArrowLeft,
  Sparkles,
} from 'lucide-react';
import NedarimFrame from '@/components/NedarimFrame';

/* ============================================================
   הגדרות קבועות - תוכן וקישורים
   ============================================================ */

const WHATSAPP_URL = 'https://chat.whatsapp.com/J0mNOamOgjFIOAbePx8XoR';
const EMAIL = 'daf1gmara@gmail.com';
const MAILTO_URL = `mailto:${EMAIL}?subject=${encodeURIComponent('הצטרפות להלכה היומית')}`;
const AMOUNTS = [100, 180, 360, 720];

const IMAGES = {
  logo: '/logo.png',
  series: '/סדרת הספרים.png',
};

const HALACHA_SCREENS = [
  { src: '/halacha-yomit (5).png', alt: 'דוגמה להלכה היומית - מסך ראשון' },
  { src: '/halacha-yomit (2).png', alt: 'דוגמה להלכה היומית - מסך שני' },
  { src: '/halacha-yomit (7).png', alt: 'דוגמה להלכה היומית - מסך שלישי' },
  { src: '/halacha-yomit (11).png', alt: 'דוגמה להלכה היומית - מסך רביעי' },
  { src: '/halacha-yomit (9).png', alt: 'דוגמה להלכה היומית - מסך חמישי' },
];

const QUESTIONS = [
  'האם מותר להחמיא כשלא באמת מתכוונים?',
  'מתי בדיחה הופכת לאונאת דברים?',
  'האם מותר לספר דבר שלילי שהוא אמת?',
  'מה ההבדל בין שתיקה מותרת לבין גניבת דעת?',
];

const JOIN_OPTIONS = [
  {
    icon: ClipboardList,
    title: 'הירשמו באתר',
    text: 'השאירו מייל או מספר וואטסאפ בטופס, ותקבלו הלכה יומית ישירות אליכם. שם אינו חובה.',
    cta: 'למילוי הטופס',
    href: '#join-newsletter',
    external: false,
  },
  {
    icon: MessageCircle,
    title: 'הצטרפו לקבוצת הוואטסאפ',
    text: 'ערוץ ההלכה היומית בוואטסאפ, בלחיצה אחת.',
    cta: 'לקישור הקבוצה',
    href: WHATSAPP_URL,
    external: true,
  },
  {
    icon: Mail,
    title: 'שלחו מייל',
    text: `כתבו אלינו לכתובת ${EMAIL} ונוסיף אתכם לרשימה.`,
    cta: 'שליחת מייל',
    href: MAILTO_URL,
    external: false,
  },
];

const FEATURES = [
  {
    icon: Sun,
    title: 'הלכה יומית',
    text: 'הלכה קצרה ומעשית שמגיעה אליכם מדי יום.',
  },
  {
    icon: MessageCircle,
    title: 'דוגמה מעשית',
    text: 'דוגמה מעשית מחיי היום יום בהלכות בין אדם לחברו, בהתאם להלכה.',
  },
  {
    icon: Video,
    title: 'המחשה ויזואלית',
    text: 'ההלכות מסודרות בצורה בהירה, המסבירה את הנאמר.',
  },
];

const STEPS = [
  { n: '1', title: 'מצטרפים', text: 'מצטרפים לערוץ ההלכה היומית בוואטסאפ או במייל.' },
  { n: '2', title: 'מקבלים הלכה', text: 'הלכה קצרה ופשוטה מגיעה אליכם מדי יום.' },
  { n: '3', title: 'לומדים ומתקדמים', text: 'הלכות מומחשות ומסודרות, שתוכלו לקרוא מדי יום בצורה נוחה ומעניינת.' },
];

const TESTIMONIALS = [
  {
    quote: 'ההלכה היומית בוואטסאפ פשוט תענוג. קצרה, בהירה, מוגשת בצורה נקייה ונותנת המון לכל היום.',
    name: 'ר\' אברהם מילר',
    place: 'ירושלים',
  },
  {
    quote: 'זכיתי להצטרף למבצע שמירת הלשון ולתמוך בכולל הערב. אין זכות עצומה מזו להרים את קרן התורה בעם ישראל.',
    name: 'משפחת כהן',
    place: 'בני ברק',
  },
  {
    quote: 'הספרים של \'לרעך כמוך\' יושבים אצלי על השולחן כל הזמן וכולם לומדים מהם. העיצוב והבהירות פשוט אין דברים כאלה.',
    name: 'יצחק ש.',
    place: 'בית שמש',
  },
];

const FIELD_CLASS =
  'w-full rounded-2xl border border-secondary/30 bg-[#fffdfb] px-4 py-3.5 text-right text-foreground outline-none transition placeholder:text-foreground/40 focus:border-secondary focus:ring-4 focus:ring-secondary/15';

const LABEL_CLASS = 'mb-2 block text-sm font-bold text-primary';

/* ============================================================
   רכיבי עזר
   ============================================================ */

function SectionHeader({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <div
        className={`mb-4 inline-flex items-center gap-3 text-sm font-bold tracking-[0.2em] ${
          light ? 'text-secondary' : 'text-accent'
        }`}
      >
        <span className="h-px w-8 bg-secondary" />
        {eyebrow}
        <span className="h-px w-8 bg-secondary" />
      </div>
      <h2
        className={`mb-4 text-3xl font-black leading-tight md:text-4xl ${
          light ? 'text-white' : 'text-primary'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`text-lg leading-relaxed ${light ? 'text-white/80' : 'text-foreground/75'}`}>
          {description}
        </p>
      )}
    </div>
  );
}

/* ============================================================
   הדף
   ============================================================ */

export default function HomePage() {
  const [selectedAmount, setSelectedAmount] = useState<number>(180);
  const [customAmount, setCustomAmount] = useState('');
  const [donorName, setDonorName] = useState('');
  const [dedication, setDedication] = useState('');
  const [paymentAmount, setPaymentAmount] = useState<number | null>(null);
  const [donationType, setDonationType] = useState<'kollel' | 'halacha'>('kollel');
  const [wantsPackage, setWantsPackage] = useState(false);
  const [packageAddress, setPackageAddress] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [requestId, setRequestId] = useState('');
  const [donationSubmitting, setDonationSubmitting] = useState(false);
  const [donationError, setDonationError] = useState('');
  const [newsletterName, setNewsletterName] = useState('');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterWhatsapp, setNewsletterWhatsapp] = useState('');
  const [newsletterSubmitting, setNewsletterSubmitting] = useState(false);
  const [newsletterMessage, setNewsletterMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [questionIndex, setQuestionIndex] = useState(0);

  // החלפת השאלות בדף הפתיחה
  useEffect(() => {
    const id = setInterval(() => {
      setQuestionIndex((i) => (i + 1) % QUESTIONS.length);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('purpose') === 'halacha-package') {
      setDonationType('halacha');
      setWantsPackage(true);
      window.setTimeout(() => {
        document.getElementById('donation-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
    }
  }, []);

  const finalAmount = customAmount ? Number(customAmount) : selectedAmount;
  const isAmountValid = Number.isFinite(finalAmount) && finalAmount > 0;

  const openPayment = async () => {
    if (!isAmountValid) return;

    setDonationError('');
    if (wantsPackage && !contactEmail.trim() && !contactPhone.trim()) {
      setDonationError('לבקשת ערכה לבית יש למלא מייל או מספר טלפון');
      return;
    }
    if (wantsPackage && !packageAddress.trim()) {
      setDonationError('נא למלא כתובת למשלוח הערכה');
      return;
    }
    if (contactEmail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim())) {
      setDonationError('כתובת המייל אינה תקינה');
      return;
    }

    setDonationSubmitting(true);
    try {
      const response = await fetch('/api/donation-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          donationType,
          amount: finalAmount,
          donorName: donorName.trim(),
          dedication: dedication.trim(),
          wantsPackage,
          packageAddress: packageAddress.trim(),
          contactEmail: contactEmail.trim(),
          contactPhone: contactPhone.trim(),
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data?.error || 'שמירת הבקשה נכשלה');
      setRequestId(data.requestId);
      setPaymentAmount(finalAmount);
      window.setTimeout(() => {
        document.getElementById('inline-payment')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (error) {
      setDonationError(error instanceof Error ? error.message : 'שמירת הבקשה נכשלה');
    } finally {
      setDonationSubmitting(false);
    }
  };

  const handleNewsletterSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNewsletterMessage(null);

    // מספיק מייל או וואטסאפ - לא צריך את שניהם
    if (!newsletterEmail.trim() && !newsletterWhatsapp.trim()) {
      setNewsletterMessage({ type: 'error', text: 'יש למלא מייל או מספר וואטסאפ, אחד מהם מספיק.' });
      return;
    }

    const payload = {
      name: newsletterName.trim(),
      email: newsletterEmail.trim(),
      whatsapp: newsletterWhatsapp.trim(),
      source: 'homepage',
    };

    setNewsletterSubmitting(true);
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || 'ההרשמה נכשלה');
      }

      setNewsletterMessage({ type: 'success', text: data?.message || 'נרשמת בהצלחה לרשימת התפוצה' });
      setNewsletterName('');
      setNewsletterEmail('');
      setNewsletterWhatsapp('');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'ההרשמה נכשלה';
      setNewsletterMessage({ type: 'error', text: message });
    } finally {
      setNewsletterSubmitting(false);
    }
  };

  return (
    <div className="overflow-hidden pb-24 md:pb-0">
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-primary text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(197,160,89,0.28),transparent_45%),radial-gradient(circle_at_10%_90%,rgba(197,160,89,0.18),transparent_40%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-l from-transparent via-secondary to-transparent" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 pb-24 pt-36 md:grid-cols-12 md:pb-32 md:pt-44">
          <div className="space-y-7 text-center md:col-span-7 md:text-right">
            {/* <span className="inline-flex items-center gap-2 rounded-full border border-secondary/50 bg-white/5 px-4 py-1.5 text-xs font-bold tracking-[0.18em] text-secondary backdrop-blur">
              המרכז להלכות בין אדם לחברו
            </span> */}

            <h1 className="text-6xl font-black leading-[1.05] text-white md:text-7xl">
              לרעך <span className="text-gradient-gold">כמוך</span>
            </h1>

            <p className="mx-auto max-w-xl text-lg leading-relaxed text-white/85 md:mx-0 md:text-xl">
              הלכות בין אדם לחברו בשפה ברורה ונגישה. שאלות ותשובות, הלכה יומית
              ושיעורים, כדי שנדע איך לנהוג בכל יום מחדש.
            </p>

            {/* <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-bold text-white/90 md:justify-start">
              {['הלכה יומית', 'שאלות ותשובות'].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-secondary text-primary">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul> */}

            <div className="flex flex-col justify-center gap-4 pt-2 sm:flex-row md:justify-start">
              <a
                href="#join-newsletter"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-8 py-4 font-black text-primary shadow-[0_10px_30px_rgba(197,160,89,0.35)] transition-all hover:-translate-y-0.5 hover:bg-[#d4b273]"
              >
                <Sparkles size={18} />
                הירשמו עכשיו לקבלת ההלכה היומית
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/40 px-8 py-4 font-bold text-white transition-all hover:border-secondary hover:text-secondary"
              >
                <MessageCircle size={18} />
                הצטרפות לקבוצת הוואטסאפ
              </a>
            </div>

            <div className="flex flex-col items-center gap-3 text-sm font-bold md:flex-row md:justify-start">
              <a
                href="#donation-section"
                className="inline-flex items-center gap-2 text-secondary underline-offset-4 hover:underline"
              >
                <Heart size={14} />
                שותפות בכולל
              </a>
              <span className="hidden text-white/30 md:inline">|</span>
              <a
                href={MAILTO_URL}
                className="inline-flex items-center gap-2 text-white/85 transition-colors hover:text-secondary"
              >
                <Mail size={14} />
                {EMAIL}
              </a>
            </div>

            <div className="mx-auto max-w-xl rounded-2xl border border-secondary/30 bg-white/5 p-5 text-right backdrop-blur md:mx-0">
              <div className="mb-2 flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-secondary">
                <HelpCircle size={14} />
                שאלה לדוגמה
              </div>
              <p
                key={questionIndex}
                aria-live="polite"
                className="animate-fade-up min-h-[3.5rem] text-lg font-bold leading-relaxed text-white"
              >
                {QUESTIONS[questionIndex]}
              </p>
              <div className="mt-3 flex gap-2">
                {QUESTIONS.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setQuestionIndex(i)}
                    aria-label={`שאלה ${i + 1}`}
                    aria-pressed={i === questionIndex}
                    className={`h-2 rounded-full transition-all ${
                      i === questionIndex ? 'w-6 bg-secondary' : 'w-2 bg-white/30 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm md:col-span-5 md:max-w-md">
            <div className="absolute -inset-8 rounded-[3rem] bg-secondary/25 blur-3xl" />
            <div className="relative rounded-[2.25rem] border border-secondary/50 bg-gradient-to-b from-[#fffdf5] to-[#f3e5ab] p-4 shadow-2xl">
              <div className="rounded-[1.75rem] border border-secondary/30 bg-white p-8">
                <img
                  src={IMAGES.logo}
                  alt="לוגו לרעך כמוך"
                  className="h-auto w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= JOIN OPTIONS ================= */}
      <section className="bg-background py-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader
            eyebrow="איך מצטרפים"
            title="שלוש דרכים פשוטות להצטרף"
            description="בחרו את הדרך הנוחה לכם, שתי שניות ואתם בפנים."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {JOIN_OPTIONS.map((opt, i) => {
              const Icon = opt.icon;
              return (
                <a
                  key={opt.title}
                  href={opt.href}
                  {...(opt.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  className="group relative flex flex-col overflow-hidden rounded-[2rem] border border-secondary/25 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-secondary hover:shadow-[0_20px_50px_rgba(128,0,0,0.12)]"
                >
                  <span className="absolute -left-2 -top-4 select-none text-[6rem] font-black leading-none text-secondary/10">
                    {i + 1}
                  </span>
                  <div className="relative mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-secondary shadow-lg transition-transform duration-300 group-hover:scale-105">
                    <Icon size={24} />
                  </div>
                  <h3 className="relative mb-3 text-xl font-black text-primary">{opt.title}</h3>
                  <p className="relative flex-1 leading-relaxed text-foreground/75">{opt.text}</p>
                  <span className="relative mt-6 inline-flex items-center gap-2 font-black text-accent">
                    {opt.cta}
                    <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= BENEFITS ================= */}
      {/* <section className="bg-white py-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader eyebrow="מה תמצאו כאן" title="לימוד הלכה שמלווה אתכם יום-יום" />

          <div className="grid gap-8 md:grid-cols-3">
            {FEATURES.map((f, i) => (
              <div
                key={f.title}
                className="group relative overflow-hidden rounded-[2rem] border border-secondary/20 bg-background p-8 transition-all duration-300 hover:-translate-y-1 hover:border-secondary/60 hover:shadow-[0_20px_50px_rgba(128,0,0,0.10)]"
              >
                <span className="absolute -left-2 -top-4 select-none text-[7rem] font-black leading-none text-secondary/10">
                  {i + 1}
                </span>
                <div className="relative mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-secondary shadow-lg transition-transform duration-300 group-hover:scale-105">
                  <f.icon size={28} />
                </div>
                <h3 className="relative mb-3 text-xl font-black text-primary">{f.title}</h3>
                <p className="relative leading-relaxed text-foreground/75">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* ================= DAILY HALACHA ================= */}
      <section className="bg-background py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-16 grid items-center gap-12 md:grid-cols-2">
            <div className="space-y-5 text-center md:text-right">
              <p className="text-sm font-bold tracking-[0.2em] text-accent">הלכה יומית</p>
              <h2 className="text-3xl font-black leading-tight text-primary md:text-4xl">
                הלכה אחת ביום, שנשמרת לכל היום
              </h2>
              <p className="text-lg leading-relaxed text-foreground/80">
                ההלכה היומית מגיעה אליכם בצורה קצרה וברורה, כך שאפשר לקרוא אותה בדקה
                ולהתחיל את היום עם מחשבה טובה ומעשה נכון.
              </p>
            </div>

            <div className="relative">
              <span className="absolute bottom-6 right-5 top-6 w-px bg-secondary/40" />
              <ol className="relative space-y-6 text-right">
                {STEPS.map((s) => (
                  <li key={s.n} className="flex items-start gap-5">
                    <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-black text-secondary shadow-md ring-4 ring-background">
                      {s.n}
                    </span>
                    <div className="pt-1">
                      <h4 className="mb-1 text-lg font-black text-primary">{s.title}</h4>
                      <p className="leading-relaxed text-foreground/70">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5 md:grid-cols-5 md:gap-6">
            {HALACHA_SCREENS.map((img, i) => (
              <div
                key={img.src}
                className={`group rounded-[1.75rem] border border-secondary/30 bg-white p-2.5 shadow-[0_15px_40px_rgba(44,26,26,0.12)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_25px_50px_rgba(128,0,0,0.18)] ${
                  i % 2 === 1 ? 'md:translate-y-6' : ''
                }`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="h-auto w-full rounded-2xl"
                />
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-9 py-4 font-bold text-white shadow-lg shadow-[#25d366]/30 transition-all hover:-translate-y-0.5 hover:bg-[#1ebe5b]"
            >
              <MessageCircle size={18} />
              הצטרפו לערוץ ההלכה היומית
            </a>
          </div>
        </div>
      </section>

      {/* ================= NEWSLETTER ================= */}
      <section id="join-newsletter" className="scroll-mt-24 bg-background py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid gap-10 overflow-hidden rounded-[2.5rem] border border-secondary/25 bg-white p-8 shadow-[0_25px_70px_rgba(128,0,0,0.10)] md:grid-cols-[1.1fr_0.9fr] md:p-12">
            <div className="space-y-6 text-center md:text-right">
              <p className="text-sm font-bold tracking-[0.2em] text-accent">הצטרפו לרשימת התפוצה</p>
              <h2 className="text-3xl font-black leading-tight text-primary md:text-4xl">
                קבלו את ההלכה היומית ישירות אליכם
              </h2>
              <p className="text-lg leading-relaxed text-foreground/75">
                הירשמו במייל או בוואטסאפ ותקבלו מדי יום מחשבה תורנית קצרה, ברורה ומעשית.
              </p>
              <div className="flex flex-wrap justify-center gap-3 text-sm font-bold text-primary md:justify-start">
                <span className="inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-[#fffaf0] px-4 py-2">
                  <Mail size={14} className="text-secondary" /> מייל
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-[#fffaf0] px-4 py-2">
                  <MessageCircle size={14} className="text-secondary" /> וואטסאפ
                </span>
              </div>
            </div>

            <form
              onSubmit={handleNewsletterSubmit}
              className="space-y-5 rounded-[2rem] border border-secondary/20 bg-gradient-to-b from-[#fffdf8] to-[#f8f1e3] p-6 md:p-7"
            >
              <div>
                <label htmlFor="newsletterName" className={LABEL_CLASS}>שם (לא חובה)</label>
                <input
                  id="newsletterName"
                  type="text"
                  value={newsletterName}
                  onChange={(e) => setNewsletterName(e.target.value)}
                  placeholder="הקלידו שם"
                  className={FIELD_CLASS}
                />
              </div>

              <div>
                <label htmlFor="newsletterEmail" className={LABEL_CLASS}>אימייל</label>
                <input
                  id="newsletterEmail"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="name@example.com"
                  className={FIELD_CLASS}
                />
              </div>

              <div>
                <label htmlFor="newsletterWhatsapp" className={LABEL_CLASS}>מספר וואטסאפ</label>
                <input
                  id="newsletterWhatsapp"
                  type="tel"
                  value={newsletterWhatsapp}
                  onChange={(e) => setNewsletterWhatsapp(e.target.value)}
                  placeholder="05x-xxx-xxxx"
                  className={FIELD_CLASS}
                />
              </div>

              <p className="text-xs leading-relaxed text-foreground/60">
                מספיק למלא מייל <span className="font-bold">או</span> מספר וואטסאפ, לא צריך את שניהם.
              </p>

              {newsletterMessage && (
                <div
                  role="status"
                  className={`rounded-2xl border px-4 py-3 text-sm font-bold ${
                    newsletterMessage.type === 'success'
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                      : 'border-red-200 bg-red-50 text-red-700'
                  }`}
                >
                  {newsletterMessage.text}
                </div>
              )}

              <button
                type="submit"
                disabled={newsletterSubmitting}
                className="w-full rounded-2xl bg-primary px-5 py-4 text-lg font-black text-white shadow-lg transition hover:bg-[#600000] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {newsletterSubmitting ? 'שולח...' : 'הצטרפות לרשימת התפוצה'}
              </button>
            </form>
          </div>
        </div>
      </section>

     

      {/* ================= BOOK SERIES ================= */}
      <section className="relative overflow-hidden bg-primary py-24 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(197,160,89,0.22),transparent_40%),radial-gradient(circle_at_90%_90%,rgba(197,160,89,0.15),transparent_40%)]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 md:grid-cols-2">
          <div className="order-2 space-y-6 text-center md:order-1 md:text-right">
            <p className="text-sm font-bold tracking-[0.2em] text-secondary">סדרת הספרים</p>
            <h2 className="text-3xl font-black leading-tight text-white md:text-4xl">
              סדרת <span className="text-gradient-gold">לרעך כמוך</span>
            </h2>
            <p className="text-lg leading-relaxed text-white/85">
              סדרה של כרכים המעמידה לפני הקורא את הלכות בין אדם לחברו בסדר מסודר
              ובשפה ברורה, לעיון, ללימוד ולשימוש יומיומי.
            </p>
            <ul className="space-y-4 pt-2 text-white/90">
              <li className="flex items-center justify-center gap-4 md:justify-start">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-secondary/40 bg-white/5">
                  <BookOpen size={18} className="text-secondary" />
                </span>
                לימוד שיטתי לפי נושאים
              </li>
              <li className="flex items-center justify-center gap-4 md:justify-start">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-secondary/40 bg-white/5">
                  <Users size={18} className="text-secondary" />
                </span>
                מתאים ללומדים מכל הרמות
              </li>
            </ul>
          </div>

          <div className="order-1 mx-auto w-full max-w-sm md:order-2">
            <div className="relative rounded-[2.25rem] border border-secondary/50 bg-white/5 p-3 shadow-2xl backdrop-blur">
              <img
                src={IMAGES.series}
                alt="כרכי סדרת לרעך כמוך"
                className="h-auto w-full rounded-[1.75rem]"
              />
            </div>
          </div>
        </div>
      </section>


       {/* ================= TESTIMONIALS ================= */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader
            eyebrow="עדויות"
            title="מה אומרים המשתמשים והלומדים?"
            description="התרשמויות ממקבלי ההלכה היומית ושותפי הדרך"
          />

          <div className="grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure
                key={t.name}
                className="relative flex flex-col rounded-[2rem] border border-secondary/20 bg-background p-8 shadow-sm transition hover:shadow-lg"
              >
                <Quote size={36} className="mb-5 text-secondary/60" />
                <div className="mb-5 flex gap-1 text-secondary">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} fill="currentColor" />
                  ))}
                </div>
                <blockquote className="flex-1 text-base italic leading-relaxed text-foreground/80">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-secondary/20 pt-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-black text-secondary">
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block text-sm font-black text-primary">{t.name}</span>
                    <span className="block text-xs text-foreground/60">{t.place}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ================= DONATION ================= */}
      <section id="donation-section" className="scroll-mt-24 bg-background py-24">
        <div className="mx-auto max-w-3xl px-6">
          <SectionHeader
            eyebrow="שותפות"
            title="תרומה ותמיכה בפעילות"
            description="בחרו לאן תרצו לתרום: לתמיכה בכולל, או להלכה היומית ולהערכה בבניינים, מעליות ומקומות ציבוריים."
          />

          <div className="overflow-hidden rounded-[2.5rem] border border-secondary/25 bg-white shadow-[0_25px_70px_rgba(128,0,0,0.10)]">
            <div className="h-1.5 bg-gradient-to-l from-accent via-secondary to-primary" />

            <div className="p-8 md:p-12">
              <p className="mb-3 text-sm font-bold text-primary">בחרו יעד התרומה</p>
              <div className="mb-8 grid gap-3 md:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setDonationType('kollel')}
                  aria-pressed={donationType === 'kollel'}
                  className={`rounded-2xl border-2 px-5 py-5 text-right transition ${
                    donationType === 'kollel'
                      ? 'border-primary bg-primary text-white shadow-lg'
                      : 'border-secondary/30 bg-white text-primary hover:border-secondary'
                  }`}
                >
                  <span className="block text-lg font-black">תרומה לכולל</span>
                  <span className={`mt-1 block text-sm ${donationType === 'kollel' ? 'text-white/75' : 'text-foreground/60'}`}>
                    תמיכה בהמשך פעילות ולימוד הכולל
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setDonationType('halacha')}
                  aria-pressed={donationType === 'halacha'}
                  className={`rounded-2xl border-2 px-5 py-5 text-right transition ${
                    donationType === 'halacha'
                      ? 'border-primary bg-primary text-white shadow-lg'
                      : 'border-secondary/30 bg-white text-primary hover:border-secondary'
                  }`}
                >
                  <span className="block text-lg font-black">הלכה יומית והערכה</span>
                  <span className={`mt-1 block text-sm ${donationType === 'halacha' ? 'text-white/75' : 'text-foreground/60'}`}>
                    להלכה יומית והערכות לבניינים, מעליות ומקומות ציבוריים
                  </span>
                </button>
              </div>

              <p className="mb-4 text-sm font-bold text-primary">בחרו סכום</p>
              <div className="mb-4 grid grid-cols-2 gap-3 md:grid-cols-4">
                {AMOUNTS.map((amt) => {
                  const active = selectedAmount === amt && !customAmount;
                  return (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => {
                        setSelectedAmount(amt);
                        setCustomAmount('');
                      }}
                      aria-pressed={active}
                      className={`rounded-2xl border-2 py-4 text-lg font-black transition-all ${
                        active
                          ? 'border-primary bg-primary text-white shadow-lg ring-4 ring-secondary/30'
                          : 'border-secondary/30 bg-white text-primary hover:-translate-y-0.5 hover:border-secondary'
                      }`}
                    >
                      ₪{amt}
                    </button>
                  );
                })}
              </div>

              <div className="relative">
                <input
                  type="number"
                  min={1}
                  inputMode="numeric"
                  placeholder="סכום אחר"
                  aria-label="סכום אחר בשקלים"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  className="w-full rounded-2xl border-2 border-secondary/30 bg-[#fffdfb] px-5 py-4 text-center text-lg font-bold text-primary outline-none transition placeholder:font-normal placeholder:text-foreground/40 focus:border-secondary focus:ring-4 focus:ring-secondary/15"
                />
                <span className="pointer-events-none absolute end-5 top-1/2 -translate-y-1/2 font-black text-secondary">
                  ₪
                </span>
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                <div>
                  <label htmlFor="donorName" className={LABEL_CLASS}>שם התורם</label>
                  <input
                    id="donorName"
                    type="text"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    className={FIELD_CLASS}
                  />
                </div>
                <div>
                  <label htmlFor="dedication" className={LABEL_CLASS}>הקדשה (לא חובה)</label>
                  <input
                    id="dedication"
                    type="text"
                    value={dedication}
                    onChange={(e) => setDedication(e.target.value)}
                    className={FIELD_CLASS}
                  />
                </div>
              </div>

              {donationType === 'halacha' && (
                <div className="mt-6 rounded-2xl border border-secondary/25 bg-background/60 p-5">
                  <label className="flex cursor-pointer items-start gap-3 text-right">
                    <input
                      type="checkbox"
                      checked={wantsPackage}
                      onChange={(e) => setWantsPackage(e.target.checked)}
                      className="mt-1 h-5 w-5 accent-primary"
                    />
                    <span>
                      <span className="block font-black text-primary">מעוניינים לקבל ערכה לבית</span>
                      <span className="mt-1 block text-sm text-foreground/60">
                        לערכה להלכה יומית ולמקומות ציבוריים
                      </span>
                    </span>
                  </label>

                  {wantsPackage && (
                    <div className="mt-5 grid gap-4 md:grid-cols-2">
                      <div>
                        <label htmlFor="contactEmail" className={LABEL_CLASS}>מייל ליצירת קשר</label>
                        <input
                          id="contactEmail"
                          type="email"
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          className={FIELD_CLASS}
                          placeholder="name@example.com"
                        />
                      </div>
                      <div>
                        <label htmlFor="contactPhone" className={LABEL_CLASS}>טלפון ליצירת קשר</label>
                        <input
                          id="contactPhone"
                          type="tel"
                          value={contactPhone}
                          onChange={(e) => setContactPhone(e.target.value)}
                          className={FIELD_CLASS}
                          placeholder="050-000-0000"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label htmlFor="packageAddress" className={LABEL_CLASS}>כתובת למשלוח</label>
                        <input
                          id="packageAddress"
                          type="text"
                          value={packageAddress}
                          onChange={(e) => setPackageAddress(e.target.value)}
                          className={FIELD_CLASS}
                          placeholder="רחוב, מספר בית, עיר"
                        />
                      </div>
                      <p className="md:col-span-2 text-xs text-foreground/60">
                        חובה למלא כתובת ולמלא לפחות מייל או פלאפון.
                      </p>
                    </div>
                  )}
                </div>
              )}

              <button
                type="button"
                onClick={openPayment}
                disabled={!isAmountValid || donationSubmitting}
                className="mt-8 w-full rounded-2xl bg-accent py-4 text-lg font-black text-white shadow-[0_12px_30px_rgba(180,83,9,0.30)] transition-all hover:-translate-y-0.5 hover:bg-[#92400e] disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
              >
                {donationSubmitting
                  ? 'שומרים את הפרטים...'
                  : isAmountValid
                    ? `המשך לתשלום של ₪${finalAmount}`
                    : 'יש לבחור סכום'}
              </button>

              {donationError && (
                <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-center text-sm font-bold text-red-700">
                  {donationError}
                </p>
              )}

              <p className="mt-5 flex items-center justify-center gap-2 text-xs text-foreground/60">
                <ShieldCheck size={14} className="text-success" />
                התשלום מתבצע בדף מאובטח של נדרים פלוס
              </p>

              {paymentAmount !== null && (
                <NedarimFrame
                  amount={paymentAmount}
                  donorName={donorName}
                  dedication={dedication}
                  donationType={donationType}
                  wantsPackage={wantsPackage}
                  packageAddress={packageAddress}
                  contactEmail={contactEmail}
                  contactPhone={contactPhone}
                  requestId={requestId}
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="relative overflow-hidden bg-primary py-24 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(197,160,89,0.25),transparent_55%)]" />
        <div className="relative mx-auto max-w-3xl space-y-7 px-6 text-center">
          <span className="mx-auto block h-px w-16 bg-secondary" />
          <h2 className="text-3xl font-black leading-tight text-white md:text-5xl">
            מוזמנים להצטרף
            <br />
            למעגל הלומדים
          </h2>
          <p className="mx-auto max-w-xl text-lg leading-relaxed text-white/85">
            התחילו היום. הצטרפות לערוץ לוקחת שניות, וההלכה היומית כבר מחכה לכם.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-secondary px-10 py-4 font-black text-primary shadow-[0_10px_30px_rgba(197,160,89,0.35)] transition-all hover:-translate-y-0.5 hover:bg-[#d4b273]"
            >
              <Smartphone size={18} />
              להצטרפות לערוץ
            </a>
            <a
              href={MAILTO_URL}
              className="inline-flex items-center gap-2 rounded-full border-2 border-white/40 px-8 py-4 font-bold text-white transition-all hover:border-secondary hover:text-secondary"
            >
              <Mail size={18} />
              {EMAIL}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}