import { NextResponse } from "next/server";
import prisma from "@/lib/db";

export async function GET() {
  try {
    const notes = await prisma.note.findMany({
      orderBy: { updatedAt: "desc" },
    });
    return NextResponse.json({ data: notes, error: null }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ data: null, error: "Failed to fetch notes" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, content } = body;

    if (!title || !content) {
      return NextResponse.json({ data: null, error: "Title and content are required" }, { status: 400 });
    }

    const note = await prisma.note.create({
      data: {
        title,
        content,
      },
    });

    return NextResponse.json({ data: note, error: null }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ data: null, error: "Failed to create note" }, { status: 500 });
  }
}
