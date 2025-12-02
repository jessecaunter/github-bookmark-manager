import type { Bookmark } from "../types/Bookmark";

type BookmarkCardProps = {
  bookmark: Bookmark;
  onRemove: (id: string) => void;
};

const BookmarkCard = ({ bookmark, onRemove }: BookmarkCardProps) => {
  return (
    <div className="p-4 bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col gap-2">
      <div className="flex justify-between items-start">
        <div>
          <a
            href={bookmark.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg font-semibold text-blue-600 hover:underline"
          >
            {bookmark.name}
          </a>
          <p className="text-sm text-gray-500">{bookmark.id}</p>
        </div>

        <button
          onClick={() => onRemove(bookmark.id)}
          className="text-red-600 text-sm font-medium hover:underline"
        >
          Remove
        </button>
      </div>

      {bookmark.description && (
        <p className="text-gray-700 text-sm">{bookmark.description}</p>
      )}

      <div className="flex flex-col gap-2 text-sm text-gray-600">
        <span>⭐ {bookmark.stars.toLocaleString()}</span>

        {bookmark.language && (
          <span>💻 {bookmark.language}</span>
        )}

        <span>
          ⏱️ Updated {new Date(bookmark.updated_at).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
};

export default BookmarkCard;
