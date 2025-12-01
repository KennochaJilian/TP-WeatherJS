const STORAGE_KEY = "weatherHistory";

export const loadHistoryFromStorage = (): string[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed as string[];
    }
    return [];
  } catch (e) {
    console.warn("Impossible de charger l'historique depuis localStorage.", e);
    return [];
  }
};

export const saveHistoryToStorage = (history: string[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
};
