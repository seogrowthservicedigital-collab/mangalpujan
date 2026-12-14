'use client';

import { useState } from 'react';
import { ANUSHTHAN_LIST, SITE_INFO } from '@/lib/data';

export default function QuickBooking() {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [pujaType, setPujaType] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const digits = mobile.replace(/\D/g, '');

    if (!name.trim()) {
      setError('कृपया अपना नाम दर्ज करें।');
      return;
    }
    if (!/^\d{10}$/.test(digits)) {
      setError('कृपया मान्य 10 अंकों का मोबाइल नंबर दर्ज करें।');
      return;
    }
    if (!pujaType) {
      setError('कृपया पूजा का प्रकार चुनें।');
      return;
    }

    setError('');
    fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true,
      body: JSON.stringify({
        name: name.trim(),
        mobile: digits,
        pujaType,
        source: 'quick-booking',
      }),
    }).catch(() => {});
    const msg = [
      'ॐ नमस्ते पंडित लोकेश शुक्ल जी,',
      'मुझे पूजन बुकिंग करवानी है:',
      `नाम: ${name.trim()}`,
      `मोबाइल: ${digits}`,
      `पूजा का प्रकार: ${pujaType}`,
    ].join('\n');

    window.open(
      `https://api.whatsapp.com/send?phone=${SITE_INFO.whatsappNumber}&text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section className="quick-booking-strip" aria-label="त्वरित पूजन बुकिंग">
      <div className="container">
        <form className="quick-booking-form" onSubmit={handleSubmit} noValidate>
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError('');
            }}
            placeholder="नाम"
            aria-label="नाम"
            required
          />
          <input
            type="tel"
            inputMode="numeric"
            maxLength={10}
            value={mobile}
            onChange={(e) => {
              setMobile(e.target.value);
              if (error) setError('');
            }}
            placeholder="मोबाइल (10 अंक)"
            aria-label="मोबाइल नंबर"
            required
          />
          <select
            value={pujaType}
            onChange={(e) => {
              setPujaType(e.target.value);
              if (error) setError('');
            }}
            aria-label="पूजा का प्रकार"
            required
          >
            <option value="">पूजा का प्रकार चुनें</option>
            {ANUSHTHAN_LIST.map((item) => (
              <option key={item.id} value={item.nameHi}>
                {item.nameHi}
              </option>
            ))}
            <option value="अन्य">अन्य</option>
          </select>
          <button type="submit" className="btn btn-saffron">
            WhatsApp पर बुकिंग भेजें
          </button>
        </form>
        {error && (
          <p className="quick-booking-error" role="alert">
            {error}
          </p>
        )}
      </div>
    </section>
  );
}
