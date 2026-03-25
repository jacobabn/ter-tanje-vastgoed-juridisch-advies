import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Diensten | Makelaar Hoensbroek & Parkstad Limburg | Ter Tanje Vastgoed",
  description: "Compleet dienstenpakket van Ter Tanje Vastgoed: aan- & verkoop begeleiding, verhuur & beheer, hypotheek advies, juridisch advies, EPA labeling en VVE beheer in Hoensbroek en Parkstad Limburg.",
};

export default function DienstenPage() {
  return (
    <div className="bg-background min-h-screen">
      <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <ol itemScope itemType="https://schema.org/BreadcrumbList" className="flex items-center space-x-2 text-sm text-text/70 font-body">
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <Link href="/" itemProp="item" className="hover:text-primary underline transition-colors duration-300"><span itemProp="name">Home</span></Link>
            <meta itemProp="position" content="1" />
          </li>
          <li><span>/</span></li>
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <span itemProp="name" className="text-primary font-medium">Diensten</span>
            <meta itemProp="position" content="2" />
          </li>
        </ol>
      </nav>

      <section className="relative overflow-hidden">
        <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10" style={{ minHeight: "340px" }}>
          <img
            src="/images/header-afbeelding-0.jpg"
            alt="Overzicht diensten makelaar Hoensbroek en Parkstad Limburg"
            className="w-full h-[340px] md:h-[420px] object-cover relative z-10"
            loading="eager"
          />
          <div className="absolute inset-0 bg-black/60 z-20" />
          <div className="absolute inset-0 z-30 flex items-center justify-center">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                Diensten
              </h1>
              <p className="font-body text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
                Wij kunnen u een compleet dienstenpakket aanbieden waarnaast de gebruikelijke Onroerend Goedbemiddeling, ook Hypotheek en Juridisch advies een onderdeel van is.
              </p>
              <div className="w-24 h-1 bg-secondary mx-auto mt-6" />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <article
          itemScope
          itemType="https://schema.org/Service"
          className="flex flex-col md:flex-row items-stretch bg-white rounded-xl shadow-md overflow-hidden mb-12 group hover-lift transition-all duration-300"
        >
          <div className="md:w-1/2 relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10" style={{ minHeight: "280px" }}>
            <img
              src="/images/halfvrijstaande-woning-met-carport-te-ho-10.jpg"
              alt="Woning verkopen Hoensbroek - begeleiding bij aan- en verkoop"
              className="w-full h-72 md:h-full object-cover relative z-10 transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          </div>
          <div className="md:w-1/2 p-6 md:p-8 lg:p-10 flex flex-col justify-center">
            <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
            <h2 itemProp="name" className="font-heading text-2xl md:text-3xl font-bold text-primary mb-4">
              Begeleiding bij aan- verkoop van uw Huis
            </h2>
            <p itemProp="description" className="font-body text-text leading-relaxed mb-6">
              Ik zorg voor de waardebepaling, rondleidingen, presentatie van uw pand in dag- weekbladen en het naleven van de juridische verplichtingen van zowel koper als verkoper.
            </p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                <span className="font-body text-text">Waardebepaling</span>
              </li>
              <li className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                <span className="font-body text-text">Rondleidingen</span>
              </li>
              <li className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                <span className="font-body text-text">Presentatie in dag- weekbladen</span>
              </li>
              <li className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                <span className="font-body text-text">Naleven van juridische verplichtingen koper en verkoper</span>
              </li>
              <li className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                <span className="font-body text-text">Advisering om uw huis verkoop klaar te maken</span>
              </li>
            </ul>
            <div>
              <Link href="/contact" className="inline-flex items-center bg-primary text-on-primary font-heading font-semibold px-6 py-3 rounded-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-lg">
                Meer informatie
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </Link>
            </div>
          </div>
        </article>

        <article
          itemScope
          itemType="https://schema.org/Service"
          className="flex flex-col md:flex-row-reverse items-stretch bg-white rounded-xl shadow-md overflow-hidden mb-12 group hover-lift transition-all duration-300"
        >
          <div className="md:w-1/2 relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10" style={{ minHeight: "280px" }}>
            <img
              src="/images/ruime-instapklare-halfvrijstaande-woning-12.jpg"
              alt="Verkoopmakelaar Hoensbroek - basispakket woningverkoop"
              className="w-full h-72 md:h-full object-cover relative z-10 transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          </div>
          <div className="md:w-1/2 p-6 md:p-8 lg:p-10 flex flex-col justify-center">
            <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
            </div>
            <h2 itemProp="name" className="font-heading text-2xl md:text-3xl font-bold text-primary mb-4">
              Basispakket
            </h2>
            <p itemProp="description" className="font-body text-text leading-relaxed mb-6">
              Basispakket inclusief waardebepaling, reclamebord, panden presentatie, vermelding op eigen website en o.a. diverse OG sites. Incl. vast tarief reclamekosten. Maar ook advisering om uw huis verkoop klaar te maken!
            </p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                <span className="font-body text-text">Waardebepaling</span>
              </li>
              <li className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                <span className="font-body text-text">Reclamebord</span>
              </li>
              <li className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                <span className="font-body text-text">Panden presentatie</span>
              </li>
              <li className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                <span className="font-body text-text">Vermelding op eigen website en o.a. diverse OG sites</span>
              </li>
              <li className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                <span className="font-body text-text">Vast tarief reclamekosten</span>
              </li>
              <li className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                <span className="font-body text-text">Advisering om uw huis verkoop klaar te maken</span>
              </li>
            </ul>
            <div>
              <Link href="/contact" className="inline-flex items-center bg-primary text-on-primary font-heading font-semibold px-6 py-3 rounded-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-lg">
                Meer informatie
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </Link>
            </div>
          </div>
        </article>

        <article
          itemScope
          itemType="https://schema.org/Service"
          className="flex flex-col md:flex-row items-stretch bg-white rounded-xl shadow-md overflow-hidden mb-12 group hover-lift transition-all duration-300"
        >
          <div className="md:w-1/2 relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10" style={{ minHeight: "280px" }}>
            <img
              src="/images/levensloopbestendig-appartement-in-hoens-8.jpg"
              alt="Verhuur en beheer vastgoed in Parkstad Limburg"
              className="w-full h-72 md:h-full object-cover relative z-10 transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          </div>
          <div className="md:w-1/2 p-6 md:p-8 lg:p-10 flex flex-col justify-center">
            <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h2 itemProp="name" className="font-heading text-2xl md:text-3xl font-bold text-primary mb-4">
              Verhuur en beheer
            </h2>
            <p itemProp="description" className="font-body text-text leading-relaxed mb-6">
              Wilt u uw Vastgoed verhuren of het beheer aan ons over laten. Ik heb ruimschoots ervaring in het beheer van VVE&apos;s alsmede woningen van particulieren.
            </p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                <span className="font-body text-text">Verhuur vastgoed</span>
              </li>
              <li className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                <span className="font-body text-text">Beheer van VVE&apos;s</span>
              </li>
              <li className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                <span className="font-body text-text">Beheer woningen van particulieren</span>
              </li>
            </ul>
            <div>
              <Link href="/contact" className="inline-flex items-center bg-primary text-on-primary font-heading font-semibold px-6 py-3 rounded-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-lg">
                Meer informatie
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </Link>
            </div>
          </div>
        </article>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <article
            itemScope
            itemType="https://schema.org/Service"
            className="bg-white rounded-xl shadow-md overflow-hidden hover-lift transition-all duration-300 h-full flex flex-col"
          >
            <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10" style={{ minHeight: "200px" }}>
              <img
                src="/images/ruime-woning-met-inpandige-garage-bergin-7.jpg"
                alt="Hypotheekadvies Hoensbroek - makelaar Parkstad Limburg"
                className="w-full h-56 object-cover relative z-10"
                loading="lazy"
              />
            </div>
            <div className="p-6 md:p-8 flex flex-col flex-grow">
              <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 itemProp="name" className="font-heading text-2xl font-bold text-primary mb-4">
                Hypotheek advies
              </h2>
              <p className="font-body text-text leading-relaxed mb-6 flex-grow">
                Als aankoopmakelaar in Parkstad Limburg bieden wij u deskundig hypotheekadvies. Wij helpen u bij het vinden van de beste hypotheek die past bij uw situatie, zodat u met een gerust hart uw woning in Hoensbroek, Heerlen of Brunssum kunt kopen.
              </p>
              <div>
                <Link href="/contact" className="inline-flex items-center bg-secondary text-on-secondary font-heading font-semibold px-6 py-3 rounded-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-lg">
                  Neem contact op
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </Link>
              </div>
            </div>
          </article>

          <article
            itemScope
            itemType="https://schema.org/Service"
            className="bg-white rounded-xl shadow-md overflow-hidden hover-lift transition-all duration-300 h-full flex flex-col"
          >
            <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10" style={{ minHeight: "200px" }}>
              <img
                src="/images/halfvrijstaande-woning-met-bedrijfsruimt-13.jpg"
                alt="Juridisch advies vastgoed Hoensbroek"
                className="w-full h-56 object-cover relative z-10"
                loading="lazy"
              />
            </div>
            <div className="p-6 md:p-8 flex flex-col flex-grow">
              <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                </svg>
              </div>
              <h2 itemProp="name" className="font-heading text-2xl font-bold text-primary mb-4">
                Juridisch advies
              </h2>
              <p itemProp="description" className="font-body text-text leading-relaxed mb-6 flex-grow">
                Gezien de toenemende wettelijke eisen aan de koopovereenkomst van een onroerende zaak en de bescherming van de consument is het zaak om een goede kennis van juridische zaken te hebben.
              </p>
              <div>
                <Link href="/contact" className="inline-flex items-center bg-secondary text-on-secondary font-heading font-semibold px-6 py-3 rounded-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-lg">
                  Neem contact op
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </Link>
              </div>
            </div>
          </article>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <article
            itemScope
            itemType="https://schema.org/Service"
            className="bg-white rounded-xl shadow-md overflow-hidden hover-lift transition-all duration-300 h-full flex flex-col"
          >
            <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10" style={{ minHeight: "200px" }}>
              <img
                src="/images/penthouse-brunssum-centrum-14.jpg"
                alt="EPA labeling woningen Parkstad Limburg"
                className="w-full h-56 object-cover relative z-10"
                loading="lazy"
              />
            </div>
            <div className="p-6 md:p-8 flex flex-col flex-grow">
              <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <h2 itemProp="name" className="font-heading text-2xl font-bold text-primary mb-4">
                EPA labeling
              </h2>
              <p className="font-body text-text leading-relaxed mb-6 flex-grow">
                Een EPA label is verplicht bij de verkoop van uw woning. Als makelaar in Hoensbroek en omgeving zorgen wij ervoor dat uw energielabel tijdig en correct wordt aangevraagd, zodat u zonder vertraging kunt verkopen.
              </p>
              <div>
                <Link href="/contact" className="inline-flex items-center bg-secondary text-on-secondary font-heading font-semibold px-6 py-3 rounded-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-lg">
                  Neem contact op
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </Link>
              </div>
            </div>
          </article>

          <article
            itemScope
            itemType="https://schema.org/Service"
            className="bg-white rounded-xl shadow-md overflow-hidden hover-lift transition-all duration-300 h-full flex flex-col"
          >
            <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10" style={{ minHeight: "200px" }}>
              <img
                src="/images/studentenkamer-appartement-in-landgraaf-9.jpg"
                alt="Beheer van VVE beleggingspanden Hoensbroek en Heerlen"
                className="w-full h-56 object-cover relative z-10"
                loading="lazy"
              />
            </div>
            <div className="p-6 md:p-8 flex flex-col flex-grow">
              <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h2 itemProp="name" className="font-heading text-2xl font-bold text-primary mb-4">
                Beheer van VVE beleggingspanden
              </h2>
              <p className="font-body text-text leading-relaxed mb-6 flex-grow">
                Met ruime ervaring in het beheer van VVE&apos;s en beleggingspanden in Zuid-Limburg bieden wij professioneel beheer voor uw vastgoedinvesteringen in Hoensbroek, Heerlen, Brunssum en de rest van Parkstad Limburg.
              </p>
              <div>
                <Link href="/contact" className="inline-flex items-center bg-secondary text-on-secondary font-heading font-semibold px-6 py-3 rounded-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-lg">
                  Neem contact op
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}