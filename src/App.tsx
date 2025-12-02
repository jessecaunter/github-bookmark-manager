import { useState } from "react";
import type { Bookmark } from "./types/Bookmark";
import BookmarkForm from "./components/BookmarkForm";
import BookmarkList from "./components/BookmarkList";

const App = () => {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);

  const handleAddBookmark = (bookmark: Bookmark) => {
    setBookmarks((prev) => [...prev, bookmark]);
  };

  const handleRemove = (id: string) => {
    setBookmarks((prev) => prev.filter((bookmark) => bookmark.id !== id));
  };

  return (
    <div className="max-w-2xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-6">GitHub Bookmark Manager</h1>

      <BookmarkForm
        existingIds={bookmarks.map((b) => b.id)}
        onAddBookmark={handleAddBookmark}
      />

      <BookmarkList bookmarks={bookmarks} onRemove={handleRemove} />
    </div>
  );
};

export default App;