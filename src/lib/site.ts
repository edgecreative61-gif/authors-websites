import { notFound } from "next/navigation";
import { getSite } from "@/content";

export async function loadSite(params: Promise<{ site: string }>) {
  const site = getSite((await params).site);
  if (!site) notFound();
  return site;
}
