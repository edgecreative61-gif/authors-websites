import Link from "next/link";

export default function NotFound() {
  return (
    <main style={{ padding: "4rem 1.5rem", maxWidth: 640, margin: "0 auto", fontFamily: "system-ui, sans-serif" }}>
      <h1>Page not found</h1>
      <p>That page does not exist.</p>
      <Link href="/">Back to all author sites</Link>
    </main>
  );
}
