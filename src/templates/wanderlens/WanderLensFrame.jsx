import './WanderLensFrame.css';

/*
 * WanderLens — member card frame.
 * A light editorial film card: warm off-white stock, serif type,
 * thin rules, and a film-strip sprocket edge down the left side.
 * All art is inline CSS/SVG — no external images.
 */
export default function WanderLensFrame({ userPhoto, name, city, onRemovePhoto }) {
  const displayName = (name || '').trim() || 'Your Name';
  const displayCity = (city || '').trim() || 'Your City';

  return (
    <div className="wl-frame-outer">
      <div className="wl-card" id="wanderlens-capture-frame">
        {/* Film-strip sprocket edge */}
        <div className="wl-filmstrip" aria-hidden="true">
          <div className="wl-sprockets" />
        </div>

        {/* Card content */}
        <div className="wl-card-content">
          <p className="wl-brand">WANDERLENS</p>
          <p className="wl-brand-sub">PHOTO WALKS · MEMBER CARD</p>
          <div className="wl-rule" />

          {/* Photo */}
          <div className="wl-photo-wrap">
            {userPhoto ? (
              <img src={userPhoto} alt="Your uploaded photo" className="wl-user-photo" />
            ) : (
              <div className="wl-photo-placeholder">
                <svg width="120" height="76" viewBox="0 0 120 76" fill="none" aria-hidden="true">
                  <circle cx="88" cy="20" r="9" stroke="#8A6D3B" strokeWidth="1.6" />
                  <path d="M4 66 L42 34 L66 54 L84 40 L116 66" stroke="#6B7250" strokeWidth="1.6" fill="none" />
                  <path d="M4 72 L120 72" stroke="#8A6D3B" strokeWidth="1.2" />
                </svg>
                <span className="wl-photo-placeholder-text">Your frame here</span>
              </div>
            )}

            {/* Remove photo button (UI only, excluded from export) */}
            {userPhoto && onRemovePhoto && (
              <button
                type="button"
                className="wl-remove-photo-btn"
                onClick={onRemovePhoto}
                data-html2canvas-ignore="true"
                title="Remove photo"
              >
                ✕
              </button>
            )}
          </div>
          <p className="wl-caption">Golden hour · {displayCity} — frame nº 012</p>

          {/* Member identity */}
          <h2 className="wl-name">{displayName}</h2>
          <p className="wl-chapter">MEMBER — {displayCity.toUpperCase()} CHAPTER</p>

          {/* Bottom register */}
          <div className="wl-register">
            <span>EST. 2021</span>
            <span className="wl-register-mid">FIELD NOTES Nº 012</span>
            <span>35 MM</span>
          </div>
        </div>
      </div>
    </div>
  );
}
