import { useEffect, useState } from 'react';
import GalleryHome from './pages/GalleryHome';
import { PLATFORM, findTemplate } from './templates/registry';
import { applyHead } from './utils/applyHead';

/*
 * MembersCards shell — a small registry-driven router.
 *
 *   /                       → template gallery (platform home)
 *   /<event>/<template>     → that template's card page, e.g.
 *                             /GDG-TMSL/membercard
 *
 * Routes come from src/templates/registry.js; adding a template
 * there is the only step needed to publish a new card page.
 */

function currentPath() {
  return window.location.pathname.replace(/\/+$/, '') || '/';
}

export default function App() {
  const [path, setPath] = useState(currentPath);

  useEffect(() => {
    const onPopState = () => setPath(currentPath());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (to) => {
    window.history.pushState({}, '', to);
    setPath(currentPath());
    window.scrollTo(0, 0);
  };

  const template = findTemplate(path);

  useEffect(() => {
    /* Template identity wins; the platform identity is the fallback,
       so a route never inherits another template's favicon or title. */
    applyHead(template ? { ...PLATFORM, ...template } : PLATFORM);
  }, [template]);

  if (template) {
    const TemplatePage = template.component;
    return <TemplatePage />;
  }

  if (path === '/') {
    return <GalleryHome onNavigate={navigate} />;
  }

  return (
    <main
      style={{
        minHeight: '100dvh',
        display: 'grid',
        placeItems: 'center',
        padding: '24px',
        textAlign: 'center',
        fontFamily: "'Outfit', 'Inter', sans-serif",
        background: '#FAF9F6',
        color: '#17233B',
      }}
    >
      <div>
        <h1 style={{ fontSize: '28px', marginBottom: '10px' }}>
          This card page doesn&rsquo;t exist yet
        </h1>
        <p style={{ marginBottom: '20px', color: '#5B6478' }}>
          The link may be mistyped, or the template hasn&rsquo;t been added.
        </p>
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigate('/');
          }}
          style={{ color: '#2F6BFF', fontWeight: 600 }}
        >
          Browse all card templates →
        </a>
      </div>
    </main>
  );
}
