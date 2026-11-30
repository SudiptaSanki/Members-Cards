/*
 * Applies a page's own head identity — title, description, theme
 * colour and favicon — so every template route feels independent:
 * its own icon in the browser tab, its own name when shared.
 */
export function applyHead({ title, description, favicon, faviconType, themeColor }) {
  if (title) document.title = title;

  if (description) setMeta('description', description);
  if (themeColor) setMeta('theme-color', themeColor);

  if (favicon) {
    let link = document.querySelector("link[rel='icon']");
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.href = favicon;
    if (faviconType) link.type = faviconType;
  }
}

function setMeta(name, content) {
  let meta = document.querySelector(`meta[name='${name}']`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = name;
    document.head.appendChild(meta);
  }
  meta.content = content;
}
