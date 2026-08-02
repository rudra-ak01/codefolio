/* ==========================================================================
   Rudra Prasad Acharya — Portfolio interactions
   Vanilla JS, no dependencies, production-ready.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  setYear();
  initNavToggle();
  initScrollSpy();
  initRevealOnScroll();
  initPlayerCard();
  initBackToTop();
  initContactForm();
});

/* Footer year */
function setYear() {
  const el = document.getElementById("year");
  if (el) el.textContent = new Date().getFullYear();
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
    if (bar) bar.style.setProperty("--fill", `${100 - value}%`);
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

/* Contact form — client-side only. Wire this to your backend / form service. */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const note = document.getElementById("formNote");
  if (!form || !note) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      note.textContent = "Please fill in every field before sending.";
      note.style.color = "var(--alert-orange)";
      return;
    }

    const name = form.name.value.trim();
    const email = encodeURIComponent(form.email.value.trim());
    const message = encodeURIComponent(form.message.value.trim());
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);

    // Falls back to a mailto draft. Swap for Formspree / EmailJS / your API
    // in production if you want submissions without opening a mail client.
    window.location.href = `mailto:rudraprasadacharya5@gmail.com?subject=${subject}&body=${message}%0A%0AFrom%3A%20${email}`;

    note.textContent = "Opening your mail client…";
    note.style.color = "var(--volt-lime)";
    form.reset();
  });
}
