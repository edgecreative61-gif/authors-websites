import type { Metadata } from "next";
import ClubClient from "@/components/ClubClient";

export const metadata: Metadata = { title: "Readers Club", description: "Discussion guides, matching bookmarks and the Evelyn Vance newsletter." };

export default function Club() {
  return <ClubClient />;
}
