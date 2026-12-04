export const STORAGE_KEYS = {
  TASKS: 'orbit_tasks',
  PROJECTS: 'orbit_projects',
  NOTES: 'orbit_notes',
};

export const saveToStorage = <T>(key: string, data: T) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(key, JSON.stringify(data));
  }
};

export const getFromStorage = <T>(key: string, defaultValue: T): T => {
  if (typeof window !== 'undefined') {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  }
  return defaultValue;
};

