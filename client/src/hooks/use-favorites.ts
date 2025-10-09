import { useState, useEffect, useCallback } from "react";

const FAVORITES_KEY = "erocks-favorites";

export function useFavorites() {
  const [favorites, setFavorites] = useState<Set<number>>(() => {
    if (typeof window === "undefined") return new Set();
    try {
      const stored = localStorage.getItem(FAVORITES_KEY);
      return stored ? new Set(JSON.parse(stored)) : new Set();
    } catch {
      return new Set();
    }
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(Array.from(favorites)));
    }
  }, [favorites]);

  const toggleFavorite = useCallback((nid: number) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(nid)) {
        next.delete(nid);
      } else {
        next.add(nid);
      }
      return next;
    });
  }, []);

  const isFavorite = useCallback((nid: number) => favorites.has(nid), [favorites]);

  return {
    favorites,
    toggleFavorite,
    isFavorite,
    favoriteCount: favorites.size,
  };
}
