'use client';

import { useState, useEffect, useCallback } from 'react';
import { Activity, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Language {
  name: string;
  percent: number;
  text: string;
}

interface StatsData {
  human_readable_total: string;
  languages: Language[];
}

interface TodayData {
  grand_total?: {
    text: string;
    hours: number;
    minutes: number;
    total_seconds: number;
  };
}

const BAR_COLORS = [
  'bg-highlight',
  'bg-iris',
  'bg-pine',
  'bg-gold',
  'bg-love',
] as const;

const TEXT_COLORS = [
  'text-highlight',
  'text-iris',
  'text-pine',
  'text-gold',
  'text-love',
] as const;

function SkeletonBar({ width }: { width: string }) {
  return (
    <div className="flex items-center gap-2 sm:gap-3">
      <div className="w-16 sm:w-20 h-3 rounded bg-overlay/60 animate-pulse" />
      <div className="flex-1 h-4 sm:h-5 rounded-sm bg-overlay/40 overflow-hidden">
        <div
          className="h-full rounded-sm bg-overlay/60 animate-pulse"
          style={{ width }}
        />
      </div>
      <div className="w-10 sm:w-12 h-3 rounded bg-overlay/60 animate-pulse" />
    </div>
  );
}

export function CodingStats({ className }: { className?: string }) {
  const [stats, setStats] = useState<StatsData | null>(null);
  const [today, setToday] = useState<TodayData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const [statsRes, todayRes] = await Promise.all([
        fetch('/api/wakatime?type=stats'),
        fetch('/api/wakatime?type=today'),
      ]);

      if (!statsRes.ok && !todayRes.ok) {
        setError(true);
        return;
      }

      const statsData = statsRes.ok ? await statsRes.json() : null;
      const todayData = todayRes.ok ? await todayRes.json() : null;

      setStats(statsData);
      setToday(todayData);

      if (!statsData && !todayData) setError(true);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const todayHours = today?.grand_total?.hours ?? 0;
  const todayMinutes = today?.grand_total?.minutes ?? 0;
  const todayText = today?.grand_total?.text;
  const topLanguages = (stats?.languages ?? []).slice(0, 5);

  return (
    <div className={cn('w-full', className)}>
      {/* Loading */}
      {loading && (
        <div className="space-y-3 sm:space-y-4">
          <div>
            <div className="h-3 w-12 rounded bg-overlay/50 animate-pulse mb-1" />
            <div className="h-8 sm:h-10 w-28 rounded bg-overlay/50 animate-pulse" />
          </div>
          <div className="space-y-2.5">
            <SkeletonBar width="85%" />
            <SkeletonBar width="62%" />
            <SkeletonBar width="45%" />
            <SkeletonBar width="28%" />
            <SkeletonBar width="15%" />
          </div>
          <div className="h-4 w-40 rounded bg-overlay/50 animate-pulse" />
        </div>
      )}

      {/* Error / empty */}
      {!loading && error && (
        <div className="flex flex-col items-center justify-center py-6 sm:py-8 text-subtext gap-3">
          <Activity size={24} className="opacity-40" />
          <p className="text-xs sm:text-sm font-mono">No WakaTime data available</p>
          <button
            onClick={fetchData}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-overlay/50 text-subtext hover:bg-overlay hover:text-text transition-colors cursor-pointer"
          >
            <RefreshCw size={12} />
            Retry
          </button>
        </div>
      )}

      {/* Data */}
      {!loading && !error && (
        <div className="space-y-4 sm:space-y-5">
          {/* Today's coding time */}
          <div>
            <p className="text-[10px] sm:text-xs text-subtext font-mono uppercase tracking-wider mb-1">
              Today
            </p>
            <p className="text-2xl sm:text-3xl md:text-4xl font-mono font-bold text-highlight tracking-tight">
              {todayText
                ? todayText
                : `${todayHours}h ${String(todayMinutes).padStart(2, '0')}m`}
            </p>
          </div>

          {/* Language breakdown — htop-style bars */}
          {topLanguages.length > 0 && (
            <div className="space-y-2 sm:space-y-2.5">
              <p className="text-[10px] sm:text-xs text-subtext font-mono uppercase tracking-wider">
                Languages
              </p>
              {topLanguages.map((lang, i) => (
                <div key={lang.name} className="flex items-center gap-2 sm:gap-3">
                  <span
                    className={cn(
                      'w-16 sm:w-20 text-[10px] sm:text-xs font-mono truncate text-right',
                      TEXT_COLORS[i % TEXT_COLORS.length],
                    )}
                  >
                    {lang.name}
                  </span>

                  <div className="flex-1 h-4 sm:h-5 rounded-sm bg-overlay/40 overflow-hidden">
                    <div
                      className={cn(
                        'h-full rounded-sm transition-all duration-700 ease-out',
                        BAR_COLORS[i % BAR_COLORS.length],
                      )}
                      style={{ width: `${Math.max(lang.percent, 1)}%` }}
                    />
                  </div>

                  <span className="w-10 sm:w-12 text-[10px] sm:text-xs font-mono text-subtext text-right tabular-nums">
                    {lang.percent.toFixed(1)}%
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* 7-day total */}
          {stats?.human_readable_total && (
            <div className="pt-2 border-t border-border">
              <p className="text-[10px] sm:text-xs font-mono text-subtext">
                <span className="text-muted">7-day total:</span>{' '}
                <span className="text-text">{stats.human_readable_total}</span>
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
