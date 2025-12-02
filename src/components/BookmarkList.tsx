import type { Bookmark } from "../types/Bookmark";
import BookmarkCard from "./BookmarkCard";

type BookmarkListProps = {
  bookmarks: Bookmark[];
};

const BookmarkList = ({ bookmarks }: BookmarkListProps) => {
  if (bookmarks.length === 0) {
    return (
      <p className="text-gray-500 text-center mt-10">
        No bookmarks yet — add your first one above!
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-4 mt-6">
      {bookmarks.map((bookmark) => (
        <BookmarkCard
          key={bookmark.id}
          bookmark={bookmark}
        />
      ))}
    </div>
  );
};

export default BookmarkList;
