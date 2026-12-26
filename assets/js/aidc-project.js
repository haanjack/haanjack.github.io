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
      if (!active) panels[index].querySelector("video")?.pause();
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
    const target = document.getElementById(location.hash.slice(1));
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

for (const player of document.querySelectorAll("[data-aidc-player]")) {
  const poster = player.querySelector(".aidc-poster");
  let fallback;
  poster.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();

    fallback?.remove();
    const video = document.createElement("video");
    video.controls = true;
    video.playsInline = true;
    video.poster = poster.querySelector("img").src;
    video.src = poster.href;
    video.setAttribute("aria-label", player.dataset.aidcPlayer || "AIDC Studio 전체 소개 영상 · 한국어 자막");

    video.addEventListener("error", () => {
      fallback = document.createElement("a");
      fallback.href = poster.href;
      fallback.textContent = "영상 파일 직접 열기";
      fallback.className = "aidc-textlink";
      player.after(fallback);
      video.replaceWith(poster);
      fallback.focus();
    }, { once: true });

    poster.replaceWith(video);
    video.focus();
    video.play().catch(() => {});
  });
}
