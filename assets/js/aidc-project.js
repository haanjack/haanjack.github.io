for (const view of document.querySelectorAll("[data-aidc-views]")) {
  const tablist = view.querySelector("[data-aidc-tablist]");
  const tabs = [...tablist.querySelectorAll("button")];
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));

  tablist.setAttribute("role", "tablist");
  for (const [index, tab] of tabs.entries()) {
    tab.setAttribute("role", "tab");
    panels[index].setAttribute("role", "tabpanel");
    panels[index].setAttribute("aria-labelledby", tab.id);
  }

  const activate = (selected, focus = false) => {
    tabs.forEach((tab, index) => {
      const active = index === selected;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[index].hidden = !active;
    });
    if (focus) tabs[selected].focus();
  };

  for (const [index, tab] of tabs.entries()) {
    tab.addEventListener("click", () => activate(index));
    tab.addEventListener("keydown", (event) => {
      const target = {
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      }[event.key];
      if (target === undefined) return;
      event.preventDefault();
      activate(target, true);
    });
  }

  const activateHash = () => {
    const id = location.hash.slice(1);
    const target = document.getElementById(id === "aidc-view-what-if" ? "aidc-view-resilience" : id);
    const requested = panels.findIndex((panel) => target && panel.contains(target));
    if (requested >= 0) {
      activate(requested);
      requestAnimationFrame(() => target.scrollIntoView());
    }
    return requested;
  };
  if (activateHash() < 0) activate(0);
  window.addEventListener("hashchange", activateHash);
  // A repeated deep link does not trigger hashchange after a manual tab switch.
  for (const link of document.querySelectorAll('.aidc-showcase a[href^="#"]')) {
    link.addEventListener("click", () => {
      if (link.hash === location.hash) activateHash();
    });
  }
  tablist.hidden = false;
}
