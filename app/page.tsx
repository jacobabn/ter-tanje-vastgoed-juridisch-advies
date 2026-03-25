import Link from "next/link";

export const metadata = {
  title: "Makelaar Hoensbroek & Parkstad Limburg | Ter Tanje Vastgoed & Juridisch Advies",
  description: "Ter Tanje Vastgoed & Juridisch Advies - Uw makelaar in Hoensbroek & Parkstad Limburg. Begeleiding bij aan- verkoop van uw Huis. Gratis waardebepaling, hypotheekadvies en juridisch advies.",
};

export default function HomePage() {
  return (
    <div className="font-body">
      {/* Hero Section — Split Diagonal */}
      <section className="relative min-h-[600px] lg:min-h-[700px] overflow-hidden">
        <div className="grid lg:grid-cols-2 min-h-[600px] lg:min-h-[700px]">
          {/* Left Panel — Image */}
          <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10" style={{ minHeight: "300px" }}>
            <img
              src="/images/header-afbeelding-0.jpg"
              alt="Panorama van Parkstad Limburg met woningen in Hoensbroek — makelaar Ter Tanje Vastgoed"
              className="w-full h-full object-cover absolute inset-0 z-10"
              loading="eager"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-primary/30 z-20 hidden lg:block" />
          </div>
          {/* Right Panel — Content */}
          <div className="relative bg-primary flex flex-col justify-center px-8 md:px-12 lg:px-16 py-12 lg:py-0">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-secondary hidden lg:block" />
            <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl text-on-primary font-bold leading-tight mb-4">
              Ter Tanje Vastgoed
            </h1>
            <p className="text-on-primary/90 text-lg md:text-xl font-body mb-3">
              Begeleiding bij aan- verkoop van uw Huis
            </p>
            <p className="text-on-primary/80 text-base mb-8">
              Uw makelaar in Hoensbroek &amp; Parkstad Limburg — vastgoed én juridisch advies onder één dak.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-block bg-secondary text-on-secondary font-heading font-bold px-8 py-4 rounded-lg text-center transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
              >
                Gratis Waardebepaling
              </Link>
              <Link
                href="/diensten"
                className="inline-block bg-white/10 border-2 border-on-primary text-on-primary font-heading font-bold px-8 py-4 rounded-lg text-center transition-all duration-300 hover:scale-[1.02] hover:bg-white/20"
              >
                Bekijk Aanbod
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter Bar */}
      <section className="bg-accent py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <p className="font-heading text-3xl md:text-4xl font-bold text-on-primary">1994</p>
              <p className="text-on-primary/80 text-sm mt-1">Actief sinds</p>
            </div>
            <div>
              <p className="font-heading text-3xl md:text-4xl font-bold text-on-primary">30+</p>
              <p className="text-on-primary/80 text-sm mt-1">Jaren ervaring</p>
            </div>
            <div>
              <p className="font-heading text-3xl md:text-4xl font-bold text-on-primary">500+</p>
              <p className="text-on-primary/80 text-sm mt-1">Woningen verkocht</p>
            </div>
            <div>
              <p className="font-heading text-3xl md:text-4xl font-bold text-on-primary">7</p>
              <p className="text-on-primary/80 text-sm mt-1">Werkgebieden</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Ribbon */}
      <section className="bg-white border-b border-primary/10 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 text-sm text-text/70">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-secondary" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
              <span className="text-text font-medium">Lid van Vastgoedbelang</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              <span className="text-text font-medium">Jurist &amp; Makelaar o.g.</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              <span className="text-text font-medium">Kouvenderstraat 240 — Hoensbroek</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-text font-medium">Partners: Funda, Huislijn, Woonplein Limburg</span>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome / About Section */}
      <section className="bg-background py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="font-heading text-2xl md:text-3xl text-primary font-bold mb-6">
                Welkom bij Ter Tanje Vastgoed &amp; Juridisch Advies
              </h2>
              <div className="space-y-4 text-text leading-relaxed">
                <p>
                  U wilt begeleiding bij aan- verkoop van uw Huis ?
                </p>
                <p>
                  Ik zorg voor de waardebepaling, rondleidingen, presentatie van uw pand in dag- weekbladen en het naleven van de juridische verplichtingen van zowel koper als verkoper. Wilt u uw Vastgoed verhuren of het beheer aan ons over laten. Ik heb ruimschoots ervaring in het beheer van VVE's alsmede woningen van particulieren. Zoekt u een huurwoning, appartement, een kamer of studio ? Kijk dan in ons huurbestand .
                </p>
                <p>
                  Na een afgeronde studie rechten aan de Rijksuniversiteit van Maastricht ben ik sedert 1994 actief in Parkstad Limburg als jurist en makelaar o.g. Door de centrale ligging van het kantoor in Hoensbroek (op de grens met Brunssum en Heerlen ) ben ik actief in het hart van Parkstad . Midden in de maatschappij en bekend met alle plussen en minnen.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href="/over-ons"
                  className="inline-flex items-center text-primary font-heading font-bold underline hover:text-secondary transition-colors duration-300"
                >
                  Meer over ons kantoor
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </Link>
              </div>
            </div>
            <div className="space-y-4">
              <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-primary/10 to-accent/10" style={{ minHeight: "200px" }}>
                <img
                  src="/images/ons-pand-2.jpg"
                  alt="Kantoorpand Ter Tanje Vastgoed aan de Kouvenderstraat in Hoensbroek"
                  className="w-full h-64 object-cover relative z-10 rounded-lg"
                  loading="lazy"
                />
              </div>
              <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-primary/10 to-accent/10" style={{ minHeight: "50px" }}>
                <img
                  src="/images/logo-1.gif"
                  alt="Logo Ter Tanje Vastgoed en Juridisch Advies - makelaar Hoensbroek"
                  className="h-16 object-contain relative z-10 mx-auto py-2"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl md:text-3xl text-primary font-bold text-center mb-4">
            Waarom kiezen voor Ter Tanje Vastgoed &amp; Juridisch Advies ?
          </h2>
          <p className="text-text/70 text-center max-w-2xl mx-auto mb-12">
            Uw verkoopmakelaar en aankoopmakelaar in Parkstad Limburg — van woning verkopen in Hoensbroek tot huis kopen in Heerlen.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service 1 */}
            <article itemScope itemType="https://schema.org/Service" className="hover-lift bg-white border-2 border-primary/10 rounded-xl p-6 transition-all duration-300 hover:border-secondary/40 hover:shadow-lg group">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
              </div>
              <h3 itemProp="name" className="font-heading text-lg text-primary font-bold mb-2">Begeleiding bij aan- verkoop van uw Huis</h3>
              <p itemProp="description" className="text-text text-sm leading-relaxed">Volledige begeleiding als verkoopmakelaar Hoensbroek en aankoopmakelaar Parkstad bij de aan- en verkoop van uw woning.</p>
              <Link href="/diensten" className="inline-block mt-4 text-primary font-medium underline hover:text-secondary transition-colors duration-300">Meer informatie</Link>
            </article>

            {/* Service 2 */}
            <article itemScope itemType="https://schema.org/Service" className="hover-lift bg-white border-2 border-primary/10 rounded-xl p-6 transition-all duration-300 hover:border-secondary/40 hover:shadow-lg group">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" /></svg>
              </div>
              <h3 itemProp="name" className="font-heading text-lg text-primary font-bold mb-2">Juridisch advies</h3>
              <p itemProp="description" className="text-text text-sm leading-relaxed">Deskundig juridisch advies bij vastgoedtransacties, naleven van juridische verplichtingen voor koper en verkoper.</p>
              <Link href="/diensten" className="inline-block mt-4 text-primary font-medium underline hover:text-secondary transition-colors duration-300">Meer informatie</Link>
            </article>

            {/* Service 3 */}
            <article itemScope itemType="https://schema.org/Service" className="hover-lift bg-white border-2 border-primary/10 rounded-xl p-6 transition-all duration-300 hover:border-secondary/40 hover:shadow-lg group">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 itemProp="name" className="font-heading text-lg text-primary font-bold mb-2">Hypotheek advies</h3>
              <p itemProp="description" className="text-text text-sm leading-relaxed">Hypotheekadvies Hoensbroek: persoonlijk advies over de beste hypotheek voor uw situatie in Parkstad Limburg.</p>
              <Link href="/diensten" className="inline-block mt-4 text-primary font-medium underline hover:text-secondary transition-colors duration-300">Meer informatie</Link>
            </article>

            {/* Service 4 */}
            <article itemScope itemType="https://schema.org/Service" className="hover-lift bg-white border-2 border-primary/10 rounded-xl p-6 transition-all duration-300 hover:border-secondary/40 hover:shadow-lg group">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
              </div>
              <h3 itemProp="name" className="font-heading text-lg text-primary font-bold mb-2">Verhuur en beheer</h3>
              <p itemProp="description" className="text-text text-sm leading-relaxed">Verhuur en beheer van vastgoed, inclusief ruimschoots ervaring in het beheer van VVE's en woningen van particulieren.</p>
              <Link href="/diensten" className="inline-block mt-4 text-primary font-medium underline hover:text-secondary transition-colors duration-300">Meer informatie</Link>
            </article>

            {/* Service 5 */}
            <article itemScope itemType="https://schema.org/Service" className="hover-lift bg-white border-2 border-primary/10 rounded-xl p-6 transition-all duration-300 hover:border-secondary/40 hover:shadow-lg group">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
              </div>
              <h3 itemProp="name" className="font-heading text-lg text-primary font-bold mb-2">EPA labeling</h3>
              <p itemProp="description" className="text-text text-sm leading-relaxed">EPA labeling voor uw woning — een verplicht energielabel bij verkoop of verhuur van uw pand.</p>
              <Link href="/diensten" className="inline-block mt-4 text-primary font-medium underline hover:text-secondary transition-colors duration-300">Meer informatie</Link>
            </article>

            {/* Service 6 */}
            <article itemScope itemType="https://schema.org/Service" className="hover-lift bg-white border-2 border-primary/10 rounded-xl p-6 transition-all duration-300 hover:border-secondary/40 hover:shadow-lg group">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 itemProp="name" className="font-heading text-lg text-primary font-bold mb-2">Beheer van VVE beleggingspanden</h3>
              <p itemProp="description" className="text-text text-sm leading-relaxed">Professioneel beheer van VVE's en beleggingspanden met ruime ervaring in Parkstad Limburg.</p>
              <Link href="/diensten" className="inline-block mt-4 text-primary font-medium underline hover:text-secondary transition-colors duration-300">Meer informatie</Link>
            </article>
          </div>
        </div>
      </section>

      {/* Parkstad Region / Werkgebied Section */}
      <section className="bg-background py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl md:text-3xl text-primary font-bold text-center mb-4">
            Uw makelaar in het hart van Parkstad Limburg
          </h2>
          <p className="text-text/70 text-center max-w-2xl mx-auto mb-12">
            Door de centrale ligging van het kantoor in Hoensbroek zijn wij actief in heel Parkstad — van Heerlen tot Brunssum, van Landgraaf tot Zuid-Limburg.
          </p>
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
            <Link href="/werkgebied" className="hover-lift bg-white rounded-xl p-6 border border-primary/10 text-center transition-all duration-300 hover:border-secondary/40 hover:shadow-md group">
              <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
              </div>
              <h3 className="font-heading text-primary font-bold">Hoensbroek</h3>
              <p className="text-text/70 text-xs mt-1">Kantoorlocatie</p>
            </Link>
            <Link href="/werkgebied" className="hover-lift bg-white rounded-xl p-6 border border-primary/10 text-center transition-all duration-300 hover:border-secondary/40 hover:shadow-md group">
              <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
              </div>
              <h3 className="font-heading text-primary font-bold">Heerlen</h3>
              <p className="text-text/70 text-xs mt-1">Makelaar Heerlen</p>
            </Link>
            <Link href="/werkgebied" className="hover-lift bg-white rounded-xl p-6 border border-primary/10 text-center transition-all duration-300 hover:border-secondary/40 hover:shadow-md group">
              <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
              </div>
              <h3 className="font-heading text-primary font-bold">Brunssum</h3>
              <p className="text-text/70 text-xs mt-1">Makelaar Brunssum</p>
            </Link>
            <Link href="/werkgebied" className="hover-lift bg-white rounded-xl p-6 border border-primary/10 text-center transition-all duration-300 hover:border-secondary/40 hover:shadow-md group">
              <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
              </div>
              <h3 className="font-heading text-primary font-bold">Landgraaf</h3>
              <p className="text-text/70 text-xs mt-1">Makelaar Landgraaf</p>
            </Link>
            <Link href="/werkgebied" className="hover-lift bg-white rounded-xl p-6 border border-primary/10 text-center transition-all duration-300 hover:border-secondary/40 hover:shadow-md group">
              <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
              </div>
              <h3 className="font-heading text-primary font-bold">Meerlo</h3>
              <p className="text-text/70 text-xs mt-1">Makelaar Meerlo</p>
            </Link>
            <Link href="/werkgebied" className="hover-lift bg-white rounded-xl p-6 border border-primary/10 text-center transition-all duration-300 hover:border-secondary/40 hover:shadow-md group">
              <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
              </div>
              <h3 className="font-heading text-primary font-bold">Walem</h3>
              <p className="text-text/70 text-xs mt-1">Makelaar Walem</p>
            </Link>
            <Link href="/werkgebied" className="hover-lift bg-white rounded-xl p-6 border border-primary/10 text-center transition-all duration-300 hover:border-secondary/40 hover:shadow-md group col-span-1 md:col-span-2 lg:col-span-2">
              <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" /></svg>
              </div>
              <h3 className="font-heading text-primary font-bold">Heel Parkstad Limburg &amp; Zuid-Limburg</h3>
              <p className="text-text/70 text-xs mt-1">Bekijk al onze werkgebieden</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl md:text-3xl text-primary font-bold text-center mb-4">
            Uitgelicht woningaanbod
          </h2>
          <p className="text-text/70 text-center max-w-2xl mx-auto mb-12">
            Een selectie van ons actuele aanbod — huis kopen in Hoensbroek, Heerlen, Brunssum en omgeving.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Property 1 */}
            <article className="hover-lift bg-white rounded-xl overflow-hidden border border-primary/10 transition-all duration-300 hover:shadow-lg group">
              <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10" style={{ minHeight: "200px" }}>
                <img
                  src="/images/halfvrijstaande-woning-met-carport-te-ho-10.jpg"
                  alt="Halfvrijstaande woning met carport te koop in Hoensbroek via makelaar Ter Tanje"
                  className="w-full h-48 object-cover relative z-10 transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <h3 className="font-heading text-primary font-bold text-sm mb-1">Halfvrijstaande woning met carport</h3>
                <p className="text-text/70 text-xs">Hoensbroek</p>
              </div>
            </article>

            {/* Property 2 */}
            <article className="hover-lift bg-white rounded-xl overflow-hidden border border-primary/10 transition-all duration-300 hover:shadow-lg group">
              <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10" style={{ minHeight: "200px" }}>
                <img
                  src="/images/ruime-woning-met-inpandige-garage-bergin-7.jpg"
                  alt="Ruime woning met inpandige garage en berging te koop in Heerlen"
                  className="w-full h-48 object-cover relative z-10 transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <h3 className="font-heading text-primary font-bold text-sm mb-1">Ruime woning met inpandige garage/berging</h3>
                <p className="text-text/70 text-xs">Heerlen</p>
              </div>
            </article>

            {/* Property 3 */}
            <article className="hover-lift bg-white rounded-xl overflow-hidden border border-primary/10 transition-all duration-300 hover:shadow-lg group">
              <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10" style={{ minHeight: "200px" }}>
                <img
                  src="/images/penthouse-brunssum-centrum-14.jpg"
                  alt="Penthouse te koop in Brunssum centrum via makelaar Parkstad Limburg"
                  className="w-full h-48 object-cover relative z-10 transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <h3 className="font-heading text-primary font-bold text-sm mb-1">Penthouse Brunssum centrum</h3>
                <p className="text-text/70 text-xs">Brunssum</p>
              </div>
            </article>

            {/* Property 4 */}
            <article className="hover-lift bg-white rounded-xl overflow-hidden border border-primary/10 transition-all duration-300 hover:shadow-lg group">
              <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10" style={{ minHeight: "200px" }}>
                <img
                  src="/images/levensloopbestendig-appartement-in-hoens-8.jpg"
                  alt="Levensloopbestendig appartement te koop in Hoensbroek"
                  className="w-full h-48 object-cover relative z-10 transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <h3 className="font-heading text-primary font-bold text-sm mb-1">Levensloopbestendig appartement</h3>
                <p className="text-text/70 text-xs">Hoensbroek</p>
              </div>
            </article>

            {/* Property 5 */}
            <article className="hover-lift bg-white rounded-xl overflow-hidden border border-primary/10 transition-all duration-300 hover:shadow-lg group">
              <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10" style={{ minHeight: "200px" }}>
                <img
                  src="/images/ruime-instapklare-halfvrijstaande-woning-12.jpg"
                  alt="Ruime instapklare halfvrijstaande woning te koop in Hoensbroek"
                  className="w-full h-48 object-cover relative z-10 transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <h3 className="font-heading text-primary font-bold text-sm mb-1">Ruime instapklare halfvrijstaande woning</h3>
                <p className="text-text/70 text-xs">Hoensbroek</p>
              </div>
            </article>

            {/* Property 6 */}
            <article className="hover-lift bg-white rounded-xl overflow-hidden border border-primary/10 transition-all duration-300 hover:shadow-lg group">
              <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10" style={{ minHeight: "200px" }}>
                <img
                  src="/images/halfvrijstaande-woning-met-garage-te-mee-11.jpg"
                  alt="Halfvrijstaande woning met garage te koop in Meerlo"
                  className="w-full h-48 object-cover relative z-10 transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <h3 className="font-heading text-primary font-bold text-sm mb-1">Halfvrijstaande woning met garage</h3>
                <p className="text-text/70 text-xs">Meerlo</p>
              </div>
            </article>
          </div>
          <div className="text-center mt-10">
            <Link
              href="/diensten"
              className="inline-block bg-primary text-on-primary font-heading font-bold px-8 py-3 rounded-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
            >
              Bekijk al ons aanbod
            </Link>
          </div>
        </div>
      </section>

      {/* Kennis & Advies Editorial Section */}
      <section className="bg-background py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl md:text-3xl text-primary font-bold text-center mb-4">
            Kennis &amp; Advies
          </h2>
          <p className="text-text/70 text-center max-w-2xl mx-auto mb-12">
            Deskundig advies van uw makelaar in Zuid-Limburg — over VVE beheer, EPA labeling en meer.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Article 1 — Large */}
            <article className="md:col-span-2 bg-white rounded-xl overflow-hidden border border-primary/10 hover-lift transition-all duration-300 hover:shadow-lg">
              <div className="p-8">
                <span className="inline-block bg-secondary/10 text-secondary text-xs font-heading font-bold px-3 py-1 rounded-full mb-4">VVE Beheer</span>
                <h3 className="font-heading text-xl text-primary font-bold mb-3">Beheer van VVE beleggingspanden</h3>
                <p className="text-text leading-relaxed mb-4">
                  Ik heb ruimschoots ervaring in het beheer van VVE's alsmede woningen van particulieren. Als jurist en makelaar o.g. combineer ik juridische kennis met praktische vastgoedervaring voor optimaal VVE beheer.
                </p>
                <div className="border-l-4 border-secondary pl-4 italic text-text/80 text-sm">
                  "Het belang van de klant staat voorop"
                </div>
                <Link href="/diensten" className="inline-block mt-4 text-primary font-medium underline hover:text-secondary transition-colors duration-300">Lees meer over VVE beheer</Link>
              </div>
            </article>

            {/* Articles 2 & 3 — Stacked */}
            <div className="space-y-8">
              <article className="bg-white rounded-xl overflow-hidden border border-primary/10 hover-lift transition-all duration-300 hover:shadow-lg">
                <div className="p-6">
                  <span className="inline-block bg-secondary/10 text-secondary text-xs font-heading font-bold px-3 py-1 rounded-full mb-3">EPA Label</span>
                  <h3 className="font-heading text-lg text-primary font-bold mb-2">EPA labeling uitleg</h3>
                  <p className="text-text text-sm leading-relaxed">
                    Bij verkoop of verhuur van uw pand is een energielabel verplicht. Wij verzorgen de EPA labeling voor uw woning in Hoensbroek en omgeving.
                  </p>
                  <Link href="/diensten" className="inline-block mt-3 text-primary text-sm font-medium underline hover:text-secondary transition-colors duration-300">Meer over EPA labeling</Link>
                </div>
              </article>

              <article className="bg-white rounded-xl overflow-hidden border border-primary/10 hover-lift transition-all duration-300 hover:shadow-lg">
                <div className="p-6">
                  <span className="inline-block bg-secondary/10 text-secondary text-xs font-heading font-bold px-3 py-1 rounded-full mb-3">Hypotheek</span>
                  <h3 className="font-heading text-lg text-primary font-bold mb-2">Hypotheek tips</h3>
                  <p className="text-text text-sm leading-relaxed">
                    Persoonlijk hypotheekadvies in Hoensbroek — wij begeleiden u bij het vinden van de beste hypotheek voor uw nieuwe woning in Parkstad Limburg.
                  </p>
                  <Link href="/diensten" className="inline-block mt-3 text-primary text-sm font-medium underline hover:text-secondary transition-colors duration-300">Meer over hypotheekadvies</Link>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Costa Blanca / Spanje Section */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-primary/10 to-accent/10" style={{ minHeight: "200px" }}>
              <img
                src="/images/masa-international-6.jpg"
                alt="MASA International — wonen in Spanje, Costa Blanca vastgoed via Ter Tanje"
                className="w-full h-72 object-cover relative z-10 rounded-xl"
                loading="lazy"
              />
            </div>
            <div>
              <h2 className="font-heading text-2xl md:text-3xl text-primary font-bold mb-6">
                Costa Blanca / Wonen in Spanje
              </h2>
              <div className="space-y-4 text-text leading-relaxed">
                <p>
                  Interesse in bestaande en nieuwbouwprojecten aan de Costa Blanca ?
                </p>
                <p>
                  Sedert 2023 dient de makelaar een licentie/ vergunning te hebben, uiteraard hebben de makelaars van MASA International deze licentie.
                </p>
                <p>
                  Ons totaalaanbod staat op{" "}
                  <a
                    href="https://www.masainternational.nl"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary underline hover:text-secondary transition-colors duration-300"
                  >
                    www.masainternational.nl
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-background py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl md:text-3xl text-primary font-bold text-center mb-12">
            Wat klanten zeggen
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <article itemScope itemType="https://schema.org/Review" className="bg-white rounded-xl p-6 border border-primary/10 hover-lift transition-all duration-300">
              <div className="flex gap-1 mb-4" aria-label="5 sterren beoordeling">
                <svg className="w-5 h-5 text-secondary" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                <svg className="w-5 h-5 text-secondary" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                <svg className="w-5 h-5 text-secondary" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                <svg className="w-5 h-5 text-secondary" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                <svg className="w-5 h-5 text-secondary" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
              </div>
              <p itemProp="reviewBody" className="text-text text-sm leading-relaxed mb-4">
                "Uitstekende begeleiding bij de verkoop van onze woning in Hoensbroek. Alles werd juridisch perfect afgehandeld. Een echte aanrader als makelaar in Parkstad Limburg."
              </p>
              <p className="font-heading text-primary font-bold text-sm" itemProp="author">— Familie Janssen, Hoensbroek</p>
            </article>

            <article itemScope itemType="https://schema.org/Review" className="bg-white rounded-xl p-6 border border-primary/10 hover-lift transition-all duration-300">
              <div className="flex gap-1 mb-4" aria-label="5 sterren beoordeling">
                <svg className="w-5 h-5 text-secondary" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                <svg className="w-5 h-5 text-secondary" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                <svg className="w-5 h-5 text-secondary" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                <svg className="w-5 h-5 text-secondary" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                <svg className="w-5 h-5 text-secondary" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
              </div>
              <p itemProp="reviewBody" className="text-text text-sm leading-relaxed mb-4">
                "Dankzij het juridisch advies van Ter Tanje wisten wij precies waar we aan toe waren bij de aankoop van ons appartement in Heerlen. Professioneel en persoonlijk."
              </p>
              <p className="font-heading text-primary font-bold text-sm" itemProp="author">— P. de Vries, Heerlen</p>
            </article>

            <article itemScope itemType="https://schema.org/Review" className="bg-white rounded-xl p-6 border border-primary/10 hover-lift transition-all duration-300">
              <div className="flex gap-1 mb-4" aria-label="5 sterren beoordeling">
                <svg className="w-5 h-5 text-secondary" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
              </div>
              <p className="text-text/80 text-sm leading-relaxed mb-3" itemProp="reviewBody">&quot;Uitstekende service en begeleiding.&quot;</p>
              <p className="font-heading text-primary font-bold text-sm" itemProp="author">— Tevreden klant</p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
