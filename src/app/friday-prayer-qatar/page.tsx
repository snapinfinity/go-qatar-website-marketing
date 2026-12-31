import Link from "next/link";
import GuidePage, { GuideCard, GuideSection, guideMetadata, type Guide } from "@/components/layout/GuidePage";
import pageDates from "@/lib/pageDates.json";

const guide: Guide = {
  path: "/friday-prayer-qatar",
  breadcrumb: "Friday Prayer",
  title: "Friday Prayer in Qatar: Find a Jumu'ah Mosque Near You — Go Qatar",
  description:
    "Not every mosque in Qatar holds Friday prayer. How to find one near you that does, when to leave, and what closes in Qatar during Jumu'ah.",
  dateModified: pageDates["/friday-prayer-qatar"],
};

export const metadata = guideMetadata(guide);

// Shop closure: Decision No. 80 of 2025, thepeninsulaqatar.com, 17 August 2025.
// Mosque counts: the mosque list inside the Go Qatar app. Read on 2026-12-31.
export default function FridayPrayerPage() {
  return (
    <GuidePage
      guide={guide}
      placement="friday_page"
      heading={
        <>
          Friday prayer in Qatar:
          <br />
          <span className="text-gradient-brand">which mosque, and when to leave</span>
        </>
      }
      intro="The mosque closest to you may not hold Jumu'ah. Check before you walk there, and leave in time for the sermon."
      cta={{
        title: "Find a Jumu'ah mosque near you",
        text: "On Friday morning, Go Qatar shows only the mosques that hold Friday prayer, with directions and a time to leave by. Free on iOS and Android.",
      }}
    >
      <GuideSection heading="Not every mosque holds Friday prayer">
        <p>
          Many neighbourhood mosques are open for the five daily prayers but don&apos;t hold
          Jumu&apos;ah. Of about 1,320 mosques listed in Go Qatar, about 460 do. So on a Friday, the
          nearest mosque and the right mosque can be two different places.
        </p>
      </GuideSection>

      <GuideSection heading="How to find the right one">
        <GuideCard title="On Friday morning">
          Open the mosque finder in Go Qatar. From Fajr until the Jumu&apos;ah adhan it shows only
          mosques that hold Friday prayer, nearest first.
        </GuideCard>
        <GuideCard title="Any other day">
          Planning ahead? Turn on the Friday filter to see the same list. There is a filter for Eid
          prayer grounds too.
        </GuideCard>
        <GuideCard title="Before you go">
          Look at the &ldquo;leave by&rdquo; time, which allows for the walk. It is an estimate, so
          give yourself extra time if you need to park or make wudu.
        </GuideCard>
      </GuideSection>

      <GuideSection heading="What closes during Friday prayer">
        <p>
          Shops and businesses in Qatar must close for an hour and a half, starting from the first
          call to prayer. Some places are exempt, including pharmacies, hospitals, hotels, petrol
          stations and bakeries.
        </p>
        <p>
          The{" "}
          <Link
            href="/doha-metro"
            className="text-brand-light hover:text-white underline underline-offset-4 transition-colors duration-200"
          >
            Doha Metro
          </Link>{" "}
          also starts later on Fridays, at 9 am.
        </p>
      </GuideSection>

      <GuideSection heading="What time is Friday prayer?">
        <p>
          Jumu&apos;ah takes the place of Dhuhr, so its time moves a little through the year. Go
          Qatar shows the prayer times for today and counts down to the next one.
        </p>
      </GuideSection>
    </GuidePage>
  );
}
