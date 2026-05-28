# UI Theme & Branding Policy

> **Purpose**: Controls all visual and branding elements in the PulseData app.
> **Apply with BOB**: Paste this file + say _"Apply these UI policies to the app"_

---

## Brand Identity

| Property | Value |
|----------|-------|
| **Brand Name** | PulseData |
| **Tagline** | Stay Connected, Always |
| **Logo Icon** | ⚡ (lightning bolt — symbolises speed & power) |

---

## Colour Palette

### Primary Theme: `electric-dark`
```
Background:       #0A0E1A   (deep navy black)
Surface:          #111827   (card backgrounds)
Primary Accent:   #00F5A0   (electric mint green)
Secondary Accent: #00D9F5   (cyan blue)
Text Primary:     #FFFFFF
Text Secondary:   #8B9EC7
Danger/Error:     #FF4D6A
Warning:          #FFB547
Success:          #00F5A0
```

### Alternative Theme: `solar-light`
```
Background:       #F0F4FF
Surface:          #FFFFFF
Primary Accent:   #5B21FA
Secondary Accent: #00C9A7
Text Primary:     #0A0E1A
Text Secondary:   #64748B
```

> **BOB Prompt Example**: _"Switch the app to the solar-light theme"_

---

## Typography

| Role | Font | Weight | Size |
|------|------|--------|------|
| Display / Headings | Syne | 700–800 | 24–32px |
| Body / Labels | DM Sans | 400–500 | 14–16px |
| Prices / Numbers | DM Mono | 600 | 16–28px |
| Badges / Caps | DM Sans | 700 | 11px uppercase |

---

## Component Styles

### Buttons
- **Primary CTA**: Full-width, 56px height, 16px border-radius, electric mint background, navy text
- **Secondary**: Outlined, 1.5px border, mint colour, transparent background
- **Danger**: Red accent, used for cancellations only

### Cards
- Border-radius: `20px`
- Background: Surface colour with `1px` border using `rgba(255,255,255,0.08)`
- Hover state: Subtle glow using `box-shadow: 0 0 24px rgba(0,245,160,0.15)`

### Navigation Bar
- Position: Fixed bottom
- Height: `72px`
- Active icon: Primary accent colour with glow dot underneath
- Inactive icon: Text secondary colour

---

## Dark / Light Mode Policy

- **Default**: Dark mode (`electric-dark`)
- **Toggle**: Available in Settings screen
- **Persistence**: Save to localStorage key `pulsedata_theme`

> **BOB Prompt Example**: _"Force light mode and update all colours accordingly"_

---

## Animation & Motion Policy

| Element | Animation |
|---------|-----------|
| Screen transitions | Slide-up, 300ms ease-out |
| Bundle cards | Fade + scale-in, 200ms staggered |
| Purchase success | Confetti burst + scale pulse |
| Loading states | Skeleton shimmer, 1.5s loop |
| Number counters | Count-up on mount |

---

## Accessibility

- Minimum touch target: `48x48px`
- Colour contrast ratio: minimum `4.5:1` for all text
- Focus rings: visible on all interactive elements
- Font scale: respect system font size settings
