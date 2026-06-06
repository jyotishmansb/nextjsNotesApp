import { createNote } from "@/lib/actions";
import Link from "next/link";

export default function CreateNotePage() {
  return (
    <div className="form-container">
      <h1 className="page-title" style={{ marginBottom: "2rem" }}>Create New Note</h1>
      
      <form action={createNote}>
        <div className="form-group">
          <label htmlFor="title" className="form-label">Title</label>
          <input 
            type="text" 
            id="title" 
            name="title" 
            required 
            placeholder="My awesome idea..."
            className="form-input"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="content" className="form-label">Content</label>
          <textarea 
            id="content" 
            name="content" 
            required 
            placeholder="Write your details here... (Markdown is supported! Use **bold**, # headings, etc.)"
            className="form-textarea"
          />
        </div>
        
        <div className="form-actions">
          <Link href="/" className="btn-secondary">Cancel</Link>
          <button type="submit" className="btn-primary">Save Note</button>
        </div>
      </form>
    </div>
  );
}
