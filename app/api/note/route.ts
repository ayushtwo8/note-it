import { prisma } from "@/lib/prisma"

export async function GET() {
    try {
        const notes = await prisma.note.findMany()
        return new Response(JSON.stringify(notes))
    } catch (error) {
        console.error("Error fetching notes:", error)
        return new Response("Error fetching notes", { status: 500 })
    }
    
}

// get all notes
// create a note