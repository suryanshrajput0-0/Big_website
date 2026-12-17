# BIG design system: Midnight signal

The single source of truth for how the BIG website looks. Read this before adding or changing a page.

## Idea

BIG sells a pipeline: Digital Growth brings people in, Business Automation makes sure every one of them hears back. Amber is growth, cyan is automation, and blue is the one action colour. The site feels like a control room at night: near-black, quiet, with light only where it means something.

## Colour: three accents, no more

| Token | Value | Use |
|---|---|---|
| `--void` | `#04050C` | Page background |
| `--panel` / `--panel-2` | `#0C1024` / `#121734` | Glass panels, form fields |
| `--frost` | `#F2F4FF` | Main text |
| `--muted` | `#9AA3C7` | Supporting text (8:1 on void) |
| `--amber` | `#FFB547` | Digital Growth only: marks, dots, the wordmark dot, nav underline |
| `--cyan` | `#22D3EE` | Business Automation only: marks, dots, workflow numbers |
| `--blue` | `#3D63FF` | Primary buttons, background light, focus glow |

Rules:
- No other hues. No orange, violet or rainbow gradients.
- Gradients stay inside one meaning: blue to cyan ("Grow Bigger.", automation marks), amber to light amber (growth marks), white to silver (headings).
- Background light (hero glow, step glow, CTA glow) uses blue and cyan only.
- Amber always means Digital Growth and cyan always means Business Automation, always paired with a text label.

## Surfaces

- Header: a floating liquid-glass pill 16px from the top. Translucent, 22px blur with boosted saturation, a near-invisible edge and a drop shadow. The hero runs up underneath it. The mobile menu drops down as a matching glass panel.
- Glass panels and step cards: translucent navy, backdrop blur, a faint edge. Step numbers are outlined and fill in on hover.
- Footer: giant faded BIG wordmark.

## Logo

The supplied logo (`assets/img/big-logo-original.png`) is rebuilt in live type so it stays sharp and sits on the dark site without a black box:
- "BIG." in Rubik Mono One, with the full stop drawn as a white rounded square.
- A thin vertical rule, then "Basic / Internet / Growth" stacked in Roboto Condensed 600.
- The tagline "Think BIG, grow bigger" in widely tracked capitals (footer only).
- Always white. Don't recolour it.
- The header shows the full lockup on desktop and only "BIG." on phones. The footer shows the full lockup with the tagline.
- The favicon is "B." drawn as an SVG.

## Type

- Headlines: Unbounded 600/700/800, tight tracking.
- Body: Manrope 400/600, 17px, line-height 1.65, max 62 characters a line.
- Sentence case. No all-caps labels.

## Motion: whisper, don't perform

Kept:
- The hero entrance (rise and unblur, once on load).
- The pipeline signal loop (pauses off screen).
- A very slow background drift in the hero (40s).
- A slow services marquee (70s, pauses on hover).
- Small hover responses: 1–3px lifts, a pointer spotlight on cards, outlined numbers filling in.

Removed on purpose: scroll-triggered fade-ins on every section, the pointer-following hero glow and the rotating CTA glow. Don't add them back.

`prefers-reduced-motion` stops every loop and shows everything in its final state.

## Mobile is designed, not shrunk

Below 560px:
- A shorter hero badge ("Growth and automation agency").
- Full-width, 54px-tall primary actions.
- Service lists become compact tags.
- Steps become compact rows with the number beside the text.
- The pipeline becomes a vertical timeline with a label on each stage.

## Proof

No invented clients, numbers or testimonials. HTML comments marked `PROOF:` show where real results, logos and case studies go once BIG has them.
