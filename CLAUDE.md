BOWNCER SPORTZ — CLAUDE CODE PROJECT INSTRUCTIONS
What you are building
A multi-page static website for Bowncer Sportz Cricket Academy, Chennai. The single source of truth for all content is BRIEF.md in this repo root. Do not invent any facts. Mark unverified fields as [PENDING VERIFICATION].
Tech Stack (locked)
HTML5 + CSS3 + Vanilla JS — no framework, no build tool required
Google Fonts via CDN (no local font files)
No jQuery, no Bootstrap, no Tailwind — write all CSS from scratch
JSON-LD schema markup on every page (LocalBusiness, SportsActivityLocation, Course)
No backend — pure static site, deployable to Netlify/Vercel/Firebase Hosting
File Structure to build
bowncer-sportz/ ├── index.html ← Homepage (hero, about snippet, programs overview, trust, CTA) ├── programs.html ← Full programs page (all age groups, camp details) ├── locations.html ← Both branches, maps embeds, contact details ├── about.html ← Philosophy, directors, history, legal credentials ├── faq.html ← FAQ + enrollment flow + contact block ├── css/ │ ├── base.css ← CSS variables, reset, typography, shared utilities │ ├── nav.css ← Navigation + mobile hamburger menu │ ├── footer.css ← Footer styles │ └── [page].css ← Per-page styles (index.css, programs.css, etc.) ├── js/ │ ├── nav.js ← Mobile nav toggle, scroll-aware nav │ ├── reveal.js ← IntersectionObserver scroll reveal │ └── faq.js ← FAQ accordion ├── images/ │ └── placeholder.svg ← SVG placeholder until real photos provided └── CLAUDE.md ← This file 
Design System (locked — do not deviate)
--pitch: #0a1a0f; /* deep cricket pitch green — primary bg */ --deep: #060e08; /* near-black green — darkest bg */ --amber: #f5a623; /* floodlight amber — primary accent */ --lime: #b8f542; /* neon lime — secondary accent / live indicators */ --white: #f0ede6; /* warm white — body text */ --muted: #6b7c6e; /* muted green-grey — secondary text */ --card-bg: #0f1f12; /* card backgrounds */ --border: rgba(245,166,35,0.15); /* amber border at low opacity */ 
Fonts:
Display/headings: Bebas Neue (Google Fonts)
Serif accent: DM Serif Display italic (Google Fonts)
Body/UI: Syne (Google Fonts)
Monospace/labels: Space Mono (Google Fonts)
Aesthetic Direction
Editorial sports magazine × IPL microsite energy. Dark, premium, confident. NOT: white background, generic card grids, stock photo hero banners. YES: grain overlay on body, amber/lime accent on dark green, asymmetric layouts, Bebas Neue at large scale, animated cricket pitch SVG elements, marquee strips.
Component Patterns
Navigation (shared across all pages)
Fixed top nav, blur backdrop, amber logo accent
Desktop: horizontal links + "Book Trial →" amber CTA button
Mobile: hamburger → full-screen overlay menu
Scroll-aware: adds border-bottom after 60px scroll
Footer (shared across all pages)
4-column grid: Brand + CIN/GST | Programs | Locations | Contact
Bottom bar: copyright + registered office address
All phone numbers as <a href="tel:+91..."> links
WhatsApp link: <a href="https://wa.me/919840568137">
Pending fields
Render all [PENDING VERIFICATION] fields like this:
<span class="pending" title="Awaiting academy confirmation">[Pending]</span> .pending { color: var(--muted); font-style: italic; border-bottom: 1px dashed rgba(245,166,35,0.4); cursor: help; } 
Page-by-Page Specs
index.html
Hero: 2-col grid. Left: eyebrow + H1 "PROCESS. PROGRESS. PERFORM." + tagline + CTA buttons + 3 stat counters (5.0★ 196 reviews | 8+ Years | 3 Formats). Right: animated cricket pitch SVG (oval, pitch strip, stumps, floating badges).
Marquee strip: amber bg, Bebas Neue, scrolling curriculum keywords
Philosophy: quote block ("Cricket for all...") + 4 feature pills (Process-First, Measurable Progress, Mental Toughness, All Three Formats)
Programs: 3-col card grid preview + summer camp banner
Trust: rating cards (Justdial 5.0★/196, Google 5.0★/189) + legal block (CIN, GST, Status, AGM)
CTA Strip: full-width amber bg, "DON'T WATCH. PLAY." + WhatsApp button
programs.html
Page hero: "BUILT FOR EVERY STAGE" — full-width, dark bg, large Bebas heading
Program cards (full detail): Junior Foundations (6+) | Skill Development (all ages) | Match Readiness (12-18+) | Personal Training
Active camps section: Summer Camp 2026 (Mar 26–May 12) + TNCA Prep Camp (Apr 1, 2026, SV High School Vanagaram & Madras Cricket Ground, ex-RCB coach)
Curriculum deep-dive: accordion of modules (Batting, Bowling, Fielding, Fitness, Mental Conditioning, Net Practice, Match Simulation)
Enrollment CTA block
locations.html
2-col branch cards: Poonamallee (primary) + Mangadu
Each card: branch name, full address, landmark, hours (with live blinking dot), all phone numbers, WhatsApp CTA
Google Maps embeds (use iframe placeholder with [PENDING: Maps embed code] comment)
Contact grid: all 4 phone numbers formatted clearly
about.html
Mission statement + founding philosophy verbatim
Timeline: Incorporated 30 Oct 2017 → BPCL Tournament semi-final → Growth → 2026 TNCA Prep Camp
Directors block: Thiyagarajan Singamuthu + Madhumathi (titles, DIN numbers)
Legal credentials: full card (CIN, GST, Authorised Capital, Status, Last AGM, Registered Office)
Note: do NOT display revenue figures (per brief)
faq.html
FAQ accordion: min 6 questions (4 verified from CareerInCricket + 2 from brief context)
Enrollment flow: numbered visual steps (Call/WhatsApp → Specify age/level/branch → Trial session → Register)
Contact sidebar: WhatsApp button + all phone numbers
Note on fees: [PENDING VERIFICATION] with "Call us for current fee structure" CTA
Performance Requirements
LCP < 2.5s
CLS < 0.1
All images: loading="lazy" + decoding="async" + width/height attributes
No render-blocking JS (all scripts at bottom of body or defer)
Inline critical CSS for above-the-fold content
SEO Requirements
Every page must have:
<title>Page Title | Bowncer Sportz Cricket Academy Chennai</title> <meta name="description" content="..."> <link rel="canonical" href="..."> 
index.html must include this JSON-LD:
{ "@context": "https://schema.org", "@type": "SportsActivityLocation", "name": "Bowncer Sportz Cricket Academy", "description": "Cricket coaching academy in Chennai. TEST, ODI & T20 formats. Process & Progress.", "url": "[PENDING: domain]", "telephone": "+91-98405-68137", "address": { "@type": "PostalAddress", "streetAddress": "No. 36, Visalakshi Street, Aishwarya Garden, Goparasanallur, Kattupakkam", "addressLocality": "Poonamallee, Chennai", "postalCode": "600056", "addressRegion": "Tamil Nadu", "addressCountry": "IN" }, "openingHours": "Mo-Su 06:30-18:30", "aggregateRating": { "@type": "AggregateRating", "ratingValue": "5.0", "reviewCount": "196", "bestRating": "5" } } 
Constraints & Guardrails
DO NOT display revenue figures (₹1.05L, -77% CAGR etc.)
DO NOT publish the Trustindex "RTO" review or mention it
DO NOT feature the Kottivakkam/OMR branch without [PENDING VERIFICATION]
DO NOT name the ex-RCB coach — use "Former IPL (RCB) Player" only
DO NOT use historical tournament player names without [PENDING VERIFICATION]
DO NOT claim a free demo class without [PENDING VERIFICATION]
DO NOT publish the ₹250 referral offer without [PENDING VERIFICATION]
All forms collecting minor's data: parental consent checkbox required
Build Order (recommended)
css/base.css — design tokens, reset, typography scale
css/nav.css + css/footer.css — shared layout
index.html — full homepage
programs.html
locations.html
about.html
faq.html
js/ files — nav toggle, scroll reveal, FAQ accordion
Final pass: schema markup on all pages, meta tags, performance audit