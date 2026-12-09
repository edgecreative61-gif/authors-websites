import { NextResponse } from "next/server";
import { siteIds } from "@/content";

export const runtime = "nodejs";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  // honeypot: bots fill the hidden field, humans never see it
  if (str(body.website, 200)) return NextResponse.json({ ok: true });

  const site = str(body.site, 20);
  const type = str(body.type, 20);
  const email = str(body.email, 200);
  if (!siteIds.includes(site as never) || !["subscribe", "contact"].includes(type) || !emailRe.test(email)) {
    return NextResponse.json({ ok: false }, { status: 422 });
  }
  if (type === "contact") {
    if (!str(body.name, 120) || str(body.message, 4000).length < 5) return NextResponse.json({ ok: false }, { status: 422 });
  }

  // TODO: connect an email provider (Resend, Mailchimp, ConvertKit...) here.
  // Until then submissions are validated and acknowledged, and logged to the server log only.
  console.info("[form]", { site, type });
  return NextResponse.json({ ok: true });
}
