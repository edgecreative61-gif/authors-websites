import type { Metadata } from "next";
import TeacherPage from "@/components/TeacherPage";

export const metadata: Metadata = { title: "Parents and Teachers", description: "Classroom guides, school visits and the garden studio of Daisy Miller." };

export default function Page() {
  return <TeacherPage />;
}
