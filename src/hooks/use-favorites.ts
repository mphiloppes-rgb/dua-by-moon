import { useState, useCallback, useSyncExternalStore } from "react";
import type { Drug } from "@/lib/api";
import { getFavorites, toggleFavorite as toggle, isFavorite as checkFav } from "@/lib/favorites";

let listeners: Array<() => void> = [];

function subscribe(cb: () => void) {
  listeners.push(cb);
  return () => {
    listeners = listeners.filter((l) => l !== cb);
  };
}

function emitChange() {
  listeners.forEach((l) => l());
}

let snapshot = getFavorites();

function getSnapshot() {
  return snapshot;
}

export function useFavorites() {
  const favorites = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  const toggleFavorite = useCallback((drug: Drug) => {
    snapshot = toggle(drug);
    emitChange();
  }, []);

  const isFavorite = useCallback(
    (id: string) => favorites.some((f) => f.id === id),
    [favorites]
  );

  return { favorites, toggleFavorite, isFavorite };
}
