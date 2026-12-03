import './HackNightFrame.css';

/*
 * HackNight '26 — participant card frame.
 * A dark terminal window: title bar, $ whoami output, a square
 * photo feed with corner brackets, and a barcode strip.
 * All art is inline CSS/SVG — no external images.
 */

function participantId(name) {
  const clean = (name || 'GUEST').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  let sum = 0;
  for (let i = 0; i < clean.length; i += 1) sum += clean.charCodeAt(i) * (i + 3);
  const code = (sum % 9000) + 1000;
  return `HN26-${code}`;
}

export default function HackNightFrame({ userPhoto, name, team, onRemovePhoto }) {
  const displayName = (name || '').trim() || 'GUEST_USER';
  const displayTeam = (team || '').trim() || 'SOLO_DEV';

  return (
    <div className="hn-frame-outer">
      <div className="hn-card" id="hacknight-capture-frame">
        {/* Scanline + grid texture */}
        <div className="hn-card-grid" />
        <div className="hn-card-scanlines" />

        {/* Terminal title bar */}
        <div className="hn-titlebar">
          <span className="hn-dot hn-dot-amber" />
          <span className="hn-dot hn-dot-green" />
          <span className="hn-dot hn-dot-dim" />
          <span className="hn-titlebar-path">hacknight@26: ~/participant_card</span>
          <span className="hn-titlebar-tty">TTY-01</span>
        </div>

        <div className="hn-card-body">
          {/* Identity block */}
          <p className="hn-prompt">$ whoami</p>
          <h2 className="hn-name">
            {displayName}
            <span className="hn-cursor" />
          </h2>
          <p className="hn-prompt">$ team --show</p>
          <p className="hn-team">{displayTeam}</p>

          {/* Photo feed */}
          <div className="hn-photo-wrap">
            <span className="hn-corner hn-corner-tl" />
            <span className="hn-corner hn-corner-tr" />
            <span className="hn-corner hn-corner-bl" />
            <span className="hn-corner hn-corner-br" />
            {userPhoto ? (
              <img src={userPhoto} alt="Your uploaded photo" className="hn-user-photo" />
            ) : (
              <div className="hn-photo-placeholder">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#33FF66" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                  <circle cx="12" cy="13" r="4" />
                </svg>
                <span className="hn-photo-placeholder-text">[ NO_SIGNAL ]</span>
                <span className="hn-photo-placeholder-sub">upload_photo.png to connect feed</span>
              </div>
            )}
            <div className="hn-photo-scanlines" />
            <span className="hn-photo-rec">● REC</span>

            {/* Remove photo button (UI only, excluded from export) */}
            {userPhoto && onRemovePhoto && (
              <button
                type="button"
                className="hn-remove-photo-btn"
                onClick={onRemovePhoto}
                data-html2canvas-ignore="true"
                title="Remove photo"
              >
                ✕
              </button>
            )}
          </div>

          {/* Meta block */}
          <div className="hn-meta">
            <p><span className="hn-meta-key">EVENT</span> HACKNIGHT ’26 — 24H BUILD SPRINT</p>
            <p><span className="hn-meta-key">ACCESS</span> <span className="hn-meta-granted">GRANTED ✓</span></p>
            <p><span className="hn-meta-key">CLEARANCE</span> PARTICIPANT</p>
          </div>

          {/* Barcode strip */}
          <div className="hn-barcode-row">
            <div className="hn-barcode" />
            <span className="hn-barcode-id">{participantId(displayName)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
