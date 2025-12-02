import type { Bookmark } from "../types/Bookmark";

const STORAGE_KEY = "github-bookmarks";

export const loadBookmarks = (): Bookmark[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    return JSON.parse(stored) as Bookmark[];
  } catch {
    console.error("Failed to parse bookmarks from localStorage");
    return [];
  }
};

export const saveBookmarks = (bookmarks: Bookmark[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
  } catch {
    console.error("Failed to save bookmarks to localStorage");
  }
};
