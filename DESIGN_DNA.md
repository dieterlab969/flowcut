# Design DNA Reference — Dentia Template

**Template:** Dentia — Dentist & Dental Clinic Website  
**Stack:** Next.js + Bootstrap grid + Custom CSS (style.css) + Tailwind (minimal globals)  
**Theme file:** `template/out/css/colors/scheme-01.css`

---

## Quick-Reference Summary

| Token | Value |
|---|---|
| Primary color | `#4A7CD2` (soft blue) |
| Secondary color | `#EAA638` (amber/gold) |
| Heading color | `#10244b` (deep navy) |
| Body text color | `#93a0af` (slate gray) |
| Dark bg 1 | `#000A5B` (deep navy — header, dark sections) |
| Dark bg 2 | `#071630` (darker navy — footer) |
| Light bg | `#F8F9FA` |
| Tinted bg | `rgba(74,124,210, .1)` → class `bg-color-op-1` |
| Body font | **Inter** 16px / 400 / 1.9em line-height |
| Heading font | **Urbanist** / weight 600 |
| Section padding | `120px 0` |
| Container width | `1240px` max |
| Card radius | `20px` (class `rounded-1`) |
| Button radius | `8px` |

---

## 1. Visual Foundation

### 1.1 Color Palette

```
┌────────────────────────────────────────────────────────────────┐
│  PRIMARY       #4A7CD2  — buttons, icons, CTAs, active states  │
│  SECONDARY     #EAA638  — accent badges, stars, highlights     │
│  HEADING       #10244b  — all headings (H1–H6)                 │
│  BODY TEXT     #93a0af  — paragraphs and labels                │
│  BODY DARK     rgba(255,255,255,.6) — text on dark backgrounds │
│  DARK BG 1     #000A5B  — header (scrolled), dark sections     │
│  DARK BG 2     #071630  — footer background                    │
│  DARK BG 3     #1e1e1e  — utility dark background              │
│  LIGHT BG      #F8F9FA  — light section variant                │
│  TINTED BG     rgba(primary,.10) — alternating section strips  │
│  BORDER        #bbbbbb  — default border color                 │
│  ERROR         #e7505a / rgba(231,80,90,.1)                    │
│  SUCCESS       #96c346 / rgba(150,195,70,.1)                   │
│  STAR RATING   #FEC42C                                         │
└────────────────────────────────────────────────────────────────┘
```

**Usage rules:**
- `id-color` → primary `#4A7CD2` — used for decorative icons, quote marks, check bullets, category tags
- `id-color-2` → secondary `#EAA638` — used sparingly for alternate accent icons on contact info
- `.bg-color` → solid primary background (CTA banner sections)
- `.bg-color-op-1` → 10% primary tint (alternating content sections, service cards, subheader)
- `.bg-dark` / `.bg-dark-1` → deep navy `#000A5B` (stats section, scrolled header)
- `.section-dark` / `footer` → `#071630`

---

### 1.2 Typography System

**Font stack:**
```css
--body-font:    "Inter", Helvetica, Arial, sans-serif;
--heading-font: "Urbanist", Helvetica, Arial, sans-serif;
```
Both loaded from Google Fonts (weights 200–800, including italic).

**Type scale:**

| Element | Font | Size | Weight | Letter-spacing | Line-height | Margin-bottom |
|---|---|---|---|---|---|---|
| H1 | Urbanist | 60px | 600 | -0.027em | 1.15em | 20px |
| H2 | Urbanist | 48px | 600 | -0.025em | 1.2em | 20px |
| H3 | Urbanist | 26px | 600 | 0 | 1.5em | 10px |
| H4 | Urbanist | 20px | 600 | 0 | 1.6em | 10px |
| H5 | Urbanist | 18px | 600 | 0 | 1.6em | 10px |
| H6 | Urbanist | 16px | 600 | 0 | 1.6em | 10px |
| Body | Inter | 16px | 400 | 0 | 1.9em | — |
| Nav menu | Inter | 15px | 600 | 0 | — | — |
| Subtitle label | Inter | 16px | 600 | 0 | 1.5em | 20px |

**The `.subtitle` pattern** — the small primary-colored label above every section headline:
```html
<div className="subtitle wow fadeInUp">Our Services</div>
<h2>Complete Care for Every Smile</h2>
```
- Color: `var(--primary-color)` (`#4A7CD2`)
- Font: Inter 16px, weight 600
- On dark backgrounds (`.text-light`): white
- Variant `.subtitle.s2`: used for "About Us" style with slightly different treatment
- Variant `.subtitle.id-color`: forces primary color even on dark

**Heading color context:**
- Light section → `#10244b`
- Dark section / `.text-light` → `#ffffff`

---

### 1.3 Spacing System

**Section-level spacers (display-block utility classes):**

| Class | Height |
|---|---|
| `.spacer-half` | 20px |
| `.spacer-single` | 40px |
| `.spacer-double` | 80px |
| `.spacer-triple` | 120px |
| `.spacer-10` | 10px |
| `.spacer-20` | 20px |
| `.spacer-30` | 30px |
| `.spacer-30-line` | 30px + `border-top 1px rgba(white,.2)` |
| `.spacer-40` | 40px |
| `.spacer-50` | 50px |
| `.spacer-60` | 60px |

**Section padding:** `120px 0` (default). Overrides:
- `.no-top` removes top padding
- `.no-bottom` removes bottom padding
- `pt-50 pb-30`, `pt-60 pb-60`, `pt-40 pb-40` — used for accent strips

**Content padding:** `.p-40` = `padding: 40px` — the standard card interior padding.

**Bootstrap gutters used:**
- `g-4` = 1.5rem all-around (standard card grids)
- `gx-5` = 3rem horizontal only (two-column feature sections)
- `gy-5` = 3rem vertical only (blog grid)

---

### 1.4 Grid Structure

**Container:** `max-width: 1240px`, centered.

**Column patterns used across pages:**

| Pattern | Classes | Used for |
|---|---|---|
| Full-width | `col-lg-12` | Section headings, subheader |
| 2-col equal | `col-lg-6` | Feature sections, booking form |
| 2-col (5+7) | `col-lg-5` + `col-lg-7` | FAQ layout |
| 2-col offset | `col-lg-6 offset-lg-3` | Centered intro text |
| 3-col | `col-lg-4` | Blog posts |
| 4-col | `col-lg-3 col-sm-6` | Services, team, stats |
| 4-col (md) | `col-lg-3 col-md-6` | Team cards |

**Breakpoints (Bootstrap 5 inherited):**
- `sm`: ≥576px
- `md`: ≥768px
- `lg`: ≥992px
- `xl`: ≥1200px

**`.sm-hide`** — hides decorative spacers on mobile (prevents cramped stacking).

---

## 2. Component Patterns

### 2.1 Buttons

#### Primary Button — `btn-main`
```html
<Link className="btn-main fx-slide" href="/booking"><span>Book Appointment</span></Link>
```
- Background: `#4A7CD2` (primary)
- Text: `#ffffff`, 15px, bold
- Padding: `6px 20px`
- Border-radius: `8px`
- Hover background: `#000A5B` (dark navy)
- **`fx-slide` variant**: text slides down and fades out on hover; ghost text appears from above (via `::before content: attr(data-hover)`)

#### Outline Button — `btn-main btn-line`
```html
<Link className="btn-main btn-line fx-slide" href="/booking"><span>Book Now</span></Link>
```
- Transparent background with white border (`rgba(255,255,255,.5)`)
- Used on dark/colored backgrounds (CTA strip, hero)
- Same hover behavior as primary

#### Read More Button — `btn-plus`
```html
<Link className="btn-plus" href="/services/general-dentistry">
  <i className="fa fa-plus"></i>
  <span>Read more</span>
</Link>
```
- Circular, 36×36px default, `border-radius: 36px`
- Border: `1px rgba(dark,.3)`; text color: heading navy
- **Hover**: max-width expands to 100% revealing the hidden `<span>` text
- On dark: white border + white text

#### Button size variants:
- `.btn-main.big` — 30px font, `20px 30px` padding
- `.btn-main.btn-small` — `5px 20px`, uppercase
- `.btn-main.btn-dark-trans` — semi-transparent dark on dark BG
- `.btn-main.btn-light-trans` — semi-transparent light on light BG

---

### 2.2 Cards

#### Service Card
```html
<div className="hover">
  <div className="bg-white h-100 p-40 rounded-1">
    <img src="images/icons/tooth-1.png" className="w-70px mb-3 wow scaleIn" />
    <div className="relative mt-4 wow fadeInUp">
      <h4>General Dentistry</h4>
      <p>Description text.</p>
      <Link className="btn-plus" href="/services/general-dentistry">
        <i className="fa fa-plus"></i><span>Read more</span>
      </Link>
    </div>
  </div>
</div>
```
- Outer `.hover` wrapper enables transition effects on all children
- Background: `bg-white` (on tinted sections) or `bg-color-op-1` (on white sections)
- Padding: `.p-40` (40px all sides)
- Border-radius: `.rounded-1` (20px)
- Icon: `.w-70px` PNG tooth icon at top
- Structure: icon → heading → description → btn-plus
- `.h-100` ensures equal-height cards in a grid row

#### Team Card
```html
<div className="relative rounded-1 overflow-hidden">
  <div className="rounded-1 overflow-hidden wow fadeIn zoomIn">
    <img src="/images/team/1.webp" className="w-100 wow scaleIn" />
  </div>
  <div className="abs w-100 start-0 bottom-0 z-3">
    <div className="p-2 rounded-10 m-3 text-center bg-white wow fadeInDown">
      <h4 className="mb-0">Dr. Sarah Bennett</h4>
      <p className="mb-2">Lead Dentist</p>
    </div>
  </div>
</div>
```
- Full-bleed image card with name overlay at bottom
- Overlay: white bg (`bg-white`), `rounded-10` (10px), `m-3` margin, `p-2` padding, centered text
- Image: `w-100 wow scaleIn` — subtle scale-in on scroll

#### Testimonial Card
```html
<div className="gradient-white-top p-40 py-4 rounded-1">
  <blockquote>
    <i className="fs-32 icofont-quote-left absolute start-0 mt-2 p-0 id-color"></i>
    <div className="de_testi_by">
      <img className="circle" src="images/testimonial/1.webp" />
      <div>Michael S.<span>Customer</span></div>
    </div>
    <p className="mt-4 mb-0 text-dark op-6">"Quote text..."</p>
  </blockquote>
</div>
```
- Background: `.gradient-white-top` (white gradient from top, fading to transparent)
- Quote icon: `icofont-quote-left` at 32px, primary color, absolute positioned top-left
- Avatar: `.circle` class (circular crop)
- Quote text: `text-dark op-6` (dark with 60% opacity = softer appearance)

#### Blog Card
```html
<div className="overflow-hidden">
  <div className="relative">
    <div className="abs z-2 bg-color rounded-2 text-white p-3 pb-2 m-4 text-center fw-600">
      <h4 className="fs-36 mb-0 lh-1">20</h4>
      <span>Jun</span>
    </div>
    <img src="/images/blog/l1.webp" className="rounded-1 w-100" />
  </div>
  <div className="pt-4">
    <Link href="/blog/single"><h4 className="mb-3">Post Title</h4></Link>
    <div>
      <img src="..." className="w-20px me-2 circle" />
      <div className="d-inline fs-14 me-3">Author Name</div>
      <div className="d-inline fs-14"><i className="icofont-tags id-color me-2"></i>Category</div>
    </div>
  </div>
</div>
```
- No card container — clean borderless layout
- Date badge: absolute, top-left, primary color bg, `rounded-2` (Bootstrap's 6px), white text
- Image: full-width with `rounded-1` (20px)
- Title: h4 link, `mb-3`
- Meta row: 20px circle avatar + author + tag icon + category

---

### 2.3 Navigation

#### Desktop Header
- Position: `absolute` over hero, transparent by default
- On scroll becomes `fixed`, background `#ffffff` (class `smaller scroll-light`)
- Logo: dual-image swap — `logo-main` (white) shown on transparent, `logo-scroll` (dark) shown after scroll
- Nav items: Inter 15px weight 600, padding `35px 0` (normal), `20px 0` (scrolled)
- Active item: primary color `#4A7CD2`
- Dropdown: 190px wide, 14px font, `background: #ffffff`, hover state = primary color bg + white text
- CTA in header: `btn-main fx-slide` "Book Appointment"

#### Side Panel (`#extra-wrap`)
- Triggered by `#btn-extra` (two-line hamburger icon)
- Slides in from right: 500px wide
- Background: `rgba(#000A5B, .75)` + `backdrop-filter: blur(10px)` — glassmorphism
- Contains: logo, service links, contact info, social icons
- Close: `#btn-close` X button, top-right at 50px

#### Breadcrumb (`.crumb`)
- `font-size: 13px`, inline display, `border-radius: 30px`
- Used on all interior pages inside `#subheader`
- Separator implied by list item styling

---

### 2.4 Form Elements

```html
<!-- Text input -->
<input type="text" className="form-control" placeholder="Name" required />

<!-- Select with custom arrow -->
<div className="relative">
  <select className="form-control" defaultValue="" required>
    <option disabled value="">Select Service</option>
    <option>General Dentistry</option>
  </select>
  <i className="absolute top-0 end-0 id-color pt-3 pe-3 icofont-simple-down"></i>
</div>

<!-- Date picker -->
<div className="relative input-group date">
  <i className="absolute top-0 end-0 id-color pt-3 pe-3 icofont-calendar"></i>
  <input className="form-control" type="date" min={today} required />
</div>

<!-- Textarea -->
<textarea className="form-control" placeholder="Message"></textarea>

<!-- Submit -->
<input type="submit" value="Send Message" className="btn-main" />
```

**Form grid pattern:** `<div className="row g-4">` — fields flow across columns:
- Full row: `col-lg-12` (service select, textarea)
- Half row: `col-lg-6` (date/time side by side)
- Third row: `col-lg-4` (name / email / phone in thirds)

**Icon decoration on inputs:** `icofont-` icons positioned absolutely at `top-0 end-0` in primary color — pure decoration, does not affect input behavior.

**Validation states:**
- Error: `#e7505a` text, `rgba(231,80,90,.1)` background, `1px solid #e7505a` border
- Success: `#96c346` text, `rgba(150,195,70,.1)` background, `1px solid #96c346` border

---

### 2.5 Accordion (FAQ)

```html
<div className="accordion s2">
  <div className="accordion-section">
    <div className="accordion-section-title" data-tab="#accordion-a1">
      Question text?
    </div>
    <div className="accordion-section-content" id="accordion-a1">
      Answer text.
    </div>
  </div>
</div>
```
- Title: Inter 17px, weight 600, `border-bottom: 1px solid #ddd`, padding `15px 0`
- Chevron `▼` right-aligned (FontAwesome `\f107`), rotates to `▲` when active
- `.s2` variant: borderless top, only bottom border on title
- Content: `display: none` by default, shown via JS toggle

---

### 2.6 Icons & Imagery

**Icon libraries loaded:**
| Library | Prefix | Use |
|---|---|---|
| FontAwesome 4 | `fa fa-*` | General (star, envelope, phone, check) |
| FontAwesome 6 Solid | `fa fa-solid fa-*` | Stars in rating |
| FontAwesome 6 Brands | `fa-brands fa-*` | Social icons (facebook, instagram, x-twitter) |
| Elegant Font | `icon_phone`, `icon_clock`, `icon_mail` | Header info bar icons |
| IcoFont | `icofont-*` | Quote, clock, location, calendar, tags, arrows |

**Icon size utilities:** `.fs-32`, `.fs-40`, `.fs-60` — used frequently for decorative icons.

**Image patterns:**
- Service icons: 70×70px PNG (`.w-70px`) — tooth illustrations
- Team photos: `w-100 wow scaleIn` — full-width with scale-in animation
- Blog thumbnails: `rounded-1 w-100` — full-width, 20px radius
- Avatars: `.circle` (circular crop) + `.w-20px` (meta row) or full-size in testimonials
- Mosaic layouts: two images side-by-side with vertical offset (`spacer-single sm-hide` on second column)
- Hero: full-width background image slider with `min-height: 800px`

**Social icons pattern:**
```html
<div className="social-icons">
  <Link href="#"><i className="fa-brands fa-facebook-f"></i></Link>
  <Link href="#"><i className="fa-brands fa-x-twitter"></i></Link>
  <Link href="#"><i className="fa-brands fa-instagram"></i></Link>
</div>
```
- Each `<i>`: 36×36px, 16px font, `border-radius: 6px`, padding `10px 5px`
- Hover: `background: #fff; color: #333`

---

## 3. Layout Patterns

### 3.1 Page Structure

```
┌─────────────────────────────────────────────┐
│  HEADER (absolute → fixed on scroll)        │
├─────────────────────────────────────────────┤
│  #content (flex: 1 0 auto)                  │
│  ├─ Section 1 (white bg)                    │
│  ├─ Section 2 (bg-color-op-1)               │
│  ├─ Section 3 (bg-dark text-light)          │
│  ├─ Section 4 (white bg)                    │
│  └─ CTA Strip (bg-color text-light)         │
├─────────────────────────────────────────────┤
│  FOOTER (section-dark, flex-shrink: 0)      │
│  SUBFOOTER (border-top, copyright)          │
└─────────────────────────────────────────────┘
```

**Wrapper structure:**
```html
<div id="wrapper">  <!-- flex column, min-height: 100vh -->
  <header />
  <div id="content" className="no-bottom no-top">  <!-- flex: 1 -->
    {children}
  </div>
  <footer />
</div>
```

---

### 3.2 Section Rhythms

**Alternating background pattern (homepage):**
1. Hero — full-bleed image, transparent header overlay
2. Info bar — `bg-dark text-light`, `pt-50 pb-30`
3. About — white, `120px 0`
4. Services — `bg-color-op-1`, `120px 0`
5. Stats counter — `bg-dark text-light`, `pt-60 pb-60`
6. Why Choose Us — white, `120px 0`
7. Team — `bg-color-op-1`, `120px 0`
8. FAQ — white, `120px 0`
9. Testimonials — `bg-color-op-1`, `120px 0`
10. CTA strip — `bg-color text-light`, `pt-40 pb-40`

**Interior pages (`#subheader`):**
- All interior pages begin with a subheader band
- `bg-color-op-1`, `text-center`, padding `160px 0 120px 0`
- Contains: `h1` → `border-bottom my-3` → `.crumb` breadcrumb list

---

### 3.3 Content Section Types

#### Type A: Two-column Feature (image + text)
```
[col-lg-6: image mosaic] [col-lg-6: text content]
row g-4 gx-5 align-items-center
```
Text column formula: `subtitle` → `h2` → `p` → optional `border-bottom mb-4` → feature list or `ul-check` → `btn-main`

Image mosaic: two columns of images, second column starts lower (`spacer-single sm-hide`).

#### Type B: Centered Section Header + Card Grid
```
[col-lg-6 offset-lg-3 text-center]
subtitle → h2 → p → spacer-single
[card grid: col-lg-3 col-sm-6]
```

#### Type C: Dark Stats Strip
```
bg-dark text-light
[col-md-3 col-sm-6 text-center × 4]
h3.fs-40 animated number + label below
```
Numbers animate from 0 via `.timer` class (JS: `data-to`, `data-speed`).

#### Type D: Two-column (text left / accordion right)
```
[col-lg-5: subtitle + h2]
[col-lg-7: accordion.s2]
```

#### Type E: CTA Banner
```
bg-color text-light pt-40 pb-40
[col-md-9: h3.mb-0.fs-32]
[col-lg-3 text-lg-end: btn-main btn-line fx-slide]
```

#### Type F: Carousel/Slider
- Hero: Swiper fullscreen with overlay + gradient edge
- Testimonials: Owl Carousel (`four-cols-center-dots`) with `.item` wrappers

---

### 3.4 Responsive Behavior

**Header → mobile (`header-mobile`):**
- Becomes `position: fixed`, fills full width
- Logo switches to mobile variant
- `#mainmenu` hides; hamburger `#menu-btn` appears
- Side panel (`#extra-wrap`) becomes the mobile navigation

**Grid collapses:**
- `col-lg-3 col-sm-6` → 4 cols on desktop, 2 on tablet/mobile
- `col-lg-4` → 3 cols on desktop, stacks on mobile
- `col-lg-6` → 2 cols on desktop, stacks on mobile

**Spacers:**
- `.sm-hide` class hides decorative spacers on small screens
- This prevents the offset mosaic effect on mobile (images stack naturally)

**Typography:** No explicit fluid scaling — fixed sizes, Bootstrap handles stacking.

---

### 3.5 White Space Usage

- **Section breathing:** 120px top + bottom on standard sections
- **Card interiors:** 40px padding (`.p-40`) on all sides
- **Between heading and body:** `mb-3` or `mb-4` on subtitles; `mb-0` when content follows immediately
- **Image-to-content gap:** `gx-5` (3rem) horizontal gutter on two-column feature sections
- **Form fields:** `g-4` (1.5rem) gap between all inputs
- **Footer columns:** `gx-5` between columns; `spacer-20` between contact items

---

## 4. Visual Hierarchy Rules

### 4.1 Heading Treatments

**Standard section heading:**
```html
<div className="subtitle wow fadeInUp mb-3">Category Label</div>
<h2 className="wow fadeInUp" data-wow-delay=".2s">Main Section Title</h2>
<p className="wow fadeInUp" data-wow-delay=".4s">Supporting description text.</p>
```
Pattern always stacks: small primary label → large heading → body copy.
Delay values: `.0s` → `.2s` → `.4s` for the stagger.

**Size progression:**
- H1 (60px): hero headline only — `Elevating Smiles with Expert Care`
- H2 (48px): section titles — `Complete Care for Every Smile`
- H3 (26px): card groups, form titles — `Book Your Appointment`
- H4 (20px): card headings, team names — `General Dentistry`
- H5 (18px): feature points, footer widget titles, sub-feature names
- H6 (16px): minor labels

---

### 4.2 Emphasis Techniques

| Technique | How |
|---|---|
| Primary color | `.id-color` on icons, `.subtitle` label text |
| Size | Stats numbers use `.fs-40` inside dark strip |
| Weight | `.fw-600` for inline bold labels (contact info headings) |
| Opacity reduction | `.op-5` (50%), `.op-6` (60%) — soften secondary text (testimonial body) |
| White on dark | `.text-light` context → headings and text flip to white |
| Background contrast | `bg-color-op-1` alternating strips signal section changes |

---

### 4.3 Content Grouping

**`.grid-divider`** — adds a vertical separator line between columns via `::after` pseudo-element (used in the dark info bar to separate phone / hours / email).

**`.ul-check`** — feature list with FontAwesome checkmark (✓) in primary color:
```html
<ul className="ul-check text-dark cols-2 fw-600 mb-4">
  <li>Personalized Treatment Plans</li>
  <li>Gentle Care for Kids and Adults</li>
</ul>
```
`.cols-2` forces a two-column list on larger screens.

**`border-bottom mb-4`** — horizontal rule divider used to separate intro paragraph from feature sub-items in the "Why Choose Us" section.

**Contact info grouping (footer/contact):**
```html
<div className="fw-bold text-white">
  <i className="icofont-location-pin me-2 id-color"></i>Label
</div>
value text
<div className="spacer-20"></div>
```
Always: bold label with `id-color` icon → plain value text → 20px spacer before next item.

---

### 4.4 Call-to-Action Prominence

CTAs follow a strict hierarchy:

1. **Primary CTA** (most prominent): `btn-main fx-slide` with `<span>` — solid primary blue, appears in hero and after every major section
2. **Outline CTA**: `btn-main btn-line fx-slide` — used on colored backgrounds (CTA strip, hero) where solid would disappear
3. **Secondary navigation CTA**: `btn-plus` — circular expand button on service cards; expands to show "Read more" on hover
4. **Text link**: implicit via h4 wrapping anchor (blog cards) — no decoration, relies on heading weight

**CTA placement rules:**
- Hero: `btn-main btn-line` (outline on dark image)
- Section end (after feature text): `btn-main` (solid)
- CTA strip at page bottom: `btn-main btn-line` (outline on primary bg)
- Header persistent: `btn-main fx-slide` always visible
- Service cards: `btn-plus` (small, non-disruptive)

---

## 5. Animation System

All scroll-triggered animations use **WOW.js** with **Animate.css** classes.

**Animation class → use case:**

| Class | Effect | Typical use |
|---|---|---|
| `wow fadeInUp` | Fade + rise | Text blocks, headings, paragraphs |
| `wow fadeInDown` | Fade + drop | Overlays (name cards on team), breadcrumbs |
| `wow fadeInRight` | Fade from right | Stats counters |
| `wow zoomIn` | Scale from 90% to 100% | Card containers, image wrappers |
| `wow scaleIn` | Custom scale | Images inside `.rounded-1` containers |

**Stagger pattern** (consistent across all pages):
```
data-wow-delay=".0s"  → first element
data-wow-delay=".2s"  → second
data-wow-delay=".4s"  → third
data-wow-delay=".6s"  → fourth
data-wow-delay=".8s"  → fifth
```

**Hover interactions (`.hover` class):**
```html
<div className="hover">   <!-- all transitions: 0.3s ease on children -->
  <div className="...">content</div>
</div>
```
Children inside `.hover` get CSS transitions. Specific effects:
- `.hover:hover .hover-scale-1-1` → `scale(1.1)` on image
- `.hover:hover .hover-bg-color` → background becomes primary color
- Service cards get a subtle lift + shadow on hover

**Button transitions:**
- `fx-slide`: span slides out down (40px translateY + opacity:0), replaced by `::before` text sliding in from above — 0.3s ease-in-out
- All transitions defined at `0.3s`

---

## 6. Footer Structure

```html
<footer className="section-dark">        <!-- bg: #071630 -->
  <div className="container">
    <div className="row gx-5">
      <!-- Col 1: Logo + about blurb + social icons -->
      <div className="col-lg-4 col-sm-6">...</div>
      <!-- Col 2: Two sub-columns of nav links -->
      <div className="col-lg-4 col-sm-12 order-lg-1 order-sm-2">...</div>
      <!-- Col 3: Contact details -->
      <div className="col-lg-4 col-sm-6 order-lg-2 order-sm-1">...</div>
    </div>
  </div>
  <div className="subfooter">             <!-- border-top + 20px padding -->
    <div className="container">
      copyright text | Terms | Privacy Policy
    </div>
  </div>
</footer>
```

**Footer widget headings:** `h5` in white (`color: #fff`, 18px) — overridden specifically for footer context.

**Subfooter:** `margin-top: 50px`, `border-top: 1px solid rgba(255,255,255,.1)`, `padding: 20px 0`.

---

## 7. Quick Build Checklist

When building a new page that belongs with this template:

- [ ] Start with `#subheader` band: `bg-color-op-1 text-center`, h1 + `.border-bottom my-3` + `.crumb`
- [ ] Use `section` with `120px 0` padding by default
- [ ] Alternate backgrounds: white → `bg-color-op-1` → white (or `bg-dark text-light` for dramatic contrast)
- [ ] Every section heading uses: `.subtitle` (primary color) → `h2` → `p`
- [ ] Text columns use staggered `wow fadeInUp` with `.2s` delays
- [ ] Cards use `.hover` wrapper + `.p-40 rounded-1 h-100`
- [ ] Service-type cards use `btn-plus` (not `btn-main`) as the card CTA
- [ ] Two-column feature sections use `gx-5 align-items-center`
- [ ] All images inside cards: `w-100 wow scaleIn` (or `wow zoomIn` on wrapper)
- [ ] Page-bottom CTA strip: `bg-color text-light pt-40 pb-40` with `btn-main btn-line fx-slide`
- [ ] Icons: `id-color` for decorative/accent; always pair with text via `ms-2` or `me-2`
- [ ] Forms: `row g-4` grid, `form-control` inputs, icon decoration with `absolute top-0 end-0`
- [ ] `.sm-hide` on decorative spacers inside image mosaics

---

*Generated from template analysis — `template/` directory, Dentia by on3step.*
