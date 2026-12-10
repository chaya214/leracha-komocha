import type { Metadata } from 'next';
import HalachaPackageLanding from './package-landing';

export const metadata: Metadata = {
  title: 'ערכה להלכה יומית לבניין | לרעך כמוך',
  description:
    'הזמנת ערכה להלכה יומית לבניין, לתמיכה חודשית או ללא תשלום, והרשמה לקבלת ההלכה במייל.',
};

export default function HalachaPackagePage() {
  return <HalachaPackageLanding />;
}
