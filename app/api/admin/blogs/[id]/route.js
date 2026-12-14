import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import { deleteBlog, updateBlog } from '@/lib/blogStore';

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
    const updated = await updateBlog(params.id, body);
    if (!updated) {
      return NextResponse.json({ error: 'Blog post not found' }, { status: 404 });
    }
    revalidatePath('/blog');
    revalidatePath(`/blog/${updated.slug}`);
    revalidatePath('/sitemap.xml');
    return NextResponse.json({ blog: updated });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || 'Failed to update blog' },
      { status: 500 }
    );
  }
}

export async function DELETE(_request, { params }) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const removed = await deleteBlog(params.id);
    if (!removed) {
      return NextResponse.json({ error: 'Blog post not found' }, { status: 404 });
    }
    revalidatePath('/blog');
    revalidatePath(`/blog/${removed.slug}`);
    revalidatePath('/sitemap.xml');
    return NextResponse.json({ deleted: true, id: params.id });
  } catch (err) {
    return NextResponse.json(
      { error: err.message || 'Failed to delete blog' },
      { status: 500 }
    );
  }
}
