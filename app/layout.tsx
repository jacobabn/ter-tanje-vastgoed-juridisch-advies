import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Makelaar Hoensbroek & Parkstad Limburg | Ter Tanje Vastgoed & Juridisch Advies",
  description: "Ter Tanje Vastgoed & Juridisch Advies - Uw makelaar in Hoensbroek en Parkstad Limburg. Begeleiding bij aan- verkoop van uw Huis. Vastgoed, juridisch advies, hypotheek.",
  keywords: "makelaar Hoensbroek, makelaar Parkstad Limburg, makelaar Heerlen, woning verkopen Hoensbroek, huis kopen Hoensbroek, makelaar Zuid-Limburg, verkoopmakelaar Hoensbroek, aankoopmakelaar Parkstad, vastgoed, juridisch advies, hypotheek, Brunssum",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "name": "Ter Tanje Vastgoed & Juridisch Advies",
        "description": "Begeleiding bij aan- verkoop van uw Huis",
        "url": "https://ter-tanje-vastgoed-juridisch-advies.abn.company",
        "telephone": "+31 (0)45 - 521 6171",
        "email": "tertanjevastgoed@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Kouvenderstraat 240",
          "postalCode": "6431 HK",
          "addressLocality": "Hoensbroek",
          "addressRegion": "'t Haantje",
          "addressCountry": "NL"
        },
        "areaServed": [
          "Hoensbroek",
          "Heerlen",
          "Brunssum",
          "Parkstad Limburg",
          "'t Haantje"
        ],
        "sameAs": []
      },
      {
        "@type": "WebSite",
        "name": "Ter Tanje Vastgoed & Juridisch Advies",
        "url": "https://ter-tanje-vastgoed-juridisch-advies.abn.company",
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://ter-tanje-vastgoed-juridisch-advies.abn.company/?s={search_term_string}",
          "query-input": "required name=search_term_string"
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://ter-tanje-vastgoed-juridisch-advies.abn.company/" },
          { "@type": "ListItem", "position": 2, "name": "Over Ons", "item": "https://ter-tanje-vastgoed-juridisch-advies.abn.company/over-ons" },
          { "@type": "ListItem", "position": 3, "name": "Diensten", "item": "https://ter-tanje-vastgoed-juridisch-advies.abn.company/diensten" },
          { "@type": "ListItem", "position": 4, "name": "Werkgebied", "item": "https://ter-tanje-vastgoed-juridisch-advies.abn.company/werkgebied" },
          { "@type": "ListItem", "position": 5, "name": "Contact", "item": "https://ter-tanje-vastgoed-juridisch-advies.abn.company/contact" }
        ]
      }
    ]
  };

  return (
    <html lang="nl">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </head>
      <body className="bg-background text-text font-body">
        <header className="fixed top-0 left-0 right-0 bg-background/90 backdrop-blur-md shadow-sm z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
              <Link href="/" className="flex items-center gap-3 shrink-0">
                <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg">
                  <img
                    src="/images/"
                    alt="Ter Tanje Vastgoed & Juridisch Advies"
                    className="h-10 w-auto relative z-10"
                  />
                </div>
                <div className="hidden sm:block">
                  <span className="font-heading text-lg font-bold text-primary leading-tight block">Ter Tanje Vastgoed</span>
                  <span className="font-heading text-xs text-text/70 leading-tight block">&amp; Juridisch Advies</span>
                </div>
              </Link>

              <nav className="hidden lg:flex items-center gap-1" aria-label="Hoofdnavigatie">
                <div className="flex items-center gap-1 mr-4">
                  <Link href="/" className="px-4 py-2 text-sm font-heading font-medium text-text hover:text-primary transition-colors duration-300 rounded-lg hover:bg-primary/5">
                    Home
                  </Link>
                  <Link href="/over-ons" className="px-4 py-2 text-sm font-heading font-medium text-text hover:text-primary transition-colors duration-300 rounded-lg hover:bg-primary/5">
                    Over Ons
                  </Link>

                  <div className="relative group">
                    <Link href="/diensten" className="px-4 py-2 text-sm font-heading font-medium text-text hover:text-primary transition-colors duration-300 rounded-lg hover:bg-primary/5 flex items-center gap-1">
                      <svg className="w-4 h-4 text-primary/70" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                      </svg>
                      Diensten
                    </Link>
                  </div>

                  <Link href="/werkgebied" className="px-4 py-2 text-sm font-heading font-medium text-text hover:text-primary transition-colors duration-300 rounded-lg hover:bg-primary/5">
                    Werkgebied
                  </Link>
                  <Link href="/contact" className="px-4 py-2 text-sm font-heading font-medium text-text hover:text-primary transition-colors duration-300 rounded-lg hover:bg-primary/5">
                    Contact
                  </Link>
                </div>

                <Link
                  href="/contact"
                  className="bg-secondary text-on-secondary px-6 py-2.5 rounded-lg font-heading font-semibold text-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
                >
                  Neem Contact Op
                </Link>
              </nav>

              <div className="lg:hidden">
                <details className="relative">
                  <summary className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/5 text-primary cursor-pointer list-none transition-colors duration-300 hover:bg-primary/10">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                    <span className="sr-only">Menu openen</span>
                  </summary>
                  <nav className="absolute right-0 top-12 w-72 bg-white rounded-xl shadow-2xl border border-primary/10 overflow-hidden" aria-label="Mobiele navigatie">
                    <div className="p-2">
                      <Link href="/" className="flex items-center gap-3 px-4 py-3 text-text font-heading font-medium rounded-lg hover:bg-primary/5 transition-colors duration-300">
                        <svg className="w-5 h-5 text-primary/70" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                        Home
                      </Link>
                      <Link href="/over-ons" className="flex items-center gap-3 px-4 py-3 text-text font-heading font-medium rounded-lg hover:bg-primary/5 transition-colors duration-300">
                        <svg className="w-5 h-5 text-primary/70" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        Over Ons
                      </Link>
                      <Link href="/diensten" className="flex items-center gap-3 px-4 py-3 text-text font-heading font-medium rounded-lg hover:bg-primary/5 transition-colors duration-300">
                        <svg className="w-5 h-5 text-primary/70" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                        Diensten
                      </Link>
                      <Link href="/werkgebied" className="flex items-center gap-3 px-4 py-3 text-text font-heading font-medium rounded-lg hover:bg-primary/5 transition-colors duration-300">
                        <svg className="w-5 h-5 text-primary/70" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        Werkgebied
                      </Link>
                      <Link href="/contact" className="flex items-center gap-3 px-4 py-3 text-text font-heading font-medium rounded-lg hover:bg-primary/5 transition-colors duration-300">
                        <svg className="w-5 h-5 text-primary/70" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        Contact
                      </Link>
                    </div>
                    <div className="p-2 border-t border-primary/10">
                      <Link
                        href="/contact"
                        className="flex items-center justify-center gap-2 w-full bg-secondary text-on-secondary px-4 py-3 rounded-lg font-heading font-semibold text-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
                      >
                        Neem Contact Op
                      </Link>
                    </div>
                    <div className="px-4 py-3 bg-primary/5 border-t border-primary/10">
                      <a href="tel:+31455216171" className="flex items-center gap-2 text-sm text-primary font-medium hover:underline">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        +31 (0)45 - 521 6171
                      </a>
                    </div>
                  </nav>
                </details>
              </div>
            </div>
          </div>
        </header>

        <main className="pt-20">{children}</main>

        <footer className="bg-primary text-on-primary" role="contentinfo">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
              <div>
                <div className="mb-4">
                  <div className="relative overflow-hidden bg-gradient-to-br from-on-primary/10 to-on-primary/5 rounded-lg inline-block">
                    <img
                      src="/images/"
                      alt="Ter Tanje Vastgoed & Juridisch Advies"
                      className="h-8 w-auto relative z-10"
                      loading="lazy"
                    />
                  </div>
                </div>
                <p className="font-heading text-lg font-bold text-on-primary mb-2">Ter Tanje Vastgoed &amp; Juridisch Advies</p>
                <p className="text-on-primary/80 text-sm leading-relaxed mb-4">Begeleiding bij aan- verkoop van uw Huis</p>
                <p className="text-on-primary/70 text-sm">Uw betrouwbare makelaar in Hoensbroek en Parkstad Limburg voor vastgoed en juridisch advies.</p>
              </div>

              <div>
                <p className="font-heading text-base font-bold text-on-primary mb-5">Diensten</p>
                <ul className="space-y-3">
                  <li>
                    <Link href="/diensten" className="text-on-primary/80 text-sm hover:text-on-primary transition-colors duration-300 flex items-center gap-2">
                      <svg className="w-3 h-3 text-secondary shrink-0" fill="currentColor" viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M4.5 1.5l5 4.5-5 4.5V1.5z" />
                      </svg>
                      Vastgoed diensten
                    </Link>
                  </li>
                  <li>
                    <Link href="/diensten" className="text-on-primary/80 text-sm hover:text-on-primary transition-colors duration-300 flex items-center gap-2">
                      <svg className="w-3 h-3 text-secondary shrink-0" fill="currentColor" viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M4.5 1.5l5 4.5-5 4.5V1.5z" />
                      </svg>
                      Juridisch advies
                    </Link>
                  </li>
                  <li>
                    <Link href="/diensten" className="text-on-primary/80 text-sm hover:text-on-primary transition-colors duration-300 flex items-center gap-2">
                      <svg className="w-3 h-3 text-secondary shrink-0" fill="currentColor" viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M4.5 1.5l5 4.5-5 4.5V1.5z" />
                      </svg>
                      Woning verkopen
                    </Link>
                  </li>
                  <li>
                    <Link href="/diensten" className="text-on-primary/80 text-sm hover:text-on-primary transition-colors duration-300 flex items-center gap-2">
                      <svg className="w-3 h-3 text-secondary shrink-0" fill="currentColor" viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M4.5 1.5l5 4.5-5 4.5V1.5z" />
                      </svg>
                      Huis kopen
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <p className="font-heading text-base font-bold text-on-primary mb-5">Werkgebied</p>
                <ul className="space-y-3">
                  <li>
                    <Link href="/werkgebied" className="text-on-primary/80 text-sm hover:text-on-primary transition-colors duration-300 flex items-center gap-2">
                      <svg className="w-3 h-3 text-secondary shrink-0" fill="currentColor" viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M4.5 1.5l5 4.5-5 4.5V1.5z" />
                      </svg>
                      Hoensbroek
                    </Link>
                  </li>
                  <li>
                    <Link href="/werkgebied" className="text-on-primary/80 text-sm hover:text-on-primary transition-colors duration-300 flex items-center gap-2">
                      <svg className="w-3 h-3 text-secondary shrink-0" fill="currentColor" viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M4.5 1.5l5 4.5-5 4.5V1.5z" />
                      </svg>
                      Heerlen
                    </Link>
                  </li>
                  <li>
                    <Link href="/werkgebied" className="text-on-primary/80 text-sm hover:text-on-primary transition-colors duration-300 flex items-center gap-2">
                      <svg className="w-3 h-3 text-secondary shrink-0" fill="currentColor" viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M4.5 1.5l5 4.5-5 4.5V1.5z" />
                      </svg>
                      Brunssum
                    </Link>
                  </li>
                  <li>
                    <Link href="/werkgebied" className="text-on-primary/80 text-sm hover:text-on-primary transition-colors duration-300 flex items-center gap-2">
                      <svg className="w-3 h-3 text-secondary shrink-0" fill="currentColor" viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M4.5 1.5l5 4.5-5 4.5V1.5z" />
                      </svg>
                      Parkstad Limburg
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <p className="font-heading text-base font-bold text-on-primary mb-5">Contact</p>
                <address className="not-italic space-y-4">
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-secondary shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="text-on-primary/80 text-sm leading-relaxed">Kouvenderstraat 240<br />6431 HK Hoensbroek</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-secondary shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <a href="tel:+31455216171" className="text-on-primary/80 text-sm hover:text-on-primary transition-colors duration-300">
                      +31 (0)45 - 521 6171
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-secondary shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <a href="mailto:tertanjevastgoed@gmail.com" className="text-on-primary/80 text-sm hover:text-on-primary transition-colors duration-300 break-all">
                      tertanjevastgoed@gmail.com
                    </a>
                  </div>
                </address>
              </div>
            </div>
          </div>

          <div className="border-t border-on-primary/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-on-primary/60 text-sm">
                  © {new Date().getFullYear()} Ter Tanje Vastgoed &amp; Juridisch Advies
                </p>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-4">
                    <a
                      href="/images/linkedin-5.png"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-on-primary/60 hover:text-on-primary transition-colors duration-300"
                      aria-label="Volg ons op LinkedIn"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    </a>
                  </div>
                  <div className="flex items-center gap-4 text-on-primary/60 text-sm">
                    <Link href="/contact" className="hover:text-on-primary transition-colors duration-300">
                      Contact
                    </Link>
                    <Link href="/diensten" className="hover:text-on-primary transition-colors duration-300">
                      Diensten
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}