import { TEMPLATES, PLATFORM } from '../templates/registry';
import './GalleryHome.css';

/*
 * MembersCards platform home — the template gallery.
 * Any host can browse the card templates, open one, add a photo
 * and share the template's own link with their members.
 */
export default function GalleryHome({ onNavigate }) {
  const open = (e, path) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="gallery">
      <header className="gallery-header">
        <a className="gallery-brand" href="/" onClick={(e) => open(e, '/')}>
          <img src={PLATFORM.favicon} alt="" width="30" height="30" />
          <span>MembersCards</span>
        </a>
        <span className="gallery-header-note">Card templates for events &amp; communities</span>
      </header>

      <section className="gallery-hero">
        <h1>
          A member card for <span className="gallery-hero-accent">every community</span>
        </h1>
        <p>
          Pick your event&rsquo;s template, add your photo, download your card
          and share it. Every template has its own page, its own look and its
          own link — made to be reshared.
        </p>
      </section>

      <section className="gallery-grid" aria-label="Card templates">
        {TEMPLATES.map((t) => (
          <article className="gallery-card" key={t.id}>
            <a
              className="gallery-card-cover"
              href={t.path}
              onClick={(e) => open(e, t.path)}
              aria-label={`Open the ${t.event} ${t.name} template`}
            >
              {t.livePreview ? (
                <span className="gallery-card-preview" aria-hidden="true">
                  <img src={t.cover} alt="" loading="lazy" />
                  <iframe
                    src={t.path}
                    title={`${t.event} ${t.name} — live preview`}
                    loading="lazy"
                    tabIndex={-1}
                  />
                </span>
              ) : (
                <img src={t.cover} alt="" loading="lazy" />
              )}
            </a>
            <div className="gallery-card-body">
              <img className="gallery-card-logo" src={t.logo} alt={t.eventFull} loading="lazy" />
              <h2>
                {t.event} · {t.name}
              </h2>
              <p className="gallery-card-event">{t.eventFull}</p>
              <p className="gallery-card-ratio">{t.ratio}</p>
              <a
                className="gallery-card-btn"
                href={t.path}
                onClick={(e) => open(e, t.path)}
              >
                Create your card →
              </a>
              <p className="gallery-card-link">{t.path}</p>
            </div>
          </article>
        ))}

        <article className="gallery-card gallery-card--soon" aria-label="More templates coming soon">
          <div className="gallery-card-body gallery-card-body--soon">
            <h2>More templates on the way</h2>
            <p className="gallery-card-event">
              New event and community templates are being added to the
              collection. Hosting an event and want your own card page here?
              Your template gets its own link, its own favicon and its own
              design — independent, like every template in this gallery.
            </p>
          </div>
        </article>
      </section>

      <footer className="gallery-footer">
        <p>MembersCards — member card templates for events, clubs and communities.</p>
      </footer>
    </div>
  );
}
