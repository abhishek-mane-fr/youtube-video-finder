export interface VideoResult {
  videoId: string;
  title: string;
  description: string;
  publishedAt: string;
  channelId: string;
  channelTitle: string;
  thumbnail: string | null;
  channel: {
    title: string;
    thumbnail: string | null;
    subscriberCount: string | null;
    hiddenSubscriberCount: boolean;
  };
}

export interface SearchResponse {
  query: string;
  total: number;
  results: VideoResult[];
}