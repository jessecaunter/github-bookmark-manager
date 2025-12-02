import type { Bookmark } from "../types/Bookmark";

export const fetchRepo = async (identifier: string): Promise<Bookmark> => {
  const [owner, repo] = identifier.split("/");

  if (!owner || !repo) {
    throw new Error("Invalid identifier. Use the format owner/repo.");
  }

  const response = await fetch(`https://api.github.com/repos/${owner}/${repo}`);

  if (response.status === 404) {
    throw new Error("Repository not found.");
  }

  if (response.status === 403) {
    throw new Error("Rate limit exceeded. Try again later.");
  }

  if (!response.ok) {
    throw new Error("Failed to fetch repository.");
  }

  const data = await response.json();

  const bookmark: Bookmark = {
    id: `${owner}/${repo}`,
    name: data.name,
    description: data.description,
    stars: data.stargazers_count,
    language: data.language,
    url: data.html_url,
    updated_at: data.updated_at,
    bookmarked_at: new Date().toISOString(),
  };

  return bookmark;
}
