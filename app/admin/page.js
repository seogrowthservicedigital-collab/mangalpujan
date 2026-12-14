import PageHeader from '@/components/PageHeader';
import AdminBlogDashboard from '@/components/AdminBlogDashboard';
import { isAdminAuthenticated } from '@/lib/adminAuth';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Admin Dashboard – Supabase & AI Blog Studio',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  const authenticated = isAdminAuthenticated();

  return (
    <>
      <PageHeader
        title="Admin Dashboard"
        subtitle="Supabase डेटाबेस, Groq AI ब्लॉग स्टूडियो एवं पूजन बुकिंग प्रबंधन"
      />

      <section className="section section-ivory">
        <div className="container">
          <AdminBlogDashboard initialAuthenticated={authenticated} />
        </div>
      </section>
    </>
  );
}
