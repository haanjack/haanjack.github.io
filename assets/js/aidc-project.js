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

const player = document.querySelector(".aidc-player");
if (player && typeof player.showModal === "function") {
  const video = player.querySelector("video");
  const picker = player.querySelector("select");
  const trigger = document.getElementById("aidc-watch");
  const url = new URL(location.href);
  function loadClip() {
    const option = picker.selectedOptions[0];
    const version = option.dataset.version || "0.1.22";
    video.src = "https://haanjack.github.io/AIDC-Studio-Media/videos/" + option.dataset.file + ".mp4?v=" + version;
    video.setAttribute("aria-label", option.text);
    if (!player.open) player.showModal();
  }
  function updateLink(key) {
    const current = new URL(location.href);
    if (key) current.searchParams.set("video", key);
    else current.searchParams.delete("video");
    history.replaceState(history.state, "", current);
  }
  trigger.setAttribute("aria-haspopup", "dialog");
  trigger.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    loadClip();
    updateLink(picker.value);
  });
  picker.addEventListener("change", () => {
    const playing = !video.paused;
    loadClip();
    updateLink(picker.value);
    if (playing) video.play().catch(() => {});
  });
  player.querySelector("button").addEventListener("click", () => player.close());
  player.addEventListener("click", (event) => {
    if (event.target === player) player.close();
  });
  player.addEventListener("close", () => {
    video.pause();
    video.removeAttribute("src");
    video.load();
    updateLink(null);
    trigger.focus({ preventScroll: true });
  });
  const requested = url.searchParams.get("video");
  if ([...picker.options].some((option) => option.value === requested)) {
    picker.value = requested;
    loadClip();
  }
}
