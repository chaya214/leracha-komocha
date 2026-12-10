'use client';

import { FormEvent, useState } from 'react';
import Image from 'next/image';
import {
  ArrowDown,
  Building2,
  Check,
  CheckCircle2,
  Gift,
  Mail,
  Phone,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import NedarimFrame from '@/components/NedarimFrame';

const PHONE = '052-765-6528';
const LANDLINE = '09-3204251';
const EMAIL = 'daf1gmara@gmail.com';
const EXTRA_MONTHLY_AMOUNTS = [18, 36, 50];
const FIELD_CLASS =
  'mt-2 w-full rounded-2xl border border-secondary/30 bg-white px-4 py-3.5 text-primary outline-none transition placeholder:text-foreground/35 focus:border-secondary focus:ring-4 focus:ring-secondary/15';
const LABEL_CLASS = 'text-sm font-black text-primary';

type Status = { type: 'success' | 'error'; text: string } | null;

export default function HalachaPackageLanding() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [receiveEmail, setReceiveEmail] = useState(false);
  const [freeStatus, setFreeStatus] = useState<Status>(null);
  const [freeSubmitting, setFreeSubmitting] = useState(false);

  const [monthlyName, setMonthlyName] = useState('');
  const [monthlyPhone, setMonthlyPhone] = useState('');
  const [monthlyEmail, setMonthlyEmail] = useState('');
  const [monthlyAddress, setMonthlyAddress] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<'pickup' | 'delivery'>('pickup');
  const [selectedAmount, setSelectedAmount] = useState(5);
  const [customAmount, setCustomAmount] = useState('');
  const [monthlyStatus, setMonthlyStatus] = useState<Status>(null);
  const [monthlySubmitting, setMonthlySubmitting] = useState(false);
  const [payment, setPayment] = useState<{ amount: number; requestId: string } | null>(null);

  const monthlyAmount = customAmount ? Number(customAmount) : selectedAmount;

  const submitFreeOrder = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFreeStatus(null);

    if (!phone.trim() && !email.trim()) {
      setFreeStatus({ type: 'error', text: 'יש למלא מספר טלפון או כתובת מייל ליצירת קשר.' });
      return;
    }
    if (!address.trim()) {
      setFreeStatus({ type: 'error', text: 'נא למלא את כתובת הבניין למשלוח הערכה.' });
      return;
    }
    if (receiveEmail && !email.trim()) {
      setFreeStatus({ type: 'error', text: 'כדי לקבל את ההלכה במייל יש למלא כתובת מייל.' });
      return;
    }

    setFreeSubmitting(true);
    try {
      const response = await fetch('/api/donation-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderType: 'free_package',
          donationType: 'halacha',
          amount: 0,
          donorName: name.trim(),
          wantsPackage: true,
          packageAddress: address.trim(),
          contactEmail: email.trim(),
          contactPhone: phone.trim(),
          receiveDailyEmail: receiveEmail,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data?.error || 'שליחת הבקשה נכשלה');

      setFreeStatus({
        type: 'success',
        text: receiveEmail
          ? 'הבקשה התקבלה! הערכה בטיפול ונרשמת גם לקבלת ההלכה במייל.'
          : 'הבקשה התקבלה! נחזור אליך בהקדם לתיאום קבלת הערכה.',
      });
    } catch (error) {
      setFreeStatus({
        type: 'error',
        text: error instanceof Error ? error.message : 'שליחת הבקשה נכשלה',
      });
    } finally {
      setFreeSubmitting(false);
    }
  };

  const startMonthlySubscription = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMonthlyStatus(null);
    const baseAmount = deliveryMethod === 'delivery' ? 8 : 5;
    if (!Number.isFinite(monthlyAmount) || monthlyAmount < baseAmount) {
      setMonthlyStatus({
        type: 'error',
        text: `הסכום החודשי שנבחר אינו יכול להיות נמוך מ־₪${baseAmount}.`,
      });
      return;
    }
    if (!monthlyPhone.trim() && !monthlyEmail.trim()) {
      setMonthlyStatus({ type: 'error', text: 'יש למלא מספר טלפון או כתובת מייל ליצירת קשר.' });
      return;
    }
    if (deliveryMethod === 'delivery' && !monthlyAddress.trim()) {
      setMonthlyStatus({ type: 'error', text: 'נא למלא את כתובת הבניין למשלוח הערכה.' });
      return;
    }

    setMonthlySubmitting(true);
    try {
      const response = await fetch('/api/donation-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderType: 'monthly_package',
          donationType: 'halacha',
          amount: monthlyAmount,
          donorName: monthlyName.trim(),
          wantsPackage: true,
          packageAddress: monthlyAddress.trim(),
          contactEmail: monthlyEmail.trim(),
          contactPhone: monthlyPhone.trim(),
          deliveryMethod,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data?.error || 'שמירת הפרטים נכשלה');
      setPayment({ amount: monthlyAmount, requestId: data.requestId });
      window.setTimeout(() => {
        document.getElementById('package-payment')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (error) {
      setMonthlyStatus({
        type: 'error',
        text: error instanceof Error ? error.message : 'שמירת הפרטים נכשלה',
      });
    } finally {
      setMonthlySubmitting(false);
    }
  };

  return (
    <div className="min-h-screen overflow-hidden bg-background pb-20 pt-28" dir="rtl">
      <section className="relative border-b border-secondary/20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(197,160,89,0.24),transparent_42%),radial-gradient(circle_at_10%_85%,rgba(128,0,0,0.08),transparent_40%)]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-[1.08fr_0.92fr] md:py-24">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-white/80 px-4 py-2 text-sm font-black text-primary shadow-sm">
              <Building2 size={16} className="text-secondary" />
              הלכה יומית לכל דיירי הבניין
            </div>
            <h1 className="max-w-3xl text-4xl font-black leading-[1.15] text-primary md:text-6xl">
              כמה הלכות חשובות
              <br />
              <span className="text-accent">עוד לא מכירים?</span>
            </h1>
            <p className="mt-5 text-2xl font-black text-primary">
              ״לרעך כמוך״ — הלכה שממחישה. ידע שמשנה.
            </p>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-foreground/75">
              הלכה ביום, עם המחשה ודוגמה מהחיים, בלוח בולט ונעים לעין במקום שבו פוגשים
              אותה הכול: המעלית, הלובי או חדר הכניסה.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#order-free"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-4 text-lg font-black text-white shadow-lg transition hover:-translate-y-0.5"
              >
                להזמין ערכה ללא תשלום
                <ArrowDown size={18} />
              </a>
              <a
                href="#monthly"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-primary bg-white px-6 py-4 text-lg font-black text-primary transition hover:bg-primary hover:text-white"
              >
                להצטרפות למנוי חודשי
                <Sparkles size={18} />
              </a>
            </div>
            <p className="mt-5 flex items-center gap-2 text-sm font-bold text-foreground/65">
              <CheckCircle2 size={18} className="text-success" />
              החודש הראשון חינם בערכה ללא תשלום, בלי התחייבות להמשיך.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-4 rotate-3 rounded-[2.5rem] bg-secondary/25" />
            <div className="relative overflow-hidden rounded-[2.25rem] border-8 border-white bg-primary shadow-[0_28px_80px_rgba(128,0,0,0.22)]">
              <Image
                src="/halacha-yomit (2).png"
                alt="דוגמה לפעילות הלכה יומית"
                width={1080}
                height={1080}
                sizes="(max-width: 768px) 100vw, 430px"
                priority
                className="h-auto w-full object-cover"
              />
              <div className="grid grid-cols-3 gap-px border-t border-white/15 bg-white/15 text-center text-white">
                <div className="bg-primary p-4">
                  <strong className="block text-xl">כל יום</strong>
                  <span className="text-xs text-white/70">הלכה חדשה</span>
                </div>
                <div className="bg-primary p-4">
                  <strong className="block text-xl">בבניין</strong>
                  <span className="text-xs text-white/70">נגיש לכולם</span>
                </div>
                <div className="bg-primary p-4">
                  <strong className="block text-xl">אישי</strong>
                  <span className="text-xs text-white/70">דוגמה מהחיים</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { icon: Gift, title: 'מתחילים בלי תשלום', text: 'אפשר לבקש את הערכה ולנסות בחודש הראשון ללא עלות.' },
            { icon: Smartphone, title: 'קצרה ונגישה', text: 'הלכה יומית ברורה, עם המחשה שמייצרת שיח בבית ובבניין.' },
            { icon: ShieldCheck, title: 'הרשמה במקום אחד', text: 'משאירים כאן פרטים — בלי לעבור לעמוד הבית ובלי שלבים מיותרים.' },
          ].map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-3xl border border-secondary/20 bg-white p-6 shadow-sm">
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/20 text-primary">
                <Icon size={22} />
              </span>
              <h2 className="text-xl font-black text-primary">{title}</h2>
              <p className="mt-2 leading-7 text-foreground/65">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-10 text-center">
          <p className="font-black tracking-widest text-accent">בוחרים את הדרך שנוחה לכם</p>
          <h2 className="mt-3 text-3xl font-black text-primary md:text-5xl">איך מצטרפים?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-foreground/65">
            לבקשה ללא תשלום נשמח לחזור אליכם ולתאם. למנוי חודשי תוכלו להשלים את פרטי
            ההצטרפות ולשלם כאן בנדרים פלוס.
          </p>
        </div>

        <div className="grid items-start gap-7 lg:grid-cols-2">
          <article id="order-free" className="scroll-mt-28 overflow-hidden rounded-[2rem] border-2 border-secondary/35 bg-white shadow-[0_20px_60px_rgba(42,26,26,0.10)]">
            <div className="bg-primary p-7 text-white">
              <div className="flex items-center justify-between gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                  <Gift size={24} />
                </span>
                <span className="rounded-full bg-white px-4 py-2 text-sm font-black text-primary">ללא תשלום</span>
              </div>
              <h3 className="mt-6 text-2xl font-black text-white">בקשת ערכה לבניין</h3>
              <p className="mt-2 text-white/75">למי שרוצה להתחיל בלי תשלום ובלי התחייבות.</p>
            </div>
            <form onSubmit={submitFreeOrder} className="p-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="free-name" className={LABEL_CLASS}>שם מלא</label>
                  <input id="free-name" value={name} onChange={(e) => setName(e.target.value)} className={FIELD_CLASS} autoComplete="name" />
                </div>
                <div>
                  <label htmlFor="free-phone" className={LABEL_CLASS}>טלפון</label>
                  <input id="free-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={FIELD_CLASS} autoComplete="tel" placeholder="050-000-0000" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="free-email" className={LABEL_CLASS}>מייל</label>
                  <input id="free-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={FIELD_CLASS} autoComplete="email" placeholder="name@example.com" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="free-address" className={LABEL_CLASS}>כתובת הבניין</label>
                  <input id="free-address" value={address} onChange={(e) => setAddress(e.target.value)} className={FIELD_CLASS} autoComplete="street-address" placeholder="רחוב, מספר בית, עיר" />
                </div>
              </div>

              <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-2xl bg-background p-4">
                <input
                  type="checkbox"
                  checked={receiveEmail}
                  onChange={(event) => setReceiveEmail(event.target.checked)}
                  className="mt-1 h-5 w-5 accent-primary"
                />
                <span>
                  <strong className="block text-primary">אני רוצה גם לקבל את ההלכה היומית במייל</strong>
                  <span className="mt-1 block text-sm text-foreground/60">נשלח אותה לכתובת המייל שמילאתם.</span>
                </span>
              </label>

              <button
                type="submit"
                disabled={freeSubmitting}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-accent px-6 py-4 text-lg font-black text-white transition hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-60"
              >
                {freeSubmitting ? 'שולחים את הבקשה...' : 'שליחת בקשה ללא תשלום'}
                <Check size={18} />
              </button>
              <p className="mt-3 text-center text-xs leading-5 text-foreground/55">
                המסלול החינמי הוא החודש הראשון, בלי התחייבות. נחזור ליצירת קשר לתיאום.
              </p>
              {freeStatus ? <StatusMessage status={freeStatus} /> : null}
            </form>
          </article>

          <article id="monthly" className="scroll-mt-28 overflow-hidden rounded-[2rem] border-2 border-primary bg-white shadow-[0_20px_60px_rgba(128,0,0,0.14)]">
            <div className="bg-gradient-to-l from-[#650000] to-primary p-7 text-white">
              <div className="flex items-center justify-between gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                  <Sparkles size={24} />
                </span>
                <span className="rounded-full bg-secondary px-4 py-2 text-sm font-black text-primary">נדרים פלוס</span>
              </div>
              <h3 className="mt-6 text-2xl font-black text-white">מנוי חודשי לערכה</h3>
              <p className="mt-2 text-white/75">הצטרפות מאובטחת בהוראת קבע ושליחת פרטי ההזמנה במקום אחד.</p>
            </div>
            <form onSubmit={startMonthlySubscription} className="p-7">
              <p className={LABEL_CLASS}>איך תרצו לקבל את הערכה?</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => {
                    setDeliveryMethod('pickup');
                    setSelectedAmount(5);
                    setCustomAmount('');
                  }}
                  aria-pressed={deliveryMethod === 'pickup'}
                  className={`rounded-2xl border-2 p-4 text-right transition ${
                    deliveryMethod === 'pickup'
                      ? 'border-primary bg-primary text-white'
                      : 'border-secondary/30 text-primary hover:border-secondary'
                  }`}
                >
                  <span className="block text-lg font-black">איסוף מנקודת תפוצה</span>
                  <span className={`mt-1 block text-2xl font-black ${deliveryMethod === 'pickup' ? 'text-secondary' : 'text-accent'}`}>₪5 לחודש</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDeliveryMethod('delivery');
                    setSelectedAmount(8);
                    setCustomAmount('');
                  }}
                  aria-pressed={deliveryMethod === 'delivery'}
                  className={`rounded-2xl border-2 p-4 text-right transition ${
                    deliveryMethod === 'delivery'
                      ? 'border-primary bg-primary text-white'
                      : 'border-secondary/30 text-primary hover:border-secondary'
                  }`}
                >
                  <span className="block text-lg font-black">משלוח עד הבית</span>
                  <span className={`mt-1 block text-2xl font-black ${deliveryMethod === 'delivery' ? 'text-secondary' : 'text-accent'}`}>₪8 לחודש</span>
                </button>
              </div>

              <p className={`${LABEL_CLASS} mt-6`}>אפשר לבחור גם סכום גדול יותר כתרומה</p>
              <div className="mt-3 grid grid-cols-4 gap-2">
                {[deliveryMethod === 'delivery' ? 8 : 5, ...EXTRA_MONTHLY_AMOUNTS].map((amount) => {
                  const active = !customAmount && selectedAmount === amount;
                  return (
                    <button
                      key={amount}
                      type="button"
                      onClick={() => {
                        setSelectedAmount(amount);
                        setCustomAmount('');
                      }}
                      aria-pressed={active}
                      className={`rounded-xl border-2 py-3 font-black transition ${
                        active ? 'border-primary bg-primary text-white' : 'border-secondary/30 text-primary hover:border-secondary'
                      }`}
                    >
                      ₪{amount}
                    </button>
                  );
                })}
              </div>
              <input
                type="number"
                min={deliveryMethod === 'delivery' ? 8 : 5}
                inputMode="numeric"
                value={customAmount}
                onChange={(event) => setCustomAmount(event.target.value)}
                className={`${FIELD_CLASS} text-center`}
                aria-label="סכום חודשי אחר"
                placeholder="סכום חודשי אחר / תרומה נוספת"
              />

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="monthly-name" className={LABEL_CLASS}>שם מלא</label>
                  <input id="monthly-name" value={monthlyName} onChange={(e) => setMonthlyName(e.target.value)} className={FIELD_CLASS} autoComplete="name" />
                </div>
                <div>
                  <label htmlFor="monthly-phone" className={LABEL_CLASS}>טלפון</label>
                  <input id="monthly-phone" type="tel" value={monthlyPhone} onChange={(e) => setMonthlyPhone(e.target.value)} className={FIELD_CLASS} autoComplete="tel" placeholder="050-000-0000" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="monthly-email" className={LABEL_CLASS}>מייל</label>
                  <input id="monthly-email" type="email" value={monthlyEmail} onChange={(e) => setMonthlyEmail(e.target.value)} className={FIELD_CLASS} autoComplete="email" placeholder="name@example.com" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="monthly-address" className={LABEL_CLASS}>
                    כתובת למשלוח {deliveryMethod === 'pickup' ? '(למקרה הצורך)' : ''}
                  </label>
                  <input id="monthly-address" value={monthlyAddress} onChange={(e) => setMonthlyAddress(e.target.value)} className={FIELD_CLASS} autoComplete="street-address" placeholder="רחוב, מספר בית, עיר" />
                </div>
              </div>

              <button
                type="submit"
                disabled={monthlySubmitting || payment?.amount === monthlyAmount}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-4 text-lg font-black text-white transition hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-60"
              >
                {monthlySubmitting ? 'שומרים את הפרטים...' : `המשך למנוי של ₪${monthlyAmount} לחודש`}
              </button>
              <p className="mt-3 flex items-center justify-center gap-2 text-center text-xs text-foreground/55">
                <ShieldCheck size={15} className="text-success" />
                התשלום והוראת הקבע מתבצעים בתוך מסך מאובטח של נדרים פלוס.
              </p>
              {monthlyStatus ? <StatusMessage status={monthlyStatus} /> : null}
            </form>

            {payment ? (
              <div id="package-payment" className="scroll-mt-24 border-t border-secondary/20 p-4">
                <NedarimFrame
                  key={`${payment.requestId}-${payment.amount}`}
                  amount={payment.amount}
                  donorName={monthlyName}
                  dedication="מנוי חודשי לערכה להלכה היומית"
                  donationType="halacha"
                  paymentType="monthly"
                  wantsPackage
                  packageAddress={monthlyAddress}
                  contactEmail={monthlyEmail}
                  contactPhone={monthlyPhone}
                  requestId={payment.requestId}
                />
              </div>
            ) : null}
          </article>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-12">
        <div className="rounded-[2rem] border border-secondary/25 bg-white p-7 text-center shadow-sm md:p-10">
          <h2 className="text-2xl font-black text-primary">מעדיפים להזמין בטלפון?</h2>
          <p className="mt-3 text-foreground/65">אפשר גם לדבר איתנו ישירות או להשאיר הודעה קולי.</p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="tel:+972527656528" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-4 font-black text-white">
              <Phone size={18} /> <span dir="ltr">{PHONE}</span>
            </a>
            <a href="tel:+97293204251" className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-primary px-6 py-4 font-black text-primary">
              <Smartphone size={18} /> להשאיר הודעה: <span dir="ltr">{LANDLINE}</span>
            </a>
            <a href={`mailto:${EMAIL}?subject=${encodeURIComponent('בקשת ערכה להלכה היומית')}`} className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-secondary px-6 py-4 font-black text-primary">
              <Mail size={18} /> שליחת מייל
            </a>
          </div>
          <p className="mt-6 text-sm font-bold text-primary">מחפשים זכות? היו נציג הבניין שלכם.</p>
        </div>
      </section>
    </div>
  );
}

function StatusMessage({ status }: { status: NonNullable<Status> }) {
  return (
    <p
      role="status"
      className={`mt-4 rounded-xl border px-4 py-3 text-center text-sm font-bold ${
        status.type === 'success'
          ? 'border-green-200 bg-green-50 text-green-800'
          : 'border-red-200 bg-red-50 text-red-700'
      }`}
    >
      {status.text}
    </p>
  );
}
