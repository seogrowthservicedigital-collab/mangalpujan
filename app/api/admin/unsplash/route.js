import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import { searchUnsplashPhotos, triggerUnsplashDownload } from '@/lib/unsplash';

export async function GET(request) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const query = searchParams.get('query') || 'indian temple ritual diya';
  const page = Number(searchParams.get('page') || '1') || 1;

  try {
    const photos = await searchUnsplashPhotos(query, 9, page);
    return NextResponse.json({ photos });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || 'Failed to search Unsplash' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await request.json();
    if (body?.downloadLocation) {
      await triggerUnsplashDownload(body.downloadLocation);
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
