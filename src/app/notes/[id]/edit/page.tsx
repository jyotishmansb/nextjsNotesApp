import { notFound } from "next/navigation";
import Link from "next/link";
import prisma from "@/lib/db";
import { updateNote } from "@/lib/actions";

export const dynamic = "force-dynamic";

export default async function EditNotePage({ params }: { params: { id: string } }) {
  const note = await prisma.note.findUnique({
    where: { id: params.id },
  });

  if (!note) {
    notFound();
  }

  // Bind the id to the server action
  const updateNoteWithId = updateNote.bind(null, note.id);

  return (
    <div className="form-container">
      <h1 className="page-title" style={{ marginBottom: "2rem" }}>Edit Note</h1>
      
      <form action={updateNoteWithId}>
        <div className="form-group">
          <label htmlFor="title" className="form-label">Title</label>
          <input 
            type="text" 
            id="title" 
            name="title" 
            required 
            defaultValue={note.title}
            className="form-input"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="content" className="form-label">Content</label>
          <textarea 
            id="content" 
            name="content" 
            required 
            defaultValue={note.content}
            className="form-textarea"
          />
        </div>
        
        <div className="form-actions">
          <Link href={`/notes/${note.id}`} className="btn-secondary">Cancel</Link>
          <button type="submit" className="btn-primary">Update Note</button>
        </div>
      </form>
    </div>
  );
}
