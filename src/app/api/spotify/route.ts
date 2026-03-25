import { NextResponse } from 'next/server';
import { getNowPlaying, getRecentlyPlayed, getTopTracks } from '@/lib/spotify';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type') || 'now-playing';

  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN;

  if (!clientId || !clientSecret || !refreshToken) {
    return NextResponse.json(
      { error: 'Spotify not configured' },
      { status: 503 }
    );
  }

  try {
    switch (type) {
      case 'now-playing':
        const nowPlaying = await getNowPlaying();
        return NextResponse.json(nowPlaying || { isPlaying: false });
      case 'recently-played':
        const recent = await getRecentlyPlayed();
        return NextResponse.json(recent);
      case 'top-tracks':
        const top = await getTopTracks();
        return NextResponse.json(top);
      default:
        return NextResponse.json({ error: 'Invalid type' }, { status: 400 });
    }
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 });
  }
}
