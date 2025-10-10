"use client";

import NoteInputModal from "@/components/note-input-modal";
import NotesCard from "@/components/notes-card";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useNoteStore } from "@/store/noteStore";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export interface Note {
  id?: string;
  title: string;
  description?: string;
  userId?: string;
  updatedAt?: string;
}

export default function Dashboard() {
  const {
    notes,
    loading,
    isOpen,
    isEditing,
    title,
    description,
    getNotes,
    handleSave,
    deleteNote,
    startEditNote,
    setIsOpen,
    setTitle,
    setDescription,
    resetForm,
  } = useNoteStore();
  

  

  useEffect(() => {
    getNotes();
  }, [getNotes]);



  if(loading){
    return <div className="flex items-center gap-4 justify-center p-4 ">
      <Button variant="ghost" disabled size="lg">
        <Spinner />
        Loading...
      </Button>
    </div>
  }

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <Button
        onClick={() => {
          resetForm();
          setIsOpen(true);
        }}
      >
        + Create a Note
      </Button>

      <NoteInputModal
        open={isOpen}
        onClose={() => setIsOpen(false)}
        onSave={(() => {
          handleSave();
          toast.success(isEditing ? "Note updated!" : "Note created!");
        })}
        title={title}
        description={description}
        setTitle={setTitle}
        setDescription={setDescription}
        isEditing={isEditing}
      />

      {/* notes list will go here */}
      <div>
        <h2 className="text-lg font-bold mb-2">Notes</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {notes.map((note) => (
            <NotesCard
              key={note.id}
              title={note.title}
              description={note.description}
              updatedAt={note.updatedAt}
              onDelete={() => {
                deleteNote(note.id!);
                toast.success("Note deleted!");
              }}
              onEdit={() => {
                startEditNote(note);
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
