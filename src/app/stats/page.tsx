import prisma from "@/lib/db";

export const revalidate = 60; // ISR: Revalidate every 60 seconds

export default async function Stats() {
  const count = await prisma.note.count();
  const latestNote = await prisma.note.findFirst({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="form-container" style={{ maxWidth: "600px", textAlign: "center" }}>
      <h1 className="page-title" style={{ marginBottom: "1rem" }}>Application Stats</h1>
      <p style={{ color: "var(--text-secondary)", marginBottom: "2rem" }}>
        This page uses Incremental Static Regeneration (ISR). It regenerates every 60 seconds.
        Last generated at: {new Date().toLocaleTimeString()}
      </p>

      <div style={{ display: "flex", gap: "2rem", justifyContent: "center", marginBottom: "2rem" }}>
        <div className="note-card" style={{ flex: 1 }}>
          <h2 style={{ fontSize: "3rem", color: "var(--accent-color)" }}>{count}</h2>
          <p>Total Notes</p>
        </div>
      </div>

      {latestNote && (
        <div style={{ textAlign: "left" }}>
          <h3 style={{ marginBottom: "0.5rem" }}>Most Recent Note</h3>
          <div className="note-card">
            <h4 className="note-title">{latestNote.title}</h4>
            <p className="note-excerpt">{latestNote.content}</p>
          </div>
        </div>
      )}
    </div>
  );
}
