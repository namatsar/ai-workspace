import { useState } from 'react';
import { Project } from './types';
import { STORAGE_KEYS, getFromStorage, saveToStorage } from '@/lib/storage';

export const useProjects = () => {
  const [projects, setProjects] = useState<Project[]>(() => getFromStorage<Project[]>(STORAGE_KEYS.PROJECTS, []));

  const addProject = (project: Project) => {
    const newProjects = [...projects, project];
    setProjects(newProjects);
    saveToStorage(STORAGE_KEYS.PROJECTS, newProjects);
  };

  const deleteProject = (id: string) => {
    const newProjects = projects.filter(p => p.id !== id);
    setProjects(newProjects);
    saveToStorage(STORAGE_KEYS.PROJECTS, newProjects);
  };

  return { projects, addProject, deleteProject };
};

