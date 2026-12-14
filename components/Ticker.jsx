import { PUJA_TICKER_ITEMS } from '@/lib/data';

export default function Ticker() {
  return (
    <div className="puja-ticker" aria-label="उपलब्ध वैदिक पूजा एवं अनुष्ठान">
      <div className="ticker-track">
        {[0, 1].map((dupIndex) => (
          <div key={dupIndex} className="ticker-group" aria-hidden={dupIndex === 1}>
            {PUJA_TICKER_ITEMS.map((item, idx) => (
              <span key={`${dupIndex}-${idx}`} className="ticker-item">
                <span>{item}</span>
                <span className="ticker-sep" aria-hidden="true">
                  ॐ
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
