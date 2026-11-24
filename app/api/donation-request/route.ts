import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose';
import connectDB from '@/lib/mongodb';
import { DonationRequest } from '@/models/DonationRequest';

const cleanText = (value: unknown) => (typeof value === 'string' ? value.trim() : '');

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const donationType = body.donationType === 'halacha' ? 'halacha' : 'kollel';
    const amount = Number(body.amount);
    const wantsPackage = Boolean(body.wantsPackage);
    const contactEmail = cleanText(body.contactEmail).toLowerCase();
    const contactPhone = cleanText(body.contactPhone);

    if (!Number.isFinite(amount) || amount <= 0) {
      return NextResponse.json({ error: 'יש לבחור סכום תקין' }, { status: 400 });
    }
    if (wantsPackage && !contactEmail && !contactPhone) {
      return NextResponse.json({ error: 'לבקשת ערכה יש למלא מייל או מספר טלפון' }, { status: 400 });
    }
    if (wantsPackage && !cleanText(body.packageAddress)) {
      return NextResponse.json({ error: 'נא למלא כתובת למשלוח הערכה' }, { status: 400 });
    }
    if (contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) {
      return NextResponse.json({ error: 'כתובת המייל אינה תקינה' }, { status: 400 });
    }

    const request = await DonationRequest.create({
      donationType,
      amount,
      donorName: cleanText(body.donorName),
      dedication: cleanText(body.dedication),
      wantsPackage,
      packageAddress: wantsPackage ? cleanText(body.packageAddress) : '',
      contactEmail,
      contactPhone,
    });

    return NextResponse.json({ success: true, requestId: String(request._id) }, { status: 201 });
  } catch (error) {
    console.error('Donation request failed:', error);
    return NextResponse.json({ error: 'שמירת הבקשה נכשלה' }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get('admin_token')?.value;
    if (!token || !process.env.JWT_SECRET) {
      return NextResponse.json({ error: 'אין הרשאה לצפייה בבקשות' }, { status: 401 });
    }
    try {
      const secret = new TextEncoder().encode(process.env.JWT_SECRET);
      await jwtVerify(token, secret);
    } catch {
      return NextResponse.json({ error: 'אין הרשאה לצפייה בבקשות' }, { status: 401 });
    }
    await connectDB();
    const requests = await DonationRequest.find({}).sort({ createdAt: -1 }).lean();
    return NextResponse.json(requests);
  } catch (error) {
    console.error('Donation requests fetch failed:', error);
    return NextResponse.json({ error: 'שגיאה בטעינת בקשות התרומה' }, { status: 500 });
  }
}
