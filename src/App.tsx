import { useState } from "react";
import type { Bookmark } from "./types/Bookmark";
import BookmarkForm from "./components/BookmarkForm";

const App = () => {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);

  const handleAddBookmark = (bookmark: Bookmark) => {
    setBookmarks((prev) => [...prev, bookmark]);
  };

  return (
    <div className="max-w-2xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-6">GitHub Bookmark Manager</h1>

      <BookmarkForm
        existingIds={bookmarks.map((b) => b.id)}
        onAddBookmark={handleAddBookmark}
      />

      {/* Temporary output for testing until BookmarkList exists */}
      <div className="mt-6">
        <pre className="bg-gray-100 p-4 rounded-lg text-sm">
          {JSON.stringify(bookmarks, null, 2)}
        </pre>
      </div>
    </div>
  );
};

export default App;