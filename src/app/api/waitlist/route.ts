import { NextResponse } from "next/server";
import { submissionSchema } from "@/lib/schema";
import { store } from "@/lib/storage";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }
  // Honeypot: pretend success for bots
  if (typeof body === "object" && body && (body as { website?: string }).website) {
    return NextResponse.json({ ok: true });
  }
  const parsed = submissionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, errors: parsed.error.flatten().fieldErrors }, { status: 400 });
  }
  try {
    await store(parsed.data);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ ok: false, error: "Could not save your response. Please try again." }, { status: 500 });
  }
}
