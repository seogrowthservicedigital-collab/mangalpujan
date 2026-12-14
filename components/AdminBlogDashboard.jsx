'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import MarkdownContent from '@/components/MarkdownContent';
import AdminBookingsPanel from '@/components/AdminBookingsPanel';

const CATEGORIES = [
  'Mangal Bhat Puja',
  'Kalsarp Dosh',
  'Mahamrityunjay Jaap',
  'Rudrabhishek Puja',
  'Navgrah Shanti',
  'Vedic Anushthan',
  'Ujjain Darshan',
];

const QUICK_TOPICS = [
  'उज्जैन में मंगल भात पूजन का महत्व और शुभ मुहूर्त',
  'कालसर्प दोष निवारण पूजा उज्जैन: विधि और लाभ',
  'महामृत्युंजय मंत्र जाप के चमत्कारी लाभ और नियम',
  'सावन व प्रदोष में रुद्राभिषेक पूजा का महत्व',
  'श्री मंगलनाथ मंदिर उज्जैन दर्शन एवं पूजा जानकारी',
];

const EMPTY_FORM = {
  id: null,
  title: '',
  slug: '',
  excerpt: '',
  seoTitle: '',
  seoDescription: '',
  keywordsText: '',
  category: 'Mangal Bhat Puja',
  language: 'hi',
  readTime: '4 min read',
  coverImage: '',
  coverAlt: '',
  imageCredit: '',
  imageCreditUrl: '',
  status: 'published',
  content: '',
};

export default function AdminBlogDashboard({ initialAuthenticated }) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [blogs, setBlogs] = useState([]);
  const [loadingBlogs, setLoadingBlogs] = useState(false);
  const [listFilter, setListFilter] = useState('all');
  const [storageBackend, setStorageBackend] = useState('supabase');
  const [activeTab, setActiveTab] = useState('blogs');

  const [bookings, setBookings] = useState([]);
  const [loadingBookings, setLoadingBookings] = useState(false);

  // AI Generator inputs
  const [topic, setTopic] = useState('');
  const [aiCategory, setAiCategory] = useState('Mangal Bhat Puja');
  const [aiLanguage, setAiLanguage] = useState('hi');
  const [aiTone, setAiTone] = useState('devotional');
  const [aiKeywords, setAiKeywords] = useState('');
  const [generating, setGenerating] = useState(false);
  const [usedModel, setUsedModel] = useState('');

  // Unsplash search
  const [unsplashQuery, setUnsplashQuery] = useState('indian temple diya puja');
  const [unsplashPhotos, setUnsplashPhotos] = useState([]);
  const [searchingImages, setSearchingImages] = useState(false);

  // Blog editor state
  const [form, setForm] = useState(EMPTY_FORM);
  const [previewMode, setPreviewMode] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const loadBlogs = useCallback(async () => {
    setLoadingBlogs(true);
    try {
      const res = await fetch('/api/admin/blogs', { cache: 'no-store' });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = await res.json();
      if (res.ok) {
        setBlogs(Array.isArray(data.blogs) ? data.blogs : []);
        if (data.storage) setStorageBackend(data.storage);
      }
    } catch {
      setFeedback({ type: 'error', text: 'ब्लॉग सूची लोड नहीं हो सकी।' });
    } finally {
      setLoadingBlogs(false);
    }
  }, []);

  const loadBookings = useCallback(async () => {
    setLoadingBookings(true);
    try {
      const res = await fetch('/api/admin/bookings', { cache: 'no-store' });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = await res.json();
      if (res.ok) {
        setBookings(Array.isArray(data.bookings) ? data.bookings : []);
      }
    } catch {
      setFeedback({ type: 'error', text: 'बुकिंग सूची लोड नहीं हो सकी।' });
    } finally {
      setLoadingBookings(false);
    }
  }, []);

  useEffect(() => {
    if (authenticated) {
      loadBlogs();
      loadBookings();
    }
  }, [authenticated, loadBlogs, loadBookings]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const res = await fetch('/api/admin/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'लॉगिन असफल रहा।');
        return;
      }
      setAuthenticated(true);
      setPassword('');
    } catch {
      setAuthError('सर्वर से संपर्क नहीं हो सका।');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/session', { method: 'DELETE' });
    setAuthenticated(false);
    setBlogs([]);
  };

  const handleGenerateAI = async (e) => {
    e.preventDefault();
    if (!topic.trim()) {
      setFeedback({ type: 'error', text: 'कृपया AI ब्लॉग के लिए विषय (Topic) दर्ज करें।' });
      return;
    }
    setGenerating(true);
    setFeedback({ type: '', text: '' });
    setUsedModel('');

    try {
      const res = await fetch('/api/admin/generate-blog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: topic.trim(),
          category: aiCategory,
          language: aiLanguage,
          tone: aiTone,
          keywords: aiKeywords.trim(),
        }),
      });
      const data = await res.json();
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (!res.ok) {
        setFeedback({ type: 'error', text: data.error || 'AI जनरेशन विफल रहा।' });
        return;
      }

      const d = data.draft;
      setForm({
        id: null,
        title: d.title || '',
        slug: d.slug || '',
        excerpt: d.excerpt || '',
        seoTitle: d.seoTitle || '',
        seoDescription: d.seoDescription || '',
        keywordsText: Array.isArray(d.keywords) ? d.keywords.join(', ') : '',
        category: d.category || aiCategory,
        language: d.language || aiLanguage,
        readTime: d.readTime || '4 min read',
        coverImage: d.coverImage || '',
        coverAlt: d.coverAlt || d.title || '',
        imageCredit: d.imageCredit || '',
        imageCreditUrl: d.imageCreditUrl || '',
        status: 'published',
        content: d.content || '',
      });
      setUnsplashQuery(d.imageQuery || 'indian temple diya ritual');
      setUnsplashPhotos(Array.isArray(data.photos) ? data.photos : []);
      setUsedModel(data.model || '');
      setPreviewMode(false);
      setFeedback({
        type: 'success',
        text: 'Groq AI से ब्लॉग और Unsplash कवर इमेज तैयार हो गई है। समीक्षा करके Publish करें।',
      });
    } catch {
      setFeedback({ type: 'error', text: 'AI ब्लॉग जनरेट करते समय त्रुटि हुई।' });
    } finally {
      setGenerating(false);
    }
  };

  const handleUnsplashSearch = async (e) => {
    if (e) e.preventDefault();
    setSearchingImages(true);
    setFeedback({ type: '', text: '' });
    try {
      const res = await fetch(
        `/api/admin/unsplash?query=${encodeURIComponent(unsplashQuery.trim() || 'indian temple')}`
      );
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: 'error', text: data.error || 'Unsplash इमेज खोज विफल रही।' });
        return;
      }
      setUnsplashPhotos(Array.isArray(data.photos) ? data.photos : []);
    } catch {
      setFeedback({ type: 'error', text: 'Unsplash से इमेज लोड नहीं हो सकी।' });
    } finally {
      setSearchingImages(false);
    }
  };

  const selectUnsplashPhoto = (photo) => {
    setForm((prev) => ({
      ...prev,
      coverImage: photo.regularUrl,
      coverAlt: prev.title || photo.alt,
      imageCredit: photo.photographerName,
      imageCreditUrl: photo.photographerUrl,
    }));
    if (photo.downloadLocation) {
      fetch('/api/admin/unsplash', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ downloadLocation: photo.downloadLocation }),
      }).catch(() => {});
    }
  };

  const handleSaveBlog = async (targetStatus) => {
    if (!form.title.trim() || !form.content.trim()) {
      setFeedback({ type: 'error', text: 'कृपया शीर्षक (Title) और सामग्री (Content) भरें।' });
      return;
    }

    setSaving(true);
    setFeedback({ type: '', text: '' });

    const payload = {
      title: form.title.trim(),
      slug: form.slug.trim() || undefined,
      excerpt: form.excerpt.trim(),
      seoTitle: form.seoTitle.trim() || form.title.trim(),
      seoDescription: form.seoDescription.trim() || form.excerpt.trim(),
      keywords: form.keywordsText
        .split(',')
        .map((k) => k.trim())
        .filter(Boolean),
      category: form.category,
      language: form.language,
      readTime: form.readTime.trim() || '4 min read',
      coverImage: form.coverImage.trim(),
      coverAlt: form.coverAlt.trim() || form.title.trim(),
      imageCredit: form.imageCredit.trim(),
      imageCreditUrl: form.imageCreditUrl.trim(),
      status: targetStatus || form.status,
      content: form.content.trim(),
    };

    try {
      const isEdit = Boolean(form.id);
      const url = isEdit ? `/api/admin/blogs/${form.id}` : '/api/admin/blogs';
      const res = await fetch(url, {
        method: isEdit ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (!res.ok) {
        setFeedback({ type: 'error', text: data.error || 'ब्लॉग सेव नहीं हो सका।' });
        return;
      }

      setFeedback({
        type: 'success',
        text: isEdit
          ? 'ब्लॉग सफलतापूर्वक अपडेट हो गया।'
          : payload.status === 'published'
          ? 'ब्लॉग सफलतापूर्वक प्रकाशित (Publish) हो गया!'
          : 'ब्लॉग ड्राफ्ट के रूप में सेव हो गया।',
      });
      setForm(EMPTY_FORM);
      setTopic('');
      await loadBlogs();
    } catch {
      setFeedback({ type: 'error', text: 'ब्लॉग सेव करते समय त्रुटि हुई।' });
    } finally {
      setSaving(false);
    }
  };

  const handleEditBlog = (blog) => {
    setForm({
      id: blog.id,
      title: blog.title || '',
      slug: blog.slug || '',
      excerpt: blog.excerpt || '',
      seoTitle: blog.seoTitle || '',
      seoDescription: blog.seoDescription || '',
      keywordsText: Array.isArray(blog.keywords) ? blog.keywords.join(', ') : '',
      category: blog.category || 'Mangal Bhat Puja',
      language: blog.language || 'hi',
      readTime: blog.readTime || '4 min read',
      coverImage: blog.coverImage || '',
      coverAlt: blog.coverAlt || '',
      imageCredit: blog.imageCredit || '',
      imageCreditUrl: blog.imageCreditUrl || '',
      status: blog.status || 'published',
      content: blog.content || '',
    });
    setPreviewMode(false);
    setFeedback({ type: '', text: '' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleStatus = async (blog) => {
    const nextStatus = blog.status === 'published' ? 'draft' : 'published';
    try {
      const res = await fetch(`/api/admin/blogs/${blog.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (res.ok) {
        await loadBlogs();
      }
    } catch {
      setFeedback({ type: 'error', text: 'स्टेटस अपडेट नहीं हो सका।' });
    }
  };

  const handleDeleteBlog = async (blog) => {
    if (!window.confirm(`क्या आप वाकई "${blog.title}" को हटाना चाहते हैं?`)) return;
    try {
      const res = await fetch(`/api/admin/blogs/${blog.id}`, { method: 'DELETE' });
      if (res.ok) {
        if (form.id === blog.id) setForm(EMPTY_FORM);
        await loadBlogs();
      }
    } catch {
      setFeedback({ type: 'error', text: 'ब्लॉग डिलीट नहीं हो सका।' });
    }
  };

  const handleBookingStatusChange = async (id, status) => {
    try {
      const res = await fetch(`/api/admin/bookings/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        await loadBookings();
      }
    } catch {
      setFeedback({ type: 'error', text: 'बुकिंग स्टेटस अपडेट नहीं हो सका।' });
    }
  };

  const handleDeleteBooking = async (bk) => {
    if (!window.confirm(`क्या आप वाकई "${bk.name}" का बुकिंग अनुरोध हटाना चाहते हैं?`)) return;
    try {
      const res = await fetch(`/api/admin/bookings/${bk.id}`, { method: 'DELETE' });
      if (res.ok) {
        await loadBookings();
      }
    } catch {
      setFeedback({ type: 'error', text: 'बुकिंग डिलीट नहीं हो सकी।' });
    }
  };

  if (!authenticated) {
    return (
      <div className="admin-login-wrap">
        <form className="booking-form-card admin-login-card" onSubmit={handleLogin}>
          <h2>Admin Dashboard Login</h2>
          <p className="admin-muted">
            AI ब्लॉग स्टूडियो और वेबसाइट ब्लॉग प्रबंधन के लिए एडमिन पासवर्ड दर्ज करें।
          </p>
          <div className="field-group" style={{ marginTop: '16px' }}>
            <label htmlFor="admin-password">Admin Password</label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="पासवर्ड दर्ज करें"
              required
              autoFocus
            />
          </div>
          {authError && (
            <p className="inline-error" role="alert">
              {authError}
            </p>
          )}
          <button
            type="submit"
            className="btn btn-saffron"
            style={{ width: '100%', marginTop: '18px' }}
            disabled={authLoading}
          >
            {authLoading ? 'जाँच हो रही है...' : 'लॉगिन करें'}
          </button>
        </form>
      </div>
    );
  }

  const publishedCount = blogs.filter((b) => b.status === 'published').length;
  const draftCount = blogs.filter((b) => b.status === 'draft').length;
  const pendingBookingsCount = bookings.filter((b) => b.status === 'pending').length;
  const filteredBlogs = blogs.filter((b) =>
    listFilter === 'all' ? true : b.status === listFilter
  );

  return (
    <div className="admin-dashboard-shell">
      {/* Top Bar + Stats */}
      <div className="admin-topbar">
        <div className="admin-stats-row">
          <div className="admin-stat-pill is-db">
            <span>DB:</span>{' '}
            <strong>{storageBackend === 'supabase' ? 'Supabase Connected' : 'Local Fallback'}</strong>
          </div>
          <div className="admin-stat-pill">
            <span>ब्लॉग:</span> <strong>{blogs.length}</strong> ({publishedCount} Live / {draftCount} Draft)
          </div>
          <div className="admin-stat-pill">
            <span>बुकिंग:</span> <strong>{bookings.length}</strong> ({pendingBookingsCount} Pending)
          </div>
        </div>
        <div className="admin-top-actions">
          <Link href="/blog" className="btn btn-outline">
            Live Blog देखें
          </Link>
          <button type="button" onClick={handleLogout} className="btn btn-maroon">
            Logout
          </button>
        </div>
      </div>

      <div className="admin-section-tabs" role="tablist" aria-label="Admin Dashboard Sections">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'blogs'}
          className={`admin-tab-btn ${activeTab === 'blogs' ? 'active' : ''}`}
          onClick={() => setActiveTab('blogs')}
        >
          ✨ AI Blog Studio ({blogs.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'bookings'}
          className={`admin-tab-btn ${activeTab === 'bookings' ? 'active' : ''}`}
          onClick={() => setActiveTab('bookings')}
        >
          📅 Booking Inquiries ({bookings.length})
        </button>
      </div>

      {feedback.text && (
        <div
          className={`admin-alert ${feedback.type === 'error' ? 'is-error' : 'is-success'}`}
          role="status"
        >
          {feedback.text}
        </div>
      )}

      {activeTab === 'bookings' ? (
        <AdminBookingsPanel
          bookings={bookings}
          loading={loadingBookings}
          onStatusChange={handleBookingStatusChange}
          onDelete={handleDeleteBooking}
          onRefresh={loadBookings}
        />
      ) : (
        <>
      {/* Main 2-Column Studio */}
      <div className="admin-studio-grid">
        {/* LEFT: Groq AI Generator + Unsplash Image Picker */}
        <div className="admin-panel-stack">
          <section className="admin-card">
            <div className="admin-card-head">
              <h2>✨ AI Blog Generator (Groq)</h2>
              {usedModel && <span className="admin-badge">{usedModel}</span>}
            </div>

            <div className="admin-chips-wrap" aria-label="सुझाए गए विषय">
              {QUICK_TOPICS.map((item) => (
                <button
                  key={item}
                  type="button"
                  className="admin-chip-btn"
                  onClick={() => setTopic(item)}
                >
                  + {item}
                </button>
              ))}
            </div>

            <form onSubmit={handleGenerateAI} className="admin-form-stack">
              <div className="field-group">
                <label htmlFor="ai-topic">ब्लॉग का विषय (Topic / Prompt) *</label>
                <textarea
                  id="ai-topic"
                  rows={3}
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="जैसे: उज्जैन में मंगल भात पूजन कब और कैसे करवाएं?"
                />
              </div>

              <div className="booking-grid-2">
                <div className="field-group">
                  <label htmlFor="ai-category">Category</label>
                  <select
                    id="ai-category"
                    value={aiCategory}
                    onChange={(e) => setAiCategory(e.target.value)}
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field-group">
                  <label htmlFor="ai-language">Language</label>
                  <select
                    id="ai-language"
                    value={aiLanguage}
                    onChange={(e) => setAiLanguage(e.target.value)}
                  >
                    <option value="hi">Hindi (हिन्दी)</option>
                    <option value="hi-en">Hindi + English Terms</option>
                    <option value="en">English</option>
                  </select>
                </div>

                <div className="field-group">
                  <label htmlFor="ai-tone">Tone</label>
                  <select
                    id="ai-tone"
                    value={aiTone}
                    onChange={(e) => setAiTone(e.target.value)}
                  >
                    <option value="devotional">Devotional &amp; Traditional</option>
                    <option value="guide">Step-by-Step Guide</option>
                    <option value="informative">Informative &amp; Concise</option>
                  </select>
                </div>

                <div className="field-group">
                  <label htmlFor="ai-keywords">SEO Keywords (Optional)</label>
                  <input
                    id="ai-keywords"
                    type="text"
                    value={aiKeywords}
                    onChange={(e) => setAiKeywords(e.target.value)}
                    placeholder="ujjain puja, mangal dosh"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-saffron"
                disabled={generating}
                style={{ width: '100%' }}
              >
                {generating ? 'Groq AI लिख रहा है...' : '⚡ Groq AI से ब्लॉग और इमेज जनरेट करें'}
              </button>
            </form>
          </section>

          {/* Unsplash Image Picker */}
          <section className="admin-card">
            <div className="admin-card-head">
              <h2>🖼️ Unsplash Cover Image</h2>
            </div>

            <form onSubmit={handleUnsplashSearch} className="admin-unsplash-bar">
              <input
                type="text"
                value={unsplashQuery}
                onChange={(e) => setUnsplashQuery(e.target.value)}
                placeholder="Search Unsplash (e.g. temple diya flowers)"
                aria-label="Unsplash search query"
              />
              <button
                type="submit"
                className="btn btn-maroon"
                disabled={searchingImages}
              >
                {searchingImages ? 'खोज...' : 'Search'}
              </button>
            </form>

            {unsplashPhotos.length > 0 && (
              <div className="unsplash-grid">
                {unsplashPhotos.map((photo) => {
                  const selected = form.coverImage === photo.regularUrl;
                  return (
                    <button
                      key={photo.id}
                      type="button"
                      className={`unsplash-tile ${selected ? 'selected' : ''}`}
                      onClick={() => selectUnsplashPhoto(photo)}
                      title={`Photo by ${photo.photographerName}`}
                    >
                      <img src={photo.thumbUrl} alt={photo.alt} loading="lazy" />
                      <span className="unsplash-credit">{photo.photographerName}</span>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="field-group" style={{ marginTop: '14px' }}>
              <label htmlFor="cover-url">Selected Cover Image URL</label>
              <input
                id="cover-url"
                type="url"
                value={form.coverImage}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, coverImage: e.target.value }))
                }
                placeholder="https://images.unsplash.com/..."
              />
            </div>

            {form.coverImage && (
              <div className="admin-cover-preview">
                <img src={form.coverImage} alt={form.coverAlt || 'Cover preview'} />
              </div>
            )}
          </section>
        </div>

        {/* RIGHT: Blog Editor & Live Preview */}
        <section className="admin-card">
          <div className="admin-card-head">
            <h2>{form.id ? '✏️ Edit Blog Post' : '📝 Blog Editor & SEO'}</h2>
            <div className="admin-tab-btns">
              <button
                type="button"
                className={`admin-tab-btn ${!previewMode ? 'active' : ''}`}
                onClick={() => setPreviewMode(false)}
              >
                Edit
              </button>
              <button
                type="button"
                className={`admin-tab-btn ${previewMode ? 'active' : ''}`}
                onClick={() => setPreviewMode(true)}
              >
                Preview
              </button>
            </div>
          </div>

          {previewMode ? (
            <div className="admin-preview-pane">
              {form.coverImage && (
                <img
                  src={form.coverImage}
                  alt={form.coverAlt || form.title}
                  className="admin-preview-img"
                />
              )}
              <p className="admin-preview-cat">
                {form.category} · {form.readTime}
              </p>
              <h2 className="admin-preview-title">{form.title || 'ब्लॉग शीर्षक'}</h2>
              <p className="admin-muted" style={{ marginBottom: '16px' }}>
                {form.excerpt}
              </p>
              <MarkdownContent content={form.content} />
            </div>
          ) : (
            <div className="admin-form-stack">
              <div className="field-group">
                <label htmlFor="blog-title">Title *</label>
                <input
                  id="blog-title"
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                  placeholder="ब्लॉग का शीर्षक"
                />
              </div>

              <div className="booking-grid-2">
                <div className="field-group">
                  <label htmlFor="blog-slug">URL Slug</label>
                  <input
                    id="blog-slug"
                    type="text"
                    value={form.slug}
                    onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))}
                    placeholder="auto-generated-from-title"
                  />
                </div>

                <div className="field-group">
                  <label htmlFor="blog-category">Category</label>
                  <select
                    id="blog-category"
                    value={form.category}
                    onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="blog-excerpt">Excerpt (Summary)</label>
                <textarea
                  id="blog-excerpt"
                  rows={2}
                  value={form.excerpt}
                  onChange={(e) => setForm((p) => ({ ...p, excerpt: e.target.value }))}
                  placeholder="ब्लॉग का संक्षिप्त सारांश..."
                />
              </div>

              <div className="field-group">
                <label htmlFor="blog-content">Content (Markdown) *</label>
                <textarea
                  id="blog-content"
                  rows={14}
                  value={form.content}
                  onChange={(e) => setForm((p) => ({ ...p, content: e.target.value }))}
                  placeholder="## परिचय&#10;&#10;यहाँ वैदिक अनुष्ठान की संपूर्ण जानकारी लिखें..."
                />
              </div>

              <details className="admin-seo-details">
                <summary>SEO Meta Settings (Title, Description, Keywords)</summary>
                <div className="admin-form-stack" style={{ marginTop: '12px' }}>
                  <div className="field-group">
                    <label htmlFor="seo-title">SEO Title</label>
                    <input
                      id="seo-title"
                      type="text"
                      value={form.seoTitle}
                      onChange={(e) => setForm((p) => ({ ...p, seoTitle: e.target.value }))}
                    />
                  </div>
                  <div className="field-group">
                    <label htmlFor="seo-desc">SEO Meta Description</label>
                    <textarea
                      id="seo-desc"
                      rows={2}
                      value={form.seoDescription}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, seoDescription: e.target.value }))
                      }
                    />
                  </div>
                  <div className="booking-grid-2">
                    <div className="field-group">
                      <label htmlFor="seo-keywords">Keywords (comma-separated)</label>
                      <input
                        id="seo-keywords"
                        type="text"
                        value={form.keywordsText}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, keywordsText: e.target.value }))
                        }
                      />
                    </div>
                    <div className="field-group">
                      <label htmlFor="blog-readtime">Read Time</label>
                      <input
                        id="blog-readtime"
                        type="text"
                        value={form.readTime}
                        onChange={(e) => setForm((p) => ({ ...p, readTime: e.target.value }))}
                      />
                    </div>
                  </div>
                </div>
              </details>
            </div>
          )}

          <div className="admin-editor-actions">
            <button
              type="button"
              className="btn btn-saffron"
              disabled={saving}
              onClick={() => handleSaveBlog('published')}
            >
              {saving ? 'सेव हो रहा है...' : form.id ? 'Update & Publish' : 'Publish Blog'}
            </button>
            <button
              type="button"
              className="btn btn-outline"
              disabled={saving}
              onClick={() => handleSaveBlog('draft')}
            >
              Save as Draft
            </button>
            {form.id && (
              <button
                type="button"
                className="btn btn-maroon"
                onClick={() => setForm(EMPTY_FORM)}
              >
                Cancel Edit
              </button>
            )}
          </div>
        </section>
      </div>

      {/* Saved Blogs Management Table */}
      <section className="admin-card" style={{ marginTop: '28px' }}>
        <div className="admin-card-head">
          <h2>📚 Manage Blogs</h2>
          <div className="admin-tab-btns">
            {['all', 'published', 'draft'].map((tab) => (
              <button
                key={tab}
                type="button"
                className={`admin-tab-btn ${listFilter === tab ? 'active' : ''}`}
                onClick={() => setListFilter(tab)}
              >
                {tab === 'all' ? 'All' : tab === 'published' ? 'Published' : 'Drafts'}
              </button>
            ))}
          </div>
        </div>

        {loadingBlogs ? (
          <p className="admin-muted">ब्लॉग लोड हो रहे हैं...</p>
        ) : filteredBlogs.length === 0 ? (
          <p className="admin-muted">इस श्रेणी में कोई ब्लॉग उपलब्ध नहीं है।</p>
        ) : (
          <div className="admin-blog-list">
            {filteredBlogs.map((blog) => (
              <article key={blog.id} className="admin-blog-row">
                <div className="admin-blog-thumb">
                  {blog.coverImage ? (
                    <img src={blog.coverImage} alt={blog.coverAlt || blog.title} />
                  ) : (
                    <div className="om-maroon-box" style={{ fontSize: '1.8rem' }}>
                      ॐ
                    </div>
                  )}
                </div>

                <div className="admin-blog-meta">
                  <div className="admin-blog-badges">
                    <span className={`status-pill ${blog.status}`}>{blog.status}</span>
                    <span className="cat-pill">{blog.category}</span>
                    <span className="admin-date">
                      {new Date(blog.createdAt).toLocaleDateString('hi-IN')}
                    </span>
                  </div>
                  <h3>{blog.title}</h3>
                  <p>{blog.excerpt}</p>
                </div>

                <div className="admin-blog-actions">
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => handleEditBlog(blog)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn btn-gold"
                    onClick={() => handleToggleStatus(blog)}
                  >
                    {blog.status === 'published' ? 'Unpublish' : 'Publish'}
                  </button>
                  {blog.status === 'published' && (
                    <Link href={`/blog/${blog.slug}`} className="btn btn-maroon">
                      View
                    </Link>
                  )}
                  <button
                    type="button"
                    className="btn admin-delete-btn"
                    onClick={() => handleDeleteBlog(blog)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
        </>
      )}
    </div>
  );
}
