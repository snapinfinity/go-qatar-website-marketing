import GuidePage, { GuideCard, GuideSection, guideMetadata, type Guide } from "@/components/layout/GuidePage";
import pageDates from "@/lib/pageDates.json";

const guide: Guide = {
  path: "/doha-metro",
  breadcrumb: "Doha Metro",
  title: "Doha Metro Guide: Lines, Hours, Fares & Where to Change — Go Qatar",
  description:
    "The three Doha Metro lines and where they end, where to change trains, opening hours, standard fares, and how to stop missing your station.",
  dateModified: pageDates["/doha-metro"],
};

export const metadata = guideMetadata(guide);

// Lines, end stations and interchanges: visitqatar.com. Hours and fares:
// dohaguides.com (updated September 2026). Both read on 2026-12-31.
const lines = [
  {
    name: "Red Line",
    dot: "bg-metro-red",
    text: "Lusail in the north to Al Wakra in the south, with a branch to Hamad International Airport. Going to the airport? Check the train's destination before you board, because trains to Al Wakra don't go there.",
  },
  {
    name: "Green Line",
    dot: "bg-metro-green",
    text: "Al Mansoura to Al Riffa, the stop for Mall of Qatar.",
  },
  {
    name: "Gold Line",
    dot: "bg-metro-gold",
    text: "Ras Bu Aboud to Al Aziziyah.",
  },
];

export default function DohaMetroPage() {
  return (
    <GuidePage
      guide={guide}
      placement="metro_page"
      heading={
        <>
          Doha Metro:
          <br />
          <span className="text-gradient-brand">lines, hours and fares</span>
        </>
      }
      intro="Three lines, 37 stations, and one station where all of them meet. Here is what you need before you tap in."
      cta={{
        title: "Never miss your stop again",
        text: "Go Qatar plans the route and alerts you one stop before yours. The route planner works with no signal. Free on iOS and Android.",
      }}
    >
      <GuideSection heading="The three lines">
        {lines.map((line) => (
          <GuideCard
            key={line.name}
            title={
              <span className="flex items-center gap-2.5">
                <span className={`w-3 h-3 rounded-full ${line.dot}`} />
                {line.name}
              </span>
            }
          >
            {line.text}
          </GuideCard>
        ))}
      </GuideSection>

      <GuideSection heading="Where to change trains">
        <p>
          <strong className="text-white">Msheireb</strong> is where the Red, Green and Gold lines
          all meet. <strong className="text-white">Al Bidda</strong> connects the Red and Green
          lines, so for a Red to Green trip you can change at either one.
        </p>
      </GuideSection>

      <GuideSection heading="Opening hours">
        <p>
          Saturday to Thursday, the metro runs from 5 am to 1 am. On Friday it opens later, at 9 am,
          and runs to 1 am. The last train depends on your station and direction.
        </p>
        <p className="text-sm text-white/50">
          Checked December 2026. Hours can change in Ramadan, on holidays and for big events, so
          look at Qatar Rail&apos;s own notices before an early or late trip.
        </p>
      </GuideSection>

      <GuideSection heading="Fares">
        <p>
          A standard journey is QAR 2, and you won&apos;t pay more than QAR 6 in a day. The reusable
          standard card costs QAR 10. Goldclub, the first-class carriage, is QAR 10 a
          journey. Tap in when you start and tap out when you leave.
        </p>
      </GuideSection>

      <GuideSection heading="How to stop missing your station">
        <p>
          It happens when you&apos;re looking at your phone, so let the phone do the work. Pick your
          destination in Go Qatar and it alerts you one stop before you get off. Underground, where
          there may be no GPS, the alert follows the published trip times, so treat it as an
          estimate and glance at the station sign too.
        </p>
      </GuideSection>
    </GuidePage>
  );
}
