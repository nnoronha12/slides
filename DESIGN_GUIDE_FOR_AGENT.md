# Design Guide for AI Slide Generation

Use this guide when generating HTML slides. Follow these exact specifications for consistency.

---

## 🎨 Color Palette

```css
/* Brand Colors */
--brand-a: #AA73FD;        /* Light violet - primary accent */
--brand-b: #821BF3;        /* Deep violet - secondary accent */
--purple-light: #AA73FD;
--purple-dark: #821BF3;

/* Text Colors */
--text-primary: #1D1D1F;   /* Near black - main text */
--text-secondary: #8E8E93; /* Gray - secondary text */

/* Glass/Translucent Effects */
--glass-bg: rgba(255,255,255,.15);
--glass-stroke: rgba(255,255,255,.25);
--glass-shadow: 0 12px 40px rgba(0, 0, 0, 0.08);
```

**Background:** Light gradient `linear-gradient(135deg, #fafafa 0%, #f5f5f7 50%, #f0f0f5 100%)`

---

## 📝 Typography

**Font Family:**
```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Helvetica Neue', sans-serif;
```

**Font Sizes (Responsive):**
- **H1:** `clamp(40px, 5vw, 72px)` - weight: 800, letter-spacing: -0.025em
- **H2:** `clamp(18px, 2.4vw, 32px)` - weight: 800, letter-spacing: -0.01em
- **H3:** `clamp(15px, 1.8vw, 22px)` - weight: 700, letter-spacing: -0.005em
- **Subtitle:** `clamp(18px, 1.6vw, 28px)` - weight: 400, letter-spacing: -0.01em
- **Body/Muted:** `clamp(13px, 1.3vw, 18px)` - weight: 300, line-height: 1.5
- **Kicker (labels):** `12px` - weight: 600, letter-spacing: 0.08em, uppercase

---

## 🪟 Glassmorphism Effects

**Primary Glass Panel (Slides):**
```css
backdrop-filter: blur(40px) saturate(180%);
-webkit-backdrop-filter: blur(40px) saturate(180%);
background: rgba(255, 255, 255, 0.12);
border: 1px solid rgba(255, 255, 255, 0.18);
border-radius: 32px;
box-shadow: 0 12px 40px rgba(0, 0, 0, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.3);
```

**Cards:**
```css
background: rgba(255, 255, 255, 0.15);
backdrop-filter: blur(40px) saturate(180%);
border: 1px solid rgba(255,255,255,.25);
border-radius: 24px;
box-shadow: 0 12px 40px rgba(0, 0, 0, 0.08);
padding: 24px 22px;
```

**Small Pills/Tags:**
```css
background: rgba(255, 255, 255, 0.2);
backdrop-filter: blur(20px);
border: 1px solid rgba(255,255,255,.35);
border-radius: 20px;
padding: 8px 14px;
```

---

## 🎭 Animations & Transitions

**Slide Transitions:**
```css
transition: opacity .5s cubic-bezier(0.25, 0.46, 0.45, 0.94), 
            transform .5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
```

**Fade In Up Animation:**
```css
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px) translateZ(0);
  }
  to {
    opacity: 1;
    transform: translateY(0) translateZ(0);
  }
}
```

**Staggered Content Animation:**
- Child 1: `animation: fadeInUp 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0s both;`
- Child 2: delay `0.05s`
- Child 3: delay `0.1s`
- Child 4: delay `0.15s`
- Child 5: delay `0.2s`

**Card Hover:**
```css
transform: translateY(-4px);
border-color: rgba(170, 115, 253, 0.4);
box-shadow: 0 16px 50px rgba(0, 0, 0, 0.12);
transition: transform .3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
```

---

## 📐 Layout Structure

**Slide Container:**
```css
padding: 60px 80px 80px;
display: flex;
flex-direction: column;
gap: 20px;
```

**Grid Layouts:**
- **2 columns:** `grid-template-columns: 1fr 1fr;`
- **3 columns:** `grid-template-columns: repeat(3, 1fr);`
- **4 columns:** `grid-template-columns: repeat(4, 1fr);`
- **Gap:** `20px`

---

## 🧩 Component Patterns

### 1. Slide Header (Brandbar)
```html
<div class="brandbar">
  <div class="brand">
    <div class="logo">
      <img src="[LOGO_URL]" alt="[BRAND]">
    </div>
    <div class="kicker">[SECTION_NAME]</div>
  </div>
</div>
```

### 2. Main Title with Accent
```html
<h1><span class="accent">[Highlighted Text]</span> [Rest of Title]</h1>
<div class="subtitle">[Subtitle text]</div>
<div class="glowline"></div>
```

### 3. Card Grid (4 columns)
```html
<div class="grid cols-4">
  <div class="card">
    <div class="h3">[Card Title]</div>
    <div class="muted">[Card description]</div>
  </div>
  <!-- Repeat for more cards -->
</div>
```

### 4. Platform Card with Logo
```html
<div class="platform-card">
  <div class="platform-logo">
    <img src="[LOGO_URL]" alt="[NAME]">
  </div>
  <div class="platform-content">
    <div class="platform-name">[Platform Name]</div>
    <div class="platform-desc">[Description]</div>
  </div>
</div>
```

### 5. Strengths/Weaknesses Card
```html
<div class="strength-card">
  <div class="strength-icon">✅</div>
  <div class="h3">Strengths</div>
  <ul class="muted">
    <li>[Point 1]</li>
    <li>[Point 2]</li>
  </ul>
</div>
```

### 6. Quote/Statement Card
```html
<div class="quote-card">
  <div class="quote-text">"[Main quote]"</div>
  <div class="quote-subtext">[Supporting text]</div>
  <div class="glowline" style="margin: 32px auto; max-width: 60%;"></div>
  <div class="quote-subtext" style="font-size: 20px; margin-top: 24px;">[Call to action]</div>
</div>
```

### 7. Timeline (Roadmap)
```html
<div class="timeline-container">
  <div class="timeline-line"></div>
  
  <div class="timeline-milestone left">
    <div class="timeline-dot"></div>
    <div class="timeline-content">
      <div class="timeline-title">[Milestone Name]</div>
      <div class="timeline-date">[DATE]</div>
      <div class="timeline-desc">[Description]</div>
    </div>
  </div>
  
  <div class="timeline-milestone right">
    <!-- Alternate left/right for visual balance -->
  </div>
</div>
```

### 8. Footer Navigation
```html
<div class="footer">
  <div></div>
  <div class="nav">
    <button class="btn prev">←</button>
    <button class="btn next">→</button>
  </div>
  <div class="slide-number">Slide [N] of [TOTAL]</div>
</div>
```

---

## 🎯 Slide Types

### Cover Slide
- Large centered title with accent gradient
- Subtitle below
- Brand logo in header
- Minimal content, maximum impact
- Use `flex: 1` container to center vertically

### Content Slide
- Header with kicker label
- H1 title + optional subtitle
- Glowline divider
- Grid of cards (2-4 columns)
- Footer navigation

### Closing Slide
- Centered quote card
- Large impactful statement
- Call to action
- Minimal navigation

---

## 🎨 Gradient Accent Pattern

Use for highlighted text:
```css
background: linear-gradient(135deg, var(--purple-dark) 0%, var(--purple-light) 100%);
-webkit-background-clip: text;
background-clip: text;
-webkit-text-fill-color: transparent;
```

Apply to: Key words in titles, important metrics, brand names

---

## 📏 Spacing Guidelines

- **Slide padding:** `60px 80px 80px`
- **Card padding:** `24px 22px`
- **Grid gap:** `20px`
- **Section gap:** `20px` (flex gap)
- **Glowline margin:** `20px 0`
- **Card hover lift:** `-4px` translateY

---

## 🔤 Text Styling Classes

- `.accent` - Gradient text (purple)
- `.kicker` - Small uppercase label
- `.h2` - Secondary heading
- `.h3` - Tertiary heading
- `.muted` - Secondary text (gray, lighter weight)
- `.subtitle` - Large subtitle text
- `.pill` - Inline badge/tag

---

## 🎪 Special Effects

**Glowline Divider:**
```css
height: 1px;
width: 100%;
background: linear-gradient(90deg, transparent, rgba(170, 115, 253, 0.3), transparent);
margin: 20px 0;
```

**Background Shimmer:**
Subtle animated gradient overlay (already applied to body)

---

## ✅ Best Practices

1. **Always include** brandbar, footer navigation, and slide number
2. **Use staggered animations** for content elements (nth-child delays)
3. **Maintain hierarchy:** H1 → subtitle → glowline → content
4. **Card hover effects** should be subtle but noticeable
5. **Responsive:** Use clamp() for all font sizes
6. **Accessibility:** Maintain color contrast, use semantic HTML
7. **Consistency:** Same padding, border-radius, and shadow values
8. **White space:** Don't overcrowd slides, use grid gaps generously

---

## 🚫 Don't Do

- ❌ Use colors outside the palette
- ❌ Mix border-radius values (stick to 32px/24px/20px)
- ❌ Forget backdrop-filter for glass effects
- ❌ Use hard shadows (always soft, large blur radius)
- ❌ Skip the cubic-bezier easing (it's the Apple magic)
- ❌ Overcomplicate layouts (simple grids work best)

---

## 📋 Complete Slide Template

```html
<section class="slide">
  <div class="brandbar">
    <div class="brand">
      <div class="logo">
        <img src="[LOGO_URL]" alt="[BRAND]">
      </div>
      <div class="kicker">[SECTION]</div>
    </div>
  </div>
  
  <h1>[Title with <span class="accent">Accent</span>]</h1>
  <div class="subtitle">[Subtitle]</div>
  <div class="glowline"></div>
  
  <div class="grid cols-4">
    <div class="card">
      <div class="h3">[Card Title]</div>
      <div class="muted">[Description]</div>
    </div>
    <!-- More cards -->
  </div>
  
  <div class="footer">
    <div></div>
    <div class="nav">
      <button class="btn prev">←</button>
      <button class="btn next">→</button>
    </div>
    <div class="slide-number">Slide [N] of [TOTAL]</div>
  </div>
</section>
```

---

## 🎨 Quick Reference: CSS Classes

| Class | Purpose | Key Styles |
|-------|---------|------------|
| `.slide` | Main slide container | Glass panel, 32px radius, padding 60/80px |
| `.card` | Content card | Glass bg, 24px radius, hover lift |
| `.platform-card` | Logo + text card | Horizontal flex, logo on left |
| `.strength-card` | List card with icon | Vertical layout, emoji icon |
| `.quote-card` | Centered statement | Large text, max-width 900px |
| `.logo-card` | Partner logo | Grayscale by default, color on hover |
| `.timeline-milestone` | Roadmap item | Left/right alternating |
| `.accent` | Gradient text | Purple gradient clip |
| `.glowline` | Divider | Gradient line, 1px height |
| `.pill` | Inline badge | Small, rounded, glass bg |

---

**Use this guide to generate slides that match the exact design system of the baseline template.**

