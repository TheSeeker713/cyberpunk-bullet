"use client";

import React, { useEffect, useState } from "react";
import NoteCard from "@/components/ui/NoteCard";

type Note = {
  id: string;
  text: string;
  date: string;
  completed: boolean;
};

const STORAGE_KEY = "cyberpunk-bullet-notes";

export default function Home() {
  const [notes, setNotes] = useState<Note[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Note[]) : [];
    } catch (e) {
      console.error(e);
      return [];
    }
  });

  const [text, setText] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch (e) {
      console.error(e);
    }
  }, [notes]);

  function addNote(inputText = text) {
    const trimmed = inputText.trim();
    if (!trimmed) return;
    const newNote: Note = {
      id: Date.now().toString(),
      text: trimmed,
      date: new Date().toLocaleString(),
      completed: false,
    };
    setNotes((prev) => [newNote, ...prev]);
    setText("");
  }

  function toggleNote(id: string) {
    setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, completed: !n.completed } : n)));
  }

  function deleteNote(id: string) {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }

  function purgeAll() {
    if (!confirm("Are you sure you want to delete all notes?")) return;
    setNotes([]);
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-8">
      <div className="w-full max-w-2xl">
        <header className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Cyberpunk Bullet Journal</h1>
          <div className="flex gap-2">
            <button
              onClick={purgeAll}
              className="text-sm px-3 py-1 rounded-md hover:bg-red-700/30 border border-white/5"
            >
              Purge
            </button>
          </div>
        </header>

        <section className="mb-6">
          <div className="glass p-4 rounded-lg flex gap-2">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  addNote();
                }
              }}
              placeholder="Write a note and press Enter..."
              className="flex-1 bg-transparent outline-none placeholder:text-white/60"
            />
            <button
              onClick={() => addNote()}
              aria-label="add"
              className="px-3 py-2 rounded-md bg-[var(--accent)] text-black font-semibold"
            >
              Add
            </button>
          </div>
        </section>

        <section className="flex flex-col gap-3">
          {notes.length === 0 ? (
            <div className="glass p-6 rounded-lg text-center text-white/70">No notes yet — add one above.</div>
          ) : (
            notes.map((n) => (
              <NoteCard
                key={n.id}
                id={n.id}
                text={n.text}
                date={n.date}
                completed={n.completed}
                onToggle={toggleNote}
                onDelete={deleteNote}
              />
            ))
          )}
        </section>
      </div>
    </main>
  );
}
