import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import { createBlog, getAllBlogs } from '@/lib/blogStore';
import { isSupabaseConfigured } from '@/lib/supabase';

export async function GET() {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const blogs = await getAllBlogs();
    return NextResponse.json({
      blogs,
      storage: isSupabaseConfigured() ? 'supabase' : 'fallback',
    });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || 'Failed to load blogs' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
  }

  if (!String(body?.title || '').trim() || !String(body?.content || '').trim()) {
    return NextResponse.json(
      { error: 'शीर्षक (Title) और सामग्री (Content) आवश्यक हैं।' },
      { status: 400 }
    );
  }

  try {
    const blog = await createBlog(body);
    revalidatePath('/blog');
    revalidatePath(`/blog/${blog.slug}`);
    revalidatePath('/sitemap.xml');
    return NextResponse.json({ blog }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || 'Failed to save blog' },
      { status: 500 }
    );
  }
}
