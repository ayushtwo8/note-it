"use client";

import NotesCard from "@/components/notes-card";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { set } from "zod";

interface Note {
  id: string;
  title: string;
  description?: string;
  userId?: string;
  updatedAt?: string;
}

export default function Dashboard() {
  const [open, setOpen] = useState(false);
  const [notes, setNotes] = useState<Note[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editNoteId, setEditNoteId] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const getNotes = async () => {
    const response = await fetch("/api/notes");
    const data = await response.json();
    setNotes(data);
  };

  useEffect(() => {
    getNotes();
  }, []);

  const createNote = async () => {
    const newNote = { title, description };
    const response = await fetch("/api/notes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newNote),
    });
    if (response.ok) {
      getNotes();
    }
    const data = await response.json();
    setTitle("");
    setDescription("");
    setOpen(false);
  };

  const deleteNote = async (id: string) => {
    const response = await fetch(`/api/notes/${id}`, {
      method: "DELETE",
    });
    if (response.ok) {
      getNotes();
    }
  }

  const startEditNote = (note: Note) => {
    setTitle(note.title);
    setDescription(note.description || "");
    setEditNoteId(note.id);
    setIsEditing(true);
  };

  const editNote = async() => {
    if (!editNoteId) return;

    const response = await fetch(`/api/notes/${editNoteId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, description }),
    });
    if (response.ok) {
      getNotes();
    }
    setIsEditing(false);
  }

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <Button onClick={() => setOpen(true)}>+ Create a Note</Button>

      

      {open && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-4 rounded shadow-lg w-96">
            <h2 className="text-lg font-bold mb-2">Create a New Note</h2>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              type="text"
              className="w-full border p-2 rounded mb-2"
              placeholder="Note Title"
            />
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full h-32 border p-2 rounded"
              placeholder="Write your note here..."
            ></textarea>

            <div className="flex justify-end mt-3 space-x-2">
              <Button variant="secondary" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => createNote()}>Save</Button>
            </div>
          </div>
        </div>
      )}

      {/* notes list will go here */}
      <div>
        <h2 className="text-lg font-bold mb-2">Notes</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {notes.map((note, index) => (
          <NotesCard
            className="shadow-sm "
            key={index}
            title={note.title}
            description={note.description}
            updatedAt={note.updatedAt}
            onDelete={() => deleteNote(note.id)}
            onEdit={() => startEditNote(note)}
          />
        ))}
        </div>
      </div>

      {
        isEditing && <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-4 rounded shadow-lg w-96">
            <h2 className="text-lg font-bold mb-2">Edit Note</h2>
            <input
              value={title}

              onChange={(e) => setTitle(e.target.value)}
              type="text"
              className="w-full border p-2 rounded mb-2"
              placeholder="Note Title"
            />
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full h-32 border p-2 rounded"
              placeholder="Write your note here..."
            ></textarea>

            <div className="flex justify-end mt-3 space-x-2">
              <Button variant="secondary" onClick={() => setIsEditing(false)}>
                Cancel
              </Button>
              <Button onClick={() => editNote()}>Save</Button>
            </div>
          </div>
        </div>
      }
    </div>
  );
}
