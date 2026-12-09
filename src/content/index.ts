import type { SiteConfig, SiteId } from "./types";
import { website1 } from "./website1";
import { website2 } from "./website2";
import { website3 } from "./website3";
import { website4 } from "./website4";

export const sites: Record<SiteId, SiteConfig> = { website1, website2, website3, website4 };
export const siteIds = Object.keys(sites) as SiteId[];

export function getSite(id: string): SiteConfig | undefined {
  return (sites as Record<string, SiteConfig>)[id];
}
