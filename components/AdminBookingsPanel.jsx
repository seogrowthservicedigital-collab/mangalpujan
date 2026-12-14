'use client';

export default function AdminBookingsPanel({
  bookings,
  loading,
  onStatusChange,
  onDelete,
  onRefresh,
}) {
  return (
    <section className="admin-card">
      <div className="admin-card-head">
        <h2>📅 Booking Inquiries (Supabase)</h2>
        <button type="button" className="btn btn-outline" onClick={onRefresh}>
          Refresh
        </button>
      </div>

      {loading ? (
        <p className="admin-muted">बुकिंग सूची लोड हो रही है...</p>
      ) : bookings.length === 0 ? (
        <p className="admin-muted">
          अभी कोई बुकिंग अनुरोध दर्ज नहीं है। जब कोई यजमान होम पेज या बुकिंग पेज से फॉर्म भरेगा, वह यहाँ दिखाई देगा।
        </p>
      ) : (
        <div className="admin-blog-list">
          {bookings.map((bk) => (
            <article key={bk.id} className="admin-booking-row">
              <div className="admin-blog-meta">
                <div className="admin-blog-badges">
                  <span className={`booking-pill ${bk.status}`}>{bk.status}</span>
                  <span className="cat-pill">{bk.pujaType}</span>
                  <span className="admin-date">
                    {bk.source === 'quick-booking' ? 'Quick Form' : 'Booking Page'} ·{' '}
                    {new Date(bk.createdAt).toLocaleString('hi-IN')}
                  </span>
                </div>
                <h3>
                  {bk.name} —{' '}
                  <a href={`tel:+91${bk.mobile}`} style={{ color: 'var(--saffron)' }}>
                    {bk.mobile}
                  </a>
                </h3>
                <p>
                  {bk.date ? `तारीख: ${bk.date}` : 'तारीख: निर्दिष्ट नहीं'}
                  {bk.city ? ` | शहर: ${bk.city}` : ''}
                  {bk.message ? ` | संदेश: ${bk.message}` : ''}
                </p>
              </div>

              <div className="admin-blog-actions">
                <select
                  aria-label={`Status for ${bk.name}`}
                  className="admin-status-select"
                  value={bk.status}
                  onChange={(e) => onStatusChange(bk.id, e.target.value)}
                >
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
                <a
                  href={`https://api.whatsapp.com/send?phone=91${bk.mobile}&text=${encodeURIComponent(
                    `ॐ नमस्ते ${bk.name} जी, पंडित लोकेश शुक्ल (उज्जैन) की ओर से आपकी ${bk.pujaType} बुकिंग के संबंध में संपर्क कर रहे हैं।`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-saffron"
                >
                  WhatsApp
                </a>
                <button
                  type="button"
                  className="btn admin-delete-btn"
                  onClick={() => onDelete(bk)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
