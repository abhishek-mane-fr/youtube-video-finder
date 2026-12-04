
import {
  FormEvent,
  useState,
} from "react";

import {
  Search,
  Youtube,
  Users,
  ExternalLink,
  Play,
  Sparkles,
  LoaderCircle,
  AlertCircle,
  ArrowUpRight,
  Code2,
} from "lucide-react";

import type { SearchResponse, VideoResult } from "./types";

function formatSubscribers(value: string | null, hidden: boolean) {
  if (hidden) return "Hidden by channel";
  if (value === null) return "Not available";

  const count = Number(value);

  return `${new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(count)} subscribers`;
}

function VideoCard({
  video,
  index,
}: {
  video: VideoResult;
  index: number;
}) {
  return (
    <article className="video-card">
      <a
        className="thumbnail-wrap"
        href={`https://www.youtube.com/watch?v=${video.videoId}`}
        target="_blank"
        rel="noreferrer"
        aria-label={`Watch ${video.title}`}
      >
        {video.thumbnail ? (
          <img src={video.thumbnail} alt="" className="thumbnail" />
        ) : (
          <div className="thumbnail placeholder">
            <Youtube size={34} />
          </div>
        )}

        <span className="play">
          <Play size={18} fill="currentColor" />
        </span>

        <span className="rank">#{index + 1}</span>
      </a>

      <div className="video-info">
        <div className="video-heading">
          <h2>{video.title}</h2>

          <a
            className="external"
            href={`https://www.youtube.com/watch?v=${video.videoId}`}
            target="_blank"
            rel="noreferrer"
            aria-label="Open video"
          >
            <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="channel-row">
          {video.channel.thumbnail ? (
            <img
              className="avatar"
              src={video.channel.thumbnail}
              alt=""
            />
          ) : (
            <span className="avatar avatar-fallback">
              <Youtube size={15} />
            </span>
          )}

          <span>{video.channel.title || video.channelTitle}</span>
        </div>

        <p className="description">
          {video.description || "No description provided."}
        </p>

        <div className="video-meta">
          <span className="subscriber-pill">
            <Users size={14} />
            {formatSubscribers(
              video.channel.subscriberCount,
              video.channel.hiddenSubscriberCount
            )}
          </span>

          <span className="date">
            {new Date(video.publishedAt).toLocaleDateString(
              undefined,
              {
                year: "numeric",
                month: "short",
                day: "numeric",
              }
            )}
          </span>
        </div>
      </div>
    </article>
  );
}

export default function App() {
  const [keyword, setKeyword] = useState("");
  const [searchedFor, setSearchedFor] = useState("");
  const [results, setResults] = useState<VideoResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const query = keyword.trim();

    if (!query) {
      setError("Enter a keyword to start searching.");
      return;
    }

    setLoading(true);
    setError("");
    setResults([]);
    setSearchedFor(query);

    try {
      const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

      const response = await fetch(
        `${API_BASE_URL}/api/search?q=${encodeURIComponent(query)}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Search failed. Please try again."
        );
      }

      const payload = data as SearchResponse;
      setResults(payload.results);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="app-shell">
      <nav className="topbar">
        <a className="brand" href="#">
          <span className="brand-icon">
            <Youtube size={21} fill="currentColor" />
          </span>

          <span>
            Abhishek<span className="brand-dot">.</span>
          </span>
        </a>

        <span className="api-status">
          <span className="status-dot" />
          YOUTUBE DATA API V3
        </span>
      </nav>

      <section className="hero">
        <div className="eyebrow">
          <Sparkles size={14} />
          DEVELOPER ASSESSMENT PROJECT
        </div>

        <h1>
          YouTube Video
          <br />
          <span>Finder.</span>
        </h1>

        <p className="hero-copy">
          Search any topic and discover the top 5 relevant
          YouTube videos, along with their channel information
          and subscriber counts.
        </p>

        <form className="search-form" onSubmit={handleSearch}>
          <Search size={20} className="search-icon" />

          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Try “Shopify development”..."
            aria-label="Search keyword"
          />

          <button type="submit" disabled={loading}>
            {loading ? (
              <LoaderCircle className="spin" size={18} />
            ) : (
              "Search videos"
            )}
          </button>
        </form>

        <div className="search-hint">
          <span>Try:</span>

          {["React tutorials", "Shopify", "AI tools"].map(
            (term) => (
              <button
                key={term}
                type="button"
                onClick={() => setKeyword(term)}
              >
                {term}
              </button>
            )
          )}
        </div>
      </section>

      <section className="results-section">
        <div className="section-top">
          <div>
            <div className="section-kicker">SEARCH DISCOVERY</div>

            <h2>
              {searchedFor ? (
                <>
                  Results for{" "}
                  <span className="query-highlight">
                    “{searchedFor}”
                  </span>
                </>
              ) : (
                "Top video results"
              )}
            </h2>
          </div>

          {results.length > 0 && (
            <span className="result-count">
              {results.length} VIDEOS FOUND
            </span>
          )}
        </div>

        {error && (
          <div className="error-box">
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        {loading && (
          <div className="loading-state">
            <LoaderCircle className="spin" size={28} />
            <span>
              Searching YouTube and gathering channel statistics...
            </span>
          </div>
        )}

        {!loading && !error && results.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">
              <Youtube size={28} />
            </div>

            <h3>Your next discovery starts here</h3>

            <p>
              Enter a keyword above to find the five most
              relevant videos and their channel subscriber counts.
            </p>
          </div>
        )}

        {!loading && results.length > 0 && (
          <div className="video-list">
            {results.map((video, index) => (
              <VideoCard
                key={video.videoId}
                video={video}
                index={index}
              />
            ))}
          </div>
        )}
      </section>

      <section className="tech-section">
        <div className="tech-heading">
          <Code2 size={18} />
          <span>FRONTEND TECHNOLOGIES</span>
        </div>

        <div className="tech-list">
          {[
            "React 18",
            "TypeScript",
            "Vite",
            "CSS3",
            "Lucide React",
          ].map((tech) => (
            <span className="tech-tag" key={tech}>
              {tech}
            </span>
          ))}
        </div>
      </section>

      <footer>
        <span>
          Developed by <strong>Abhishek Mane</strong>
        </span>

        <span>Powered by YouTube Data API v3</span>

        <a
          href="https://developers.google.com/youtube/terms/api-services-terms-of-service"
          target="_blank"
          rel="noreferrer"
        >
          API terms <ExternalLink size={12} />
        </a>
      </footer>
    </main>
  );
}
