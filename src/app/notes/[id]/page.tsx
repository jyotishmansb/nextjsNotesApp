import { notFound } from "next/navigation";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import prisma from "@/lib/db";
import { deleteNote } from "@/lib/actions";

export const dynamic = "force-dynamic";

export default async function NotePage({ params }: { params: { id: string } }) {
  const note = await prisma.note.findUnique({
    where: { id: params.id },
  });

  if (!note) {
    notFound();
  }

  return (
    <div className="form-container">
      <div className="page-header" style={{ marginBottom: "1rem" }}>
        <div>
          <h1 className="page-title">{note.title}</h1>
          <p className="page-subtitle">
            Created: {new Date(note.createdAt).toLocaleString()} <br />
            Last Updated: {new Date(note.updatedAt).toLocaleString()}
          </p>
        </div>
      </div>

      <div className="markdown-body" style={{ padding: "2rem 0", fontSize: "1.1rem", borderTop: "1px solid var(--border-color)", borderBottom: "1px solid var(--border-color)", marginBottom: "2rem" }}>
        <ReactMarkdown>{note.content}</ReactMarkdown>
      </div>

      <div style={{ display: "flex", gap: "1rem" }}>
        <Link href={`/notes/${note.id}/edit`} className="btn-primary">
          Edit Note
        </Link>
        <form action={deleteNote.bind(null, note.id)}>
          <button type="submit" className="btn-danger">
            Delete
          </button>
        </form>
        <Link href="/" className="btn-secondary ml-auto">
          Back to Notes
        </Link>
      </div>
    </div>
  );
}
