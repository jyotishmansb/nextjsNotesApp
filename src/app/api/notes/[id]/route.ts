import { NextResponse } from "next/server";
import prisma from "@/lib/db";

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const body = await request.json();
    const { title, content } = body;

    if (!title || !content) {
      return NextResponse.json({ data: null, error: "Title and content are required" }, { status: 400 });
    }

    const note = await prisma.note.update({
      where: { id: params.id },
      data: {
        title,
        content,
      },
    });

    return NextResponse.json({ data: note, error: null }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ data: null, error: "Failed to update note or note not found" }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    await prisma.note.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ data: { success: true }, error: null }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ data: null, error: "Failed to delete note or note not found" }, { status: 500 });
  }
}
