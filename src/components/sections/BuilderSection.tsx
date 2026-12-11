import Link from "next/link";
import AnimateIn from "@/components/ui/AnimateIn";
import SectionLabel from "@/components/ui/SectionLabel";

const offers = ["Websites", "iOS & Android apps", "UI design"];

const steps = [
  {
    title: "Pick what you need",
    desc: "A website for your business, store or bookings, a mobile app for iPhone and Android, or both together.",
  },
  {
    title: "Describe your idea",
    desc: "Who uses it, what they do, and what you need to manage. The more you tell us, the better our first plan.",
  },
  {
    title: "Choose features and budget",
    desc: "Logins, online payments, Arabic & English, maps, an admin dashboard, push notifications, booking or chat, with your budget in Qatari riyals.",
  },
];

export default function BuilderSection() {
  return (
    <section id="builder" className="py-24 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand/[0.08] rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <AnimateIn>
          <SectionLabel text="Builder" />
          <h2 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Need a website
            <br />
            <span className="text-gradient-brand">or an app?</span>
          </h2>
          <p className="text-white/55 text-lg leading-relaxed max-w-lg">
            Tell the Go Qatar team your idea. We design and build it for you,
            from the first sketch to the App Store.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {offers.map((o) => (
              <span key={o} className="px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-white/70 text-sm">
                {o}
              </span>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="#download"
              className="px-6 py-3 rounded-2xl bg-brand hover:bg-brand-deep text-white font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Open Builder in the app
            </Link>
            <Link href="/contact" className="text-white/60 hover:text-white text-sm underline underline-offset-4">
              Or contact us
            </Link>
          </div>
        </AnimateIn>

        <AnimateIn delay={100}>
          <ol className="space-y-4">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] p-5">
                <span className="w-8 h-8 flex-shrink-0 rounded-full bg-brand/30 border border-brand-light/25 text-brand-light text-sm font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-white font-semibold mb-1">{s.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </AnimateIn>
      </div>
    </section>
  );
}
