import { TICKER_ITEMS } from '../../data/site';

const STRIP = `${TICKER_ITEMS.join(' // ')} // `;

export default function MobileTicker() {
  return (
    <div className="mobile-ticker" aria-label="Skills ticker">
      <span className="mobile-ticker__label">SKILLS</span>
      <div className="mobile-ticker__viewport">
        <div className="mobile-ticker__track">
          <span>{STRIP}</span>
          <span aria-hidden="true">{STRIP}</span>
        </div>
      </div>
    </div>
  );
}
