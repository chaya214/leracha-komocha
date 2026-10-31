import { NextRequest, NextResponse } from 'next/server';
import { Subscriber } from '@/models/Subscriber';
import connectDB from '@/lib/mongodb';

const normalizeText = (value: unknown) => (typeof value === 'string' ? value.trim() : '');

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const name = normalizeText(body.name);
    const email = normalizeText(body.email).toLowerCase();
    const whatsapp = normalizeText(body.whatsapp);
    const source = normalizeText(body.source) || 'homepage';

    if (!email && !whatsapp) {
      return NextResponse.json({ error: 'נא להזין כתובת מייל או מספר וואטסאפ' }, { status: 400 });
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'כתובת המייל אינה תקינה' }, { status: 400 });
    }

    const filters = [] as Array<Record<string, string>>;
    if (email) filters.push({ email });
    if (whatsapp) filters.push({ whatsapp });

    const existing = filters.length > 0 ? await Subscriber.findOne({ $or: filters }).lean() : null;
    if (existing) {
      return NextResponse.json({ error: 'הפרטים כבר רשומים במערכת' }, { status: 409 });
    }

    const subscriber = await Subscriber.create({
      name: name || 'לומד/ת',
      email: email || undefined,
      whatsapp: whatsapp || undefined,
      source,
    });

    return NextResponse.json(
      { success: true, message: 'נרשמת בהצלחה לרשימת התפוצה', subscriber },
      { status: 201 }
    );
  } catch (error) {
    console.error('Newsletter registration failed:', error);
    return NextResponse.json({ error: 'ההרשמה נכשלה, אנא נסה שוב מאוחר יותר' }, { status: 500 });
  }
}

export async function GET() {
  try {
    await connectDB();
    const subscribers = await Subscriber.find({}).sort({ createdAt: -1 }).lean();
    return NextResponse.json(subscribers);
  } catch (error) {
    console.error('Newsletter fetch failed:', error);
    return NextResponse.json({ error: 'שגיאה בשליפת הרשומים' }, { status: 500 });
  }
}
