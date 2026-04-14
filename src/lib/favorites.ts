import type { Drug } from "./api";

const STORAGE_KEY = "dua_favorites";

export function getFavorites(): Drug[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function toggleFavorite(drug: Drug): Drug[] {
  const favs = getFavorites();
  const idx = favs.findIndex((f) => f.id === drug.id);
  if (idx >= 0) {
    favs.splice(idx, 1);
  } else {
    favs.push(drug);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favs));
  return favs;
}

export function isFavorite(id: string): boolean {
  return getFavorites().some((f) => f.id === id);
}
