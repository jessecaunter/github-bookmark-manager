# GitHub Bookmark Manager

A lightweight React + TypeScript dashboard for bookmarking your favourite GitHub repositories.  
Built as part of the Concord Visa technical assessment.

This project focuses on:

- Clean, readable, production-quality code
- Sensible architecture decisions
- A laser-focused feature set suitable for a 1–2 hour time budget
- Demonstrating ability to integrate with external APIs (GitHub REST API)

---

## 🚀 Tech Stack

**Framework:** Vite + React 19 + TypeScript  
**Styling:** Tailwind CSS v4  
**State Management:** React hooks (`useState`, `useEffect`)  
**Persistence:** `localStorage` (via a small utility wrapper)  
**API:** GitHub REST API — `GET /repos/{owner}/{repo}`

### Why this stack?

#### **Vite over Next.js**

- This app is fully client-side; no SSR/SSG needed.
- Vite provides instant HMR, ultra-fast dev experience.

#### **React + TypeScript**

- Industry-standard combination.
- Ensures strong typing and better developer experience.
- React is a fast way to build small dashboards like this.

#### **Tailwind CSS**

- Extremely fast styling for short-scope projects.
- No need to learn or configure a heavy design system for an assessment.
- Considered using Mantine, but was reluctant to add learning overhead into the 1-2 hour timeframe.

---

## 📦 Features Implemented (MVP)

### ✔️ Add a GitHub repository by its identifier

Example: `facebook/react`

### ✔️ Fetch repository details from GitHub API

The app fetches:

- Name
- Owner/repo identifier (`id`)
- Description
- Star count
- Primary language
- GitHub URL
- Last updated time

### ✔️ Display a list of bookmarked repositories

Each bookmark shows:

- Title + link
- Description
- Stars
- Language
- Last updated

### ✔️ Remove a bookmark

Instant UI update + persistence.

### ✔️ Persistence via localStorage

- Bookmarks load on startup
- Bookmarks save automatically whenever the list changes

### ✔️ Extra Feature: Search / Filter

The user can filter bookmarks by:

- name
- owner/repo
- description
- language

Filtering is case-insensitive and real-time.

---

## 🔍 Architecture Overview

The app is a pure frontend, client-side application:

```
User Browser
↓
React Application
↓
localStorage (persistence)
↓
GitHub REST API (fetch on add)
```

There is **no backend**, no auth, and no server-side code.  
This keeps scope aligned with the 1–2 hour time budget and the assessment brief.

### Data Model (Bookmark)

```ts
export type Bookmark = {
  id: string; // "owner/repo" unique key
  name: string; // Repo name (from GitHub)
  description: string | null;
  stars: number;
  language: string | null;
  url: string;
  updated_at: string; // ISO timestamp from GitHub
  bookmarked_at: string; // ISO timestamp generated client-side
};
```

Key decisions:

- id is manually defined as "owner/repo" so duplicates are easy to detect.
- Full repo data is stored in localStorage to avoid re-fetching on startup.

---

## 🧠 Reasoning & Trade-offs

### ✔️ Storing full repo data (not just identifiers)

Fetching GitHub again on load was unnecessary for this demo.
Storing full data avoids:

- API rate limits
- extra network calls
- slower load times

Trade-off:
Star counts can become stale.
In production, I'd add:

- a manual “Refresh” button per bookmark
- a server-side cron job
- cached GitHub API proxy with TTL

### ✔️ No authentication

As per the brief — this is single-user only.

### ✔️ No backend

The GitHub API supports browser requests with proper CORS.
Adding a backend would have made the assessment needlessly heavy.

## ✔️ Search as the extra feature

This was chosen because:

- It adds real user value
- It’s achievable within minutes (not hours)
- It demonstrates thoughtful UX design
- It avoids unnecessary complexity

---

## 🧪 Testing & Quality

This project does not include automated tests due to the 1–2 hour time budget.  
In a production setting, I would add:

- Unit tests for utility functions (e.g., `storage.ts`, `github.ts`)
- Component tests for React components using **React Testing Library**
- Integration tests for the main bookmark workflow

---

## 🧪 How to Run Locally

### Requirements

- Node 19+

### Install & Run

```
npm install
npm run dev
```

Open the app at:

```
http://localhost:5173
```

### Manual Test Instructions

1. Add a GitHub repo identifier (e.g., `facebook/react`)
2. Verify that the repository details populate correctly
3. Use the search bar to filter bookmarks
4. Remove a bookmark and confirm it disappears
5. Refresh the page to check `localStorage` persistence

---

## 🗂️ Key Decisions Recap (for the reviewer)

- Chose Vite (fast builds, appropriate for CSR app)
- Used Tailwind for rapid prototyping
- Stored full repo objects instead of refetching
- Kept architecture deliberately minimal per the brief
- Added search as the extra feature (useful, not over-engineered)
- Wrote clean, composable, typed React components
- Thoughtfully documented trade-offs throughout

---

## 🚧 Features Deliberately Left Out (per scoped time)

These are intentionally excluded due to the 1–2 hour budget:

- Sorting (stars, updated date, etc.)
- Tagging/categorising bookmarks
- Bulk operations
- GitHub OAuth
- Server-side storage
- Repo activity/stats charts
- Contributors/issues views
- Pagination or infinite scroll
- Refresh button for repo data

I would prioritise these in a real product roadmap.

---

## ⏱️ Time Spent

Just under 2 hours total
(including setup, coding, testing, refinement, and documentation)

---

## 🙌 Final Notes

This project is intentionally concise, maintainable, and easy to reason about.
If this were a real-world task, I’d extend it with Mantine components (as per Concord Visa stack) and more robust backend integrations — but this implementation demonstrates fast delivery, sound architecture choices, clean TypeScript, and good user experience given the time constraints.
