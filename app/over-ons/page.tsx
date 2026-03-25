import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Over Ons | Makelaar Hoensbroek & Parkstad Limburg | Ter Tanje Vastgoed",
  description: "Leer meer over Ter Tanje Vastgoed & Juridisch Advies. Sinds 1994 uw makelaar in Hoensbroek, Heerlen en Parkstad Limburg. Juridisch geschoold aan de Rijksuniversiteit Maastricht.",
};

export default function OverOnsPage() {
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
            <span itemProp="name" className="text-primary font-medium">Over Ons</span>
            <meta itemProp="position" content="2" />
          </li>
        </ol>
      </nav>

      <section className="relative overflow-hidden">
        <div className="relative bg-gradient-to-br from-primary/10 to-accent/10" style={{ minHeight: "350px" }}>
          <img
            src="/images/header-afbeelding-0.jpg"
            alt="Kantoor Ter Tanje Vastgoed en Juridisch Advies aan de Kouvenderstraat in Hoensbroek"
            className="w-full h-[350px] md:h-[420px] object-cover relative z-10"
            loading="eager"
          />
          <div className="absolute inset-0 bg-black/60 z-20 flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div>
                <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl text-white font-bold mb-4">
                  Welkom bij Ter Tanje Vastgoed & Juridisch Advies
                </h1>
                <p className="font-body text-white/90 text-lg md:text-xl max-w-2xl">
                  Begeleiding bij aan- verkoop van uw Huis
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <article className="lg:col-span-7">
            <div>
              <div className="font-body text-text leading-relaxed space-y-6">
                <p className="text-lg">
                  U wilt begeleiding bij aan- verkoop van uw Huis ?
                </p>
                <p>
                  Ik zorg voor de waardebepaling, rondleidingen, presentatie van uw pand in dag- weekbladen en het naleven van de juridische verplichtingen van zowel koper als verkoper. Wilt u uw Vastgoed verhuren of het beheer aan ons over laten. Ik heb ruimschoots ervaring in het beheer van VVE's alsmede woningen van particulieren. Zoekt u een huurwoning, appartement, een kamer of studio ? Kijk dan in ons huurbestand .
                </p>
                <p>
                  Na een afgeronde studie rechten aan de Rijksuniversiteit van Maastricht ben ik sedert 1994 actief in Parkstad Limburg als jurist en makelaar o.g. Door de centrale ligging van het kantoor in Hoensbroek (op de grens met Brunssum en Heerlen ) ben ik actief in het hart van Parkstad . Midden in de maatschappij en bekend met alle plussen en minnen die een stad, dorp en wijk te bieden heeft. Want locatie bepaald in grote mate de waarde van uw eigendom.
                </p>
              </div>
            </div>
          </article>

          <aside className="lg:col-span-5">
            <div>
              <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-primary/10 to-accent/10" style={{ minHeight: "200px" }}>
                <img
                  src="/images/ons-pand-2.jpg"
                  alt="Kantoorpand Ter Tanje Vastgoed aan de Kouvenderstraat 240 in Hoensbroek"
                  className="w-full h-72 md:h-80 object-cover relative z-10 rounded-xl"
                  loading="lazy"
                />
              </div>
              <div className="mt-4 bg-white rounded-lg p-5 shadow-sm border border-primary/10">
                <h2 className="font-heading text-primary text-lg font-bold mb-2">Ons Kantoor</h2>
                <p className="font-body text-text text-sm">
                  Kouvenderstraat 240 - 6431 HK Hoensbroek
                </p>
                <p className="font-body text-text text-sm mt-1">
                  <a href="tel:+31455216171" className="text-primary underline hover:text-secondary transition-colors duration-300">+31 (0)45 - 521 6171</a>
                </p>
                <p className="font-body text-text text-sm mt-1">
                  <a href="mailto:tertanjevastgoed@gmail.com" className="text-primary underline hover:text-secondary transition-colors duration-300">tertanjevastgoed@gmail.com</a>
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div>
            <div className="text-center mb-10">
              <h2 className="font-heading text-primary text-2xl md:text-3xl font-bold mb-4">
                Onze Geschiedenis
              </h2>
              <p className="font-body text-text max-w-2xl mx-auto">
                Al sinds 1994 actief als makelaar in Hoensbroek en juridisch adviseur in Parkstad Limburg.
              </p>
            </div>
          </div>

          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-primary/20"></div>

            <div>
              <div className="relative flex flex-col md:flex-row items-start mb-10 md:mb-12">
                <div className="hidden md:block md:w-1/2 md:pr-10 md:text-right">
                  <div className="bg-background rounded-lg p-5 shadow-sm border border-primary/10 inline-block hover-lift transition-all duration-300">
                    <h3 className="font-heading text-primary font-bold text-lg">Studie Rechten</h3>
                    <p className="font-body text-text text-sm mt-1">Afgeronde studie rechten aan de Rijksuniversiteit van Maastricht</p>
                  </div>
                </div>
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 bg-secondary rounded-full border-2 border-white shadow-md z-10 mt-2"></div>
                <div className="ml-10 md:ml-0 md:w-1/2 md:pl-10">
                  <span className="font-heading text-secondary font-bold text-sm">Rijksuniversiteit Maastricht</span>
                  <div className="md:hidden bg-background rounded-lg p-4 shadow-sm border border-primary/10 mt-2">
                    <h3 className="font-heading text-primary font-bold text-lg">Studie Rechten</h3>
                    <p className="font-body text-text text-sm mt-1">Afgeronde studie rechten aan de Rijksuniversiteit van Maastricht</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="relative flex flex-col md:flex-row items-start mb-10 md:mb-12">
                <div className="hidden md:block md:w-1/2 md:pr-10 md:text-right">
                  <span className="font-heading text-secondary font-bold text-sm">1994</span>
                </div>
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 bg-secondary rounded-full border-2 border-white shadow-md z-10 mt-2"></div>
                <div className="ml-10 md:ml-0 md:w-1/2 md:pl-10">
                  <span className="font-heading text-secondary font-bold text-sm md:hidden">1994</span>
                  <div className="bg-background rounded-lg p-5 shadow-sm border border-primary/10 hover-lift transition-all duration-300 mt-2 md:mt-0">
                    <h3 className="font-heading text-primary font-bold text-lg">Start als Jurist & Makelaar</h3>
                    <p className="font-body text-text text-sm mt-1">Sedert 1994 actief in Parkstad Limburg als jurist en makelaar o.g. vanuit het kantoor in Hoensbroek</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="relative flex flex-col md:flex-row items-start mb-10 md:mb-12">
                <div className="hidden md:block md:w-1/2 md:pr-10 md:text-right">
                  <div className="bg-background rounded-lg p-5 shadow-sm border border-primary/10 inline-block hover-lift transition-all duration-300">
                    <h3 className="font-heading text-primary font-bold text-lg">Centrale Ligging Hoensbroek</h3>
                    <p className="font-body text-text text-sm mt-1">Op de grens met Brunssum en Heerlen, actief in het hart van Parkstad</p>
                  </div>
                </div>
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 bg-secondary rounded-full border-2 border-white shadow-md z-10 mt-2"></div>
                <div className="ml-10 md:ml-0 md:w-1/2 md:pl-10">
                  <span className="font-heading text-secondary font-bold text-sm">Hoensbroek</span>
                  <div className="md:hidden bg-background rounded-lg p-4 shadow-sm border border-primary/10 mt-2">
                    <h3 className="font-heading text-primary font-bold text-lg">Centrale Ligging Hoensbroek</h3>
                    <p className="font-body text-text text-sm mt-1">Op de grens met Brunssum en Heerlen, actief in het hart van Parkstad</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="relative flex flex-col md:flex-row items-start">
                <div className="hidden md:block md:w-1/2 md:pr-10 md:text-right">
                  <span className="font-heading text-secondary font-bold text-sm">Vandaag</span>
                </div>
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 bg-secondary rounded-full border-2 border-white shadow-md z-10 mt-2"></div>
                <div className="ml-10 md:ml-0 md:w-1/2 md:pl-10">
                  <span className="font-heading text-secondary font-bold text-sm md:hidden">Vandaag</span>
                  <div className="bg-background rounded-lg p-5 shadow-sm border border-primary/10 hover-lift transition-all duration-300 mt-2 md:mt-0">
                    <h3 className="font-heading text-primary font-bold text-lg">Vastgoed & Juridisch Advies</h3>
                    <p className="font-body text-text text-sm mt-1">Uw verkoopmakelaar en aankoopmakelaar in Parkstad met gecombineerde juridische en vastgoed expertise</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div>
          <div className="text-center mb-10">
            <h2 className="font-heading text-primary text-2xl md:text-3xl font-bold mb-4">
              Waarom kiezen voor Ter Tanje Vastgoed & Juridisch Advies ?
            </h2>
            <p className="font-body text-text max-w-3xl mx-auto">
              Gezien de toenemende wettelijke eisen aan de koopovereenkomst van een onroerende zaak en de bescherming van de consument is het zaak om een goede kennis van juridische zaken te hebben.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          <div>
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-primary/10 hover-lift transition-all duration-300 h-full" itemScope itemType="https://schema.org/Service">
              <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-5">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-heading text-primary text-lg font-bold mb-3" itemProp="name">Scherpe Tarieven</h3>
              <p className="font-body text-text text-sm leading-relaxed" itemProp="description">
                Bemiddelingskosten onder NVM tarief en Geen Opstartkosten zoals gebruikelijk is. Basispakket inclusief waardebepaling, reclamebord, panden presentatie, vermelding op eigen website en o.a. diverse OG sites. Incl. vast tarief reclamekosten.
              </p>
            </div>
          </div>

          <div>
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-primary/10 hover-lift transition-all duration-300 h-full" itemScope itemType="https://schema.org/Service">
              <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-5">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                </svg>
              </div>
              <h3 className="font-heading text-primary text-lg font-bold mb-3" itemProp="name">Juridische Expertise</h3>
              <p className="font-body text-text text-sm leading-relaxed" itemProp="description">
                Gezien de toenemende wettelijke eisen aan de koopovereenkomst van een onroerende zaak en de bescherming van de consument is het zaak om een goede kennis van juridische zaken te hebben. Onze juridische achtergrond beschermt uw belangen.
              </p>
            </div>
          </div>

          <div>
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-primary/10 hover-lift transition-all duration-300 h-full" itemScope itemType="https://schema.org/Service">
              <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-5">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-heading text-primary text-lg font-bold mb-3" itemProp="name">Uitgebreide Presentatie</h3>
              <p className="font-body text-text text-sm leading-relaxed" itemProp="description">
                Uitgebreide presentatie via o.a. Woonplein Limburg, Huislijn, Funda en Facebook. Voldoende inzicht prijsontwikkeling in de Parkstad Regio. Maar ook advisering om uw huis verkoop klaar te maken!
              </p>
            </div>
          </div>
        </div>

        <div>
          <div className="mt-10 bg-white rounded-xl p-6 md:p-8 shadow-sm border border-primary/10">
            <h3 className="font-heading text-primary text-xl font-bold mb-4">Waarom kiezen voor een makelaar die ook juridisch adviseur is?</h3>
            <div className="overflow-x-auto">
              <table className="w-full font-body text-sm text-text">
                <thead>
                  <tr className="border-b-2 border-primary/20">
                    <th className="text-left py-3 pr-4 font-heading text-primary font-bold">Aspect</th>
                    <th className="text-left py-3 px-4 font-heading text-primary font-bold">Reguliere Makelaar</th>
                    <th className="text-left py-3 pl-4 font-heading text-secondary font-bold">Ter Tanje Vastgoed & Juridisch Advies</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-primary/10">
                    <td className="py-3 pr-4 font-medium">Koopovereenkomst</td>
                    <td className="py-3 px-4 text-text/70">Standaard contract</td>
                    <td className="py-3 pl-4">Juridisch getoetste overeenkomst met oog voor uw bescherming</td>
                  </tr>
                  <tr className="border-b border-primary/10">
                    <td className="py-3 pr-4 font-medium">Juridische vragen</td>
                    <td className="py-3 px-4 text-text/70">Doorverwijzing naar advocaat (extra kosten)</td>
                    <td className="py-3 pl-4">Direct juridisch advies inbegrepen</td>
                  </tr>
                  <tr className="border-b border-primary/10">
                    <td className="py-3 pr-4 font-medium">VVE Beheer</td>
                    <td className="py-3 px-4 text-text/70">Beperkte kennis</td>
                    <td className="py-3 pl-4">Ruimschoots ervaring in het beheer van VVE's</td>
                  </tr>
                  <tr className="border-b border-primary/10">
                    <td className="py-3 pr-4 font-medium">Kosten</td>
                    <td className="py-3 px-4 text-text/70">NVM tarief + opstartkosten</td>
                    <td className="py-3 pl-4">Onder NVM tarief, geen opstartkosten</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium">Lokale kennis</td>
                    <td className="py-3 px-4 text-text/70">Variabel</td>
                    <td className="py-3 pl-4">Sinds 1994 actief in het hart van Parkstad Limburg</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div>
            <div className="text-center mb-10">
              <h2 className="font-heading text-primary text-2xl md:text-3xl font-bold mb-4">
                Uitgebreide Begeleiding bij Verkoop en Aankoop
              </h2>
              <p className="font-body text-text max-w-3xl mx-auto">
                Uitgebreide begeleiding bij verkoop en gratis aankoopadvies. Voldoende inzicht prijsontwikkeling in de Parkstad Regio.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <div className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-primary/10 to-accent/10" style={{ minHeight: "200px" }}>
                <img
                  src="/images/halfvrijstaande-woning-met-carport-te-ho-10.jpg"
                  alt="Halfvrijstaande woning met carport te koop in Hoensbroek via makelaar Ter Tanje"
                  className="w-full h-48 object-cover relative z-10 transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <p className="font-body text-text text-sm mt-3">Woning verkopen in Hoensbroek</p>
            </div>

            <div>
              <div className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-primary/10 to-accent/10" style={{ minHeight: "200px" }}>
                <img
                  src="/images/ruime-woning-met-inpandige-garage-bergin-7.jpg"
                  alt="Ruime woning met inpandige garage te koop in Heerlen via makelaar Parkstad"
                  className="w-full h-48 object-cover relative z-10 transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <p className="font-body text-text text-sm mt-3">Huis kopen in Heerlen</p>
            </div>

            <div>
              <div className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-primary/10 to-accent/10" style={{ minHeight: "200px" }}>
                <img
                  src="/images/penthouse-brunssum-centrum-14.jpg"
                  alt="Penthouse in Brunssum centrum aangeboden door makelaar Zuid-Limburg Ter Tanje"
                  className="w-full h-48 object-cover relative z-10 transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <p className="font-body text-text text-sm mt-3">Penthouse in Brunssum</p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div>
          <div className="text-center mb-10">
            <h2 className="font-heading text-primary text-2xl md:text-3xl font-bold mb-4">
              Onze Partners & Lidmaatschappen
            </h2>
            <p className="font-body text-text">
              Lid van Vastgoedbelang — Uw garantie voor professioneel vastgoedbeheer
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4 md:gap-6 items-center">
          {[
            { name: "Vastgoedbelang" },
            { name: "MASA International", img: "/images/masa-international-6.jpg" },
            { name: "Woonplein Limburg" },
            { name: "Huislijn" },
            { name: "Funda" },
            { name: "Facebook" },
            { name: "Huurwoningen.nl", img: "/images/huurwoningen-nl-3.png" },
          ].map((partner, index) => (
            <div key={index}>
              <div className="bg-white rounded-lg p-4 flex items-center justify-center h-20 shadow-sm border border-primary/10 hover-lift transition-all duration-300">
                {partner.img ? (
                  <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 rounded w-full h-full flex items-center justify-center">
                    <img
                      src={partner.img}
                      alt={`Partner logo ${partner.name} van Ter Tanje Vastgoed`}
                      className="max-h-12 max-w-full object-contain relative z-10"
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <span className="font-heading text-primary text-xs md:text-sm font-bold text-center">{partner.name}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-primary py-14 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div>
            <h2 className="font-heading text-on-primary text-2xl md:text-3xl font-bold mb-4">
              Maak een afspraak
            </h2>
            <p className="font-body text-on-primary/90 text-lg mb-8 max-w-2xl mx-auto">
              Bent u op zoek naar een betrouwbare makelaar in Hoensbroek of omgeving? Neem vrijblijvend contact op voor een gratis waardebepaling of aankoopadvies in Parkstad Limburg.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center px-8 py-4 bg-secondary text-on-secondary font-heading font-bold rounded-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-lg text-lg"
              >
                Neem Contact Op
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <a
                href="tel:+31455216171"
                className="inline-flex items-center px-8 py-4 bg-on-primary/10 text-on-primary font-heading font-bold rounded-lg border-2 border-on-primary/30 transition-all duration-300 hover:bg-on-primary/20 hover:scale-[1.02] text-lg"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Bel Direct
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}