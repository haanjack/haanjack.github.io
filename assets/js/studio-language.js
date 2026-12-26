(() => {
  const link = document.querySelector("a.studio-language");
  if (!link) return;

  // Translated chapters share section order, but their heading slugs differ.
  const headings = [...document.querySelectorAll(".md-content article h2")];
  const section = /^#section-(\d+)$/.exec(location.hash);
  const heading = section && headings[Number(section[1])];
  if (heading) {
    history.replaceState(null, "", "#" + heading.id);
    window.addEventListener("load", () => heading.scrollIntoView(), { once: true });
  }

  function syncLink() {
    const panel = document.querySelector('.aidc-showcase [role="tabpanel"]:not([hidden])');
    const target = document.getElementById(decodeURI(location.hash.slice(1)));
    if (panel) {
      link.hash = target && panel.contains(target) ? target.id : panel.id;
    } else if (headings.length) {
      const visible = headings.findLastIndex(h => h.getBoundingClientRect().top <= 100);
      const index = visible >= 0 ? visible : headings.indexOf(target);
      link.hash = index >= 0 ? "section-" + index : "";
    }
  }

  // Resolve the section before Material handles language navigation.
  link.addEventListener("click", event => {
    syncLink();
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    event.stopPropagation();
    location.assign(link.href);
  });
  link.addEventListener("focus", syncLink);
  link.addEventListener("pointerenter", syncLink);
})();
