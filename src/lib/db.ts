import fs from 'fs/promises';
import path from 'path';

const DATA_FILE = path.join(process.cwd(), 'data.json');

type Note = {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
};

async function getNotes(): Promise<Note[]> {
  try {
    const data = await fs.readFile(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

async function saveNotes(notes: Note[]) {
  await fs.writeFile(DATA_FILE, JSON.stringify(notes, null, 2), 'utf-8');
}

const prisma = {
  note: {
    findMany: async (options?: any) => {
      let notes = await getNotes();
      
      if (options?.where?.OR) {
        const query = options.where.OR[0].title.contains.toLowerCase();
        if (query) {
          notes = notes.filter(n => 
            n.title.toLowerCase().includes(query) || 
            n.content.toLowerCase().includes(query)
          );
        }
      }

      if (options?.orderBy?.updatedAt === 'desc') {
        notes.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
      }
      return notes;
    },
    create: async (options: { data: { title: string; content: string } }) => {
      const notes = await getNotes();
      const newNote: Note = {
        id: Math.random().toString(36).substring(2, 9),
        title: options.data.title,
        content: options.data.content,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      notes.push(newNote);
      await saveNotes(notes);
      return newNote;
    },
    update: async (options: { where: { id: string }, data: { title: string; content: string } }) => {
      const notes = await getNotes();
      const index = notes.findIndex(n => n.id === options.where.id);
      if (index === -1) throw new Error("Not found");
      notes[index] = {
        ...notes[index],
        title: options.data.title,
        content: options.data.content,
        updatedAt: new Date().toISOString()
      };
      await saveNotes(notes);
      return notes[index];
    },
    delete: async (options: { where: { id: string } }) => {
      let notes = await getNotes();
      notes = notes.filter(n => n.id !== options.where.id);
      await saveNotes(notes);
      return { success: true };
    },
    findUnique: async (options: { where: { id: string } }) => {
      const notes = await getNotes();
      return notes.find(n => n.id === options.where.id) || null;
    },
    count: async () => {
      const notes = await getNotes();
      return notes.length;
    },
    findFirst: async (options?: any) => {
      let notes = await getNotes();
      if (options?.orderBy?.createdAt === 'desc') {
        notes.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      }
      return notes[0] || null;
    }
  }
};

export default prisma;
