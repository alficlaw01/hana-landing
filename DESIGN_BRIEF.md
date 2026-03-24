# DESIGN BRIEF — Hana Landing Page Rebuild

> **Author:** Cupid 💘 (QA Reviewer)
> **Date:** 2026-03-24
> **For:** Bloom 🌺 (Frontend Engineer)
> **Status:** Research complete — ready for implementation

---

## Executive Summary

Jason's right — the current Hana landing page is ugly. I've reviewed 7 premium dating app landing pages and distilled what works, what doesn't, and exactly what Bloom should build.

**The #1 insight:** The best dating landing pages sell a *feeling*, not a feature list. They make you feel like you're already missing out. Emotion converts. Information informs.

---

## Landing Page Reviews

### 1. Raya (rayatheapp.com)
- **Vibe:** Ultra-exclusive. The website is deliberately empty — just a logo, "Apply For Membership" button, and nothing else. Literally a white page with a Venn diagram logo.
- **Colour scheme:** Pure white background, black text, gradient logo (cyan → purple → pink)
- **Typography:** Clean serif for "RAYA" wordmark, minimal sans-serif elsewhere
- **Hero:** No hero. Just the logo centred on a white page. That's it.
- **Text vs whitespace:** 95% whitespace. Almost confrontationally minimal.
- **CTA:** Single black pill button: "Apply For Membership" — centred, impossible to miss
- **Premium feel:** Maximum exclusivity through withholding. "We don't need to convince you." The emptiness IS the flex.
- **Key lesson:** If you're exclusive, act exclusive. Don't over-explain.

### 2. Hinge (hinge.co)
- **Vibe:** Warm, confident, editorial. Feels like a lifestyle magazine, not a tech product.
- **Colour scheme:** Muted blush/mauve hero, black + white sections, warm tones throughout
- **Typography:** Bold serif headlines ("Go on your last first date.") — classic, timeless, romantic
- **Hero:** Full-bleed photo of two people laughing together (real emotion, not stock). Overlaid with a cookie consent banner (poor UX).
- **Text vs whitespace:** Generous whitespace. Short, punchy copy blocks. Never walls of text.
- **CTA:** Subtle — mostly informational. The app store links are in the nav, not shoved in your face.
- **Testimonial:** Beautiful pull quote with large serif text. Feels human and real.
- **Premium feel:** Editorial photography + serif typography + restrained copy = class.
- **Key lesson:** Serif fonts + real photography = instant warmth and trust. Let the words breathe.

### 3. Bumble (bumble.com)
- **Vibe:** Energetic, inclusive, brand-forward. Yellow everywhere. Feels like a lifestyle brand, not just an app.
- **Colour scheme:** Signature yellow (#FFC629), black, white. The yellow is doing ALL the heavy lifting.
- **Typography:** Bold sans-serif throughout. Clean and modern.
- **Hero:** Collage-style grid of real photos + bold headline "We exist to bring people closer to love." + Download CTA
- **Text vs whitespace:** Moderate. More content-heavy than Hinge but well-structured with clear sections.
- **CTA placement:** "Download Bumble" button prominent in hero, app store badges in footer. Multiple CTAs throughout.
- **Sections:** Date / BFF / Events — smart product segmentation
- **Premium feel:** More mass-market than premium. Accessible, not exclusive.
- **Key lesson:** Own a colour. Bumble owns yellow the way Tiffany owns blue. It's instant recognition.

### 4. Thursday (getthursday.com)
- **Vibe:** Bold, rebellious, nightlife-coded. Black background + hot pink accents. Feels like an event flyer, not a dating app.
- **Colour scheme:** Black, white, hot pink/magenta. Nightclub energy.
- **Typography:** ALL CAPS condensed sans-serif. Aggressive, attention-grabbing. Borderline shouty.
- **Hero:** Video/photo background of people at events. "THE BIGGEST IRL DATING APP IN THE WORLD." — all caps, bold.
- **Text vs whitespace:** Dense. Lots of sections, city lists, event types. Almost too much.
- **CTA:** Download app buttons + "RSVP HERE" — very event-focused
- **Scrolling city ticker:** London, Toronto, LA, Chicago... creates FOMO and scale.
- **Premium feel:** More edgy than premium. Feels young, urban, spontaneous.
- **Key lesson:** The scrolling city ticker and "one day a week" scarcity mechanic create incredible urgency. Constraint = desire.

### 5. Feeld (feeld.co)
- **Vibe:** Artistic, sensual, mysterious. The most *design-forward* of the lot. Feels like a gallery website.
- **Colour scheme:** Dark mode — near-black backgrounds, cream text, subtle warm accents
- **Typography:** Elegant serif + clean sans-serif combination. Italicised hero text ("the curious") adds personality.
- **Hero:** Close-cropped, intimate photography (partial face, skin, texture) with overlaid text: "A dating app for the curious"
- **Text vs whitespace:** Extremely spacious. Each section breathes. Very little text per screen.
- **CTA:** "Start exploring for free" — soft pink/peach button. Non-aggressive.
- **Section flow:** Feeling → self-discovery → magazine → experiences. It's a journey, not a pitch.
- **Premium feel:** Very high. The dark palette + art direction + editorial content (print magazine!) says "we're a cultural brand, not a tech company."
- **Key lesson:** Dark mode + intimate photography + minimal copy = instant sophistication. Feeld makes dating feel like art, not commerce.

### 6. The League (theleague.com)
- **Vibe:** Aspirational corporate. "LinkedIn meets dating." Green + navy palette feels like a business pitch.
- **Colour scheme:** Forest green, navy, white, gold accents. Professional/preppy.
- **Typography:** Bold condensed sans-serif for headlines (ALL CAPS), clean body text
- **Hero:** "ARE YOU TOLD YOUR STANDARDS ARE TOO HIGH?" — provocative headline over a photo of a well-dressed man. Very direct.
- **Text vs whitespace:** Content-heavy. Feature grids, explainer sections, multiple CTAs. Feels like it's *selling* hard.
- **CTA:** "Join The League" — repeated multiple times. Aggressive funnel.
- **Feature cards:** Efficient Matching, Balanced Community, Safety First, etc. — very SaaS-like.
- **Premium feel:** Tries hard to feel premium but comes across more corporate. The feature-grid layout feels like a B2B product page.
- **Key lesson:** Don't over-explain your matching algorithm on a landing page. Nobody cares about "flakiness scores" when they're deciding whether to try a dating app. Emotion first, mechanics never.

### 7. Lox Club (loxclubapp.com)
- **Vibe:** Cheeky, confident, club-like. The best balance of personality and premium.
- **Colour scheme:** Dark navy (#0B1929 ish), white text, warm photography. Simple and sophisticated.
- **Typography:** Elegant serif for "LoxClub" logo + clean sans-serif for everything else
- **Hero:** Full-bleed photo of people at a dimly-lit social event (real, candid, atmospheric). Overlay text: "A members club for Jew-ish ppl with ridiculously high standards" — the tone is *perfect*.
- **Text vs whitespace:** Very minimal. Hero → Press mentions → Footer. That's basically it.
- **CTA:** "Apply now" — single white pill button centred on the hero. Clean, simple, exclusive.
- **Press section:** Vogue, Hypebae, NYT logos/quotes. Social proof through prestige.
- **Premium feel:** Very high. The photography feels real (not stock), the copy has genuine personality, and the page doesn't overstay its welcome.
- **Key lesson:** Personality in copy + real event photography + press logos = instant credibility. "Ridiculously high standards" is doing more work than any feature list ever could.

---

## The Spectrum of Approaches

| Approach | Examples | When it works |
|----------|----------|---------------|
| **Radical minimalism** | Raya | When you're already famous / ultra-exclusive |
| **Editorial warmth** | Hinge | When you want to feel established and trustworthy |
| **Brand-forward** | Bumble | When you're a household name with a signature identity |
| **Event/urgency** | Thursday | When your USP is IRL, not in-app |
| **Artistic/sensual** | Feeld | When your audience is design-literate |
| **Feature-heavy** | The League | Almost never. Don't do this. |
| **Personality-driven** | Lox Club | When you have a clear voice and niche |

**Hana should sit between Feeld and Lox Club** — sophisticated dark aesthetic with genuine personality and warmth, leaning on the AI angle as a differentiator without making it feel clinical.

---

## What to Steal

### From Raya:
- The confidence of saying almost nothing. If the product is good, let it speak.
- A single, centred CTA. No clutter.

### From Hinge:
- Serif typography for headlines — instant warmth and romance
- Real photography showing genuine human connection
- The testimonial format (large pull-quote, real name)

### From Bumble:
- Owning a colour. Hana needs a signature colour that's instantly recognisable.
- The lifestyle brand energy — you're not just downloading an app, you're joining something

### From Thursday:
- The scrolling ticker for social proof / FOMO
- Scarcity mechanics ("only works on Thursdays" → "your AI finds your person")

### From Feeld:
- **Dark mode done right** — this is the #1 visual reference for Hana
- Intimate, cropped photography
- Italicised serif accent text for personality
- The pacing — each section gets a full viewport height. Let the page breathe.
- The subtle, soft-coloured CTA button

### From Lox Club:
- **Personality in the headline** — "ridiculously high standards" has more personality than every feature list combined
- Real event/social photography (not stock, not illustrations)
- Press logos as social proof
- The one-page simplicity: Hero → Social proof → CTA → Done.

### From The League:
- Nothing visual. But the provocative opening question ("Are your standards too high?") is a good copywriting technique.

---

## What to Avoid

1. **Feature grids** — No "How it works" cards with icons. This isn't a SaaS product. (The League's mistake)
2. **Stock photography** — Kills authenticity instantly. Use illustrations, abstract visuals, or real photos.
3. **Walls of text** — If a section has more than 2 sentences, it's too long.
4. **Multiple competing CTAs** — One primary action. "Join the waitlist" or "Get started." Not both.
5. **Explaining the algorithm** — Nobody on a landing page cares how the AI works. They care how it makes them *feel*.
6. **Cookie banners covering the hero** — (Hinge's mistake). Sort your cookies without obscuring the first impression.
7. **ALL CAPS everything** — (Thursday's mistake). It reads as shouting, not sophistication.
8. **Corporate green/navy** — (The League's mistake). For dating, warm or dark palettes win.
9. **Over-busy layouts** — (Thursday/Bumble). For a premium product, less is dramatically more.
10. **Generic taglines** — "Find meaningful connections" is said by literally every dating app. Say something with *teeth*.

---

## Design Recommendations for Bloom

### Colour Palette
```css
:root {
  /* Primary — Deep, sophisticated dark mode */
  --bg-primary: #0A0E1A;        /* Near-black with blue undertone (à la Feeld) */
  --bg-secondary: #111827;       /* Slightly lighter for section breaks */
  --bg-card: #1A1F2E;           /* Card/elevated surface */
  
  /* Accent — Warm, romantic, ownable */
  --accent-primary: #E8A87C;    /* Warm peach/coral — Hana's signature */
  --accent-glow: #F4C6A0;       /* Lighter variant for glows/highlights */
  --accent-hover: #D4956A;      /* Darker for hover states */
  
  /* Text */
  --text-primary: #F5F0EB;      /* Warm off-white, not harsh #FFF */
  --text-secondary: #9CA3AF;    /* Muted for supporting copy */
  --text-accent: #E8A87C;       /* Accent colour for emphasis */
  
  /* Utility */
  --border: rgba(255,255,255,0.08);
  --glow: rgba(232,168,124,0.15); /* Subtle peach glow for depth */
}
```

### Typography
```css
/* Headlines: Use a warm serif — gives romance and editorial feel */
/* Recommendation: "Playfair Display" or "DM Serif Display" (free) */
/* Alternative premium: "Freight Display" or "Canela" (paid) */
h1, h2, h3 {
  font-family: 'DM Serif Display', Georgia, serif;
  font-weight: 400;
  letter-spacing: -0.02em;
  line-height: 1.1;
}

/* Body: Clean sans-serif */
body {
  font-family: 'Inter', -apple-system, sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.6;
  color: var(--text-primary);
}

/* Accent text: Italic serif for personality (à la Feeld) */
.accent-text {
  font-family: 'DM Serif Display', Georgia, serif;
  font-style: italic;
  color: var(--accent-primary);
}
```

### Layout Structure
```
┌──────────────────────────────────────────┐
│  NAV: Logo left, "Get Started" right     │  ← Sticky, transparent → solid on scroll
├──────────────────────────────────────────┤
│                                          │
│          HERO (100vh)                    │
│                                          │
│    "Your AI finds                        │
│     *your person.*"                      │  ← Serif headline, italic accent word
│                                          │
│    One line of subtext                   │
│                                          │
│    [ Join the Waitlist ]                 │  ← Single peach pill button
│                                          │
│    "2,000+ people waiting"              │  ← Social proof number
│                                          │
│    Subtle gradient glow behind text      │
│                                          │
├──────────────────────────────────────────┤
│                                          │
│    SOCIAL PROOF BAR                      │  ← If you have press mentions, put them here
│    ── Featured in ──                     │
│    Logo  Logo  Logo                      │
│                                          │
├──────────────────────────────────────────┤
│                                          │
│    THE FEELING (100vh)                   │
│                                          │
│    "Dating apps give you options.        │
│     Hana gives you *the one.*"           │  ← Emotional, not informational
│                                          │
│    Brief, poetic paragraph               │
│    (2-3 sentences max)                   │
│                                          │
├──────────────────────────────────────────┤
│                                          │
│    HOW IT FEELS (not "How it works")     │
│                                          │
│    3 moments, not 3 features:            │
│    1. "Tell your story" (not "create     │
│        a profile")                       │
│    2. "Your AI goes looking" (not        │
│        "algorithm matches you")          │
│    3. "Meet someone worth meeting"       │
│        (not "get matched")              │
│                                          │
│    Each with a subtle animation          │
│                                          │
├──────────────────────────────────────────┤
│                                          │
│    TESTIMONIAL / QUOTE                   │
│                                          │
│    Large serif pull-quote                │
│    Real name, real story                 │
│    (or founder quote for launch)         │
│                                          │
├──────────────────────────────────────────┤
│                                          │
│    FINAL CTA (100vh)                     │
│                                          │
│    "Ready to meet your person?"          │
│                                          │
│    [ Join the Waitlist ]                 │
│                                          │
│    Subtle animated glow                  │
│                                          │
├──────────────────────────────────────────┤
│  FOOTER: Minimal. Logo + links + ©      │
└──────────────────────────────────────────┘
```

### CSS Techniques
```css
/* 1. Subtle gradient glow behind hero text (depth without images) */
.hero-glow {
  position: absolute;
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, var(--glow) 0%, transparent 70%);
  filter: blur(80px);
  z-index: 0;
}

/* 2. Smooth section transitions */
section {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4rem 2rem;
}

/* 3. Text reveal on scroll (use Intersection Observer) */
.reveal {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.8s ease, transform 0.8s ease;
}
.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

/* 4. CTA button — warm, inviting, not aggressive */
.cta-button {
  background: var(--accent-primary);
  color: var(--bg-primary);
  padding: 16px 40px;
  border-radius: 999px;
  font-weight: 600;
  font-size: 16px;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
}
.cta-button:hover {
  background: var(--accent-hover);
  transform: translateY(-1px);
  box-shadow: 0 8px 30px var(--glow);
}

/* 5. Smooth scroll behaviour */
html {
  scroll-behavior: smooth;
  scroll-snap-type: y proximity;
}

/* 6. Mobile-first responsive */
@media (max-width: 768px) {
  h1 { font-size: clamp(2rem, 8vw, 3.5rem); }
  section { padding: 3rem 1.5rem; min-height: 80vh; }
}
```

### Animations (Keep Subtle)
- **Hero:** Gentle fade-in on load (0.8s). The glow should pulse very slowly (8s cycle).
- **Sections:** Fade-up on scroll into view (Intersection Observer).
- **CTA button:** Micro-lift on hover. Subtle glow expansion.
- **Numbers:** Counter animation for "2,000+ waiting" when it scrolls into view.
- **No:** Parallax, complex scroll-jacking, or anything that fights the user's scroll intent.

### Mobile Considerations
- Full-screen hero with centered text works perfectly on mobile
- Touch targets minimum 48px
- CTA button should be full-width on mobile (with side padding)
- No horizontal scrolling, ever
- Test on iPhone SE (smallest viewport) — if it works there, it works everywhere

---

## The Golden Rule

> **Every dating app landing page that converts well does ONE thing: it makes the visitor feel something before asking them to do something.**
>
> The feeling can be excitement (Thursday), curiosity (Feeld), belonging (Lox Club), or hope (Hinge). But the feeling must come first.
>
> Feature lists don't create feelings. Headlines do. Photography does. Whitespace does. Colour does.
>
> Hana's feeling should be: **"Finally, someone gets it."** — the relief of an app that does the hard part for you. Not another grid of faces. Not another swipe game. An AI that actually *finds your person*.
>
> Sell the relief. Sell the feeling of meeting someone perfect and knowing it wasn't random — it was inevitable.

---

## Priority Order for Bloom

1. **Hero section** — Get this right and the page works even if nothing else exists
2. **Colour palette + typography** — Set the CSS variables, import the fonts
3. **CTA + waitlist form** — Must be functional from day one
4. **Scroll animations** — Lightweight reveal effects
5. **Additional sections** — Only add if they serve the emotion, not information
6. **Mobile polish** — Test on real devices

---

*Cupid out. 💘 Make it beautiful, Bloom.*
