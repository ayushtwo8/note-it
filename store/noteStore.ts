import { create } from "zustand";

export interface Note {
    id?: string;
    title: string;
    description?: string;
    userId?: string;
    updatedAt?: string;
}

interface NoteState {
    notes: Note[];
    loading: boolean;
    isOpen: boolean;
    isEditing: boolean;
    editNoteId: string | null;
    title: string;
    description: string;
    getNotes: () => Promise<void>;
    handleSave: () => Promise<void>;
    deleteNote: (id: string) => Promise<void>;
    startEditNote: (note: Note) => void;
    setIsOpen: (isOpen: boolean) => void;
    setTitle: (title: string) => void;
    setDescription: (description: string) => void;
    resetForm: () => void;
}

export const useNoteStore = create<NoteState>((set, get) => ({
    notes: [],
    loading: false,
    isOpen: false,
    isEditing: false,
    editNoteId: null,
    title: "",
    description: "",

    getNotes: async () => {
        set({ loading: true });
        const response = await fetch("/api/notes");
        const data = await response.json();
        set({ notes: data, loading: false });
    },

    handleSave: async () => {
        const { isEditing, editNoteId, title, description, getNotes } = get();

        if( isEditing && editNoteId ){
            set({ loading: true });
            const res = await fetch(`/api/notes/${editNoteId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ title, description }),
            });
            set({ loading: false });
            if (res.ok) {
                getNotes();
            }
        } else {
            set({ loading: true });
            const res = await fetch("/api/notes", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ title, description }),
            });
            set({ loading: false });
            if (res.ok) {
                getNotes();
            }
        }
        get().resetForm();
        set({ isOpen: false });
    },

    deleteNote: async (id: string) => {
        set({ loading: true });
        const res = await fetch(`/api/notes/${id}`, {
            method: "DELETE",
        });
        set({ loading: false });
        if (res.ok) {
            get().getNotes();
        }
    },

    startEditNote: (note: Note) => {
        set({
            title: note.title,
            description: note.description || "",
            editNoteId: note.id || null,
            isEditing: true,
            isOpen: true,
        });
    },

    setIsOpen: (isOpen: boolean) => {
        set({ isOpen });
    },

    setTitle: (title: string) => {
        set({ title });
    },

    setDescription: (description: string) => {
        set({ description });
    },

    resetForm: () => {
        set({
            title: "",
            description: "",
            isEditing: false,
            editNoteId: null,
        });
    },
}))

