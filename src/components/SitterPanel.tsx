"use client";
import { Loader2 } from "lucide-react";
import { site } from "@/config/site";
import { sitterSchema } from "@/lib/schema";
import { useWaitlistForm } from "@/lib/useWaitlistForm";
import { Checks, Field, Pills, opts } from "./fields";
import type { Done } from "./Success";

const initial = {
  type: "babysitter" as const, name: "", email: "", phone: "", area: "", experience: "",
  skills: [] as string[], shifts: [] as string[], hours: "", podInterest: "", website: "",
};

export default function SitterPanel({ onDone }: { onDone: (d: Done) => void }) {
  const f = useWaitlistForm(sitterSchema, initial, (d) =>
    onDone({
      role: "babysitter",
      rows: [
        { label: "Area", value: d.area },
        ...(d.hours ? [{ label: "Hours per week", value: d.hours }] : []),
      ],
    }),
  );
  const { data, set, errors } = f;
  return (
    <div className="animate-fadeUp">
      <div className="rounded-2xl border border-sage bg-sage-soft/60 p-6 text-center">
        <p className="font-serif text-4xl">{site.sitter.payMin}–{site.sitter.payMax} SEK<span className="text-lg font-sans text-ink/60">/hr</span></p>
        <p className="mt-1 text-sm text-ink/80">{site.sitter.nightPay} kr/hr at night</p>
        <p className="mt-1 text-sm text-ink/80">{site.sitter.perks}</p>
        <p className="mx-auto mt-3 max-w-lg text-sm text-ink/80">{site.sitter.pitch}</p>
      </div>

      <form onSubmit={f.submit} noValidate className="mt-8 space-y-6">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={data.website} onChange={(e) => set("website", e.target.value)} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full name" required htmlFor="s-name" error={errors.name}>
            <input id="s-name" className="input" autoComplete="name" value={data.name} onChange={(e) => set("name", e.target.value)} />
          </Field>
          <Field label="Email" required htmlFor="s-email" error={errors.email}>
            <input id="s-email" type="email" className="input" autoComplete="email" value={data.email} onChange={(e) => set("email", e.target.value)} />
          </Field>
          <Field label="Phone number" htmlFor="s-phone">
            <input id="s-phone" type="tel" className="input" placeholder="Optional" autoComplete="tel" value={data.phone} onChange={(e) => set("phone", e.target.value)} />
          </Field>
          <Field label="City / area" required htmlFor="s-area" error={errors.area}>
            <input id="s-area" className="input" placeholder="e.g. Stockholm - Södermalm" value={data.area} onChange={(e) => set("area", e.target.value)} />
          </Field>
        </div>
        <Field label="Years of babysitting/childcare experience">
          <Pills value={data.experience} onChange={(v) => set("experience", v)} options={opts(["<1 yr", "1–2 yrs", "3–5 yrs", "5+ yrs"])} />
        </Field>
        <Field label="Certifications / skills">
          <Checks value={data.skills} onChange={(v) => set("skills", v)} options={opts(["First Aid / CPR (Barn-HLR)", "Type 1 Diabetes / CGM", "Severe Allergies / EpiPen", "Asthma / Epilepsy Care", "NPF (ADHD / Autism)", "TAKK / Sign Language (AKK)", "Physical Disability / LSS", "Infant Care (0–12 mo)", "Driver's license", "Swedish", "English"])} />
        </Field>
        <Field label="Preferred shifts">
          <Checks value={data.shifts} onChange={(v) => set("shifts", v)} options={opts(["Weekday afternoons", "Evenings", "Overnight / Sleepover pods", "Weekends"])} />
        </Field>
        <Field label="How many hours per week would you ideally like to work?">
          <Pills value={data.hours} onChange={(v) => set("hours", v)} options={opts(["5–10", "10–20", "20–30", "30+ hrs/week"])} />
        </Field>
        <Field label="Are you open to caring for two local families in an alternating-home Sleepover Pod for hourly pay and benefits?" required error={errors.podInterest}>
          <Pills value={data.podInterest} onChange={(v) => set("podInterest", v)} options={[
            { value: "yes", label: "Yes, interested" }, { value: "depends", label: "Depends on exact hours/pay" }, { value: "no", label: "Prefer 1-on-1 only" },
          ]} />
        </Field>
        {f.serverError && <p role="alert" className="text-sm text-red-700">{f.serverError}</p>}
        <button type="submit" className="btn w-full sm:w-auto" disabled={f.status === "loading"}>
          {f.status === "loading" && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}
          {f.status === "loading" ? "Saving…" : "Join the Sitter Waitlist"}
        </button>
      </form>
    </div>
  );
}
