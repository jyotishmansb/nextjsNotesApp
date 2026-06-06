# Premium Notes App

## Project Overview
Premium Notes is a beautiful, modern note-taking application built with Next.js (App Router). The app allows users to create, view, edit, and delete notes with Markdown support. It demonstrates various modern rendering strategies (SSR, SSG, ISR) alongside seamless data mutations using Next.js Server Actions, while also offering standard REST API routes for external consumption.

## Tech Stack Used
- **Framework:** Next.js (v16.2) using the App Router
- **Language:** TypeScript
- **Database:** SQLite
- **ORM:** Prisma
- **Styling:** Premium Vanilla CSS
- **Components:** React (v19)
- **Utilities:** `react-markdown` for Markdown rendering, `next-themes` for dark/light mode support

## Features Implemented
- Create, Read, Update, Delete (CRUD) operations for notes.
- Rich text rendering via Markdown support for note content.
- Dual mutation/data access strategies (Server Actions for the UI, REST APIs for external clients).
- Different rendering strategies used conditionally across different routes.
- Fully responsive, premium user interface.

## How to Run Locally

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd nextjsNoteapp
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Setup environment variables:**
   Create a `.env` file in the root directory (see [Environment Variables Required](#environment-variables-required)).

4. **Initialize the database:**
   ```bash
   npx prisma db push
   npx prisma generate
   ```

5. **Start the development server:**
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables Required
Create a `.env` file in the root of your project with the following variable to connect to the local SQLite database:

```env
DATABASE_URL="file:./dev.db"
```

## Database Setup Instructions
The application uses Prisma ORM with a local SQLite database (`dev.db`). 
To set it up:
1. Ensure your `.env` has the correct `DATABASE_URL` as shown above.
2. Run `npx prisma db push` to push the schema state to the database, which creates the required tables.
3. Run `npx prisma generate` to generate the Prisma Client for type-safe database queries in the app.

## Routes/Pages Included
- `/` - **Home Page:** Displays a list of all notes.
- `/notes/create` - **Create Note:** Form to create a new note.
- `/notes/[id]` - **Note Details:** View a specific note's full content (rendered from Markdown).
- `/notes/[id]/edit` - **Edit Note:** Form to edit an existing note.
- `/about` - **About Page:** Information about the application.
- `/stats` - **Stats Page:** Displays global application statistics like total note count.

## API Routes Included
The app provides a RESTful API under `/api/notes` for external consumption:
- `GET /api/notes` - Fetch all notes.
- `POST /api/notes` - Create a new note.
- `PUT /api/notes/[id]` - Update an existing note by ID.
- `DELETE /api/notes/[id]` - Delete a note by ID.

## Server Actions Used
Located in `src/lib/actions.ts`, these actions handle secure server-side form mutations directly:
- `createNote(formData)`: Parses form data, creates a note in the database, revalidates paths, and redirects.
- `updateNote(id, formData)`: Updates a note by ID, revalidates cache, and redirects.
- `deleteNote(id)`: Deletes a specific note and redirects to the home page.

## Rendering Strategies Used

This project actively showcases different Next.js rendering strategies:

### SSR (Server-Side Rendering)
- **Pages:** `/`, `/notes/[id]`, `/notes/[id]/edit`, `/notes/create`
- **Why:** Ensures the latest, up-to-date data is fetched dynamically on every single request. Indicated by `export const dynamic = "force-dynamic"`.

### SSG (Static Site Generation)
- **Pages:** `/about`
- **Why:** The content of the about page does not change frequently. It is statically generated at build time for maximum performance. Indicated by `export const dynamic = "force-static"`.

### ISR (Incremental Static Regeneration)
- **Pages:** `/stats`
- **Why:** The stats page caches its content but regenerates it in the background at a specific interval (every 60 seconds). This provides a balance between static performance and fresh data. Indicated by `export const revalidate = 60`.

## Any Assumptions or Limitations
- **Database:** SQLite is used for simplicity in local development. For a high-traffic production environment, it is recommended to migrate the Prisma datasource to PostgreSQL or MySQL.
- **Authentication:** There is no authentication or authorization layer implemented. Any user can view, edit, or delete any note.
- **Image Uploads:** Markdown supports image links, but there is no dedicated local file upload strategy implemented for notes.
