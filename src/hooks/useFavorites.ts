import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'topflex:favorites';

const readFavorites = () => {
  if (typeof window === 'undefined') {
    return [] as string[];
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter((item): item is string => typeof item === 'string');
  } catch {
    return [];
  }
};

const writeFavorites = (ids: string[]) => {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage errors (private mode, quota, etc).
  }
};

export const getFavorites = () => readFavorites();

export const toggleFavorite = (id: string) => {
  const current = readFavorites();
  const next = current.includes(id)
    ? current.filter((item) => item !== id)
    : [...current, id];

  writeFavorites(next);
  return next;
};

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>(() => readFavorites());

  useEffect(() => {
    setFavorites(readFavorites());
  }, []);

  const handleToggle = useCallback((id: string) => {
    setFavorites(toggleFavorite(id));
  }, []);

  const isFavorite = useCallback(
    (id: string) => favorites.includes(id),
    [favorites]
  );

  return {
    favorites,
    isFavorite,
    toggleFavorite: handleToggle,
  };
}
