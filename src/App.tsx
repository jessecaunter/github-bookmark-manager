import { useEffect, useState } from "react";
import BookmarkForm from "./components/BookmarkForm";
import BookmarkList from "./components/BookmarkList";
import SearchBar from "./components/SearchBar";
import type { Bookmark } from "./types/Bookmark";
import { loadBookmarks, saveBookmarks } from "./utils/storage";

const App = () => {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>(() => loadBookmarks());
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    saveBookmarks(bookmarks);
  }, [bookmarks]);

  const handleAddBookmark = (bookmark: Bookmark) => {
    setBookmarks((prev) => [...prev, bookmark]);
  };

  const handleRemove = (id: string) => {
    setBookmarks((prev) => prev.filter((bookmark) => bookmark.id !== id));
  };

  const filteredBookmarks = bookmarks.filter((bookmark) => {
    const query = searchQuery.toLowerCase();

    return (
      bookmark.name.toLowerCase().includes(query) ||
      bookmark.id.toLowerCase().includes(query) ||
      (bookmark.description?.toLowerCase().includes(query) ?? false) ||
      (bookmark.language?.toLowerCase().includes(query) ?? false)
    );
  });

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-6">GitHub Bookmark Manager</h1>

      <div className="mb-8">
        <BookmarkForm
          existingIds={bookmarks.map((b) => b.id)}
          onAddBookmark={handleAddBookmark}
        />
      </div>

      <div className="bg-gray-50 p-6 rounded-xl shadow-sm">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
        <BookmarkList bookmarks={filteredBookmarks} onRemove={handleRemove} />
      </div>
    </div>
  );
};

export default App;