import { useState } from 'react';
import { Note } from './types';
import { STORAGE_KEYS, getFromStorage, saveToStorage } from '@/lib/storage';

export const useNotes = () => {
  const [notes, setNotes] = useState<Note[]>(() => getFromStorage<Note[]>(STORAGE_KEYS.NOTES, []));

  const addNote = (note: Note) => {
    const newNotes = [...notes, note];
    setNotes(newNotes);
    saveToStorage(STORAGE_KEYS.NOTES, newNotes);
  };

  const deleteNote = (id: string) => {
    const newNotes = notes.filter(n => n.id !== id);
    setNotes(newNotes);
    saveToStorage(STORAGE_KEYS.NOTES, newNotes);
  };

  return { notes, addNote, deleteNote };
};

