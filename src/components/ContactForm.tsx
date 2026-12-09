"use client";
import { useState } from "react";
import type { SiteConfig } from "@/content/types";

export function ContactForm({ site }: { site: SiteConfig }) {
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    setState("busy");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "contact", site: site.id, name: d.get("name"), email: d.get("email"), message: d.get("message"), website: d.get("website") }),
      });
      setState(res.ok ? "ok" : "err");
      if (res.ok) form.reset();
    } catch {
      setState("err");
    }
  }
  return (
    <form className="form" onSubmit={onSubmit}>
      <label className="label" htmlFor="c-name">Your name</label>
      <input className="input" id="c-name" name="name" required autoComplete="name" maxLength={120} />
      <label className="label" htmlFor="c-email">Email address</label>
      <input className="input" id="c-email" name="email" type="email" required autoComplete="email" maxLength={200} />
      <label className="label" htmlFor="c-msg">Message</label>
      <textarea className="input" id="c-msg" name="message" rows={6} required maxLength={4000} />
      <input name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <button className="btn btn-primary" type="submit" disabled={state === "busy"}>
        {state === "busy" ? "Sending" : "Send message"}
      </button>
      <p className="small form-msg" role="status" aria-live="polite">
        {state === "ok" && "Thank you. Your message has been sent."}
        {state === "err" && "Something went wrong. Please check the form and try again."}
      </p>
    </form>
  );
}
