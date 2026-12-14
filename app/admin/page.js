import PageHeader from '@/components/PageHeader';
import AdminBlogDashboard from '@/components/AdminBlogDashboard';
import { isAdminAuthenticated } from '@/lib/adminAuth';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Admin Dashboard – AI Blog Studio',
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
        subtitle="Groq AI व Unsplash के साथ वैदिक ब्लॉग तैयार और प्रकाशित करें"
      />

      <section className="section section-ivory">
        <div className="container">
          <AdminBlogDashboard initialAuthenticated={authenticated} />
        </div>
      </section>
    </>
  );
}
