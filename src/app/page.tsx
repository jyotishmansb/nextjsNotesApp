import React from "react";
import Link from "next/link";
import prisma from "@/lib/db";
import { deleteNote } from "@/lib/actions";
import SearchBar from "@/components/SearchBar";

export const dynamic = "force-dynamic";

export default async function Home({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const query = searchParams.q || "";

  const notes = await prisma.note.findMany({
    where: {
      OR: [
        { title: { contains: query } },
        { content: { contains: query } },
      ],
    },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Your Notes</h1>
          <p className="page-subtitle">Manage your ideas and thoughts.</p>
        </div>
      </div>

      <React.Suspense fallback={<div style={{ marginBottom: "2rem" }}>Loading search...</div>}>
        <SearchBar />
      </React.Suspense>

      {notes.length === 0 ? (
        <div className="note-card" style={{ textAlign: "center", padding: "4rem" }}>
          <h3>{query ? "No notes found matching your search." : "No notes yet!"}</h3>
          {!query && <p className="note-excerpt">Click the button above to create your first note.</p>}
        </div>
      ) : (
        <div className="notes-grid">
          {notes.map((note) => (
            <div key={note.id} className="note-card">
              <h2 className="note-title">{note.title}</h2>
              <p className="note-excerpt">{note.content}</p>
              
              <div className="note-meta">
                <span>{new Date(note.updatedAt).toLocaleDateString()}</span>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <Link href={`/notes/${note.id}`} className="btn-secondary" style={{ padding: "0.3rem 0.6rem", fontSize: "0.8rem" }}>
                    View
                  </Link>
                  <form action={deleteNote.bind(null, note.id)}>
                    <button type="submit" className="btn-danger" style={{ padding: "0.3rem 0.6rem", fontSize: "0.8rem" }}>
                      Delete
                    </button>
                  </form>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
