# Rudra Prasad Acharya — Portfolio

A static portfolio site, no build step or dependencies. Open `index.html`
directly or deploy the folder as-is.

## Theme

**"Night Match"** — a floodlit stadium after dark. Midnight-navy background,
electric blue/cyan floodlight glow, volt-lime pitch accent, and a FIFA-style
"player card" as the hero, treating your technical profile as a squad
line-up: attributes as stat bars, projects as squad numbers, career as a
match timeline.

- Display / numerals: **Chakra Petch**
- Body copy: **Inter**
- Labels, tags, code: **JetBrains Mono**

## Structure

```
portfolio/
├── index.html              All markup, single page with anchored sections
├── css/
│   └── style.css           Design tokens (:root) + all styles, mobile-first
├── js/
│   └── main.js              Nav, scroll-spy, reveal-on-scroll, player-card
│                             animation, contact form handling
├── assets/
│   ├── images/              Drop real photos/screenshots here (see below)
│   └── resume/
│       └── Rudra-Prasad-Acharya-Resume.pdf   Powers the "Download CV" button
└── README.md
```

## Before you deploy

1. **Swap the avatar.** The hero player card currently uses your initials
   ("RA") instead of a photo, since no headshot file was available to embed.
   To use a real photo, replace the contents of `.player-card__avatar` in
   `index.html` with an `<img>` tag pointing at a file in `assets/images/`.
2. **Project links.** GitHub buttons point at your profile
   (`github.com/rudra-ak01`) rather than individual repos — add direct repo
   links per project in `index.html` (`.project-card__link`) once they're
   public.
3. **Contact form.** `js/main.js` currently opens a `mailto:` draft on
   submit — zero backend required, but it depends on the visitor having a
   mail client configured. For inbox delivery without that dependency, wire
   the form to a service like Formspree, EmailJS, or your own endpoint (the
   `initContactForm()` function is the only place that needs to change).
4. **Privacy note.** Date of birth was intentionally left off this version
   (it appeared on the previous portfolio) — public birth dates are an easy
   input for identity-theft and security-question guessing, which felt worth
   avoiding for a cybersecurity-leaning profile. Add it back only if you
   want it public.

## Deployment

Any static host works as-is:

- **Netlify** — drag the `portfolio/` folder into Netlify Drop, or connect
  the repo and set the publish directory to `portfolio/` (no build command).
- **Vercel** — `vercel deploy` from inside `portfolio/`, framework preset
  "Other".
- **GitHub Pages** — push to a repo and enable Pages on the root or `/docs`
  (rename the folder if using `/docs`).

## Local preview

```bash
cd portfolio
python3 -m http.server 8000
# visit http://localhost:8000
```

## Accessibility & performance

- Honors `prefers-reduced-motion` (disables animation/transitions).
- Visible focus rings on all interactive elements.
- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`).
- No external JS dependencies; only Google Fonts is a remote request.
