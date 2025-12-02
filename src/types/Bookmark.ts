export type Bookmark = {
  id: string;            // "owner/repo"
  name: string;          // Repository name ("react")
  description: string | null;
  stars: number;
  language: string | null;
  url: string;
  updated_at: string;
  bookmarked_at: string;
}