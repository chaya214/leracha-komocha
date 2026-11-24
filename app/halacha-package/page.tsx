import Link from 'next/link';
import { Building2, Home, Mail, MapPin, ShieldCheck, Smartphone } from 'lucide-react';

export const metadata = {
  title: 'ערכה להלכה היומית לבית ולמקומות ציבוריים | לרעך כמוך',
  description: 'למידע והזמנה של ערכה להלכה היומית לבית, לבניין, למעלית או למקום ציבורי.',
};

export default function HalachaPackagePage() {
  return (
    <div className="min-h-screen bg-background pb-20 pt-32" dir="rtl">
      <section className="mx-auto max-w-5xl px-6">
        <div className="overflow-hidden rounded-[2.5rem] border border-secondary/25 bg-white shadow-[0_25px_70px_rgba(128,0,0,0.10)]">
          <div className="h-1.5 bg-gradient-to-l from-accent via-secondary to-primary" />
          <div className="grid gap-10 p-8 md:grid-cols-[1.15fr_0.85fr] md:p-12">
            <div>
              <p className="mb-4 text-sm font-black tracking-[0.18em] text-accent">הפצת הלכה יומית</p>
              <h1 className="text-4xl font-black leading-tight text-primary md:text-5xl">
                ערכה להלכה היומית
                <br />
                <span className="text-gradient-gold">לבית ולמקום ציבורי</span>
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-foreground/75">
                הערכה מציגה הלכות יומיות קצרות ומעשיות מנושאי בין אדם לחברו,
                ונועדה לשימוש בבית, בבניין, במעלית, במשרד או במקומות ציבוריים.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Home size={20} />
                  </span>
                  <div>
                    <h2 className="font-black text-primary">לבית ולמשפחה</h2>
                    <p className="mt-1 text-sm leading-relaxed text-foreground/65">הלכה ברורה ונגישה שתתחבר לחיי היום-יום.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary/20 text-primary">
                    <Building2 size={20} />
                  </span>
                  <div>
                    <h2 className="font-black text-primary">לבניין ולמקום ציבורי</h2>
                    <p className="mt-1 text-sm leading-relaxed text-foreground/65">מתאימה לבניינים, מעליות, עסקים ועמדות מידע – במקום בולט ונגיש.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-success/10 text-success">
                    <MapPin size={20} />
                  </span>
                  <div>
                    <h2 className="font-black text-primary">איך מבקשים?</h2>
                    <p className="mt-1 text-sm leading-relaxed text-foreground/65">מלאים כתובת ופרטי יצירת קשר, ואנו נפנה לבדיקת הזמנת הערכה.</p>
                  </div>
                </div>
              </div>

              <Link
                href="/?purpose=halacha-package#donation-section"
                className="mt-9 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-accent px-7 py-4 text-lg font-black text-white shadow-[0_12px_30px_rgba(180,83,9,0.25)] transition hover:-translate-y-0.5 md:w-auto"
              >
                <Mail size={18} />
                להזמנת ערכה וביצוע תרומה
              </Link>
            </div>

            <aside className="rounded-[2rem] border border-secondary/20 bg-background/70 p-6">
              <h2 className="text-xl font-black text-primary">מה נדרש למילוי?</h2>
              <ul className="mt-5 space-y-4 text-sm leading-relaxed text-foreground/75">
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-secondary" />
                  כתובת מלאה למשלוח.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-secondary" />
                  מייל או מספר פלאפון ליצירת קשר.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-secondary" />
                  בחירת סכום תרומה להמשך הפצת הפעילות.
                </li>
              </ul>

              {/* <div className="mt-7 flex items-start gap-3 rounded-2xl border border-success/20 bg-success/5 p-4 text-sm text-foreground/70">
                <ShieldCheck size={18} className="shrink-0 text-success" />
                הפרטים נשמרים במערכת ונחשפים למנהלי האתר בלבד לצורך טיפול בבקשת הערכה.
              </div> */}

              <div className="mt-5 flex items-center gap-3 border-t border-secondary/20 pt-5 text-sm font-bold text-primary">
                <Smartphone size={18} className="text-secondary" />
                אפשר להזמין עבור מקום אחד או עבור גורמים נוספים.
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
