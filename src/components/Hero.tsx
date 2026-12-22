"use client";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { site } from "@/config/site";
import ParentPanel from "./ParentPanel";
import SitterPanel from "./SitterPanel";
import Success, { type Done } from "./Success";

type Role = "parent" | "babysitter";
const tabs: { id: Role; label: string }[] = [
  { id: "parent", label: "Parents" },
  { id: "babysitter", label: "Babysitters" },
];

export default function Hero() {
  const params = useSearchParams();
  const router = useRouter();
  const [role, setRole] = useState<Role>(params.get("role") === "babysitter" ? "babysitter" : "parent");
  const [done, setDone] = useState<Done | null>(null);

  const change = (r: Role) => {
    if (r === role) return;
    setRole(r);
    setDone(null);
    const p = new URLSearchParams(params.toString());
    p.set("role", r);
    router.replace(`?${p.toString()}`, { scroll: false });
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") change("babysitter");
    if (e.key === "ArrowLeft") change("parent");
  };

  return (
    <section id="waitlist" className="px-4 pb-20 pt-12 sm:pt-16">
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-block rounded-full border border-ink/15 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-sage">
          {site.hero.badge}
        </span>
        <h1 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl md:text-6xl">{site.hero.h1}</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-ink/70">{site.hero.sub}</p>
      </div>

      <div className="mx-auto mt-10 max-w-4xl rounded-3xl border border-ink/10 bg-white/70 p-4 shadow-sm sm:p-8">
        <div role="tablist" aria-label="I am a" onKeyDown={onKey} className="relative mx-auto grid max-w-sm grid-cols-2 rounded-full bg-ink/5 p-1">
          <span
            aria-hidden="true"
            className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-ink shadow transition-transform duration-300 ease-out ${role === "babysitter" ? "translate-x-full" : ""}`}
          />
          {tabs.map((t) => (
            <button
              key={t.id}
              id={`tab-${t.id}`}
              role="tab"
              type="button"
              aria-selected={role === t.id}
              aria-controls="waitlist-panel"
              tabIndex={role === t.id ? 0 : -1}
              onClick={() => change(t.id)}
              className={`relative z-10 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${role === t.id ? "text-cream" : "text-ink/70 hover:text-ink"}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div id="waitlist-panel" role="tabpanel" aria-labelledby={`tab-${role}`} className="mt-8">
          {done ? (
            <Success done={done} onReset={() => setDone(null)} />
          ) : role === "parent" ? (
            <ParentPanel key="parent" onDone={setDone} />
          ) : (
            <SitterPanel key="babysitter" onDone={setDone} />
          )}
        </div>
      </div>
    </section>
  );
}
