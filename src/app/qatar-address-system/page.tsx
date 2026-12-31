import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BluePlate from "@/components/ui/BluePlate";
import pageDates from "@/lib/pageDates.json";
import { APP_STORE_URL, playStoreUrl } from "@/lib/storeLinks";

const PAGE_URL = "https://goqatar.app/qatar-address-system";
const TITLE = "How Qatar Addresses Work: Zone, Street & Building — Go Qatar";
const DESCRIPTION =
  "Qatar addresses are three numbers on a blue plate: zone, street and building. Learn to read one, with the worked example Zone 25, Street 330, Building 12.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://goqatar.app/qatar-address-system/#webpage",
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      isPartOf: { "@id": "https://goqatar.app/#website" },
      about: { "@id": "https://goqatar.app/#organization" },
      // Same generated source as the sitemap's lastmod, so the two can never
      // disagree. See scripts/generate-page-dates.mjs.
      dateModified: pageDates["/qatar-address-system"],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://goqatar.app" },
        { "@type": "ListItem", position: 2, name: "Qatar Address System", item: PAGE_URL },
      ],
    },
  ],
};

const plateFields = [
  {
    en: "Building No.",
    ar: "رقم المبنى",
    where: "The big number across the top of the plate.",
    means: "The individual building on that street. In the example below it is 12.",
  },
  {
    en: "Zone No.",
    ar: "رقم المنطقة",
    where: "Bottom left of the plate.",
    means:
      "The area the building sits in. Street and building numbers are given out inside a zone, so the zone is what makes the other two numbers point at one place. In the example below it is 25.",
  },
  {
    en: "Street No.",
    ar: "رقم الشارع",
    where: "Bottom right of the plate.",
    means:
      "The street inside that zone. Qatari addresses are carried by street numbers, not street names. In the example below it is 330.",
  },
];

const storeButton =
  "flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/[0.04] border border-white/15 hover:bg-white/[0.08] hover:border-brand-light/30 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export default function QatarAddressSystemPage() {
  return (
    <main className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-brand/[0.12] blur-[100px] pointer-events-none" />

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand/20 border border-brand-light/25 text-brand-light text-xs font-semibold uppercase tracking-[0.2em] mb-6">
            <div className="w-4 h-4 rounded-sm overflow-hidden flex-shrink-0 border border-white/20">
              <Image src="/logos/app_icon.svg" alt="" width={16} height={16} className="w-full h-full" />
            </div>
            Qatar Address System
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            How Qatar addresses work:
            <br />
            <span className="text-gradient-brand">zone, street, building</span>
          </h1>
          <p className="text-white/55 text-lg leading-relaxed">
            Qatar does not address buildings by street name and house number. Every
            address is three numbers, and all three are written on the blue enamel
            plate fixed to the building: the zone, the street and the building.
            Read those three numbers and you can find any door in the country.
          </p>
        </div>
      </section>

      <section className="pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          {/* Reading the plate */}
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4">
            Reading the blue plate
          </h2>
          <p className="text-white/55 leading-relaxed mb-8">
            The plate is white lettering on a blue background, labelled in both
            English and Arabic, and it carries the three numbers in a fixed
            layout. Once you know where each one sits, you never have to guess
            which number is which.
          </p>

          <div className="space-y-4 mb-12">
            {plateFields.map((field) => (
              <div
                key={field.en}
                className="p-6 bg-white/[0.03] border border-white/[0.06] rounded-2xl"
              >
                <h3 className="flex items-baseline justify-between gap-3 mb-2">
                  <span className="text-white font-semibold text-base">{field.en}</span>
                  <span lang="ar" dir="rtl" className="text-white/60 text-base">
                    {field.ar}
                  </span>
                </h3>
                <p className="text-brand-light/70 text-xs font-semibold uppercase tracking-wider mb-2">
                  {field.where}
                </p>
                <p className="text-white/50 text-sm leading-relaxed">{field.means}</p>
              </div>
            ))}
          </div>

          {/* Worked example */}
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4">
            A worked example: Zone 25, Street 330, Building 12
          </h2>
          <p className="text-white/55 leading-relaxed mb-10">
            This is the plate you would stand in front of. The building number,
            12, is the large one at the top. Underneath it, zone 25 on the left
            and street 330 on the right. Written down, Qataris and the app put
            them in the order zone, street, building: 25 / 330 / 12.
          </p>

          <div className="pb-20">
            <BluePlate />
          </div>

          <p className="text-white/55 leading-relaxed mb-12">
            Those are the same three numbers you type into Go Qatar, in that
            order, and the map moves to that exact building. From there you can
            open it in Apple Maps, Google Maps or Waze, copy it, share it, or
            save it to your favourites. The{" "}
            <Link
              href="/#how-it-works"
              className="text-brand-light hover:text-white underline underline-offset-4 transition-colors duration-200"
            >
              three steps for finding an address in the app
            </Link>{" "}
            follow the plate exactly.
          </p>

          {/* Missing or wrong numbers */}
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4">
            When the building number is missing or wrong
          </h2>
          <p className="text-white/55 leading-relaxed mb-6">
            Plates fall off, get painted over, or were never put up on a new
            building. None of that leaves you stuck, because the zone and the
            street are shared with the neighbours.
          </p>

          <ul className="space-y-4 mb-12">
            {[
              {
                title: "No plate on the building",
                body:
                  "Read the plate on either neighbour. The zone and street numbers are the same for the whole street, so entering them with the neighbour's building number puts you within a few doors of the right address.",
              },
              {
                title: "The number you were given does not match the plate",
                body:
                  "Trust the plate. It is the number assigned to the building itself, while the one in a message or an online form may have been copied from an old listing.",
              },
              {
                title: "The result lands somewhere that is clearly wrong",
                body:
                  "Check the zone digit first. A wrong zone throws the result across the country, while a wrong building number still leaves you on the correct street. Re-read the bottom row of the plate before the big number.",
              },
              {
                title: "Once you have found it, keep it",
                body:
                  "Save the address to your favourites or share the location, so nobody has to stand at the gate reading the plate again. If an address still comes out wrong, tell us through the feedback form and we will check it.",
              },
            ].map((item) => (
              <li
                key={item.title}
                className="p-6 bg-white/[0.03] border border-white/[0.06] rounded-2xl"
              >
                <h3 className="text-white font-semibold text-base mb-2">{item.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{item.body}</p>
              </li>
            ))}
          </ul>

          <p className="text-white/55 leading-relaxed mb-12">
            Addresses written this way turn up everywhere in daily life in Qatar:
            on delivery forms, on a mosque&apos;s sign, on a contract. Go Qatar also
            lists the blue-plate address of nearby mosques and Woqod petrol
            stations, so the same three numbers work across the app. Something
            looks off?{" "}
            <a
              href="/contact?tab=feedback"
              className="text-brand-light hover:text-white underline underline-offset-4 transition-colors duration-200"
            >
              Send us the address that failed
            </a>
            .
          </p>

          {/* Download */}
          <div className="p-8 bg-brand/[0.15] border border-brand-light/20 rounded-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight mb-3">
              Put a plate in and get the building
            </h2>
            <p className="text-white/55 leading-relaxed mb-7 max-w-md mx-auto">
              Go Qatar is free on iOS and Android. Type the zone, street and
              building numbers, and the map does the rest.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className={storeButton}>
                <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" fill="white" />
                </svg>
                <span className="text-left">
                  <span className="block text-white/60 text-[10px] leading-none mb-0.5">Download on the</span>
                  <span className="block text-white font-semibold text-sm">App Store</span>
                </span>
              </a>

              <a href={playStoreUrl("address_page")} target="_blank" rel="noopener noreferrer" className={storeButton}>
                <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 20.5v-17C3 2.91 3.34 2.5 3.85 2.5c.23 0 .48.08.69.24L20.5 12l-16 9.26C4.33 21.42 4.08 21.5 3.85 21.5 3.34 21.5 3 21.09 3 20.5z" fill="#34A853" />
                  <path d="M20.5 12L4.54 21.26l8.02-8.02L20.5 12z" fill="#FBBC04" />
                  <path d="M4.54 2.74L20.5 12l-7.94-1.24L4.54 2.74z" fill="#EA4335" />
                  <path d="M3 3.5v17l9.56-8.5L3 3.5z" fill="#4285F4" />
                </svg>
                <span className="text-left">
                  <span className="block text-white/60 text-[10px] leading-none mb-0.5">Get it on</span>
                  <span className="block text-white font-semibold text-sm">Google Play</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
