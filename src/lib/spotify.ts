const SPOTIFY_TOKEN_URL = 'https://accounts.spotify.com/api/token';
const SPOTIFY_NOW_PLAYING_URL = 'https://api.spotify.com/v1/me/player/currently-playing';
const SPOTIFY_RECENTLY_PLAYED_URL = 'https://api.spotify.com/v1/me/player/recently-played?limit=5';
const SPOTIFY_TOP_TRACKS_URL = 'https://api.spotify.com/v1/me/top/tracks?time_range=short_term&limit=5';

async function getAccessToken() {
  const client_id = process.env.SPOTIFY_CLIENT_ID;
  const client_secret = process.env.SPOTIFY_CLIENT_SECRET;
  const refresh_token = process.env.SPOTIFY_REFRESH_TOKEN;

  if (!client_id || !client_secret || !refresh_token) return null;

  const basic = Buffer.from(`${client_id}:${client_secret}`).toString('base64');

  const res = await fetch(SPOTIFY_TOKEN_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${basic}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'refresh_token',
      refresh_token,
    }),
    cache: 'no-store',
  });

  if (!res.ok) return null;
  const data = await res.json();
  return data.access_token;
}

export async function getNowPlaying() {
  const accessToken = await getAccessToken();
  if (!accessToken) return null;

  const res = await fetch(SPOTIFY_NOW_PLAYING_URL, {
    headers: { 'Authorization': `Bearer ${accessToken}` },
    cache: 'no-store',
  });

  if (res.status === 204 || !res.ok) return null;

  const data = await res.json();
  if (!data.item) return null;

  return {
    name: data.item.name,
    artist: data.item.artists.map((a: any) => a.name).join(', '),
    album: data.item.album.name,
    albumImageUrl: data.item.album.images?.[0]?.url || '',
    songUrl: data.item.external_urls.spotify,
    isPlaying: data.is_playing,
    progress_ms: data.progress_ms,
    duration_ms: data.item.duration_ms,
  };
}

export async function getRecentlyPlayed() {
  const accessToken = await getAccessToken();
  if (!accessToken) return [];

  const res = await fetch(SPOTIFY_RECENTLY_PLAYED_URL, {
    headers: { 'Authorization': `Bearer ${accessToken}` },
    cache: 'no-store',
  });

  if (!res.ok) return [];
  const data = await res.json();
  return data.items?.map((item: any) => ({
    name: item.track.name,
    artist: item.track.artists.map((a: any) => a.name).join(', '),
    album: item.track.album.name,
    albumImageUrl: item.track.album.images?.[0]?.url || '',
    songUrl: item.track.external_urls.spotify,
    isPlaying: false,
  })) || [];
}

export async function getTopTracks() {
  const accessToken = await getAccessToken();
  if (!accessToken) return [];

  const res = await fetch(SPOTIFY_TOP_TRACKS_URL, {
    headers: { 'Authorization': `Bearer ${accessToken}` },
    next: { revalidate: 3600 },
  });

  if (!res.ok) return [];
  const data = await res.json();
  return data.items?.map((item: any) => ({
    name: item.name,
    artist: item.artists.map((a: any) => a.name).join(', '),
    album: item.album.name,
    albumImageUrl: item.album.images?.[0]?.url || '',
    songUrl: item.external_urls.spotify,
    isPlaying: false,
  })) || [];
}
