"use client";
import { useState } from "react";
import { Check, Link2 } from "lucide-react";
import { site } from "@/config/site";

export type Done = { role: "parent" | "babysitter" | "investor"; rows: { label: string; value: string }[] };

export default function Success({ done, onReset }: { done: Done; onReset?: () => void }) {
  const [copied, setCopied] = useState(false);
  const share = async () => {
    const role = done.role === "investor" ? "parent" : done.role;
    const url = `${window.location.origin}/?role=${role}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this link", url);
    }
  };
  return (
    <div className="animate-fadeUp py-6 text-center" role="status">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-sage-soft text-sage">
        <Check size={28} aria-hidden="true" />
      </div>
      <h3 className="font-serif text-3xl">{done.role === "investor" ? "Thank you!" : "You're on the list!"}</h3>
      <p className="mx-auto mt-2 max-w-md text-ink/70">
        {done.role === "investor" ? `We will be in touch from ${site.name} soon.` : `We will email you as soon as ${site.name} opens in your area.`}
      </p>
      {done.rows.length > 0 && (
        <dl className="mx-auto mt-6 max-w-md divide-y divide-ink/10 rounded-2xl border border-ink/10 bg-white text-left">
          {done.rows.map((r) => (
            <div key={r.label} className="flex justify-between gap-4 px-4 py-3 text-sm">
              <dt className="text-ink/60">{r.label}</dt>
              <dd className="text-right font-medium">{r.value}</dd>
            </div>
          ))}
        </dl>
      )}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {done.role !== "investor" && (
          <button type="button" onClick={share} className="btn">
            {copied ? <Check size={18} aria-hidden="true" /> : <Link2 size={18} aria-hidden="true" />}
            {copied ? "Link copied" : "Copy share link"}
          </button>
        )}
        {onReset && (
          <button type="button" onClick={onReset} className="pill">Submit another response</button>
        )}
      </div>
    </div>
  );
}
