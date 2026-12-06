# Adam Estates | آدم إستيتس — New Cairo Luxury Real Estate Landing Page

A high-converting, Arabic (`lang="ar"`, `dir="rtl"`), zero-dependency luxury real estate landing page for **Adam Estates (آدم إستيتس)** in New Cairo (التجمع الخامس). Built with pure semantic HTML5, custom CSS3, and modular ES6+ Vanilla JavaScript — ready for instant static deployment on Vercel.

### Live Demo
- **Website:** https://adam-estates.vercel.app/

---

## Screenshots

### Desktop
| Hero & KPI Strip | Units Showcase |
| :---: | :---: |
| ![Hero Desktop](docs/screenshots/hero-desktop.png) | ![Units Desktop](docs/screenshots/units-desktop.png) |

### Mobile
| Hero (Mobile) | Units (Mobile) | Installment Calculator (Mobile) |
| :---: | :---: | :---: |
| ![Hero Mobile](docs/screenshots/hero-mobile.png) | ![Units Mobile](docs/screenshots/units-mobile.png) | ![Calculator Mobile](docs/screenshots/calculator-mobile.png) |

---

## Key Features

- **Pure RTL Arabic Experience:** Crafted specifically for Arabic (`dir="rtl"`) using `Cairo` and `Tajawal` Google Fonts and logical CSS properties.
- **Luxury Architectural Aesthetic:** Warm Ivory (`#faf8f5`), Pure White (`#ffffff`), Deep Obsidian (`#141311`), Muted Stone (`#645e55`), and Warm Champagne/Bronze (`#a67c37`) palette with subtle glassmorphism.
- **Sticky Glassmorphic Navbar & Mobile Drawer:** Smooth section scrolling and an accessible slide-over navigation drawer for mobile viewports.
- **Animated KPI Counter Strip:** `IntersectionObserver`-triggered count-up metrics (`75%` green spaces & lagoons, `8 سنوات` max payment plan, `24/7` smart security, `2027` delivery start).
- **Interactive Units Showcase & Detail Modal:**
  - Category filter tabs (**الكل**، **شقق فاخرة**، **دوبلكس**، **فيلات مستقلة**) with live count badges.
  - Accessible unit detail modal with `Esc` and backdrop-click dismissal.
  - Direct **"احسب القسط"** action that scrolls to the calculator and sets the unit's price automatically.
- **Real-Time Installment Calculator:**
  - Interactive sliders for unit price (`3M–18M EGP`), down payment (`10%–50%`), and duration (`3–8 years`), plus monthly/quarterly toggle.
  - **"احجز هذه الخطة"** pre-fills the booking form notes with the exact selected payment breakdown.
- **Compound Amenities, Strategic Location Map & FAQ Accordion:** 8 lifestyle feature cards, New Cairo proximity landmarks, and an accessible FAQ accordion.
- **Client-Side Validated Booking Form:** Validates Egyptian mobile format (`01XXXXXXXXX`, including Arabic-Indic numeral normalization) and displays a confirmation card without page reload.
- **Single-Page SEO, GEO & WebP Media:**
  - Full metadata (`description`, `robots`, `theme-color`), canonical & `hreflang` (`ar-EG`, `ar`, `x-default`), Open Graph, Twitter Cards, and SVG favicon (`assets/favicon.svg`).
  - Embedded JSON-LD `@graph` structured data (`ApartmentComplex`, `ItemList` with `Apartment`/`SingleFamilyResidence` & `Offer` schemas, and `FAQPage`).
  - Crawler & AI discovery files: `robots.txt`, image-extended `sitemap.xml`, and `llms.txt` with structured Arabic compound facts, unit specs, pricing, and FAQs.
  - Progressive-enhancement pre-rendering (`html.js` guard) and `<picture>` elements serving `.webp` renders with `.jpg` fallbacks.

---

## Project Structure

```text
adam-estates/
├── index.html              # Semantic HTML5 (lang="ar" dir="rtl"), SEO meta & JSON-LD
├── styles.css              # Custom CSS3 design tokens, Grid/Flexbox, animations
├── app.js                  # Modular ES6+ Vanilla JavaScript controller
├── robots.txt              # Search & AI crawler directives
├── sitemap.xml             # XML sitemap with image:image entries
├── llms.txt                # Structured Arabic project facts for LLMs & AI search
├── assets/
│   ├── favicon.svg         # Brand SVG icon
│   └── images/             # Compound & unit renders (.webp + .jpg fallbacks)
├── docs/
│   └── screenshots/        # Desktop & mobile README screenshots
└── README.md               # Documentation & deployment guide
```

---

## Local Development

No build step or package installation is required. Serve the root folder with any static server:

```bash
# Using Node.js
npx --yes serve .

# Or using Python
python -m http.server 8080
```

Then open `http://localhost:8080` (or the port printed by `serve`) in your browser.

---

## Deploy to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project in the [Vercel Dashboard](https://vercel.com/new) with **Framework Preset: Other** and **Build Command: (none)**, **Output Directory: `.`**.
3. Or deploy directly via the Vercel CLI:

```bash
npx vercel --prod
```
