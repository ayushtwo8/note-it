import { Button } from "@/components/ui/button";
import React from "react";

interface NoteInputModalProps {
  open: boolean;
  onClose: () => void;
  onSave: () => void;
  title: string;
  description: string;
  setTitle: (val: string) => void;
  setDescription: (val: string) => void;
  isEditing?: boolean;
}

export default function NoteInputModal({
  open,
  onClose,
  onSave,
  title,
  description,
  setTitle,
  setDescription,
  isEditing = false,
}: NoteInputModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-4 rounded shadow-lg w-96">
        <h2 className="text-lg font-bold mb-2">
          {isEditing ? "Edit Note" : "Create a New Note"}
        </h2>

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
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={onSave}>
            {isEditing ? "Update" : "Save"}
          </Button>
        </div>
      </div>
    </div>
  );
};


