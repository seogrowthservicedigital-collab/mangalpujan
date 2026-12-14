import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import { deleteBooking, updateBookingStatus } from '@/lib/bookingStore';

export async function PATCH(request, { params }) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
  }

  try {
    const updated = await updateBookingStatus(params.id, body?.status);
    if (!updated) {
      return NextResponse.json({ error: 'Booking not found' }, { status: 404 });
    }
    return NextResponse.json({ booking: updated });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || 'Failed to update booking' },
      { status: 400 }
    );
  }
}

export async function DELETE(_request, { params }) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const deleted = await deleteBooking(params.id);
    if (!deleted) {
      return NextResponse.json({ error: 'Booking not found' }, { status: 404 });
    }
    return NextResponse.json({ deleted: true, id: params.id });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || 'Failed to delete booking' },
      { status: 500 }
    );
  }
}
