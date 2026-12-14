'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { ANUSHTHAN_LIST, SITE_INFO } from '@/lib/data';

export default function BookingForm() {
  const searchParams = useSearchParams();
  const queryPuja = searchParams.get('puja') || '';

  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    pujaType: queryPuja,
    date: '',
    city: '',
    message: '',
  });
  const [error, setError] = useState('');
  const [minDate, setMinDate] = useState('');

  useEffect(() => {
    setMinDate(new Date().toISOString().split('T')[0]);
  }, []);

  useEffect(() => {
    if (queryPuja) {
      setFormData((prev) => ({ ...prev, pujaType: queryPuja }));
    }
  }, [queryPuja]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const digits = formData.mobile.replace(/\D/g, '');

    if (!formData.name.trim()) {
      setError('कृपया अपना नाम दर्ज करें।');
      return;
    }
    if (!/^\d{10}$/.test(digits)) {
      setError('कृपया मान्य 10 अंकों का मोबाइल नंबर दर्ज करें।');
      return;
    }
    if (!formData.pujaType) {
      setError('कृपया पूजा का प्रकार चुनें।');
      return;
    }
    if (!formData.date) {
      setError('कृपया पूजन की तारीख चुनें।');
      return;
    }
    if (!formData.city.trim()) {
      setError('कृपया अपने शहर का नाम लिखें।');
      return;
    }

    const messageText = [
      'ॐ नमस्ते पंडित लोकेश शुक्ल जी,',
      'मुझे पूजन बुकिंग करवानी है:',
      '',
      `नाम: ${formData.name.trim()}`,
      `मोबाइल: ${digits}`,
      `पूजा का प्रकार: ${formData.pujaType}`,
      `तारीख: ${formData.date}`,
      `शहर: ${formData.city.trim()}`,
      `संदेश: ${formData.message.trim() || 'कोई अतिरिक्त संदेश नहीं'}`,
    ].join('\n');

    const url = `https://api.whatsapp.com/send?phone=${SITE_INFO.whatsappNumber}&text=${encodeURIComponent(
      messageText
    )}`;
    fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true,
      body: JSON.stringify({
        name: formData.name.trim(),
        mobile: digits,
        pujaType: formData.pujaType,
        date: formData.date,
        city: formData.city.trim(),
        message: formData.message.trim(),
        source: 'booking-page',
      }),
    }).catch(() => {});
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <form className="booking-form-card" onSubmit={handleSubmit} noValidate>
      <div className="booking-grid-2">
        <div className="field-group">
          <label htmlFor="name">नाम *</label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="अपना पूरा नाम लिखें"
            required
          />
        </div>

        <div className="field-group">
          <label htmlFor="mobile">मोबाइल *</label>
          <input
            id="mobile"
            name="mobile"
            type="tel"
            inputMode="numeric"
            maxLength={10}
            value={formData.mobile}
            onChange={handleChange}
            placeholder="10 अंकों का मोबाइल नंबर"
            required
          />
        </div>

        <div className="field-group">
          <label htmlFor="pujaType">पूजा का प्रकार *</label>
          <select
            id="pujaType"
            name="pujaType"
            value={formData.pujaType}
            onChange={handleChange}
            required
          >
            <option value="">-- पूजा चुनें --</option>
            {ANUSHTHAN_LIST.map((item) => (
              <option key={item.id} value={item.nameHi}>
                {item.nameHi}
              </option>
            ))}
            <option value="अन्य">अन्य</option>
          </select>
        </div>

        <div className="field-group">
          <label htmlFor="date">तारीख *</label>
          <input
            id="date"
            name="date"
            type="date"
            min={minDate}
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="field-group full">
          <label htmlFor="city">शहर *</label>
          <input
            id="city"
            name="city"
            type="text"
            value={formData.city}
            onChange={handleChange}
            placeholder="आपका शहर व राज्य"
            required
          />
        </div>

        <div className="field-group full">
          <label htmlFor="message">संदेश</label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            placeholder="गोत्र, जन्म विवरण या कोई अन्य जानकारी लिखें..."
          />
        </div>
      </div>

      {error && (
        <p className="inline-error" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="btn btn-saffron"
        style={{ width: '100%', marginTop: '20px', padding: '14px 24px' }}
      >
        WhatsApp पर बुकिंग भेजें
      </button>
    </form>
  );
}
