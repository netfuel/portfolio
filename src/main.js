import "./styles.css";
import { initAnimations } from "./animations.js";
import { runLoader } from "./loader.js";

// Email reveal — replaces the placeholder button with a mailto link on click.
const initRevealEmail = () => {
  document.querySelectorAll(".reveal-email").forEach((btn) => {
    btn.addEventListener(
      "click",
      () => {
        const email = btn.dataset.u + "@" + btn.dataset.d;
        const link = document.createElement("a");
        link.href = "mailto:" + email;
        link.textContent = email;
        btn.replaceWith(link);
        link.focus();
      },
      { once: true }
    );
  });
};

// Live Memphis clock in the bottom-right corner marker
const initClock = () => {
  const el = document.querySelector("[data-clock]");
  if (!el) return;

  const fmt = new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZone: "America/Chicago",
  });

  const update = () => { el.textContent = fmt.format(new Date()); };
  update();
  setInterval(update, 1000);
};

const init = () => {
  initRevealEmail();
  initClock();
  // Three.js loads as an async chunk so the typography never waits on it.
  // Neither chunk gates the loader: the atmosphere and word cloud fade
  // themselves in whenever they arrive.
  import("./atmosphere.js").then((m) => m.initAtmosphere());
  import("./word-cloud.js").then((m) => m.initWordCloud());
  // The loader waits on type alone, capped so a slow font CDN can never
  // hold the page; the font swaps in on arrival if it loses the race
  const type = Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 900))]);
  runLoader([type]).then(() => {
    initAnimations();
    // Below the fold — loads after the loader so it never delays first paint
    import("./ventures-papers.js").then((m) => m.initVenturePapers());
  });
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
