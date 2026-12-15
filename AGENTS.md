# AGENTS.md — Dawrak (دورك)

Guidance for AI agents working in this repository. Read this before changing anything.

## What this project is

Dawrak is an Arabic RTL clinic queue-booking product (pediatrics, dentistry, internal medicine). This repo holds the **demo**: a single self-contained `index.html` plus `assets/sw.js`, synced between devices through a Firebase demo backend, served by GitHub Pages at https://ibrajoo.github.io/dawrak_Project/. Current version: v60.

The visitor flow is clinic-first: clinic list with search → rich clinic page (live queue, booking status, visit types, call/directions, queue explanation, cancellation policy) → phone number only at the moment of booking, kept in session. Secretary and doctor dashboards, waiting screen, doctor layer (patient file, exam + prescription with allergy-conflict blocking, finance/invoices), and phase-1 screens are real panels tied to demo data.

Production will be built from scratch later, after doctors commit. This demo is for validation, not a production codebase to harden incrementally.

## Hard rules

- **Do not rebuild the verified core**: queue rules, booking, two-device sync, multi-clinic isolation, reports/prices. It works and is tested; changes there need explicit owner approval.
- **Arabic Eastern numerals everywhere** (٧، ٣، ١٢), tabular, no exceptions in any screen.
- The visitor is **«الزائر»**, never «المريض». Visitors pick clinic/doctor first; never ask for a phone number before clinic selection.
- **Never show prices to visitors.** Visit types are shown without prices.
- Phone verification is exactly two free methods: (1) call the secretary, who matches caller ID and confirms; (2) Telegram bot code (user must press Start first). **No WhatsApp OTP** (paid), no simulated OTP in the demo.
- The WhatsApp «دورك قرب» auto-message is **dropped** — do not re-add it or re-pitch it.
- Queue system stays as-is (no estimated-time slots) until doctors are asked.
- Demo codes live in client source by design — this is a demo, not a security boundary. Do not treat that as a blocker or "fix" it unasked.
- **License rule**: never adopt or use code whose license forbids merging into the sold product (GPL, AGPL, CC-NC, fair-code, etc.) — not even as reference or study material.

## Design identity

Hybrid identity, approved by the owner. The queue number (Eastern numerals) is the hero of every screen. Turquoise is the single identity/CTA color (`#07998c` light, `#35d6c2` dark); light is the default theme; dark mode uses hairline borders and a surface ladder with saturated status chips; one restrained glow behind the hero number only. No gradients, no colored icon boxes, no shadows (depth comes from borders and surface steps). Full tokens and do/don't list live in the project's DESIGN.md — read it before building any screen and build from its variables only.

## How to work

- **Mockups first, then code.** For anything visual, show a mockup and wait for the owner's pick before implementing.
- Interactive mockups must actually work: every control tested before delivery, never visual-only buttons labeled interactive.
- Minimal, targeted edits. Make only the change that was asked for; answer before changing anything else.
- **Per-version pushes, never batch.** After every change, send the owner the latest version immediately, re-share the public link, and ask: (1) save as base? (2) update GitHub? Never decide either alone.
- Verify GitHub Pages with a throwaway room: `https://ibrajoo.github.io/dawrak_Project/?room=verifyNN`. Never verify against the plain link — it joins the shared demo room. Plain link = fixed room `default` on all devices; reset between doctor demos or use `?room=` per doctor.

## How to verify

- Headless load with zero console errors before calling any version done.
- Two-device sync check for anything touching shared data (bookings, medical records).
- Check the actual spot the owner will look at after a fix — a passing build is not proof the user-visible problem is fixed.
