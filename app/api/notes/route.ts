import { prisma } from "@/lib/prisma"
import { getServerSession, NextAuthOptions } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod"
import { authOptions } from "../auth/[...nextauth]/route";

const createNotesSchema = z.object({
    title: z.string().min(1, "Title is required"),
    description: z.string().optional(),
});

export async function POST(req: NextRequest) {
    const session = await getServerSession(authOptions);
    if (!session) {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();

    const { title, description } = createNotesSchema.parse(body);

    try {
        const newNote = await prisma.note.create({
            data: {
                title,
                description,
                userId: session.user.id,
            }
        })

        return NextResponse.json(newNote, { status: 201 });
    } catch (error) {
        console.error("Error creating note:", error);
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
    }
}

export async function GET() {
    const session = await getServerSession(authOptions);
    if (!session) {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    try {
        const userId = session.user.id;
        const notes = await prisma.note.findMany({
            where: { userId }
        })

        return NextResponse.json(notes, { status: 200 });
    } catch(error){
        console.error("Error fetching notes:", error);
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
    }
}

// get all notes
// create a note