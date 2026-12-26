(() => {
  const key = "studio.language";
  const current = document.documentElement.lang;
  const links = document.querySelectorAll("a[hreflang]");
  const other = [...links].find(link => link.hreflang !== current);
  if (!other) return;

  // Both editions use the same chapter paths and section order. Heading slugs differ.
  const headings = [...document.querySelectorAll(".md-content article h2")];
  const section = /^#section-(\d+)$/.exec(location.hash);
  const heading = section && headings[Number(section[1])];
  if (heading) {
    history.replaceState(null, "", "#" + heading.id);
    window.addEventListener("load", () => heading.scrollIntoView(), { once: true });
  }

  function destination(link) {
    const url = new URL(link.href);
    const panel = document.querySelector('[role="tabpanel"]:not([hidden])');
    if (panel) {
      const target = document.getElementById(location.hash.slice(1));
      url.hash = target && panel.contains(target) ? target.id : panel.id;
    } else if (headings.length) {
      const index = headings.findLastIndex(h => h.getBoundingClientRect().top <= 100);
      if (index >= 0) url.hash = "section-" + index;
    }
    return url;
  }

  // Material also handles language links. Resolve the translated section before it navigates.
  window.addEventListener("click", event => {
    const link = event.target.closest("a[hreflang]");
    if (!link || ![...links].includes(link)) return;
    try {
      localStorage.setItem(key, link.hreflang);
    } catch { /* Storage may be disabled. */ }
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    event.stopPropagation();
    if (link === other) location.assign(destination(link));
  }, true);
  // Honor explicit English URLs and deep links. Restore a preference on Korean entry pages.
  if (current === "ko" && !location.hash && !location.search) {
    try {
      if (localStorage.getItem(key) === "en") location.replace(other.href);
    } catch { /* Storage may be disabled. */ }
  }
})();
