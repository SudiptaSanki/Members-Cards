import { useMemo, useState } from 'react';
import { TEMPLATES, PLATFORM } from '../templates/registry';
import './GalleryHome.css';

/*
 * MembersCards platform home — the template gallery.
 * Any host can browse the card templates, open one, add a photo
 * and share the template's own link with their members.
 * A search box filters the gallery by event, community or style,
 * so the list stays usable as it grows past a handful of cards.
 */
export default function GalleryHome({ onNavigate }) {
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const [copyFailedId, setCopyFailedId] = useState(null);
  const open = (e, path) => {
    e.preventDefault();
    onNavigate(path);
  };
  const copyLink = async (t) => {
    const url = `${window.location.origin}${t.path}`;
    let copied = false;
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(url);
        copied = true;
      } catch {
        copied = false;
      }
    }
    if (!copied) {
      // Fallback for non-secure contexts and denied clipboard permission.
      const textarea = document.createElement('textarea');
      textarea.value = url;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      }
      document.body.removeChild(textarea);
    }
    if (copied) {
      setCopyFailedId(null);
      setCopiedId(t.id);
      window.setTimeout(() => setCopiedId((id) => (id === t.id ? null : id)), 2000);
    } else {
      setCopiedId(null);
      setCopyFailedId(t.id);
      window.setTimeout(() => setCopyFailedId((id) => (id === t.id ? null : id)), 4000);
    }
  };

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return TEMPLATES;
    return TEMPLATES.filter((t) =>
      [t.event, t.eventFull, t.name, t.description, t.path]
        .join(' ')
        .toLowerCase()
        .includes(q),
    );
  }, [query]);

  return (
    <div className="gallery">
      <a className="gallery-skip-link" href="#gallery-templates">
        Skip to templates
      </a>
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

      <div className="gallery-search">
        <label className="gallery-search-label" htmlFor="gallery-search">
          Search templates
        </label>
        <input
          id="gallery-search"
          className="gallery-search-input"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Try “chess”, “cycling”, “book club”…"
          aria-label="Search templates by event or style"
        />
        {query.trim() && (
          <p className="gallery-search-count" role="status">
            {visible.length === 0
              ? `No templates match “${query.trim()}”.`
              : `${visible.length} of ${TEMPLATES.length} templates`}
          </p>
        )}
      </div>

      <section className="gallery-grid" id="gallery-templates" tabIndex={-1} aria-label="Card templates">
        {visible.map((t) => (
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
                    aria-hidden="true"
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
              <div className="gallery-card-actions">
                <a
                  className="gallery-card-btn"
                  href={t.path}
                  onClick={(e) => open(e, t.path)}
                >
                  Create your card →
                </a>
                <button
                  type="button"
                  className="gallery-card-copy"
                  onClick={() => copyLink(t)}
                  aria-label={`Copy the link to the ${t.event} ${t.name} template`}
                >
                  {copiedId === t.id ? 'Copied ✓' : 'Copy link'}
                </button>
              </div>
              <p className="gallery-card-link">{t.path}</p>
              <span className="gallery-copy-status" role="status" aria-live="polite">
                {copiedId === t.id
                  ? `${t.event} ${t.name} link copied`
                  : copyFailedId === t.id
                    ? `Copy failed — copy the ${t.event} ${t.name} link shown below`
                    : ''}
              </span>
            </div>
          </article>
        ))}

        {visible.length === 0 && (
          <article className="gallery-card gallery-card--soon" aria-label="No matching templates">
            <div className="gallery-card-body gallery-card-body--soon">
              <h2>Nothing matches that search</h2>
              <p className="gallery-card-event">
                Try another word — an event, a community or a style, like
                “chess”, “photo” or “book”. Or clear the search to see every
                template.
              </p>
              <button
                type="button"
                className="gallery-search-clear"
                onClick={() => setQuery('')}
              >
                Show all templates
              </button>
            </div>
          </article>
        )}

        {!query.trim() && (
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
        )}
      </section>

      <footer className="gallery-footer">
        <p>MembersCards — member card templates for events, clubs and communities.</p>
        <p>
          Like the platform?{' '}
          <a href="https://github.com/SudiptaSanki/Members-Cards">Star it on GitHub</a>{' '}
          — it helps other communities find it.
        </p>
      </footer>
    </div>
  );
}
