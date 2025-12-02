import type { Bookmark } from "../types/Bookmark";
import BookmarkCard from "./BookmarkCard";

type BookmarkListProps = {
  bookmarks: Bookmark[];
  onRemove: (id: string) => void;
};

const BookmarkList = ({ bookmarks, onRemove }: BookmarkListProps) => {
  if (bookmarks.length === 0) {
    return (
      <p className="text-gray-500 text-center mt-10">
        No bookmarks yet — add your first one above!
      </p>
    );
  }

  return (
    <div className="grid gap-6 mt-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {bookmarks.map((bookmark) => (
        <BookmarkCard
          key={bookmark.id}
          bookmark={bookmark}
          onRemove={onRemove}
        />
      ))}
    </div>
  );
};

export default BookmarkList;
