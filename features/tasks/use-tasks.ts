import { useState } from 'react';
import { Task } from './types';
import { STORAGE_KEYS, getFromStorage, saveToStorage } from '@/lib/storage';

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>(() => getFromStorage<Task[]>(STORAGE_KEYS.TASKS, []));

  const addTask = (task: Task) => {
    const newTasks = [...tasks, task];
    setTasks(newTasks);
    saveToStorage(STORAGE_KEYS.TASKS, newTasks);
  };

  const toggleTask = (id: string) => {
    const newTasks = tasks.map((t) => {
      if (t.id === id) {
        return { ...t, status: (t.status === 'completed' ? 'pending' : 'completed') as 'pending' | 'completed' };
      }
      return t;
    });
    setTasks(newTasks);
    saveToStorage(STORAGE_KEYS.TASKS, newTasks);
  };

  const deleteTask = (id: string) => {
    const newTasks = tasks.filter((t) => t.id !== id);
    setTasks(newTasks);
    saveToStorage(STORAGE_KEYS.TASKS, newTasks);
  };

  return { tasks, addTask, toggleTask, deleteTask };
};
