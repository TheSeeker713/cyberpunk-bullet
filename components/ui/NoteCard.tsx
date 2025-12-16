"use client";

import { Check, Trash2 } from "lucide-react";
import React from "react";
import { cn } from "@/lib/utils";

interface NoteCardProps {
  id: string;
  text: string;
  date?: string;
  completed?: boolean;
  onToggle?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export default function NoteCard({
  id,
  text,
  date,
  completed = false,
  onToggle,
  onDelete,
}: NoteCardProps) {
  return (
    <div
      className={cn(
        "glass p-4 rounded-lg flex items-start justify-between gap-4",
        completed ? "opacity-60 line-through" : ""
      )}
      aria-label={`note-${id}`}
    >
      <div className="flex-1">
        <div className="text-sm text-gray-300 mb-1">{date}</div>
        <div className="text-lg">{text}</div>
      </div>

      <div className="flex gap-2 items-center">
        <button
          className="p-2 rounded-md hover:bg-white/5"
          aria-label="toggle"
          onClick={() => onToggle?.(id)}
        >
          <Check size={18} className={completed ? "text-[var(--accent)]" : ""} />
        </button>
        <button
          className="p-2 rounded-md hover:bg-red-600/20"
          aria-label="delete"
          onClick={() => onDelete?.(id)}
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}
