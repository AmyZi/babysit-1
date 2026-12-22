import type { Submission } from "./schema";

type Rec = Submission & { createdAt: string };
type Adapter = (r: Rec) => Promise<boolean>; // resolves false when not configured

const supabase: Adapter = async (r) => {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return false;
  const res = await fetch(`${url}/rest/v1/${process.env.SUPABASE_TABLE || "waitlist"}`, {
    method: "POST",
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify({ type: r.type, email: r.email, payload: r, created_at: r.createdAt }),
  });
  if (!res.ok) throw new Error(`Supabase ${res.status}: ${await res.text()}`);
  return true;
};

const resend: Adapter = async (r) => {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.NOTIFY_TO_EMAIL;
  if (!key || !to) return false;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.RESEND_FROM || "villagepod <onboarding@resend.dev>",
      to: to.split(",").map((s) => s.trim()),
      subject: `New ${r.type} signup: ${r.name}`,
      text: JSON.stringify(r, null, 2),
      reply_to: r.email,
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
  return true;
};

const sheets: Adapter = async (r) => {
  const url = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!url) return false;
  const flat = Object.fromEntries(
    Object.entries(r).map(([k, v]) => [k, Array.isArray(v) ? v.join(", ") : v]),
  );
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(flat) });
  if (!res.ok) throw new Error(`Sheets webhook ${res.status}`);
  return true;
};

export async function store(data: Submission) {
  const rec: Rec = { ...data, createdAt: new Date().toISOString() };
  delete (rec as { website?: string }).website;
  const results = await Promise.allSettled([supabase(rec), resend(rec), sheets(rec)]);
  const configured = results.filter((r) => !(r.status === "fulfilled" && r.value === false));
  const ok = results.some((r) => r.status === "fulfilled" && r.value === true);
  results.forEach((r) => r.status === "rejected" && console.error("[waitlist] adapter failed:", r.reason));
  if (configured.length === 0) {
    console.log("[waitlist] (console adapter)", JSON.stringify(rec));
    return;
  }
  if (!ok) throw new Error("All configured storage adapters failed");
}
