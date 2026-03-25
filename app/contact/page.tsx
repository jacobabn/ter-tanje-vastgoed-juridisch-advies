import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Makelaar Hoensbroek & Parkstad Limburg | Ter Tanje Vastgoed",
  description: "Neem contact op met Ter Tanje Vastgoed & Juridisch Advies in Hoensbroek. Bel +31 (0)45 - 521 6171 of mail tertanjevastgoed@gmail.com voor een gratis waardebepaling of juridisch advies.",
  keywords: "makelaar Hoensbroek, makelaar Parkstad Limburg, contact makelaar Hoensbroek, gratis waardebepaling Hoensbroek, hypotheekadvies Hoensbroek",
};

export default function ContactPage() {
  return (
    <div itemScope itemType="https://schema.org/ContactPage">
      <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <ol itemScope itemType="https://schema.org/BreadcrumbList" className="flex items-center space-x-2 text-sm text-primary/60">
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <Link href="/" itemProp="item" className="hover:text-primary"><span itemProp="name">Home</span></Link>
            <meta itemProp="position" content="1" />
          </li>
          <li><span>/</span></li>
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <span itemProp="name" className="text-primary font-medium">Contact</span>
            <meta itemProp="position" content="2" />
          </li>
        </ol>
      </nav>

      <section className="bg-primary py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-on-primary mb-4">
            Contact
          </h1>
          <p className="font-body text-on-primary/90 text-lg md:text-xl max-w-2xl mx-auto">
            Begeleiding bij aan- verkoop van uw Huis
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
          <div>
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
              <div className="mb-8">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="flex items-center space-x-1">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary text-sm font-bold font-heading">1</div>
                    <div className="w-12 h-1 bg-primary rounded-full"></div>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-8 h-8 rounded-full bg-primary/30 flex items-center justify-center text-primary text-sm font-bold font-heading">2</div>
                    <div className="w-12 h-1 bg-primary/20 rounded-full"></div>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-8 h-8 rounded-full bg-primary/30 flex items-center justify-center text-primary text-sm font-bold font-heading">3</div>
                  </div>
                </div>
                <p className="text-text/70 text-sm font-body mt-2">Stap 1: Vraagtype — Stap 2: Contactgegevens — Stap 3: Bericht</p>
              </div>

              <form action="#" method="POST" className="space-y-6">
                <div>
                  <label htmlFor="vraagtype" className="block font-heading font-semibold text-text mb-2">
                    Stap 1: Waar kunnen wij u mee helpen?
                  </label>
                  <select
                    id="vraagtype"
                    name="vraagtype"
                    required
                    className="w-full rounded-lg border-2 border-primary/30 bg-white px-4 py-3 font-body text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors duration-300"
                  >
                    <option value="">Selecteer een onderwerp</option>
                    <option value="verkopen">Verkopen</option>
                    <option value="kopen">Kopen</option>
                    <option value="juridisch">Juridisch Advies</option>
                    <option value="hypotheek">Hypotheek</option>
                    <option value="anders">Anders</option>
                  </select>
                </div>

                <div className="border-t border-primary/10 pt-6">
                  <p className="font-heading font-semibold text-text mb-4">Stap 2: Uw contactgegevens</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="naam" className="block font-body text-text text-sm font-medium mb-1">
                        Naam
                      </label>
                      <input
                        type="text"
                        id="naam"
                        name="naam"
                        required
                        placeholder="Uw volledige naam"
                        className="w-full rounded-lg border-2 border-primary/30 bg-white px-4 py-3 font-body text-text placeholder:text-text/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors duration-300"
                      />
                    </div>
                    <div>
                      <label htmlFor="telefoon" className="block font-body text-text text-sm font-medium mb-1">
                        Telefoon
                      </label>
                      <input
                        type="tel"
                        id="telefoon"
                        name="telefoon"
                        placeholder="Uw telefoonnummer"
                        className="w-full rounded-lg border-2 border-primary/30 bg-white px-4 py-3 font-body text-text placeholder:text-text/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors duration-300"
                      />
                    </div>
                  </div>
                  <div className="mt-4">
                    <label htmlFor="email" className="block font-body text-text text-sm font-medium mb-1">
                      E-mailadres
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      placeholder="uw@email.nl"
                      className="w-full rounded-lg border-2 border-primary/30 bg-white px-4 py-3 font-body text-text placeholder:text-text/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors duration-300"
                    />
                  </div>
                </div>

                <div className="border-t border-primary/10 pt-6">
                  <label htmlFor="bericht" className="block font-heading font-semibold text-text mb-2">
                    Stap 3: Uw bericht
                  </label>
                  <textarea
                    id="bericht"
                    name="bericht"
                    rows={5}
                    required
                    placeholder="Beschrijf uw vraag of situatie..."
                    className="w-full rounded-lg border-2 border-primary/30 bg-white px-4 py-3 font-body text-text placeholder:text-text/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors duration-300 resize-vertical"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-secondary text-on-secondary font-heading font-bold text-lg py-4 px-8 rounded-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2"
                >
                  Verstuur bericht
                </button>
              </form>
            </div>
          </div>

          <div>
            <div className="space-y-6" itemScope itemType="https://schema.org/LocalBusiness">
              <meta itemProp="name" content="Ter Tanje Vastgoed & Juridisch Advies" />
              <meta itemProp="image" content="/images/logo.png" />
              <meta itemProp="url" content="https://www.tertanjevastgoed.nl" />

              <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
                <h2 className="font-heading text-2xl font-bold text-primary mb-6">Contactgegevens</h2>

                <div className="space-y-5">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-heading font-semibold text-text">Telefoon</p>
                      <a
                        href="tel:+31455216171"
                        className="font-body text-primary underline hover:text-secondary transition-colors duration-300 text-lg"
                        itemProp="telephone"
                      >
                        +31 (0)45 - 521 6171
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-heading font-semibold text-text">E-mail</p>
                      <a
                        href="mailto:tertanjevastgoed@gmail.com"
                        className="font-body text-primary underline hover:text-secondary transition-colors duration-300"
                        itemProp="email"
                      >
                        tertanjevastgoed@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4" itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-heading font-semibold text-text">Adres</p>
                      <p className="font-body text-text" itemProp="streetAddress">Kouvenderstraat 240</p>
                      <p className="font-body text-text">
                        <span itemProp="postalCode">6431 HK</span>{" "}
                        <span itemProp="addressLocality">Hoensbroek</span>
                      </p>
                      <meta itemProp="addressCountry" content="NL" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
                <h3 className="font-heading text-xl font-bold text-primary mb-4">Openingstijden</h3>
                <table className="w-full font-body text-text">
                  <tbody>
                    <tr className="border-b border-primary/10">
                      <td className="py-3 font-medium">Maandag</td>
                      <td className="py-3 text-right">09:00 - 17:00</td>
                    </tr>
                    <tr className="border-b border-primary/10">
                      <td className="py-3 font-medium">Dinsdag</td>
                      <td className="py-3 text-right">09:00 - 17:00</td>
                    </tr>
                    <tr className="border-b border-primary/10">
                      <td className="py-3 font-medium">Woensdag</td>
                      <td className="py-3 text-right">09:00 - 17:00</td>
                    </tr>
                    <tr className="border-b border-primary/10">
                      <td className="py-3 font-medium">Donderdag</td>
                      <td className="py-3 text-right">09:00 - 17:00</td>
                    </tr>
                    <tr className="border-b border-primary/10">
                      <td className="py-3 font-medium">Vrijdag</td>
                      <td className="py-3 text-right">09:00 - 17:00</td>
                    </tr>
                    <tr className="border-b border-primary/10">
                      <td className="py-3 font-medium">Zaterdag</td>
                      <td className="py-3 text-right text-text/70">Op afspraak</td>
                    </tr>
                    <tr>
                      <td className="py-3 font-medium">Zondag</td>
                      <td className="py-3 text-right text-text/70">Gesloten</td>
                    </tr>
                  </tbody>
                </table>
                <meta itemProp="openingHours" content="Mo-Fr 09:00-17:00" />
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
                <h3 className="font-heading text-xl font-bold text-primary mb-4">Onze partners</h3>
                <div className="flex flex-wrap gap-3">
                  {[
                    "Vastgoedbelang",
                    "MASA International",
                    "Woonplein Limburg",
                    "Huislijn",
                    "Funda",
                    "Facebook",
                    "Huurwoningen.nl",
                  ].map((partner) => (
                    <span
                      key={partner}
                      className="inline-block bg-primary/10 text-primary font-body text-sm px-3 py-1.5 rounded-full font-medium"
                    >
                      {partner}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 md:pb-16">
        <div>
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <h2 className="font-heading text-2xl font-bold text-primary px-6 md:px-8 pt-6 md:pt-8 mb-4">
              Onze locatie in Hoensbroek
            </h2>
            <div className="w-full h-80 md:h-96">
              <iframe
                src="https://maps.google.com/maps?q=Kouvenderstraat%20240%20-%206431%20HK%20Hoensbroek&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Locatie Ter Tanje Vastgoed op Google Maps — Kouvenderstraat 240, 6431 HK Hoensbroek"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      <section
        className="bg-white py-12 md:py-16"
        itemScope
        itemType="https://schema.org/FAQPage"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-primary text-center mb-10">
              Veelgestelde vragen
            </h2>
          </div>

          <div className="space-y-6">
            <div>
              <article
                className="bg-background rounded-2xl p-6 md:p-8 border-l-4 border-secondary"
                itemScope
                itemProp="mainEntity"
                itemType="https://schema.org/Question"
              >
                <h3
                  className="font-heading text-lg md:text-xl font-bold text-primary mb-3"
                  itemProp="name"
                >
                  Hoe werkt een gratis waardebepaling?
                </h3>
                <div
                  itemScope
                  itemProp="acceptedAnswer"
                  itemType="https://schema.org/Answer"
                >
                  <div itemProp="text" className="font-body text-text leading-relaxed">
                    <p className="mb-2">
                      Een gratis waardebepaling begint met het maken van een afspraak. Eén van onze ervaren makelaars komt bij u langs om uw woning te bezichtigen en te beoordelen. Op basis van de staat van de woning, de locatie, recente vergelijkbare verkopen in Hoensbroek en omgeving en de huidige marktomstandigheden stellen wij een realistische waardebepaling op.
                    </p>
                    <p>
                      Neem contact met ons op via telefoon <a href="tel:+31455216171" className="text-primary underline hover:text-secondary transition-colors duration-300">+31 (0)45 - 521 6171</a> of via het contactformulier hierboven om een afspraak in te plannen. De waardebepaling is geheel vrijblijvend en kosteloos.
                    </p>
                  </div>
                </div>
              </article>
            </div>

            <div>
              <article
                className="bg-background rounded-2xl p-6 md:p-8 border-l-4 border-secondary"
                itemScope
                itemProp="mainEntity"
                itemType="https://schema.org/Question"
              >
                <h3
                  className="font-heading text-lg md:text-xl font-bold text-primary mb-3"
                  itemProp="name"
                >
                  Wat kost een makelaar in Hoensbroek?
                </h3>
                <div
                  itemScope
                  itemProp="acceptedAnswer"
                  itemType="https://schema.org/Answer"
                >
                  <div itemProp="text" className="font-body text-text leading-relaxed">
                    <p className="mb-2">
                      De kosten van een makelaar in Hoensbroek variëren afhankelijk van de dienstverlening die u nodig heeft. Bij Ter Tanje Vastgoed & Juridisch Advies werken wij met transparante tarieven die vooraf met u worden besproken. U weet dus altijd precies waar u aan toe bent.
                    </p>
                    <p>
                      Of het nu gaat om verkoop, aankoop, juridisch advies of hypotheekbemiddeling — wij bieden een vrijblijvend kennismakingsgesprek aan. Neem gerust <Link href="/contact" className="text-primary underline hover:text-secondary transition-colors duration-300">contact</Link> met ons op voor een offerte op maat.
                    </p>
                  </div>
                </div>
              </article>
            </div>

            <div>
              <article
                className="bg-background rounded-2xl p-6 md:p-8 border-l-4 border-secondary"
                itemScope
                itemProp="mainEntity"
                itemType="https://schema.org/Question"
              >
                <h3
                  className="font-heading text-lg md:text-xl font-bold text-primary mb-3"
                  itemProp="name"
                >
                  Biedt Ter Tanje ook juridisch advies aan?
                </h3>
                <div
                  itemScope
                  itemProp="acceptedAnswer"
                  itemType="https://schema.org/Answer"
                >
                  <div itemProp="text" className="font-body text-text leading-relaxed">
                    <p>
                      Ja, Ter Tanje Vastgoed & Juridisch Advies is uniek in de regio Parkstad Limburg door de combinatie van vastgoeddiensten en juridisch advies onder één dak. Of het nu gaat om vragen over VVE beheer, huurrecht, koopcontracten of andere juridische zaken rondom vastgoed — onze specialisten staan voor u klaar. Bekijk onze <Link href="/diensten" className="text-primary underline hover:text-secondary transition-colors duration-300">diensten</Link> voor meer informatie.
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-primary py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-on-primary mb-4">
              Gratis waardebepaling aanvragen?
            </h2>
            <p className="font-body text-on-primary/90 text-lg mb-8 max-w-2xl mx-auto">
              Benieuwd wat uw woning in Hoensbroek of Parkstad Limburg waard is? Neem vandaag nog contact met ons op voor een vrijblijvende waardebepaling.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="tel:+31455216171"
                className="bg-secondary text-on-secondary font-heading font-bold px-8 py-4 rounded-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-lg text-lg"
              >
                Bel +31 (0)45 - 521 6171
              </a>
              <Link
                href="/diensten"
                className="bg-white text-primary font-heading font-bold px-8 py-4 rounded-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-lg text-lg"
              >
                Bekijk onze diensten
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}