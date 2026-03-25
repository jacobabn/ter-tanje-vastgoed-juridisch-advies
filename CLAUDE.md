# Ter Tanje Vastgoed & Juridisch Advies — Project Identity

## Company
- **Name**: Ter Tanje Vastgoed & Juridisch Advies
- **City**: 't Haantje
- **Original Website**: http://www.tertanjevastgoed.nl/
- **Phone**: +31 (0)45 - 521 6171
- **Email**: tertanjevastgoed@gmail.com
- **Address**: Kouvenderstraat 240 - 6431 HK Hoensbroek
- **Tagline**: Begeleiding bij aan- verkoop van uw Huis

## Design System
- **Color Scheme**: classic/dated — Joomla-based template (a4joomla-winter3r grey theme), traditional layout with sidebar navigation, grey background (#f3f3f3), purple/blue link colors (#6666cc), serif-free typography (Arial/Helvetica), property slider carousel, functional rather than modern aesthetic (custom-brand)
  - Primary: #6666cc — nav, headings, buttons, dark sections
  - Secondary: #3939ac — accents, highlights, CTAs
  - Accent: #222233 — links, icons, hover states
  - Background: #f3f3f3
  - Text: #444455 (body text on background)
  - On-Primary: #ffffff (text on primary bg)
  - On-Secondary: #ffffff (text on secondary bg)
- **Layout**: magazine — Editorial layout, mixed column widths, featured sections, storytelling flow
- **Typography**: Friendly professional
  - Headings: DM Sans (font-heading)
  - Body: Merriweather (font-body)

## Color Accessibility (WCAG 2.1 AA)
- Body text (text-text) on background: contrast ≥ 4.5:1 ✓
- Buttons: text-on-primary on bg-primary (white on dark) ✓
- Hero text: text-white on bg-primary/80 overlay ✓
- Links: text-primary underlined on bg-background ✓
- Footer: text-on-primary on bg-primary ✓

## Pages
| Route | Page |
|-------|------|
| / | Home |
| /over-ons | Over Ons |
| /diensten | Diensten |
| /werkgebied | Werkgebied |
| /contact | Contact |

## SEO
- **Title Format**: [Paginanaam] | Makelaar Hoensbroek & Parkstad Limburg | Ter Tanje Vastgoed
- **Primary Keywords**: makelaar Hoensbroek, makelaar Parkstad Limburg, makelaar Heerlen, woning verkopen Hoensbroek, huis kopen Hoensbroek, makelaar Zuid-Limburg, verkoopmakelaar Hoensbroek, aankoopmakelaar Parkstad, gratis waardebepaling Hoensbroek, hypotheekadvies Hoensbroek
- **Local Keywords**: makelaar Hoensbroek centrum, huis verkopen Heerlen, makelaar Brunssum, makelaar Landgraaf, vastgoed Parkstad, juridisch advies vastgoed Limburg, VVE beheer Parkstad, EPA label Hoensbroek, verhuur Hoensbroek, woning taxatie Parkstad Limburg
- **Schema.org**: LocalBusiness + WebSite + BreadcrumbList in layout.tsx

## Build Concept
A warm, authoritative Limburg-rooted dual-expertise platform that positions Ter Tanje as the region's only combined vastgoed + juridisch advies specialist, using a slate-copper palette with Dutch countryside imagery and a narrative-driven 'magazine' editorial flow

## Images
- 10 photos + 5 icons downloaded from original site
- All stored in /public/images/
- Use src="/images/filename" paths — never external URLs

## Development
npm install
npm run dev    # http://localhost:3000
npm run build  # Production build

## Deployment
- **GitHub**: https://github.com/jacobabn/ter-tanje-vastgoed-juridisch-advies
- **Live**: https://ter-tanje-vastgoed-juridisch-advies.abn.company
- **Built by**: A Brand New Company (ABN)
- **Built at**: 2026-03-25T02:40:21.384Z

## Rules
1. NEVER change the color scheme — use only the colors defined above
2. NEVER change the typography — use only font-heading and font-body
3. ALL text must meet WCAG 2.1 AA contrast (4.5:1 for normal, 3:1 for large)
4. ALL internal links must go to one of the 5 defined routes
5. ALL images use local /images/ paths — never external URLs
6. Layout.tsx provides header + footer — page files must NOT duplicate them
7. Every inner page starts with a breadcrumb navigation
