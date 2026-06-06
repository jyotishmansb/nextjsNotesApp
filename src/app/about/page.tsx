export const dynamic = "force-static";

export default function About() {
  return (
    <div className="form-container" style={{ maxWidth: "800px" }}>
      <h1 className="page-title" style={{ marginBottom: "1rem" }}>About Premium Notes</h1>
      
      <p style={{ marginBottom: "1rem" }}>
        Premium Notes is a beautiful, modern application built with Next.js App Router.
        It demonstrates various rendering strategies and the difference between Server Actions
        and API Routes.
      </p>
      
      <h2 style={{ margin: "1.5rem 0 0.5rem" }}>Technology Stack</h2>
      <ul style={{ listStylePosition: "inside", paddingLeft: "1rem", lineHeight: "1.8" }}>
        <li><strong>Framework:</strong> Next.js (App Router)</li>
        <li><strong>Database:</strong> SQLite with Prisma ORM</li>
        <li><strong>Styling:</strong> Premium Vanilla CSS</li>
        <li><strong>Mutations:</strong> Server Actions for forms</li>
        <li><strong>API:</strong> Standard REST endpoints for external consumption</li>
      </ul>

      <h2 style={{ margin: "1.5rem 0 0.5rem" }}>Rendering Strategies Used</h2>
      <ul style={{ listStylePosition: "inside", paddingLeft: "1rem", lineHeight: "1.8" }}>
        <li><strong>SSR (Server-Side Rendering):</strong> Home page and individual Note pages.</li>
        <li><strong>SSG (Static Site Generation):</strong> This About page. It never changes after build.</li>
        <li><strong>ISR (Incremental Static Regeneration):</strong> The Stats page, which updates periodically.</li>
      </ul>
    </div>
  );
}
