import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Werkgebied | Makelaar Hoensbroek & Parkstad Limburg | Ter Tanje Vastgoed",
  description: "Ons werkgebied omvat Hoensbroek, Heerlen, Brunssum, Landgraaf en heel Parkstad Limburg. Makelaar en juridisch adviseur met centrale ligging in het hart van Parkstad.",
  keywords: "makelaar Hoensbroek centrum, huis verkopen Heerlen, makelaar Brunssum, makelaar Landgraaf, vastgoed Parkstad, juridisch advies vastgoed Limburg, VVE beheer Parkstad, EPA label Hoensbroek, verhuur Hoensbroek, woning taxatie Parkstad Limburg",
};

export default function WerkgebiedPage() {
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
            <span itemProp="name" className="text-primary font-medium">Werkgebied</span>
            <meta itemProp="position" content="2" />
          </li>
        </ol>
      </nav>

      <section className="relative">
        <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10" style={{ minHeight: "340px" }}>
          <img
            src="/images/header-afbeelding-0.jpg"
            alt="Panorama van Parkstad Limburg — werkgebied van makelaar Ter Tanje Vastgoed in Hoensbroek"
            className="w-full h-[340px] md:h-[420px] object-cover relative z-10"
            loading="eager"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-black/60 z-20" />
          <div className="absolute inset-0 z-30 flex items-center justify-center">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl text-white font-bold mb-4">
                Ons Werkgebied — 't Haantje
              </h1>
              <p className="font-body text-lg sm:text-xl text-white/90 max-w-2xl mx-auto">
                Uw makelaar en juridisch adviseur in het hart van Parkstad Limburg
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div>
          <article className="bg-white rounded-xl shadow-md p-6 sm:p-8 md:p-10 border-t-4 border-primary">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-1 h-16 bg-secondary rounded-full flex-shrink-0 hidden md:block" />
              <div>
                <h2 className="font-heading text-2xl md:text-3xl text-primary font-bold mb-4">
                  Centraal gelegen in Parkstad Limburg
                </h2>
                <p className="font-body text-text text-lg leading-relaxed">
                  Na een afgeronde studie rechten aan de Rijksuniversiteit van Maastricht ben ik sedert 1994 actief in Parkstad Limburg als jurist en makelaar o.g. Door de centrale ligging van het kantoor in Hoensbroek (op de grens met Brunssum en Heerlen ) ben ik actief in het hart van Parkstad . Midden in de maatschappij en bekend met alle plussen en minnen die een stad, dorp en wijk te bieden heeft. Want locatie bepaald in grote mate de waarde van uw eigendom.
                </p>
              </div>
            </div>
            <p className="font-body text-text leading-relaxed">
              Als makelaar Hoensbroek en verkoopmakelaar in Parkstad Limburg beschikt Ter Tanje Vastgoed &amp; Juridisch Advies over diepgaande kennis van de lokale woningmarkt. Of het nu gaat om een woning verkopen in Hoensbroek, een huis kopen in Heerlen, of juridisch advies over vastgoed in Limburg — onze expertise en ervaring staan garant voor een professionele en persoonlijke begeleiding. Vanuit ons kantoor aan de Kouvenderstraat 240 in Hoensbroek bedienen wij de gehele regio Parkstad en Zuid-Limburg.
            </p>
          </article>
        </div>
      </section>

      <section className="bg-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div>
            <div className="text-center mb-10">
              <h2 className="font-heading text-2xl md:text-3xl text-primary font-bold mb-3">
                Onze regio: steden en dorpen
              </h2>
              <p className="font-body text-text/70 max-w-2xl mx-auto">
                Ter Tanje Vastgoed is als makelaar en juridisch adviseur actief in de volgende gebieden van Parkstad Limburg en omstreken.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <div>
              <article className="group bg-background rounded-xl overflow-hidden shadow-md hover-lift transition-all duration-300" itemScope itemType="https://schema.org/Place">
                <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10" style={{ minHeight: "200px" }}>
                  <img
                    src="/images/halfvrijstaande-woning-met-carport-te-ho-10.jpg"
                    alt="Halfvrijstaande woning met carport te Hoensbroek — makelaar Hoensbroek centrum"
                    className="w-full h-48 object-cover relative z-10 transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl text-primary font-bold mb-2" itemProp="name">Hoensbroek</h3>
                  <span className="inline-block bg-secondary/10 text-secondary text-xs font-heading font-semibold px-3 py-1 rounded-full mb-3">Hoofdvestiging</span>
                  <p className="font-body text-text text-sm leading-relaxed" itemProp="description">
                    Hoensbroek is onze thuisbasis en het kloppend hart van ons werkgebied. Gelegen op de grens met Brunssum en Heerlen, biedt Hoensbroek een uitstekende centrale positie in Parkstad Limburg. Het bekende Kasteel Hoensbroek, het groene karakter en de goede voorzieningen maken dit een populaire woonplaats. Als makelaar Hoensbroek centrum kennen wij elke straat en buurt, van het centrum tot aan de wijken Passart, Mariagewanden en De Dem. Of u nu een woning wilt verkopen in Hoensbroek of een huis zoekt — wij kennen de marktwaarde en de bijzonderheden van elke locatie.
                  </p>
                  <meta itemProp="address" content="Hoensbroek, Parkstad Limburg" />
                </div>
              </article>
            </div>

            <div>
              <article className="group bg-background rounded-xl overflow-hidden shadow-md hover-lift transition-all duration-300" itemScope itemType="https://schema.org/Place">
                <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10" style={{ minHeight: "200px" }}>
                  <img
                    src="/images/ruime-woning-met-inpandige-garage-bergin-7.jpg"
                    alt="Ruime woning met inpandige garage en berging te Heerlen — makelaar Heerlen"
                    className="w-full h-48 object-cover relative z-10 transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl text-primary font-bold mb-2" itemProp="name">Heerlen</h3>
                  <span className="inline-block bg-primary/10 text-primary text-xs font-heading font-semibold px-3 py-1 rounded-full mb-3">Kerngebied</span>
                  <p className="font-body text-text text-sm leading-relaxed" itemProp="description">
                    Heerlen is de grootste stad van Parkstad Limburg en biedt een veelzijdig woningaanbod. Van appartementen in het centrum tot ruime gezinswoningen in wijken als Heerlerheide, Welten en Meezenbroek. Als makelaar Heerlen begeleiden wij zowel kopers als verkopers bij het realiseren van hun woonwensen. De stad kent een bloeiend cultureel leven met het Glaspaleis, Theater Heerlen en het Thermenmuseum. De aanwezigheid van de Open Universiteit en Zuyd Hogeschool maakt Heerlen ook aantrekkelijk voor beleggers en verhuurders.
                  </p>
                  <meta itemProp="address" content="Heerlen, Parkstad Limburg" />
                </div>
              </article>
            </div>

            <div>
              <article className="group bg-background rounded-xl overflow-hidden shadow-md hover-lift transition-all duration-300" itemScope itemType="https://schema.org/Place">
                <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10" style={{ minHeight: "200px" }}>
                  <img
                    src="/images/penthouse-brunssum-centrum-14.jpg"
                    alt="Penthouse in Brunssum centrum — makelaar Brunssum Parkstad Limburg"
                    className="w-full h-48 object-cover relative z-10 transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl text-primary font-bold mb-2" itemProp="name">Brunssum</h3>
                  <span className="inline-block bg-primary/10 text-primary text-xs font-heading font-semibold px-3 py-1 rounded-full mb-3">Kerngebied</span>
                  <p className="font-body text-text text-sm leading-relaxed" itemProp="description">
                    Brunssum is een groene en kindvriendelijke gemeente direct grenzend aan Hoensbroek. Met het Schutterspark, de Brunssumerheide en uitstekende sportfaciliteiten is Brunssum bijzonder geliefd bij gezinnen. Als makelaar Brunssum adviseren wij over de diverse wijken — van het vernieuwde centrum tot de rustige buitenwijken als Treebeek en Langeberg. Brunssum biedt een aantrekkelijke prijs-kwaliteitverhouding op de woningmarkt van Zuid-Limburg.
                  </p>
                  <meta itemProp="address" content="Brunssum, Parkstad Limburg" />
                </div>
              </article>
            </div>

            <div>
              <article className="group bg-background rounded-xl overflow-hidden shadow-md hover-lift transition-all duration-300" itemScope itemType="https://schema.org/Place">
                <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10" style={{ minHeight: "200px" }}>
                  <img
                    src="/images/studentenkamer-appartement-in-landgraaf-9.jpg"
                    alt="Studentenkamer en appartement in Landgraaf — makelaar Landgraaf"
                    className="w-full h-48 object-cover relative z-10 transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl text-primary font-bold mb-2" itemProp="name">Landgraaf</h3>
                  <span className="inline-block bg-primary/10 text-primary text-xs font-heading font-semibold px-3 py-1 rounded-full mb-3">Kerngebied</span>
                  <p className="font-body text-text text-sm leading-relaxed" itemProp="description">
                    Landgraaf staat bekend om SnowWorld, het Megaland-festivalterrein en een hoog voorzieningenniveau. De gemeente biedt een gevarieerd woningaanbod van ruime vrijstaande woningen tot betaalbare starterswoningen. Als makelaar Landgraaf kennen wij de deelgebieden Schaesberg, Nieuwenhagen en Ubach over Worms op de vierkante meter. Landgraaf is ideaal voor wie rust zoekt met stedelijke voorzieningen binnen handbereik.
                  </p>
                  <meta itemProp="address" content="Landgraaf, Parkstad Limburg" />
                </div>
              </article>
            </div>

            <div>
              <article className="group bg-background rounded-xl overflow-hidden shadow-md hover-lift transition-all duration-300" itemScope itemType="https://schema.org/Place">
                <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10" style={{ minHeight: "200px" }}>
                  <img
                    src="/images/halfvrijstaande-woning-met-garage-te-mee-11.jpg"
                    alt="Halfvrijstaande woning met garage te Meerlo — vastgoed regio Parkstad"
                    className="w-full h-48 object-cover relative z-10 transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl text-primary font-bold mb-2" itemProp="name">Meerlo &amp; omstreken</h3>
                  <span className="inline-block bg-accent/10 text-accent text-xs font-heading font-semibold px-3 py-1 rounded-full mb-3">Uitgebreid werkgebied</span>
                  <p className="font-body text-text text-sm leading-relaxed" itemProp="description">
                    Naast Parkstad Limburg zijn wij ook actief in Meerlo en andere dorpen in de bredere regio. Of het nu gaat om een karakteristieke boerderij, een vrijstaande woning of een bouwkavel — onze ervaring als makelaar in Zuid-Limburg strekt zich uit over het gehele landelijk gebied. Voor iedere locatie bieden wij een gratis waardebepaling en deskundig verkoopadvies.
                  </p>
                  <meta itemProp="address" content="Meerlo, Limburg" />
                </div>
              </article>
            </div>

            <div>
              <article className="group bg-background rounded-xl overflow-hidden shadow-md hover-lift transition-all duration-300" itemScope itemType="https://schema.org/Place">
                <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10" style={{ minHeight: "200px" }}>
                  <img
                    src="/images/levensloopbestendig-appartement-in-hoens-8.jpg"
                    alt="Levensloopbestendig appartement in Hoensbroek — wonen in Parkstad Limburg"
                    className="w-full h-48 object-cover relative z-10 transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl text-primary font-bold mb-2" itemProp="name">Parkstad Limburg</h3>
                  <span className="inline-block bg-secondary/10 text-secondary text-xs font-heading font-semibold px-3 py-1 rounded-full mb-3">Gehele regio</span>
                  <p className="font-body text-text text-sm leading-relaxed" itemProp="description">
                    Door de centrale ligging van het kantoor in Hoensbroek (op de grens met Brunssum en Heerlen) ben ik actief in het hart van Parkstad. Midden in de maatschappij en bekend met alle plussen en minnen die een stad, dorp en wijk te bieden heeft. Parkstad Limburg omvat naast bovengenoemde steden ook Kerkrade, Simpelveld, Voerendaal en Nuth. Onze kennis van de regio maakt ons dé aankoopmakelaar en verkoopmakelaar voor vastgoed in heel Parkstad.
                  </p>
                  <meta itemProp="address" content="Parkstad Limburg, Zuid-Limburg" />
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div>
            <div className="text-center mb-10">
              <h2 className="font-heading text-2xl md:text-3xl text-primary font-bold mb-3">
                Lokale marktkennis &amp; inzichten
              </h2>
              <p className="font-body text-text/70 max-w-2xl mx-auto">
                Als makelaar in Parkstad Limburg met meer dan 30 jaar ervaring delen wij graag onze kennis over de woningmarkt in de regio.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <div className="bg-white rounded-xl p-6 md:p-8 shadow-md border-l-4 border-secondary">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <h3 className="font-heading text-lg text-primary font-bold">Waardebepaling &amp; taxatie</h3>
                </div>
                <p className="font-body text-text text-sm leading-relaxed">
                  Locatie bepaalt in grote mate de waarde van uw eigendom. Onze kennis van iedere straat, wijk en buurt in Hoensbroek, Heerlen en Brunssum resulteert in een nauwkeurige woning taxatie Parkstad Limburg. Wij bieden een gratis waardebepaling voor uw woning in Hoensbroek en omgeving.
                </p>
              </div>
            </div>

            <div>
              <div className="bg-white rounded-xl p-6 md:p-8 shadow-md border-l-4 border-secondary">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                    </svg>
                  </div>
                  <h3 className="font-heading text-lg text-primary font-bold">Juridisch advies vastgoed</h3>
                </div>
                <p className="font-body text-text text-sm leading-relaxed">
                  Als jurist en makelaar bieden wij unieke dubbele expertise bij vastgoedtransacties. Van VVE beheer in Parkstad tot contracten en geschillenbeslechting — onze juridische achtergrond garandeert waterdichte begeleiding. Dit onderscheidt ons als makelaar in Zuid-Limburg.
                </p>
              </div>
            </div>

            <div>
              <div className="bg-white rounded-xl p-6 md:p-8 shadow-md border-l-4 border-secondary">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <h3 className="font-heading text-lg text-primary font-bold">EPA label &amp; duurzaamheid</h3>
                </div>
                <p className="font-body text-text text-sm leading-relaxed">
                  Een EPA label in Hoensbroek en omgeving wordt steeds belangrijker bij de verkoop van uw woning. Wij adviseren over energiebesparende maatregelen die de waarde van uw vastgoed verhogen en begeleiden u bij het verkrijgen van het juiste energielabel.
                </p>
              </div>
            </div>

            <div>
              <div className="bg-white rounded-xl p-6 md:p-8 shadow-md border-l-4 border-secondary">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <h3 className="font-heading text-lg text-primary font-bold">Verhuur &amp; belegging</h3>
                </div>
                <p className="font-body text-text text-sm leading-relaxed">
                  Verhuur in Hoensbroek en Heerlen biedt interessante mogelijkheden voor beleggers. Met de aanwezigheid van onderwijsinstellingen en een groeiende vraag naar huurwoningen adviseren wij over rendement, huurprijzen en de juridische aspecten van verhuur in Parkstad Limburg.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <div>
                <h2 className="font-heading text-2xl md:text-3xl text-primary font-bold mb-4">
                  Waarom wonen in Parkstad Limburg?
                </h2>
                <div className="space-y-4 font-body text-text leading-relaxed">
                  <p>
                    Parkstad Limburg is een regio met karakter. Het glooiende Zuid-Limburgse landschap, de rijke mijnbouwgeschiedenis en de Bourgondische levensstijl maken dit een uniek woongebied in Nederland. Hoensbroek, met het imposante Kasteel Hoensbroek als blikvanger, combineert dorpse gezelligheid met stedelijke voorzieningen.
                  </p>
                  <p>
                    De woningmarkt in Parkstad biedt uitstekende kansen voor zowel starters als doorstromers. De prijzen zijn aantrekkelijk vergeleken met de Randstad, terwijl de kwaliteit van leven hoog is. Uitstekende verbindingen via de A76 en het openbaar vervoer maken Maastricht, Aken (Duitsland) en Luik (België) eenvoudig bereikbaar — een unieke drielandenpositie.
                  </p>
                  <p>
                    Of u nu een huis wilt kopen in Hoensbroek, een woning wilt verkopen in Heerlen, of advies zoekt over een vastgoedtransactie in Brunssum of Landgraaf: Ter Tanje Vastgoed &amp; Juridisch Advies staat voor u klaar met persoonlijke aandacht en deskundig advies.
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="bg-background rounded-lg p-4 text-center">
                    <span className="block font-heading text-2xl text-secondary font-bold">30+</span>
                    <span className="font-body text-text text-sm">Jaar ervaring</span>
                  </div>
                  <div className="bg-background rounded-lg p-4 text-center">
                    <span className="block font-heading text-2xl text-secondary font-bold">7+</span>
                    <span className="font-body text-text text-sm">Gemeenten bediend</span>
                  </div>
                  <div className="bg-background rounded-lg p-4 text-center">
                    <span className="block font-heading text-2xl text-secondary font-bold">1994</span>
                    <span className="font-body text-text text-sm">Actief sinds</span>
                  </div>
                  <div className="bg-background rounded-lg p-4 text-center">
                    <span className="block font-heading text-2xl text-secondary font-bold">2-in-1</span>
                    <span className="font-body text-text text-sm">Makelaar &amp; jurist</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="space-y-4">
                <img
                  src="/images/kasteel-hoensbroek.jpg"
                  alt="Kasteel Hoensbroek — landmark in het werkgebied van makelaar Ter Tanje Vastgoed"
                  className="w-full h-64 object-cover rounded-xl shadow-lg"
                  loading="lazy"
                />
                <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-6">
                  <h3 className="font-heading text-lg text-primary font-bold mb-2">
                    Contact opnemen
                  </h3>
                  <p className="font-body text-text text-sm mb-4">
                    Heeft u vragen over de woningmarkt in Parkstad Limburg? Wilt u weten wat uw woning waard is? Neem contact op voor een gratis en vrijblijvend gesprek.
                  </p>
                  <div className="flex flex-col space-y-2 text-sm font-body">
                    <div className="flex items-center gap-2">
                      <span className="text-secondary">📍</span>
                      <span>Kouvenderstraat 240, 6431 KZ Hoensbroek</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-secondary">📞</span>
                      <span>045 523 0123</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-secondary">✉️</span>
                      <span>info@tertanjevastgoed.nl</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}