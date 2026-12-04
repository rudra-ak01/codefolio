/* ==========================================================================
   Rudra Prasad Acharya — Portfolio interactions
   Vanilla JS, no dependencies, production-ready.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  setYear();
  initThemeToggle();
  initNavToggle();
  initScrollSpy();
  initRevealOnScroll();
  initPlayerCard();
  initBackToTop();
});

/* Footer year */
function setYear() {
  const el = document.getElementById("year");
  if (el) el.textContent = new Date().getFullYear();
}

/* Day / Night match theme switch with a floodlight-style circular reveal */
function initThemeToggle() {
  const btn = document.getElementById("themeToggle");
  const root = document.documentElement;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (!btn) return;

  const sync = () => {
    const dark = root.getAttribute("data-theme") === "dark";
    btn.setAttribute("aria-checked", String(dark));
    btn.title = dark ? "Back to the day match" : "Kick off the night match";
    if (meta) meta.setAttribute("content", dark ? "#171717" : "#5A3E2B");
  };
  sync();

  const apply = (theme) => {
    root.setAttribute("data-theme", theme);
    try { localStorage.setItem("theme", theme); } catch (e) { /* storage blocked */ }
    sync();
  };

  btn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!document.startViewTransition || reduced) {
      apply(next);
      return;
    }

    // Spread the new theme outward from the switch, like floodlights flaring on
    const rect = btn.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    const transition = document.startViewTransition(() => apply(next));
    transition.ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 750, easing: "cubic-bezier(.16, 1, .3, 1)", pseudoElement: "::view-transition-new(root)" }
      );
    });
  });

  // Follow OS changes only if the visitor never picked a theme
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
    let saved = null;
    try { saved = localStorage.getItem("theme"); } catch (err) { /* ignore */ }
    if (!saved) { root.setAttribute("data-theme", e.matches ? "dark" : "light"); sync(); }
  });
}

/* Mobile nav toggle */
function initNavToggle() {
  const nav = document.querySelector(".nav");
  const toggle = document.getElementById("navToggle");
  const links = document.querySelectorAll(".nav__link");
  if (!nav || !toggle) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  links.forEach((link) =>
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );
}

/* Highlight the active nav link based on scroll position */
function initScrollSpy() {
  const sections = document.querySelectorAll("main section[id]");
  const links = document.querySelectorAll(".nav__link");
  if (!sections.length || !links.length) return;

  const map = new Map();
  links.forEach((link) => {
    const id = link.getAttribute("href")?.replace("#", "");
    if (id) map.set(id, link);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const link = map.get(entry.target.id);
        if (!link) return;
        if (entry.isIntersecting) {
          links.forEach((l) => l.classList.remove("is-active"));
          link.classList.add("is-active");
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}

/* Fade/slide sections in as they enter the viewport */
function initRevealOnScroll() {
  const targets = document.querySelectorAll(
    ".section__head, .section__body, .skill-card, .timeline__item, .project-card, .edu-item, .honor-card, .contact-form, .contact-list"
  );
  targets.forEach((el) => el.classList.add("reveal"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  targets.forEach((el) => observer.observe(el));
}

/* Player card: count up OVR + fill stat bars once visible, tilt on pointer move */
function initPlayerCard() {
  const card = document.getElementById("playerCard");
  const statList = document.getElementById("statList");
  const ovrEl = card?.querySelector(".player-card__ovr-num");
  if (!card || !statList) return;

  // Set custom property targets for each bar
  statList.querySelectorAll("li").forEach((li) => {
    const value = Number(li.dataset.stat || 0);
    const bar = li.querySelector(".stat-bar i");
    if (bar) bar.style.setProperty("--fill", `${value}%`);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        statList.classList.add("is-visible");
        if (ovrEl) countUp(ovrEl, Number(ovrEl.dataset.count || 0));
        observer.disconnect();
      });
    },
    { threshold: 0.4 }
  );
  observer.observe(card);

  // Subtle 3D tilt following the pointer (desktop only)
  const playerCard = card.querySelector(".player-card");
  if (playerCard && window.matchMedia("(pointer: fine)").matches) {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      playerCard.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
    });
    card.addEventListener("pointerleave", () => {
      playerCard.style.transform = "";
    });
  }
}

function countUp(el, target, duration = 1200) {
  const start = performance.now();
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = String(Math.round(target * eased)).padStart(2, "0");
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* Back-to-top button */
function initBackToTop() {
  const btn = document.getElementById("toTop");
  if (!btn) return;
  window.addEventListener("scroll", () => {
    btn.classList.toggle("is-visible", window.scrollY > 600);
  });
}

