"use client";
import { useState } from "react";
import type { ZodTypeAny } from "zod";

export function useWaitlistForm<T extends Record<string, unknown>>(schema: ZodTypeAny, initial: T, onDone: (d: T) => void) {
  const [data, setData] = useState<T>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading">("idle");
  const [serverError, setServerError] = useState("");

  const set = <K extends keyof T>(k: K, v: T[K]) => {
    setData((d) => ({ ...d, [k]: v }));
    setErrors((e) => {
      const next = { ...e };
      delete next[k as string];
      return next;
    });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const i of parsed.error.issues) {
        const k = String(i.path[0]);
        if (!errs[k]) errs[k] = i.message;
      }
      setErrors(errs);
      setTimeout(() => document.querySelector('[data-error="true"]')?.scrollIntoView({ behavior: "smooth", block: "center" }), 50);
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/waitlist", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      onDone(data);
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setStatus("idle");
    }
  };

  return { data, set, errors, status, serverError, submit };
}
