# YouTube Video Finder

A YouTube video discovery application built as a developer assessment project by **Abhishek Mane**.

Search for any keyword and discover the top 5 relevant YouTube videos, along with channel information and subscriber counts.

## Features

- Search YouTube videos using keywords.
- Retrieve the top 5 relevant video results.
- Display video thumbnails, titles, and descriptions.
- Display channel names and profile images.
- Fetch and display channel subscriber counts.
- Handle channels with hidden subscriber counts.
- Open videos directly on YouTube.
- Responsive user interface for desktop and mobile.

## Tech Stack

### Frontend
- React 18
- TypeScript
- Vite
- CSS3
- Lucide React

### Backend
- Node.js
- Express.js
- YouTube Data API v3
- dotenv
- CORS

## Project Architecture

The application uses a frontend-backend architecture:

1. React frontend accepts the user's search keyword.
2. Express backend receives the search request.
3. YouTube Data API `search.list` retrieves the five most relevant videos.
4. YouTube Data API `channels.list` retrieves channel information and subscriber statistics.
5. The backend combines the video and channel data and returns the results to the frontend.

The YouTube API key is stored securely in the backend environment variables and is not exposed in frontend code.

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm
- Google Cloud account
- YouTube Data API v3 enabled
- YouTube Data API key

### 1. Clone the repository

```bash
git clone https://github.com/abhishek-mane-fr/youtube-video-finder.git
cd youtube-video-finder
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root directory.

```env
YOUTUBE_API_KEY=your_youtube_api_key
PORT=5000
```

Replace `your_youtube_api_key` with your Google Cloud API key.

**Important:** Never commit your `.env` file or expose your API key publicly.

### 4. Start the application

```bash
npm run dev
```

The application will run at:

- Frontend: http://localhost:5173
- Backend: http://localhost:5000

### 5. Test the backend

Open:

```text
http://localhost:5000/api/health
```

Expected response:

```json
{
  "status": "ok",
  "service": "YouTube Video Finder API"
}
```

## API Integration

This project uses two YouTube Data API v3 endpoints:

| Endpoint | Purpose |
|---|---|
| `search.list` | Retrieve relevant YouTube videos |
| `channels.list` | Retrieve channel details and subscriber statistics |

Official documentation:

https://developers.google.com/youtube/v3

## Project Structure

```text
youtube-video-finder/
├── server/
│   └── index.js
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── styles.css
│   └── types.ts
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── README.md
├── tsconfig.json
└── vite.config.ts
```

## Developer

**Abhishek Mane**

- GitHub: https://github.com/abhishek-mane-fr
- Portfolio: https://abhishek-mane-fr.github.io/Portfolio/

---

**Built with React, TypeScript, Node.js, Express, and YouTube Data API v3.**