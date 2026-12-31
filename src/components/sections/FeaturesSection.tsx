"use client";

import { m } from "framer-motion";
import AnimateIn, { StaggerContainer, StaggerItem } from "@/components/ui/AnimateIn";

type Feature = {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  border: string;
  iconColor: string;
  iconBg: string;
  glow: string;
  /** Takes two columns, so the last row of cards comes out full */
  wide?: boolean;
};

const features: Feature[] = [
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
      </svg>
    ),
    title: "Blueboard",
    description:
      "Read any blue plate. Type the three numbers and get the exact building on the map — then open it in Apple Maps, Google Maps or Waze.",
    color: "from-brand/25 to-brand/5",
    border: "border-brand-light/15",
    iconColor: "text-brand-light",
    iconBg: "bg-brand/30",
    glow: "rgba(138,21,56,0.25)",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2c-4 0-8 .5-8 4v9.5C4 17.43 5.57 19 7.5 19L6 20.5v.5h2.23l2-2H14l2 2h2v-.5L16.5 19c1.93 0 3.5-1.57 3.5-3.5V6c0-3.5-3.58-4-8-4zM7.5 17c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17zm3.5-7H6V6h5v4zm2 0V6h5v4h-5zm3.5 7c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
      </svg>
    ),
    title: "Doha Metro",
    description:
      "All 3 lines and 37 stations, with a journey planner, your nearest station, and a buzz one stop before yours. Works with no signal.",
    color: "from-emerald-500/10 to-emerald-500/5",
    border: "border-emerald-500/15",
    iconColor: "text-emerald-400",
    iconBg: "bg-emerald-500/10",
    glow: "rgba(31,122,77,0.18)",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 10.9c-.61 0-1.1.49-1.1 1.1s.49 1.1 1.1 1.1c.61 0 1.1-.49 1.1-1.1s-.49-1.1-1.1-1.1zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm2.19 12.19L6 18l3.81-8.19L18 6l-3.81 8.19z" />
      </svg>
    ),
    title: "Prayer Times & Qibla",
    description:
      "Today's five prayers with a countdown to the next, Adhan reminders that work with the app closed, and a Qibla compass.",
    color: "from-teal-500/10 to-teal-500/5",
    border: "border-teal-500/15",
    iconColor: "text-teal-400",
    iconBg: "bg-teal-500/10",
    glow: "rgba(20,184,166,0.12)",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M4 10v7h3v-7H4zm6 0v7h3v-7h-3zM2 22h19v-3H2v3zm14-12v7h3v-7h-3zm-4.5-9L2 6v2h19V6l-9.5-5z" />
      </svg>
    ),
    title: "Mosque Finder",
    description:
      "The nearest mosques with their blue-plate address and directions. Filter for Friday or Eid prayers and see when to leave.",
    color: "from-orange-500/10 to-orange-500/5",
    border: "border-orange-500/15",
    iconColor: "text-orange-400",
    iconBg: "bg-orange-500/10",
    glow: "rgba(249,115,22,0.12)",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M6.76 4.84l-1.8-1.79-1.41 1.41 1.79 1.79 1.42-1.41zM4 10.5H1v2h3v-2zm9-9.95h-2V3.5h2V.55zm7.45 3.91l-1.41-1.41-1.79 1.79 1.41 1.41 1.79-1.79zm-3.21 13.7l1.79 1.8 1.41-1.41-1.8-1.79-1.4 1.4zM20 10.5v2h3v-2h-3zm-8-5c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm-1 16.95h2V19.5h-2v2.95zm-7.45-3.91l1.41 1.41 1.79-1.8-1.41-1.41-1.79 1.8z" />
      </svg>
    ),
    title: "Weather & Air",
    description:
      "Hour-by-hour and 7-day forecasts, air quality and dust, and the best time to be outside today.",
    color: "from-sky-500/10 to-sky-500/5",
    border: "border-sky-500/15",
    iconColor: "text-sky-400",
    iconBg: "bg-sky-500/10",
    glow: "rgba(14,165,233,0.12)",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 3H5L2 9l10 12L22 9l-3-6zM9.62 8l1.5-3h1.76l1.5 3H9.62zM11 10v6.68L5.44 10H11zm2 0h5.56L13 16.68V10zm6.26-2h-2.65l-1.5-3h2.65l1.5 3zM6.24 5h2.65l-1.5 3H4.74l1.5-3z" />
      </svg>
    ),
    title: "Gold Rate",
    description:
      "Today's 24K, 22K, 21K and 18K gold prices in QAR, a calculator for what your gold is worth, and the price trend.",
    color: "from-amber-500/10 to-amber-500/5",
    border: "border-amber-500/15",
    iconColor: "text-amber-400",
    iconBg: "bg-amber-500/10",
    glow: "rgba(245,158,11,0.12)",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-5 14H4v-4h11v4zm0-5H4V9h11v4zm5 5h-4V9h4v9z" />
      </svg>
    ),
    title: "Qatar News",
    description: "Qatar's latest from Al Jazeera, Gulf Times, Doha News and more, across nine categories.",
    color: "from-indigo-500/10 to-indigo-500/5",
    border: "border-indigo-500/15",
    iconColor: "text-indigo-400",
    iconBg: "bg-indigo-500/10",
    glow: "rgba(99,102,241,0.12)",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z" />
      </svg>
    ),
    title: "Currency Converter",
    description: "Live QAR exchange rates for 160+ currencies.",
    color: "from-violet-500/10 to-violet-500/5",
    border: "border-violet-500/15",
    iconColor: "text-violet-400",
    iconBg: "bg-violet-500/10",
    glow: "rgba(139,92,246,0.12)",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
      </svg>
    ),
    title: "Cheap Flights",
    description:
      "Search flights from Doha and compare fares from hundreds of airlines and travel sites with Skyscanner.",
    color: "from-blue-500/10 to-blue-500/5",
    border: "border-blue-500/15",
    iconColor: "text-blue-400",
    iconBg: "bg-blue-500/10",
    glow: "rgba(59,130,246,0.12)",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.77 7.23l.01-.01-3.72-3.72L15 4.56l2.11 2.11c-.94.36-1.61 1.26-1.61 2.33 0 1.38 1.12 2.5 2.5 2.5.36 0 .69-.08 1-.21v7.21c0 .55-.45 1-1 1s-1-.45-1-1V14c0-1.1-.9-2-2-2h-1V5c0-1.1-.9-2-2-2H6c-1.1 0-2 .9-2 2v16h10v-7.5h1.5v5c0 1.38 1.12 2.5 2.5 2.5s2.5-1.12 2.5-2.5V9c0-.69-.28-1.32-.73-1.77zM12 10H6V5h6v5zm6 0c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" />
      </svg>
    ),
    title: "Petrol Stations",
    description:
      "The nearest Woqod stations with their address, directions and a one-tap call.",
    color: "from-lime-500/10 to-lime-500/5",
    border: "border-lime-500/15",
    iconColor: "text-lime-400",
    iconBg: "bg-lime-500/10",
    glow: "rgba(132,204,22,0.12)",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z" />
      </svg>
    ),
    title: "Food",
    description:
      "See dishes people in Qatar have photographed and rated, with the restaurant and the price. Post your own.",
    color: "from-rose-500/10 to-rose-500/5",
    border: "border-rose-500/15",
    iconColor: "text-rose-400",
    iconBg: "bg-rose-500/10",
    glow: "rgba(244,63,94,0.12)",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M14.4 6L14 4H5v17h2v-7h5.6l.4 2h7V6z" />
      </svg>
    ),
    title: "Places",
    description:
      "Collect a stamp for each place you visit in Qatar, and share photos and reviews.",
    color: "from-cyan-500/10 to-cyan-500/5",
    border: "border-cyan-500/15",
    iconColor: "text-cyan-400",
    iconBg: "bg-cyan-500/10",
    glow: "rgba(6,182,212,0.12)",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M15 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm-9-2V7H4v3H1v2h3v3h2v-3h3v-2H6zm9 4c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
      </svg>
    ),
    title: "Invite a Friend",
    description:
      "Address search is free 5 times a day. Invite a friend who is new to Go Qatar, and when they install and sign in you get a month of unlimited searches, up to 6 months in total.",
    color: "from-fuchsia-500/10 to-fuchsia-500/5",
    border: "border-fuchsia-500/15",
    iconColor: "text-fuchsia-400",
    iconBg: "bg-fuchsia-500/10",
    glow: "rgba(217,70,239,0.12)",
    wide: true,
  },
];

const hero = features[0];
const metro = features[1];
const rest = features.slice(2);

const metroLines = [
  { name: "Red", className: "bg-metro-red" },
  { name: "Green", className: "bg-metro-green" },
  { name: "Gold", className: "bg-metro-gold" },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand/[0.08] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <AnimateIn className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand/20 border border-brand-light/25 text-brand-light text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
            Features
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            What you open
            <br />
            <span className="text-gradient-brand">Go Qatar for</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Addresses, metro, prayer times, food, places and more — in one app.
          </p>
        </AnimateIn>

        {/* Bento grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-auto">

          {/* Hero card — spans 2 cols on lg */}
          <AnimateIn delay={0} className="sm:col-span-2 lg:col-span-2 lg:row-span-1">
            <m.div
              whileHover={{ y: -4, transition: { duration: 0.2, ease: "easeOut" } }}
              className={`group relative h-full min-h-[200px] sm:min-h-[220px] rounded-2xl bg-gradient-to-br ${hero.color} border ${hero.border} p-7 overflow-hidden flex flex-col justify-between`}
            >
              {/* Animated background glow */}
              <div className="absolute -top-10 -right-10 w-48 h-48 bg-brand/[0.2] rounded-full blur-[60px] pointer-events-none transition-all duration-500 group-hover:scale-125" />

              <div className="relative z-10 flex items-start gap-5">
                <div className={`w-14 h-14 rounded-2xl ${hero.iconBg} border border-brand-light/20 flex items-center justify-center flex-shrink-0 ${hero.iconColor}`}>
                  {hero.icon}
                </div>
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-brand/30 border border-brand-light/25 text-brand-light text-[10px] font-bold uppercase tracking-widest mb-2">
                    <span className="w-1 h-1 rounded-full bg-brand-light" />
                    Core Feature
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">{hero.title}</h3>
                  <p className="text-white/55 text-sm sm:text-base leading-relaxed">{hero.description}</p>
                </div>
              </div>

              {/* Blue plate preview */}
              <div className="relative z-10 mt-6 flex items-center gap-3 flex-wrap">
                {[
                  { label: "Zone", value: "25" },
                  { label: "Street", value: "330" },
                  { label: "Building", value: "12" },
                ].map((part, i) => (
                  <div key={part.label} className="flex items-center gap-3">
                    <div className="bg-plate rounded-xl px-3 py-1.5 border border-white/20 shadow-lg shadow-plate/20 text-center min-w-[64px]">
                      <div className="text-lg font-black text-white">{part.value}</div>
                      <div className="text-white/70 text-[9px] uppercase tracking-wider">{part.label}</div>
                    </div>
                    {i < 2 && <span className="text-white/20 text-lg">/</span>}
                  </div>
                ))}
              </div>
            </m.div>
          </AnimateIn>

          {/* Metro — right column, top */}
          <AnimateIn delay={80}>
            <m.div
              whileHover={{ y: -4, transition: { duration: 0.2, ease: "easeOut" } }}
              className={`group relative h-full rounded-2xl bg-gradient-to-br ${metro.color} border ${metro.border} p-6 overflow-hidden`}
            >
              <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full blur-[50px] pointer-events-none transition-all duration-500 group-hover:scale-125"
                style={{ background: metro.glow }} />
              <div className={`w-11 h-11 rounded-xl ${metro.iconBg} border border-emerald-500/20 flex items-center justify-center ${metro.iconColor} mb-4`}>
                {metro.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-1.5">{metro.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed mb-4">{metro.description}</p>
              <div className="flex items-center gap-3">
                {metroLines.map((line) => (
                  <span key={line.name} className="flex items-center gap-1.5 text-white/50 text-xs">
                    <span className={`w-2.5 h-2.5 rounded-full ${line.className}`} />
                    {line.name}
                  </span>
                ))}
              </div>
            </m.div>
          </AnimateIn>

          {/* Bottom rows — 4 cards per row */}
          <StaggerContainer className="sm:col-span-2 lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" staggerMs={80}>
            {rest.map((feat) => (
              <StaggerItem key={feat.title} className={feat.wide ? "sm:col-span-2" : undefined}>
                <m.div
                  whileHover={{ y: -4, transition: { duration: 0.2, ease: "easeOut" } }}
                  className={`group relative rounded-2xl bg-gradient-to-br ${feat.color} border ${feat.border} p-6 h-full overflow-hidden`}
                >
                  <div className={`w-10 h-10 rounded-xl ${feat.iconBg} flex items-center justify-center ${feat.iconColor} mb-4`}>
                    {feat.icon}
                  </div>
                  <h3 className="text-base font-bold text-white mb-1.5">{feat.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{feat.description}</p>
                </m.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
