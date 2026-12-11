"use client";

import { useState } from "react";
import AnimateIn from "@/components/ui/AnimateIn";
import SectionLabel from "@/components/ui/SectionLabel";

// Options mirror the Builder form in the Go Qatar app.
const TYPES = [
  { id: "Website", sub: "Business site, store or booking" },
  { id: "Mobile app", sub: "iPhone and Android" },
  { id: "Both", sub: "Website and app together" },
];
const FEATURES = [
  "Login & accounts", "Online payments", "Arabic & English", "Maps & tracking",
  "Admin dashboard", "Push notifications", "Booking & calendar", "Chat", "Not sure yet",
];
const BUDGETS = ["Under 10,000", "10,000 – 25,000", "25,000 – 50,000", "50,000+", "Not sure"];
const TIMELINES = ["2–4 weeks", "1–2 months", "3–6 months", "Flexible"];
const DESIGNS = ["Design it for me", "I have designs"];

const inputClass =
  "w-full bg-field border border-white/[0.08] rounded-xl px-4 py-3 text-white placeholder-white/20 text-sm focus:outline-none focus:border-brand-light/50 focus:ring-1 focus:ring-brand-light/20 transition-all duration-200";
const chip = (on: boolean) =>
  `px-3.5 py-2 rounded-full border text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-light ${
    on ? "bg-brand/40 border-brand-light/50 text-white" : "bg-white/[0.03] border-white/10 text-white/60 hover:text-white"
  }`;

type Status = "idle" | "loading" | "success" | "error";

// In form order, so the first invalid one is the one the user reaches first.
const REQUIRED = ["project", "description", "name", "email"] as const;

function Step({ n, title, hint, children }: { n: number; title: string; hint?: string; children: React.ReactNode }) {
  return (
    <fieldset className="space-y-3 min-w-0">
      <legend className="flex items-center gap-3 mb-3">
        <span className="w-6 h-6 rounded-md bg-brand/30 text-brand-light text-xs font-bold flex items-center justify-center">{n}</span>
        <span className="text-white font-semibold">{title}</span>
        {hint && <span className="text-white/40 text-xs">{hint}</span>}
      </legend>
      {children}
    </fieldset>
  );
}

export default function BuilderSection() {
  const [form, setForm] = useState({
    type: "Mobile app", project: "", description: "", budget: "", timeline: "",
    design: DESIGNS[0], name: "", mobile: "", email: "",
  });
  const [features, setFeatures] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMsg, setServerMsg] = useState("");

  const set = (k: keyof typeof form) => (v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => {
      if (!e[k]) return e;
      const next = { ...e };
      delete next[k];
      return next;
    });
  };
  const toggleFeature = (f: string) =>
    setFeatures((fs) => (fs.includes(f) ? fs.filter((x) => x !== f) : [...fs, f]));

  function validate() {
    const e: Record<string, string> = {};
    if (!form.project.trim()) e.project = "Give your project a name.";
    if (form.description.trim().length < 10) e.description = "At least 10 characters.";
    if (!form.name.trim()) e.name = "Your name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = "Enter a valid email.";
    return e;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    const first = REQUIRED.find((k) => errs[k]);
    if (first) {
      const el = document.getElementById(`builder-${first}`);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      el?.focus({ preventScroll: true });
      return;
    }
    setStatus("loading");

    const message = [
      `Project: ${form.project.trim()}`,
      `Type: ${form.type}`,
      `Features: ${features.join(", ") || "—"}`,
      `Budget (QAR): ${form.budget || "—"}`,
      `Timeline: ${form.timeline || "—"}`,
      `Design: ${form.design}`,
      form.mobile.trim() ? `Mobile: +974 ${form.mobile.trim()}` : null,
      "",
      form.description.trim(),
    ].filter((l) => l !== null).join("\n");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          category: "Builder Request",
          subject: `${form.type} — ${form.project.trim()}`,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setServerMsg(data.error || "Something went wrong.");
      } else setStatus("success");
    } catch {
      setStatus("error");
      setServerMsg("Network error — please try again.");
    }
  }

  const err = (k: string) => errors[k] && <p id={`builder-${k}-error`} className="text-red-400 text-xs mt-1">{errors[k]}</p>;
  // id, aria wiring and a red outline for a required field
  const field = (k: string) => ({
    id: `builder-${k}`,
    "aria-invalid": !!errors[k],
    "aria-describedby": errors[k] ? `builder-${k}-error` : undefined,
    className: `${inputClass} mt-1 ${errors[k] ? "border-red-400/70" : ""}`,
  });
  const errorCount = Object.keys(errors).length;

  return (
    <section id="builder" className="py-24 relative overflow-clip">
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand/[0.08] rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 items-start">
        <AnimateIn className="min-w-0 lg:sticky lg:top-28">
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
            {["Websites", "iOS & Android apps", "UI design"].map((o) => (
              <span key={o} className="px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-white/70 text-sm">
                {o}
              </span>
            ))}
          </div>
          <p className="mt-8 text-white/40 text-sm">
            No commitment — we reply with a plan and a quote. Prefer your phone?{" "}
            <a href="#download" className="text-brand-light underline underline-offset-4">Use Builder in the app</a>.
          </p>
        </AnimateIn>

        <AnimateIn delay={100} className="min-w-0">
          {status === "success" ? (
            <div className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-10 text-center" role="status">
              <h3 className="text-2xl font-bold text-white mb-2">Request sent</h3>
              <p className="text-white/55">Thanks, {form.name.trim()}. We&apos;ll email {form.email.trim()} with a plan and a quote.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-6 sm:p-8 space-y-8">
              <Step n={1} title="What do you need?">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {TYPES.map((t) => (
                    <button key={t.id} type="button" aria-pressed={form.type === t.id} onClick={() => set("type")(t.id)}
                      className={`text-left rounded-xl border p-4 transition-colors ${form.type === t.id ? "bg-brand/30 border-brand-light/50" : "bg-white/[0.02] border-white/10 hover:border-white/25"}`}>
                      <div className="text-white font-semibold">{t.id}</div>
                      <div className="text-white/45 text-xs mt-1">{t.sub}</div>
                    </button>
                  ))}
                </div>
              </Step>

              <Step n={2} title="Describe your idea">
                <label className="block">
                  <span className="text-white/60 text-xs">Project name</span>
                  <input {...field("project")} value={form.project} onChange={(e) => set("project")(e.target.value)} maxLength={100} />
                  {err("project")}
                </label>
                <label className="block">
                  <span className="text-white/60 text-xs">Full description</span>
                  <textarea {...field("description")} rows={5} value={form.description} maxLength={1000}
                    placeholder="Who uses it, what they do, what you need to manage" onChange={(e) => set("description")(e.target.value)} />
                  <div className="flex justify-between">{err("description") || <span />}<span className="text-white/30 text-xs mt-1">{form.description.length} / 1000</span></div>
                </label>
              </Step>

              <Step n={3} title="Features you need" hint="Pick all that apply">
                <div className="flex flex-wrap gap-2">
                  {FEATURES.map((f) => (
                    <button key={f} type="button" aria-pressed={features.includes(f)} onClick={() => toggleFeature(f)} className={chip(features.includes(f))}>{f}</button>
                  ))}
                </div>
              </Step>

              <Step n={4} title="Budget" hint="In Qatari riyals">
                <div className="flex flex-wrap gap-2">
                  {BUDGETS.map((b) => (
                    <button key={b} type="button" aria-pressed={form.budget === b} onClick={() => set("budget")(b)} className={chip(form.budget === b)}>{b}</button>
                  ))}
                </div>
              </Step>

              <Step n={5} title="Timeline" hint="When would you like to launch?">
                <div className="flex flex-wrap gap-2">
                  {TIMELINES.map((t) => (
                    <button key={t} type="button" aria-pressed={form.timeline === t} onClick={() => set("timeline")(t)} className={chip(form.timeline === t)}>{t}</button>
                  ))}
                </div>
              </Step>

              <Step n={6} title="Design">
                <div className="flex flex-wrap gap-2">
                  {DESIGNS.map((d) => (
                    <button key={d} type="button" aria-pressed={form.design === d} onClick={() => set("design")(d)} className={chip(form.design === d)}>{d}</button>
                  ))}
                </div>
              </Step>

              <Step n={7} title="Your details">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="block">
                    <span className="text-white/60 text-xs">Full name</span>
                    <input {...field("name")} value={form.name} autoComplete="name" onChange={(e) => set("name")(e.target.value)} />
                    {err("name")}
                  </label>
                  <label className="block">
                    <span className="text-white/60 text-xs">Email</span>
                    <input type="email" {...field("email")} value={form.email} autoComplete="email" onChange={(e) => set("email")(e.target.value)} />
                    {err("email")}
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="text-white/60 text-xs">Mobile (optional)</span>
                    <div className="flex mt-1">
                      <span className="px-3 py-3 rounded-l-xl bg-field border border-r-0 border-white/[0.08] text-white/50 text-sm">+974</span>
                      <input type="tel" inputMode="tel" className={`${inputClass} rounded-l-none`} value={form.mobile} autoComplete="tel-national" maxLength={15} onChange={(e) => set("mobile")(e.target.value)} />
                    </div>
                  </label>
                </div>
              </Step>

              {errorCount > 0 && (
                <p className="text-red-400 text-sm" role="alert">
                  {errorCount === 1 ? "1 field needs" : `${errorCount} fields need`} your attention above.
                </p>
              )}
              {status === "error" && <p className="text-red-400 text-sm" role="alert">{serverMsg}</p>}

              <button type="submit" disabled={status === "loading"}
                className="w-full py-3.5 rounded-2xl bg-brand hover:bg-brand-deep disabled:opacity-60 text-white font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                {status === "loading" ? "Sending…" : "Send request"}
              </button>
            </form>
          )}
        </AnimateIn>
      </div>
    </section>
  );
}
