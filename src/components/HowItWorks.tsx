import { CalendarCheck, Users, ShieldCheck } from "lucide-react";
import { site } from "@/config/site";

const icons = [CalendarCheck, Users, ShieldCheck];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="border-y border-ink/10 bg-sand px-4 py-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center font-serif text-3xl sm:text-4xl">How it works</h2>
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {site.steps.map((s, i) => {
            const Icon = icons[i];
            return (
              <li key={s.title} className="rounded-2xl border border-ink/10 bg-cream p-6">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-sage-soft text-sage">
                  <Icon size={22} aria-hidden="true" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-wide text-clay">Step {i + 1}</p>
                <h3 className="mt-1 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-ink/70">{s.body}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
