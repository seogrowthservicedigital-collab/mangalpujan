export async function searchUnsplashPhotos(query, perPage = 9, page = 1) {
  const accessKey = process.env.UNSPLASH_ACCESS_KEY;
  if (!accessKey) {
    throw new Error('UNSPLASH_ACCESS_KEY is not configured');
  }

  const cleanQuery = String(query || '').trim() || 'indian temple diya ritual';
  const url = new URL('https://api.unsplash.com/search/photos');
  url.searchParams.set('query', cleanQuery);
  url.searchParams.set('per_page', String(Math.min(Math.max(perPage, 1), 15)));
  url.searchParams.set('page', String(Math.max(page, 1)));
  url.searchParams.set('orientation', 'landscape');
  url.searchParams.set('content_filter', 'high');

  const res = await fetch(url.toString(), {
    headers: {
      Authorization: `Client-ID ${accessKey}`,
      'Accept-Version': 'v1',
    },
    cache: 'no-store',
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Unsplash API error (${res.status}): ${text.slice(0, 160)}`);
  }

  const data = await res.json();
  const results = Array.isArray(data.results) ? data.results : [];

  return results.map((photo) => ({
    id: photo.id,
    thumbUrl: photo.urls?.small || photo.urls?.thumb,
    regularUrl: photo.urls?.regular || photo.urls?.full,
    alt: photo.alt_description || photo.description || cleanQuery,
    photographerName: photo.user?.name || 'Unsplash',
    photographerUrl: photo.user?.links?.html
      ? `${photo.user.links.html}?utm_source=mangalpujan&utm_medium=referral`
      : 'https://unsplash.com',
    downloadLocation: photo.links?.download_location || '',
  }));
}

export async function triggerUnsplashDownload(downloadLocation) {
  const accessKey = process.env.UNSPLASH_ACCESS_KEY;
  if (!accessKey || !downloadLocation || !downloadLocation.startsWith('https://api.unsplash.com/')) {
    return;
  }
  await fetch(downloadLocation, {
    headers: {
      Authorization: `Client-ID ${accessKey}`,
      'Accept-Version': 'v1',
    },
    cache: 'no-store',
  }).catch(() => {});
}
