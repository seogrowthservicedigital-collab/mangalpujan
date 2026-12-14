import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import { getAllBookings } from '@/lib/bookingStore';

export async function GET() {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const bookings = await getAllBookings();
    return NextResponse.json({ bookings });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || 'Failed to load bookings' },
      { status: 500 }
    );
  }
}
