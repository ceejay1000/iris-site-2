# IRIS 337 SECURITY SERVICES LTD
# Brand Tokens

## Purpose

This document serves as the single source of truth for all visual design decisions.

All pages, components, layouts, animations, and future features must follow these design tokens.

When in doubt:

Follow this file.

Never introduce colors, styles, or visual patterns outside this specification without approval.

---

# BRAND IDENTITY

## Brand Personality

IRIS 337 should feel:

- Professional
- Vigilant
- Elite
- Disciplined
- Modern
- Reliable
- Tactical
- Corporate

The brand should inspire:

- Trust
- Authority
- Safety
- Confidence
- Protection

---

# VISUAL DNA

The logo combines:

- Shield
- Eye
- Protection
- Surveillance
- Intelligence
- Vigilance

The website should communicate:

"We identify and neutralize risks before they become threats."

Not:

"We simply provide security guards."

---

# COLOR TOKENS

## Primary Brand Colors

### Tactical Midnight

Used for major backgrounds.

```css
--color-tactical-midnight: #07152D;
```

---

### Tactical Navy

Used for section backgrounds.

```css
--color-tactical-navy: #0A1F44;
```

---

### Corporate Security Blue

Primary brand color.

```css
--color-security-blue: #0E4FE8;
```

---

### Electric Blue

Interactive highlights.

```css
--color-electric-blue: #2D8CFF;
```

---

### Steel Blue

Secondary surfaces.

```css
--color-steel-blue: #4F6FA8;
```

---

# ACCENT COLORS

## Security Gold

Used sparingly.

```css
--color-security-gold: #E5A91B;
```

---

## Premium Gold

Used for premium highlights.

```css
--color-premium-gold: #F5C542;
```

---

# NEUTRAL COLORS

## Tactical Black

```css
--color-black: #030712;
```

---

## Gunmetal

```css
--color-gunmetal: #111827;
```

---

## Metallic Silver

```css
--color-metallic-silver: #D7DCE5;
```

---

## White

```css
--color-white: #FFFFFF;
```

---

# SEMANTIC COLORS

## Success

```css
--color-success: #22C55E;
```

---

## Warning

```css
--color-warning: #F59E0B;
```

---

## Error

```css
--color-danger: #DC2626;
```

---

# BACKGROUND SYSTEM

## Primary Background

```css
background: #07152D;
```

---

## Secondary Background

```css
background: #0A1F44;
```

---

## Surface Background

```css
background: rgba(255,255,255,.04);
```

---

## Elevated Surface

```css
background: rgba(255,255,255,.06);
```

---

# TYPOGRAPHY

## Heading Font

Preferred:

Montserrat

Fallback:

Inter

Font Weight:

700
800
900

---

## Body Font

Preferred:

Inter

Weights:

400
500
600

---

# TYPOGRAPHY SCALE

## Hero Heading

Desktop:

72px

Mobile:

48px

Weight:

900

---

## Section Heading

Desktop:

48px

Mobile:

36px

Weight:

800

---

## Subheading

Desktop:

24px

Mobile:

20px

Weight:

600

---

## Body

18px

Weight:

400

Line Height:

1.8

---

# SPACING SYSTEM

## Base Unit

8px

---

### Small

8px

### Medium

16px

### Large

24px

### XL

32px

### XXL

48px

### Section Padding

Desktop:

120px

Mobile:

72px

---

# BORDER RADIUS

Security brands should not use overly rounded elements.

### Small

```css
8px
```

### Medium

```css
12px
```

### Large

```css
16px
```

Maximum:

```css
20px
```

Avoid:

```css
9999px
```

unless absolutely necessary.

---

# SHADOWS

## Card Shadow

```css
0 10px 30px rgba(0,0,0,.25)
```

---

## Blue Glow

```css
0 0 30px rgba(45,140,255,.15)
```

---

## Premium Glow

```css
0 0 40px rgba(229,169,27,.15)
```

---

# BUTTONS

## Primary CTA

Examples:

- Request Consultation
- Get Security Assessment

```css
background: #0E4FE8;
color: #FFFFFF;
```

Hover:

```css
background: #2D8CFF;
```

---

## Premium CTA

Examples:

- Call Now
- Contact Us

```css
background: #E5A91B;
color: #07152D;
```

Hover:

```css
background: #F5C542;
```

---

# ICONOGRAPHY

Preferred:

- Shield
- Eye
- CCTV
- Building
- Lock
- Radar
- Patrol Vehicle
- Security Officer

Avoid:

- Cartoon icons
- Hand-drawn icons
- Emoji-style icons

Use:

Lucide Icons

or

Heroicons

---

# CARD DESIGN

Cards should feel tactical and premium.

Example:

```css
background: rgba(255,255,255,.04);
border: 1px solid rgba(45,140,255,.15);
box-shadow: 0 0 30px rgba(45,140,255,.08);
backdrop-filter: blur(12px);
```

---

# ANIMATION SYSTEM

## Philosophy

Subtle.

Professional.

Purposeful.

Never flashy.

---

## Allowed

- Fade In
- Slide Up
- Scale In
- Staggered reveal

Duration:

300ms - 600ms

---

## Forbidden

- Bounce
- Elastic
- Spinning elements
- Continuous floating effects
- Excessive parallax

---

# IMAGERY

Preferred imagery:

- Professional security officers
- CCTV monitoring
- Patrol vehicles
- Corporate buildings
- Security operations centers
- Executive protection

Avoid:

- Weapons-focused imagery
- Military combat visuals
- Aggressive intimidation tactics
- Low-quality stock photos

---

# LOGO USAGE

Always use supplied logo.

Minimum clear space:

1x logo eye width.

Never:

- Stretch logo
- Rotate logo
- Change logo colors
- Apply heavy effects

---

# DESIGN PRINCIPLE

Every screen should answer:

"Would a bank, multinational corporation, hospital, school, or government agency trust this company with their security?"

If the answer is not clearly yes:

Redesign it.
