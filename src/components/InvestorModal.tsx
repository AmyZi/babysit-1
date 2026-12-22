"use client";
import { useEffect, useState } from "react";
import { Loader2, X } from "lucide-react";
import { site } from "@/config/site";
import { investorSchema } from "@/lib/schema";
import { useWaitlistForm } from "@/lib/useWaitlistForm";
import { Field, Pills } from "./fields";
import Success, { type Done } from "./Success";

const initial = { type: "investor" as const, name: "", email: "", firm: "", stage: "", message: "", website: "" };

export default function InvestorModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [done, setDone] = useState<Done | null>(null);
  const f = useWaitlistForm(investorSchema, initial, () => setDone({ role: "investor", rows: [] }));
  const { data, set, errors } = f;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-labelledby="inv-title">
      <div className="absolute inset-0 bg-ink/50" onClick={onClose} />
      <aside className="absolute right-0 top-0 h-full w-full max-w-md animate-slideIn overflow-y-auto bg-cream p-6 shadow-2xl">
        <button type="button" onClick={onClose} aria-label="Close" className="absolute right-4 top-4 rounded-full p-2 hover:bg-ink/5" autoFocus>
          <X size={20} aria-hidden="true" />
        </button>
        {done ? (
          <Success done={done} />
        ) : (
          <>
            <h2 id="inv-title" className="pr-10 font-serif text-3xl">Investor inquiry</h2>
            <p className="mt-2 text-ink/70">{site.investor.intro}</p>
            <ul className="mt-4 space-y-2 rounded-2xl bg-sand p-4 text-sm">
              {site.investor.points.map((p) => (
                <li key={p} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" aria-hidden="true" />{p}</li>
              ))}
            </ul>
            <form onSubmit={f.submit} noValidate className="mt-6 space-y-5">
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={data.website} onChange={(e) => set("website", e.target.value)} />
              <Field label="Name" required htmlFor="i-name" error={errors.name}>
                <input id="i-name" className="input" autoComplete="name" value={data.name} onChange={(e) => set("name", e.target.value)} />
              </Field>
              <Field label="Email" required htmlFor="i-email" error={errors.email}>
                <input id="i-email" type="email" className="input" autoComplete="email" value={data.email} onChange={(e) => set("email", e.target.value)} />
              </Field>
              <Field label="Firm / angel group" htmlFor="i-firm">
                <input id="i-firm" className="input" placeholder="Optional" value={data.firm} onChange={(e) => set("firm", e.target.value)} />
              </Field>
              <Field label="Check size / interest stage" required error={errors.stage}>
                <Pills value={data.stage} onChange={(v) => set("stage", v)} options={[
                  { value: "pre-seed", label: "Pre-seed" }, { value: "seed", label: "Seed" }, { value: "angel", label: "Angel" }, { value: "strategic", label: "Strategic" },
                ]} />
              </Field>
              <Field label="Short message" htmlFor="i-msg">
                <textarea id="i-msg" rows={4} className="input" value={data.message} onChange={(e) => set("message", e.target.value)} />
              </Field>
              {f.serverError && <p role="alert" className="text-sm text-red-700">{f.serverError}</p>}
              <button type="submit" className="btn w-full" disabled={f.status === "loading"}>
                {f.status === "loading" && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}
                {f.status === "loading" ? "Sending…" : "Send inquiry"}
              </button>
            </form>
          </>
        )}
      </aside>
    </div>
  );
}
