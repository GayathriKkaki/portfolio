import Button from "@/components/Button/Button";

export default function NotFound() {
  return (
    <section className="container" style={{ padding: "120px 24px", textAlign: "center" }}>
      <h1 style={{ fontSize: "3rem" }}>404</h1>
      <p style={{ margin: "12px 0 28px", color: "var(--muted)" }}>This page doesn&apos;t exist.</p>
      <Button href="/">Back home</Button>
    </section>
  );
}
