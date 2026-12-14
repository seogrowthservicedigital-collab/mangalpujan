import fs from 'node:fs/promises';
import path from 'node:path';
import { getSupabaseAdmin, isSupabaseConfigured } from '@/lib/supabase';

const LOCAL_FILE = path.join(process.cwd(), 'data', 'bookings.json');
const VALID_STATUSES = ['pending', 'confirmed', 'completed', 'cancelled'];

function mapRowToBooking(row) {
  return {
    id: row.id,
    name: row.name,
    mobile: row.mobile,
    pujaType: row.puja_type,
    date: row.puja_date || '',
    city: row.city || '',
    message: row.message || '',
    source: row.source || 'booking-page',
    status: VALID_STATUSES.includes(row.status) ? row.status : 'pending',
    createdAt: row.created_at,
  };
}

async function readLocalBookings() {
  try {
    const raw = await fs.readFile(LOCAL_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeLocalBookings(bookings) {
  await fs.mkdir(path.dirname(LOCAL_FILE), { recursive: true });
  await fs.writeFile(LOCAL_FILE, JSON.stringify(bookings, null, 2), 'utf-8');
}

export async function getAllBookings() {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from('bookings')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(`Supabase bookings read error: ${error.message}`);
    }
    return (data || []).map(mapRowToBooking);
  }
  return readLocalBookings();
}

export async function createBooking(input) {
  const now = new Date().toISOString();
  const id = `bk_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

  const record = {
    id,
    name: String(input.name || '').trim(),
    mobile: String(input.mobile || '').replace(/\D/g, ''),
    pujaType: String(input.pujaType || '').trim(),
    date: String(input.date || '').trim(),
    city: String(input.city || '').trim(),
    message: String(input.message || '').trim(),
    source: String(input.source || 'booking-page').trim(),
    status: 'pending',
    createdAt: now,
  };

  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from('bookings')
      .insert({
        id: record.id,
        name: record.name,
        mobile: record.mobile,
        puja_type: record.pujaType,
        puja_date: record.date,
        city: record.city,
        message: record.message,
        source: record.source,
        status: record.status,
        created_at: record.createdAt,
      })
      .select('*')
      .single();

    if (error) {
      throw new Error(`Supabase booking insert error: ${error.message}`);
    }
    return mapRowToBooking(data);
  }

  const list = await readLocalBookings();
  await writeLocalBookings([record, ...list]);
  return record;
}

export async function updateBookingStatus(id, status) {
  if (!VALID_STATUSES.includes(status)) {
    throw new Error('Invalid booking status');
  }

  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from('bookings')
      .update({ status })
      .eq('id', id)
      .select('*')
      .maybeSingle();

    if (error) {
      throw new Error(`Supabase booking update error: ${error.message}`);
    }
    return data ? mapRowToBooking(data) : null;
  }

  const list = await readLocalBookings();
  const idx = list.findIndex((b) => b.id === id);
  if (idx === -1) return null;
  list[idx] = { ...list[idx], status };
  await writeLocalBookings(list);
  return list[idx];
}

export async function deleteBooking(id) {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from('bookings')
      .delete()
      .eq('id', id)
      .select('*')
      .maybeSingle();

    if (error) {
      throw new Error(`Supabase booking delete error: ${error.message}`);
    }
    return data ? mapRowToBooking(data) : null;
  }

  const list = await readLocalBookings();
  const target = list.find((b) => b.id === id);
  if (!target) return null;
  await writeLocalBookings(list.filter((b) => b.id !== id));
  return target;
}
