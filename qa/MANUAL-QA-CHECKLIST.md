# Manual QA Checklist (Safari, Screen Readers, Visual States & External Links)

Use this checklist for checks that cannot be certified by headless Chromium/Node automation.

---

## 1. Real Safari (macOS & iOS)
- [ ] **First load & welcome intro:** Refresh the homepage; verify the welcome introduction auto-plays, shows progress smoothly, and auto-closes cleanly without locking scroll (`body.overflow` restored).
- [ ] **Welcome controls:** Click *Replay welcome introduction*; test Pause/Resume, Skip button, and Escape (macOS). Verify focus returns to the trigger button.
- [ ] **Reduced motion:** Enable *Reduce Motion* in system settings; reload homepage and confirm the welcome overlay does not auto-start.
- [ ] **iOS viewport (`100dvh` & safe areas):** Scroll top-to-bottom on iPhone Safari with the address bar collapsing/expanding; verify navbar, modals, and project code blocks never clip or cause horizontal scroll.
- [ ] **Theme toggle:** Switch Dark ↔ Light, reload page, and confirm no flash of the wrong theme and readable contrast everywhere.
- [ ] **Dialogs:** Open at least one Credential modal, the HackerRank gallery, and one Academic document dialog; verify zoom controls, Prev/Next, backdrop close, and focus restoration.
- [ ] **Project tabs & code blocks:** Visit `/projects/smart-timetable`, `/projects/pdf-tools`, `/projects/heartguard-ai`, `/projects/aura-bank`, `/projects/hospital-management`, and `/projects/ml-showcase`; switch every tab and verify horizontal scroll stays inside code panels.

## 2. Screen Reader (VoiceOver on macOS/iOS & NVDA on Windows)
- [ ] **Landmarks & heading hierarchy:** Verify one `<h1>` per page, logical `<h2>`/`<h3>` nesting, and navigable `<main>`, `<nav>`, `<footer>`, and `<section>` landmarks.
- [ ] **Mobile disclosures:** On narrow viewport, toggle *Read Full Background* (About) and *View Architecture Specs* (Projects); verify `expanded`/`collapsed` state is announced.
- [ ] **Category filter buttons:** In Projects, Skills, and Certifications, verify active category announces `pressed` state (`aria-pressed="true"`).
- [ ] **Credential & academic dialogs:** Open a dialog; confirm focus moves inside, Tab stays trapped within the dialog, Escape closes it, and focus returns to the triggering card/button.
- [ ] **Live status announcements:** Search projects/credentials, submit a test form error/success, and verify `role="status"` / `role="alert"` messages are announced without stealing focus.
- [ ] **Images & icons:** Verify decorative icons are ignored and all portraits/certificates announce descriptive `alt` text.

## 3. Visual Hover, Loading & Error States
- [ ] Hover states on Hero CTAs, Navbar links, Project cards, Credential 3D tilt cards, and Footer icons in both Dark and Light themes.
- [ ] Form validation errors (invalid email, short message, empty fields) and simulated network error state preserve user input and show clear, legible error text.
- [ ] Loading / disabled button states during form submission and community feedback actions.
- [ ] Empty search results state in Projects and Certifications.

## 4. Unverified External Links (Signed-In Browser)
Automated checks cannot verify bot-gated or private destinations:
- [ ] **LinkedIn** (`https://www.linkedin.com/in/konda-balaji-rao/`) — returned HTTP `999` to automated fetch; verify profile loads properly when signed in.
- [ ] **LeetCode** (`https://leetcode.com/u/KBalajiRao/`) — returned HTTP `403` (bot challenge); verify profile loads properly in a browser.
- [ ] **Smart Timetable repository** — verify the repository visibility/URL (public vs. private) matches the wording on `/projects/smart-timetable`.
