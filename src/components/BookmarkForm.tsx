import { useState } from "react";
import { fetchRepo } from "../utils/github";
import type { Bookmark } from "../types/Bookmark";

type BookmarkFormProps = {
  existingIds: string[];
  onAddBookmark: (bookmark: Bookmark) => void;
}

const BookmarkForm = ({ existingIds, onAddBookmark }: BookmarkFormProps) => {
  const [inputValue, setInputValue] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const identifier = inputValue.trim();

    if (!identifier.includes("/")) {
      setError('Please enter a valid identifier: "owner/repo"');
      return;
    }

    if (existingIds.includes(identifier)) {
      setError("You already bookmarked this repository.");
      return;
    }

    try {
      setLoading(true);
      const bookmark = await fetchRepo(identifier);
      onAddBookmark(bookmark);
      setInputValue("");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 p-4 rounded-xl bg-gray-50 border border-gray-200"
    >
      <div>
        <label className="block text-sm font-medium mb-1">
          Add GitHub Repository
        </label>

        <input
          type="text"
          placeholder="e.g. facebook/react"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="w-full p-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {error && (
        <p className="text-red-600 text-sm">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="bg-blue-600 text-white py-2 px-4 rounded-lg disabled:opacity-50"
      >
        {loading ? "Adding..." : "Add Bookmark"}
      </button>
    </form>
  );
};

export default BookmarkForm;
