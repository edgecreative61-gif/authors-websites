"use client";
import { useState } from "react";
import type { SiteConfig } from "@/content/types";

export function Newsletter({ site }: { site: SiteConfig }) {
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setState("busy");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "subscribe", site: site.id, email: data.get("email"), website: data.get("website") }),
      });
      setState(res.ok ? "ok" : "err");
      if (res.ok) form.reset();
    } catch {
      setState("err");
    }
  }
  return (
    <form className="form news-form" onSubmit={onSubmit} noValidate={false}>
      <label htmlFor={`email-${site.id}`} className="label">Email address</label>
      <div className="news-row">
        <input id={`email-${site.id}`} name="email" type="email" required autoComplete="email" placeholder="you@example.com" className="input" />
        <input name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
        <button className="btn btn-primary" type="submit" disabled={state === "busy"}>
          {state === "busy" ? "Sending" : site.newsletter.button}
        </button>
      </div>
      <p className="small form-msg" role="status" aria-live="polite">
        {state === "ok" && "Thank you. You are on the list."}
        {state === "err" && "Something went wrong. Please check your email and try again."}
      </p>
    </form>
  );
}
