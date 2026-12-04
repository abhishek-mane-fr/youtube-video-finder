
import "dotenv/config";
import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 5000;
const API_KEY = process.env.YOUTUBE_API_KEY;

const allowedOrigins = [
  "http://localhost:5173",
  process.env.FRONTEND_ORIGIN
].filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Origin not allowed by CORS"));
    },
    methods: ["GET", "OPTIONS"]
  })
);

app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "YouTube Video Finder API"
  });
});

app.get("/api/search", async (req, res) => {
  const query = String(req.query.q || "").trim();

  if (!query) {
    return res.status(400).json({
      error: "Please enter a search keyword."
    });
  }

  if (!API_KEY) {
    return res.status(500).json({
      error: "YouTube API key is not configured on the server."
    });
  }

  try {
    // Step 1: Search for the five most relevant videos.
    const searchUrl = new URL(
      "https://www.googleapis.com/youtube/v3/search"
    );

    searchUrl.search = new URLSearchParams({
      part: "snippet",
      q: query,
      type: "video",
      maxResults: "5",
      order: "relevance",
      key: API_KEY
    }).toString();

    const searchResponse = await fetch(searchUrl);
    const searchData = await searchResponse.json();

    if (!searchResponse.ok) {
      const message =
        searchData.error?.message ||
        "YouTube video search failed.";

      return res.status(searchResponse.status).json({
        error: message
      });
    }

    const videos = (searchData.items || [])
      .filter((item) => item.id?.videoId)
      .map((item) => ({
        videoId: item.id.videoId,
        title: item.snippet.title,
        description: item.snippet.description,
        publishedAt: item.snippet.publishedAt,
        channelId: item.snippet.channelId,
        channelTitle: item.snippet.channelTitle,
        thumbnail:
          item.snippet.thumbnails?.high?.url ||
          item.snippet.thumbnails?.medium?.url ||
          item.snippet.thumbnails?.default?.url ||
          null
      }));

    // Step 2: Fetch channel statistics in one request.
    const channelIds = [
      ...new Set(videos.map((video) => video.channelId))
    ];

    let channelMap = {};

    if (channelIds.length > 0) {
      const channelsUrl = new URL(
        "https://www.googleapis.com/youtube/v3/channels"
      );

      channelsUrl.search = new URLSearchParams({
        part: "snippet,statistics",
        id: channelIds.join(","),
        key: API_KEY
      }).toString();

      const channelsResponse = await fetch(channelsUrl);
      const channelsData = await channelsResponse.json();

      if (!channelsResponse.ok) {
        const message =
          channelsData.error?.message ||
          "Could not retrieve channel statistics.";

        return res.status(channelsResponse.status).json({
          error: message
        });
      }

      channelMap = Object.fromEntries(
        (channelsData.items || []).map((channel) => [
          channel.id,
          {
            title: channel.snippet?.title || "Unknown channel",
            thumbnail:
              channel.snippet?.thumbnails?.default?.url || null,
            subscriberCount:
              channel.statistics?.hiddenSubscriberCount
                ? null
                : channel.statistics?.subscriberCount ?? null,
            hiddenSubscriberCount: Boolean(
              channel.statistics?.hiddenSubscriberCount
            )
          }
        ])
      );
    }

    // Step 3: Join video and channel information.
    const results = videos.map((video) => ({
      ...video,
      channel: channelMap[video.channelId] || {
        title: video.channelTitle,
        thumbnail: null,
        subscriberCount: null,
        hiddenSubscriberCount: false
      }
    }));

    res.json({
      query,
      total: results.length,
      results
    });

  } catch (error) {
    console.error("Search error:", error);

    res.status(500).json({
      error: "Unexpected server error. Please try again."
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`API server running on port ${PORT}`);
});
