export const SITE_URL = "https://strangeloots.com";
export const SITE_NAME = "Strange Loots";
export const ARTIST_NAME = "Strange Loots";

export const LATEST_YOUTUBE_VIDEO_ID = "buZtbo9VLMo";

export const STREAMING_LINKS = [
  {
    name: "Spotify",
    url: "https://open.spotify.com/artist/44dkBrGENQduGrMpHD5Y4n?si=qqhbBs8TR0OTiA7mXOhhwA",
    icon: "spotify",
    color: "#1DB954",
  },
  {
    name: "Apple Music",
    url: "https://music.apple.com/us/artist/mr-strangeloots/1782999110",
    icon: "apple",
    color: "#FA2D48",
  },
  {
    name: "SoundCloud",
    url: "https://soundcloud.com/ayomide-pedro",
    icon: "soundcloud",
    color: "#FF5500",
  },
] as const;

export const SOCIAL_LINKS = [
  { name: "Instagram", url: "#", icon: "instagram" },
  { name: "Twitter", url: "#", icon: "twitter" },
  { name: "TikTok", url: "#", icon: "tiktok" },
  { name: "YouTube", url: `https://www.youtube.com/watch?v=${LATEST_YOUTUBE_VIDEO_ID}`, icon: "youtube" },
] as const;

export const SHOP_URL = "https://strangeloots.com";
