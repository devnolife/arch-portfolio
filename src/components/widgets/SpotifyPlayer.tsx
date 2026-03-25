'use client';

import { useState, useEffect, useCallback } from 'react';
import { Music, Disc } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TrackData {
  name: string;
  artist: string;
  album: string;
  albumImageUrl: string;
  songUrl: string;
  isPlaying: boolean;
  progress_ms?: number;
  duration_ms?: number;
}

const POLL_INTERVAL = 30_000;

function formatMs(ms: number): string {
  const s = Math.floor(ms / 1000);
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}:${String(sec).padStart(2, '0')}`;
}

export function SpotifyPlayer({ className }: { className?: string }) {
  const [track, setTrack] = useState<TrackData | null>(null);
  const [lastPlayed, setLastPlayed] = useState<TrackData | null>(null);
  const [loading, setLoading] = useState(true);

  const [configError, setConfigError] = useState(false);

  const fetchNowPlaying = useCallback(async () => {
    try {
      const res = await fetch('/api/spotify?type=now-playing');
      if (res.status === 503) {
        setConfigError(true);
        setLoading(false);
        return;
      }
      if (!res.ok) return;
      const data: TrackData & { isPlaying?: boolean } = await res.json();

      if (data.isPlaying && data.name) {
        setTrack(data);
        setLastPlayed(null);
      } else {
        setTrack(null);
        if (!lastPlayed) {
          const recentRes = await fetch('/api/spotify?type=recently-played');
          if (recentRes.ok) {
            const recent = await recentRes.json();
            if (Array.isArray(recent) && recent.length > 0) {
              setLastPlayed(recent[0]);
            }
          }
        }
      }
    } catch {
      // non-critical widget — fail silently
    } finally {
      setLoading(false);
    }
  }, [lastPlayed]);

  useEffect(() => {
    fetchNowPlaying();
    const id = setInterval(fetchNowPlaying, POLL_INTERVAL);
    return () => clearInterval(id);
  }, [fetchNowPlaying]);

  const progress =
    track?.progress_ms && track?.duration_ms
      ? (track.progress_ms / track.duration_ms) * 100
      : 0;

  const displayTrack = track ?? lastPlayed;

  return (
    <div
      className={cn(
        'relative overflow-hidden',
        className,
      )}
    >
      {/* Album art background — blurred + faded */}
      {displayTrack?.albumImageUrl && (
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20 blur-2xl scale-110 pointer-events-none"
          style={{ backgroundImage: `url(${displayTrack.albumImageUrl})` }}
          aria-hidden="true"
        />
      )}

      <div className="relative z-10 p-3 sm:p-4">
        {/* Spotify not configured */}
        {configError && (
          <div className="flex items-center justify-center gap-3 py-2 sm:py-3">
            <Music size={18} className="text-pine/50" />
            <div className="text-center">
              <p className="text-xs sm:text-sm font-mono text-subtext">♫ Offline Mode</p>
              <p className="text-[10px] sm:text-xs font-mono text-muted mt-0.5">
                Currently vibing to Lo-Fi beats 🎧
              </p>
            </div>
          </div>
        )}

        {/* Loading */}
        {loading && !configError && (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-overlay/50 shrink-0" />
            <div className="flex-1 space-y-2">
              <div className="h-3.5 w-3/4 rounded bg-overlay/50" />
              <div className="h-3 w-1/2 rounded bg-overlay/40" />
            </div>
          </div>
        )}

        {/* Now playing */}
        {!loading && track && (
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              {track.albumImageUrl && (
                <a
                  href={track.songUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0"
                >
                  <img
                    src={track.albumImageUrl}
                    alt={track.album}
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg shadow-lg object-cover"
                  />
                </a>
              )}

              <div className="min-w-0 flex-1">
                <a
                  href={track.songUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block truncate text-xs sm:text-sm font-bold text-text hover:text-highlight transition-colors"
                >
                  {track.name}
                </a>
                <p className="truncate text-[10px] sm:text-xs text-subtext font-mono">
                  {track.artist}
                </p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <Disc
                  size={14}
                  className="text-pine animate-spin"
                  style={{ animationDuration: '3s' }}
                />
                <span className="hidden sm:inline text-[10px] font-mono text-pine">
                  Playing
                </span>
              </div>
            </div>

            {/* Progress bar */}
            {track.duration_ms && (
              <div className="space-y-1">
                <div className="w-full h-1 sm:h-1.5 rounded-full bg-overlay/50 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-highlight transition-all duration-1000 ease-linear"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="flex justify-between text-[9px] sm:text-[10px] font-mono text-muted tabular-nums">
                  <span>{formatMs(track.progress_ms ?? 0)}</span>
                  <span>{formatMs(track.duration_ms)}</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Not playing */}
        {!loading && !track && (
          <div className="space-y-3">
            {lastPlayed ? (
              <div className="flex items-center gap-3">
                {lastPlayed.albumImageUrl && (
                  <img
                    src={lastPlayed.albumImageUrl}
                    alt={lastPlayed.album}
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg shadow-lg object-cover opacity-60 shrink-0"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs sm:text-sm font-medium text-subtext">
                    {lastPlayed.name}
                  </p>
                  <p className="truncate text-[10px] sm:text-xs text-muted font-mono">
                    {lastPlayed.artist}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <Music size={14} className="text-muted" />
                  <span className="hidden sm:inline text-[10px] font-mono text-muted">
                    Last played
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2 py-2 sm:py-3 text-muted">
                <Music size={16} className="opacity-50" />
                <span className="text-xs sm:text-sm font-mono">Not Playing</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
