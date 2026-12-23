"use client";
import { Check, Loader2 } from "lucide-react";
import { fmt, planOptions, site } from "@/config/site";
import { parentSchema } from "@/lib/schema";
import { useWaitlistForm } from "@/lib/useWaitlistForm";
import { Checks, Field, Pills, opts } from "./fields";
import type { Done } from "./Success";

const initial = {
  type: "parent" as const, name: "", email: "", area: "", plan: "", podInterest: "",
  children: [] as string[], needs: [] as string[], frustration: "", founding: true, website: "",
};

export default function ParentPanel({ onDone }: { onDone: (d: Done) => void }) {
  const f = useWaitlistForm(parentSchema, initial, (d) =>
    onDone({
      role: "parent",
      rows: [
        { label: "Plan", value: planOptions.find((p) => p.value === d.plan)?.label ?? "" },
        { label: "Neighborhood", value: d.area },
        { label: "Founding Member", value: d.founding ? "Reserved" : "Not reserved" },
      ],
    }),
  );
  const { data, set, errors } = f;
  return (
    <div className="animate-fadeUp">
      <div id="pricing" className="mb-5 text-center">
        <h2 className="font-serif text-3xl">Monthly subscriptions</h2>
        <p className="mt-2 text-sm text-ink/80">{site.billingNote}</p>
        <p className="mt-2 text-sm text-ink/70">{site.pricingNote}</p>
      </div>
      <div role="radiogroup" aria-label="Choose a plan" className="grid gap-3 md:grid-cols-3">
        {site.plans.map((p) => {
          const on = data.plan === p.id;
          return (
            <button
              key={p.id}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => set("plan", p.id)}
              className={`relative rounded-2xl border p-4 text-left transition ${
                on
                  ? "border-sage bg-sage-soft ring-2 ring-sage"
                  : p.highlight
                    ? "border-sage/60 bg-sage-soft/40 hover:border-sage md:-mt-2 md:pb-6"
                    : "border-ink/10 bg-white hover:border-ink/40"
              }`}
            >
              {p.badge && <span className="mb-2 inline-block rounded-full bg-sage px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">{p.badge}</span>}
              <span className="flex items-center justify-between gap-2">
                <span className="font-semibold">{p.name}</span>
                {on && <Check size={18} className="text-sage" aria-hidden="true" />}
              </span>
              <span className="mt-1 block font-serif text-3xl">{fmt(p.id === "pod" ? site.podDetails.netPerFamily : p.net)} kr<span className="text-base font-sans text-ink/60"> / month{p.id === "pod" ? " / family" : ""}</span></span>
              <span className="block text-xs text-ink/60">{site.rutNote} · {fmt(p.gross)} kr pre-RUT{p.id === "pod" ? " total" : ""} incl. VAT</span>
              {p.id === "pod" && <span className="mt-1 block text-xs text-ink/70">{fmt(p.net)} kr/month total for 2 families · {fmt(site.podDetails.grossPerFamily)} kr pre-RUT / family</span>}
              <span className="mt-3 block text-sm text-ink/80">{p.blurb}</span>
              <span className="mt-3 block text-xs text-ink/60">Monthly subscription · automatic billing</span>
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-center text-sm text-ink/70">{site.pricingCaption}</p>

      <div className="mt-4 rounded-2xl bg-sand p-4 text-sm text-ink/80">
        <p>{site.podDetails.rotation}</p>
        <p className="mt-2">{site.podDetails.rut}</p>
      </div>
      <form onSubmit={f.submit} noValidate className="mt-8 space-y-6">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={data.website} onChange={(e) => set("website", e.target.value)} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full name" required htmlFor="p-name" error={errors.name}>
            <input id="p-name" className="input" autoComplete="name" value={data.name} onChange={(e) => set("name", e.target.value)} />
          </Field>
          <Field label="Email" required htmlFor="p-email" error={errors.email}>
            <input id="p-email" type="email" className="input" autoComplete="email" value={data.email} onChange={(e) => set("email", e.target.value)} />
          </Field>
        </div>
        <Field label="Postal code / neighborhood" required htmlFor="p-area" error={errors.area}>
          <input id="p-area" className="input" placeholder="e.g. Gothenburg - Majorna, Linné" value={data.area} onChange={(e) => set("area", e.target.value)} />
        </Field>
        <Field label="Which plan fits your budget and needs?" required error={errors.plan}>
          <Pills value={data.plan} onChange={(v) => set("plan", v)} options={planOptions} />
        </Field>
        <Field label="Would you be open to sharing a trusted sitter/sleepover with one other local family in your neighborhood to keep costs low?" required error={errors.podInterest}>
          <Pills value={data.podInterest} onChange={(v) => set("podInterest", v)} options={[
            { value: "yes", label: "Yes, love the idea" }, { value: "maybe", label: "Maybe, if I meet them first" }, { value: "no", label: "No, 1-on-1 only" },
          ]} />
        </Field>
        <Field label="How many children & age ranges?">
          <Checks value={data.children} onChange={(v) => set("children", v)} options={opts(["0–1", "1–3", "4–6", "7–10", "10+"])} />
        </Field>
        <Field label="When do you need care most often?">
          <Checks value={data.needs} onChange={(v) => set("needs", v)} options={opts(["Weekday afternoons", "Friday/Saturday nights", "Overnight sleepovers", "Weekends daytime"])} />
        </Field>
        <Field label="Biggest frustration with current apps/agencies (Yepstr, Babysits, nanny agencies)?" htmlFor="p-fr">
          <textarea id="p-fr" rows={3} className="input" placeholder="Optional" value={data.frustration} onChange={(e) => set("frustration", e.target.value)} />
        </Field>
        <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-sand p-4 text-sm">
          <input type="checkbox" className="mt-0.5 h-5 w-5 accent-[#2F5D50]" checked={data.founding} onChange={(e) => set("founding", e.target.checked)} />
          <span>Reserve my Founding Member spot (priority pod matching when we launch in my area — no obligation today).</span>
        </label>
        {f.serverError && <p role="alert" className="text-sm text-red-700">{f.serverError}</p>}
        <button type="submit" className="btn w-full sm:w-auto" disabled={f.status === "loading"}>
          {f.status === "loading" && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}
          {f.status === "loading" ? "Saving…" : "Lock In My Spot"}
        </button>
      </form>
    </div>
  );
}
