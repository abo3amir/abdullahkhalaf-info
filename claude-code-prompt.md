# Claude Code prompt: abdullahkhalaf.info v4

Copy everything below the line into Claude Code, from inside this project folder.

---

## Mission

Build an award-winning, cinematic, 3D scroll-driven personal portfolio website for **Abdullah Khalaf**. One page. The site is a time-travel journey: it opens on a beige 90s PC (the symbol of the old way of doing business), the camera dives into its CRT screen on scroll, travels forward through eras of broken work, and lands in a clean future realm where the visitor fills a contact form.

Quality bar: Awwwards Site of the Day. Before writing any code, research 3 to 5 recent Awwwards winners that use scroll-scrubbed video or WebGL camera travel (awwwards.com, look at cinematic portfolio and studio sites). Note what makes them feel premium: pacing, easing, typography scale, restraint. Do not copy any of them.

There is a previous attempt at `reference/index-v3-retrofuture.html`. Treat it as a content source and a list of lessons, not a base. The build is from scratch. Its geometric primitive visuals (box-geometry computers, cube offices) are exactly what we are replacing with real generated imagery.

## Positioning (this drives every word on the page)

The story the site tells, in order:

1. Businesses are racing to catch up to AI and the productivity it promises. Most can't.
2. Professionals want to work better with AI too. Most don't know where to start.
3. The reason is not the tools. It's a translation gap: the people who know how to build don't know the business, and the people who know the business don't know how to build.
4. Abdullah sits in the middle. Over a decade in marketing and strategy at a senior level, plus years spent inside business operations and back ends. He can walk into any business, understand how the real work actually gets done, translate it into workflows that deliver, and build the systems and automations around them.
5. Call to action: tell me what's slow, manual, or messy in your business.

Voice: plain English, warm but direct, confident without hype. No jargon, no em dashes, no "leverage/unlock/empower", nothing that smells like AI copy. Short sentences. American spelling.

## Content per scene

Reuse and tighten copy from the reference HTML where it fits the positioning. Specifically:

**KEEP (edited as needed):**
- The hero idea "Business, plugged into yesterday."
- The translation-gap paragraph ("Most businesses don't have an AI problem, they have a translation problem...").
- "Someone has to sit in the middle."
- The closing promise: "Tell me what's slow, manual, or messy in your business. If I can turn it into a system, I'll tell you how. If I can't, I'll tell you that too."
- The form (name, email, company optional, "What should we build?") posting to `https://formspree.io/f/xwvdyrnq` via fetch/AJAX with inline success and error messages. Success message: "Got it. I read every one of these. Talk soon."
- Footer: © 2026 Abdullah Khalaf · abdullahkhalaf.info · Riyadh, Saudi Arabia.

**CUT (does not match the positioning):**
- The "Things I ship" card rail (installable skills, self-documenting project, demo firewall, busywork engine, Arabic subtitle pipeline). These read as personal AI tinkering and undercut the senior operator positioning. Do not carry them over.
- "Decks, docs & dashboards" and "Research & insight" as standalone services. They make the offer look like freelance production work.

**KEEP ONE PROOF POINT — Claude OS, reframed as a teaser.**
This is the exception to the cut above. Abdullah built a working memory system for his AI: it knows who he is, how he writes, where every project stands, and it carries that from session to session. No code involved. On the site it appears once, in scene 6, as a short intriguing beat before the form. Rules for it:
- Do NOT explain how it works. No mention of files, markdown, setup steps, or instructions. The mechanics are what people should contact him to learn.
- Frame it as lived proof that he practices what the site preaches. Tone: quiet confidence, slight mystery.
- Copy direction (refine as you see fit, keep it to 3 or 4 short lines): "The AI I work with knows me. It knows how I write, what I'm building, and where every project left off. It remembers, so I never start from zero. I call it Claude OS. Ask me about it." The last line doubles as a nudge toward the form; you can wire "Ask me about it" to prefill the message field with "Tell me about Claude OS."

**REPLACE WITH — three pillars, shown one at a time inside the journey:**
1. **Understand the real work.** I go inside the operation, sit with how work actually gets done, and map it honestly. Not the org-chart version, the real one.
2. **Translate it into systems.** Workflows, automations, and AI systems designed around the business, not bolted onto it. Built so people actually use them.
3. **Strategy that ships.** A decade of marketing and business strategy at director level. Positioning, go-to-market, and operations decisions grounded in what the market and the team can actually execute.

## The journey (scene by scene)

A single continuous scroll, roughly 8 to 10 viewport-heights, driven by GSAP ScrollTrigger with Lenis smooth scrolling. Text beats fade or track in one at a time, synced to camera travel. Never show two message blocks at once. Every scene transition must feel like camera movement through space, not a slide swap.

**Scene 0 — The machine (hero).**
A beige mid-1990s desktop PC with a deep CRT monitor sits on an office desk in moody, cinematic lighting (dust in the air, one warm key light). Generic 90s design, no real brand logos, think beige tower + 15-inch CRT. The CRT shows a green-phosphor terminal typing out a short boot sequence: `loading business_as_usual... reports: BY HAND... follow-ups: LOST... knowledge: IN PEOPLE'S HEADS... ERROR: TOO SLOW`. Logo top left, huge serif headline: "Business, plugged into *yesterday*." Sub-line and a pulsing "Scroll to go through it" hint.

**Scene 1 — Through the glass.**
On scroll, the camera pushes straight into the CRT until the phosphor glow fills the frame, a white flash, scanline distortion, and we are inside. This is the signature moment. Make it seamless.

**Scene 2 — 1995, the cubicle floor.**
Fluorescent-lit cubicle farm, CRTs, stacked paper trays, tangled phone cords. Camera glides low across it. Message beat: businesses are trying to catch up to AI and productivity, and most can't. The room is the proof.

**Scene 3 — 2015, the modern office.**
Open-plan office, flat screens, glass walls. Nicer, but look closer: sticky notes on monitors, overflowing inboxes on screens, people buried in the same work with better furniture. Message beat: professionals want to work better, they just don't know how. New tools, same old way.

**Scene 4 — The paper storm.**
The office dissolves into a dark void filled with shuffled, drifting, unorganized paperwork: invoices, reports, org charts, sticky notes tumbling in slow motion around the camera. This is the translation gap scene. The core message lands here, one line at a time: "The people who build don't know the business." / "The people who know the business can't build." / "That gap is where productivity dies."

**Scene 5 — The turn.**
The storm slows. Papers align, stack, and snap into clean flowing lines (chaos to order). Message: "Someone has to sit in the middle." Then Abdullah's positioning: a decade in marketing and strategy, years inside business operations, the ability to dive into any business, understand the real work, and turn it into systems that deliver. The three pillars reveal here, one at a time, as the order forms around them.

**Scene 6 — The future realm.**
Arrival. Light, calm, spacious: cream and soft light, floating minimal geometry echoing the logo's red line-and-dot motif. UI flips to light theme. Headline: "This is how it *should* run." Then the Claude OS teaser beat (see content rules above), styled as a quiet moment of its own, not a card grid. Then the closing promise line and the contact form. Footer at the bottom. The contrast with everything before it should feel like exhaling.

## Visuals — Higgsfield MCP

All environment visuals (scenes 0, 2, 3, 4 backgrounds) are generated through the **Higgsfield MCP** (`https://mcp.higgsfield.ai/mcp`). If the MCP is not connected yet, stop and tell me before improvising visuals another way.

How to use it:
- Generate short cinematic video clips (5 to 8s, 1080p minimum, 16:9, no audio) for each scene: (0) the 90s PC hero shot with a slow push-in, (2) a slow dolly across the cubicle floor, (3) a glide through the modern office, (4) the paper storm swirling around camera. Also generate matching high-res stills for poster frames and fallbacks.
- Keep one consistent art direction across every generation. Prefix every prompt with the same style block: cinematic photorealism, anamorphic feel, shallow depth of field, film grain, muted palette of warm cream (#f3ede2), deep ink (#26221c), dark slate blue (#24425f) and a single deep red accent (#7d2231), volumetric light, no people's faces in focus, no readable real brand names or logos.
- Convert each clip to a scroll-scrubbable frame sequence with ffmpeg (about 12 to 15 frames per second of clip, WebP, quality ~70, max 1600px wide) and scrub it on a `<canvas>` tied to ScrollTrigger progress. This is the standard award-site technique and stays smooth where `<video>` currentTime scrubbing stutters.
- Preload the hero sequence before revealing the page (minimal loading screen using the logo's dots-line-target motif as the progress bar). Lazy-load later sequences as the user approaches them. Total page weight budget: under 25 MB on desktop, under 8 MB on mobile (mobile can use stills with parallax instead of full sequences).
- The scene 1 dive and scene 5 chaos-to-order transitions can be code-driven (WebGL/Three.js layered over or blended with the frames) if that produces a cleaner result than generated video. Use whichever mix looks best; judge by eye, not by convenience.

## Brand and UI

- Logo files are in `assets/`: `logo-b2.svg` (dark mark for light backgrounds) and `logo-b2-dark.svg` (cream mark for dark backgrounds). Fixed top left, swapping automatically with scene brightness. Also generate a favicon from the dot-line-target motif.
- Palette: cream #f3ede2, ink #26221c, red #7d2231 / #a03344, slate blue #24425f. Dark world for scenes 0 to 5, light world for scene 6.
- Typography: a high-contrast serif for display (Fraunces or similar) at very large sizes, a clean grotesque for body, a monospace only for terminal moments. Huge type, generous whitespace, kinetic reveals (letter or word level) on headlines.
- Subtle film grain overlay throughout. Slight chromatic aberration only during the scene 1 dive and scene 4 storm. A thin red scroll-progress line at the top. A persistent quiet "Skip to contact" pill top right.

## Non-negotiables

- 60fps scroll on a mid-range laptop. If a frame sequence can't hold it, cut resolution or frame count until it does.
- Full experience is desktop-first. Mobile gets a lighter but still cinematic version: stills with parallax and the same copy beats in the same order.
- `prefers-reduced-motion` and no-WebGL users get a clean flat version with the full copy, the form, and the stills as section backgrounds. Nobody gets a broken page.
- Semantic HTML under the canvas layers, real alt text, keyboard-reachable form, visible focus states.
- Basic SEO: title "Abdullah Khalaf — I turn how your business really works into systems that deliver", meta description, OG image (generate one from the hero frame).
- Keep the repo tidy: `index.html`, `/assets`, `/frames`, one CSS file, one JS file (or a small module set). No framework needed unless you have a strong reason.

## Verify before you tell me it's done

1. Serve on localhost and scroll the whole journey top to bottom, twice, checking the dive transition and the chaos-to-order moment feel seamless.
2. Submit the form with test data and confirm the Formspree success message renders inline.
3. Throttle to mid-tier device in devtools and confirm scrubbing stays smooth.
4. Check the flat fallback by forcing reduced motion.
5. Run Lighthouse; performance and accessibility both 85+.

Show me the hero and one mid-journey scene as screenshots before polishing the whole thing, so I can course-correct early.
