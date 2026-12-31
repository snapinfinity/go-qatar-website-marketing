import type { Metadata } from "next";
import type { ReactNode } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SectionLabel from "@/components/ui/SectionLabel";
import { APP_STORE_URL, playStoreUrl } from "@/lib/storeLinks";

// One shape for the search guides (Doha Metro, Friday prayer), so each page file
// holds only its own words.
export type Guide = {
  path: string;
  breadcrumb: string;
  title: string;
  description: string;
  dateModified: string;
};

export function guideMetadata({ path, title, description }: Omit<Guide, "breadcrumb" | "dateModified">): Metadata {
  const url = `https://goqatar.app${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: ["/og-image.png"] },
  };
}

function guideJsonLd({ path, breadcrumb, title, description, dateModified }: Guide) {
  const url = `https://goqatar.app${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}/#webpage`,
        url,
        name: title,
        description,
        isPartOf: { "@id": "https://goqatar.app/#website" },
        about: { "@id": "https://goqatar.app/#organization" },
        dateModified,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://goqatar.app" },
          { "@type": "ListItem", position: 2, name: breadcrumb, item: url },
        ],
      },
    ],
  };
}

export function GuideSection({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section className="mb-12">
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4">{heading}</h2>
      <div className="space-y-4 text-white/60 leading-relaxed">{children}</div>
    </section>
  );
}

export function GuideCard({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <div className="p-6 bg-white/[0.03] border border-white/[0.06] rounded-2xl">
      <h3 className="text-white font-semibold text-base mb-2">{title}</h3>
      <p className="text-white/60 text-sm leading-relaxed">{children}</p>
    </div>
  );
}

const storeButton =
  "px-6 py-3 rounded-2xl font-semibold text-sm transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export default function GuidePage({
  guide,
  heading,
  intro,
  cta,
  placement,
  children,
}: {
  guide: Guide;
  heading: ReactNode;
  intro: string;
  cta: { title: string; text: string };
  placement: string;
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd(guide)) }}
      />
      <Navbar />

      <section className="relative pt-32 pb-14 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-brand/[0.12] blur-[100px] pointer-events-none" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <SectionLabel text={guide.breadcrumb} />
          <h1 className="mt-6 text-4xl sm:text-5xl font-bold tracking-tight mb-4">{heading}</h1>
          <p className="text-white/60 text-lg leading-relaxed">{intro}</p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 pb-24">
        {children}

        <div className="p-8 bg-brand/[0.15] border border-brand-light/20 rounded-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight mb-3">{cta.title}</h2>
          <p className="text-white/60 leading-relaxed mb-7 max-w-md mx-auto">{cta.text}</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className={`${storeButton} bg-white text-black hover:bg-white/90`}>
              Get it on the App Store
            </a>
            <a href={playStoreUrl(placement)} target="_blank" rel="noopener noreferrer" className={`${storeButton} bg-brand text-white hover:bg-brand/80`}>
              Get it on Google Play
            </a>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
