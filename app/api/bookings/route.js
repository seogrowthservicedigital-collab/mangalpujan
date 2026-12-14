import { NextResponse } from 'next/server';
import { createBooking } from '@/lib/bookingStore';

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
  }

  const name = String(body?.name || '').trim();
  const digits = String(body?.mobile || '').replace(/\D/g, '');
  const pujaType = String(body?.pujaType || '').trim();

  if (!name || !/^\d{10}$/.test(digits) || !pujaType) {
    return NextResponse.json(
      { error: 'नाम, 10 अंकों का मोबाइल नंबर और पूजा का प्रकार आवश्यक है।' },
      { status: 400 }
    );
  }

  try {
    const booking = await createBooking({
      name,
      mobile: digits,
      pujaType,
      date: body?.date || '',
      city: body?.city || '',
      message: body?.message || '',
      source: body?.source || 'booking-page',
    });
    return NextResponse.json({ booking }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || 'Failed to save booking inquiry' },
      { status: 500 }
    );
  }
}
