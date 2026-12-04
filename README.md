# TubeScope — YouTube Video Finder

A full-stack React + TypeScript + Express app that searches the five most relevant YouTube videos for a keyword and enriches each result with channel subscriber statistics using YouTube Data API v3.

## Requirements
- Node.js 18+ (uses native `fetch`)
- A Google account and YouTube Data API v3 API key

## Setup
1. In Google Cloud Console, create/select a project.
2. Enable **YouTube Data API v3**.
3. Create an API key and restrict it to YouTube Data API v3. For deployment, also apply suitable application restrictions.
4. Copy `.env.example` to `.env` and add your key:
   `YOUTUBE_API_KEY=your_actual_key`
5. Install dependencies: `npm install`
6. Start both servers: `npm run dev`
7. Open the Vite URL shown in the terminal (normally http://localhost:5173).

## API
`GET /api/search?q=Shopify`

The server calls:
- `search.list` with `type=video`, `order=relevance`, `maxResults=5`
- `channels.list` with the unique channel IDs and `part=snippet,statistics`

The backend returns the five video records with channel subscriber counts. Hidden subscriber counts are represented as `null` and clearly labelled in the UI.

## Project structure
- `src/App.tsx` — search form, loading/error/empty states, video cards
- `src/types.ts` — TypeScript API response types
- `src/styles.css` — responsive UI
- `server/index.js` — Express API route and YouTube API integration
- `.env` — private API key (never commit this file)

## Important notes
- YouTube search relevance is determined by YouTube; “top five” here means the five results returned in relevance order, not a guarantee of highest views.
- Search API quota is more restrictive than many other YouTube endpoints. Avoid unnecessary repeat searches.
- Subscriber counts may be hidden or unavailable.
