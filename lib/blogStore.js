import fs from 'node:fs/promises';
import path from 'node:path';
import { list, put } from '@vercel/blob';
import { SEED_BLOGS } from '@/lib/seedBlogs';
import { getSupabaseAdmin, isSupabaseConfigured } from '@/lib/supabase';

const BLOB_PATHNAME = 'blogs/posts.json';
const LOCAL_FILE = path.join(process.cwd(), 'data', 'blogs.json');

export function slugify(text) {
  const cleaned = String(text || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');

  return cleaned || `blog-${Date.now()}`;
}

function ensureUniqueSlug(posts, candidate, ignoreId = null) {
  const base = slugify(candidate);
  let slug = base;
  let counter = 2;
  while (posts.some((p) => p.slug === slug && p.id !== ignoreId)) {
    slug = `${base}-${counter}`;
    counter += 1;
  }
  return slug;
}

function mapRowToBlog(row) {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt || '',
    seoTitle: row.seo_title || row.title,
    seoDescription: row.seo_description || row.excerpt || '',
    category: row.category || 'Vedic Anushthan',
    keywords: Array.isArray(row.keywords) ? row.keywords : [],
    coverImage: row.cover_image || '',
    coverAlt: row.cover_alt || row.title,
    imageCredit: row.image_credit || '',
    imageCreditUrl: row.image_credit_url || '',
    language: row.language || 'hi',
    readTime: row.read_time || '4 min read',
    author: row.author || 'पंडित लोकेश शुक्ल',
    status: row.status === 'draft' ? 'draft' : 'published',
    content: row.content || '',
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapBlogToRow(post) {
  return {
    id: post.id,
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt || '',
    seo_title: post.seoTitle || post.title,
    seo_description: post.seoDescription || post.excerpt || '',
    category: post.category || 'Vedic Anushthan',
    keywords: Array.isArray(post.keywords) ? post.keywords : [],
    cover_image: post.coverImage || '',
    cover_alt: post.coverAlt || post.title,
    image_credit: post.imageCredit || '',
    image_credit_url: post.imageCreditUrl || '',
    language: post.language || 'hi',
    read_time: post.readTime || '4 min read',
    author: post.author || 'पंडित लोकेश शुक्ल',
    status: post.status === 'draft' ? 'draft' : 'published',
    content: post.content || '',
    created_at: post.createdAt,
    updated_at: post.updatedAt,
  };
}

// --- Supabase store ---
async function readSupabaseBlogs() {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from('blogs')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(`Supabase blogs read error: ${error.message}`);
  }

  if (!data || data.length === 0) {
    const seedRows = SEED_BLOGS.map(mapBlogToRow);
    const { data: inserted, error: seedErr } = await supabase
      .from('blogs')
      .upsert(seedRows, { onConflict: 'id' })
      .select('*')
      .order('created_at', { ascending: false });

    if (seedErr) {
      throw new Error(`Supabase blogs seed error: ${seedErr.message}`);
    }
    return (inserted || []).map(mapRowToBlog);
  }

  return data.map(mapRowToBlog);
}

// --- Fallback Blob/Local store (used only if Supabase env is missing) ---
function useBlobStore() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

async function readLocalPosts() {
  try {
    const raw = await fs.readFile(LOCAL_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...SEED_BLOGS];
  } catch {
    return [...SEED_BLOGS];
  }
}

async function writeLocalPosts(posts) {
  await fs.mkdir(path.dirname(LOCAL_FILE), { recursive: true });
  await fs.writeFile(LOCAL_FILE, JSON.stringify(posts, null, 2), 'utf-8');
}

async function readBlobPosts() {
  try {
    const { blobs } = await list({ prefix: BLOB_PATHNAME, limit: 5 });
    const match = blobs.find((b) => b.pathname === BLOB_PATHNAME) || blobs[0];
    if (!match) {
      await writeBlobPosts(SEED_BLOGS);
      return [...SEED_BLOGS];
    }
    const res = await fetch(`${match.url}?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return [...SEED_BLOGS];
    const parsed = await res.json();
    return Array.isArray(parsed) ? parsed : [...SEED_BLOGS];
  } catch {
    return [...SEED_BLOGS];
  }
}

async function writeBlobPosts(posts) {
  await put(BLOB_PATHNAME, JSON.stringify(posts, null, 2), {
    access: 'public',
    allowOverwrite: true,
    addRandomSuffix: false,
    contentType: 'application/json',
    cacheControlMaxAge: 0,
  });
}

async function saveFallbackBlogs(posts) {
  if (useBlobStore()) {
    await writeBlobPosts(posts);
  } else {
    await writeLocalPosts(posts);
  }
}

export async function getAllBlogs() {
  if (isSupabaseConfigured()) {
    return readSupabaseBlogs();
  }
  const posts = useBlobStore() ? await readBlobPosts() : await readLocalPosts();
  return [...posts].sort(
    (a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
  );
}

export async function getPublishedBlogs() {
  if (isSupabaseConfigured()) {
    const posts = await readSupabaseBlogs();
    return posts.filter((post) => post.status === 'published');
  }
  const posts = await getAllBlogs();
  return posts.filter((post) => post.status === 'published');
}

export async function getBlogBySlug(slug) {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from('blogs')
      .select('*')
      .eq('slug', slug)
      .maybeSingle();

    if (error) {
      throw new Error(`Supabase blog fetch error: ${error.message}`);
    }
    return data ? mapRowToBlog(data) : null;
  }
  const posts = await getAllBlogs();
  return posts.find((post) => post.slug === slug) || null;
}

export async function createBlog(input) {
  const posts = await getAllBlogs();
  const now = new Date().toISOString();
  const id = `blog_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const slug = ensureUniqueSlug(posts, input.slug || input.title);

  const newPost = {
    id,
    slug,
    title: String(input.title || '').trim(),
    excerpt: String(input.excerpt || '').trim(),
    seoTitle: String(input.seoTitle || input.title || '').trim(),
    seoDescription: String(input.seoDescription || input.excerpt || '').trim(),
    category: String(input.category || 'Vedic Anushthan').trim(),
    keywords: Array.isArray(input.keywords)
      ? input.keywords.map((k) => String(k).trim()).filter(Boolean)
      : [],
    coverImage: String(input.coverImage || '').trim(),
    coverAlt: String(input.coverAlt || input.title || '').trim(),
    imageCredit: String(input.imageCredit || '').trim(),
    imageCreditUrl: String(input.imageCreditUrl || '').trim(),
    language: input.language || 'hi',
    readTime: String(input.readTime || '4 min read').trim(),
    author: String(input.author || 'पंडित लोकेश शुक्ल').trim(),
    status: input.status === 'draft' ? 'draft' : 'published',
    content: String(input.content || '').trim(),
    createdAt: now,
    updatedAt: now,
  };

  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from('blogs')
      .insert(mapBlogToRow(newPost))
      .select('*')
      .single();

    if (error) {
      throw new Error(`Supabase blog insert error: ${error.message}`);
    }
    return mapRowToBlog(data);
  }

  await saveFallbackBlogs([newPost, ...posts]);
  return newPost;
}

export async function updateBlog(id, patch) {
  const posts = await getAllBlogs();
  const idx = posts.findIndex((p) => p.id === id);
  if (idx === -1) return null;

  const existing = posts[idx];
  const nextSlug =
    patch.slug !== undefined
      ? ensureUniqueSlug(posts, patch.slug, id)
      : existing.slug;

  const updated = {
    ...existing,
    ...patch,
    id: existing.id,
    slug: nextSlug,
    status:
      patch.status === 'draft' || patch.status === 'published'
        ? patch.status
        : existing.status,
    updatedAt: new Date().toISOString(),
  };

  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from('blogs')
      .update(mapBlogToRow(updated))
      .eq('id', id)
      .select('*')
      .maybeSingle();

    if (error) {
      throw new Error(`Supabase blog update error: ${error.message}`);
    }
    return data ? mapRowToBlog(data) : null;
  }

  const next = [...posts];
  next[idx] = updated;
  await saveFallbackBlogs(next);
  return updated;
}

export async function deleteBlog(id) {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from('blogs')
      .delete()
      .eq('id', id)
      .select('*')
      .maybeSingle();

    if (error) {
      throw new Error(`Supabase blog delete error: ${error.message}`);
    }
    return data ? mapRowToBlog(data) : null;
  }

  const posts = await getAllBlogs();
  const target = posts.find((p) => p.id === id);
  if (!target) return null;
  await saveFallbackBlogs(posts.filter((p) => p.id !== id));
  return target;
}
