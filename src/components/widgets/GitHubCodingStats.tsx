'use client';

import { useState, useEffect, useCallback } from 'react';
import { Code2, RefreshCw, GitCommit } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Language {
  name: string;
  size: number;
  color: string;
  percent: number;
}

interface LanguageStats {
  totalRepos: number;
  totalBytes: number;
  languages: Language[];
}

interface ContributionsData {
  totalContributions: number;
  weeks: {
    contributionDays: {
      date: string;
      contributionCount: number;
    }[];
  }[];
  allTimeCommits: number;
  codingTime: {
    totalHours: number;
    avgPerDay: number;
    avgPerWeek: number;
    avgPerYear: number;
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

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function SkeletonBar({ width }: { width: string }) {
  return (
    <div className="flex items-center gap-2 sm:gap-3">
      <div className="w-16 sm:w-20 h-3 rounded bg-overlay/60 animate-pulse" />
      <div className="flex-1 h-4 sm:h-5 rounded-sm bg-overlay/40 overflow-hidden">
        <div className="h-full rounded-sm bg-overlay/60 animate-pulse" style={{ width }} />
      </div>
      <div className="w-10 sm:w-12 h-3 rounded bg-overlay/60 animate-pulse" />
    </div>
  );
}

export function GitHubCodingStats({ className }: { className?: string }) {
  const [stats, setStats] = useState<LanguageStats | null>(null);
  const [contributions, setContributions] = useState<ContributionsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const [langRes, contribRes] = await Promise.all([
        fetch('/api/github?type=languages'),
        fetch('/api/github?type=contributions'),
      ]);

      const langData = langRes.ok ? await langRes.json() : null;
      const contribData = contribRes.ok ? await contribRes.json() : null;

      setStats(langData);
      setContributions(contribData);

      if (!langData && !contribData) setError(true);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const topLanguages = (stats?.languages ?? []).slice(0, 5);

  // Calculate this week's commits from contribution data
  const thisWeekCommits = (() => {
    if (!contributions?.weeks) return 0;
    const lastWeek = contributions.weeks[contributions.weeks.length - 1];
    if (!lastWeek) return 0;
    return lastWeek.contributionDays.reduce((sum, d) => sum + d.contributionCount, 0);
  })();

  return (
    <div className={cn('w-full', className)}>
      {/* Loading */}
      {loading && (
        <div className="space-y-3 sm:space-y-4">
          <div>
            <div className="h-3 w-16 rounded bg-overlay/50 animate-pulse mb-1" />
            <div className="h-8 sm:h-10 w-20 rounded bg-overlay/50 animate-pulse" />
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

      {/* Error */}
      {!loading && error && (
        <div className="flex flex-col items-center justify-center py-6 sm:py-8 text-subtext gap-3">
          <Code2 size={24} className="opacity-40" />
          <p className="text-xs sm:text-sm font-mono">No GitHub language data available</p>
          <p className="text-[10px] font-mono text-muted">Make sure GITHUB_TOKEN is set</p>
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
          {/* This week's commits + coding time */}
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[10px] sm:text-xs text-subtext font-mono uppercase tracking-wider mb-1">
                This Week
              </p>
              <div className="flex items-baseline gap-2">
                <p className="text-2xl sm:text-3xl md:text-4xl font-mono font-bold text-highlight tracking-tight">
                  {thisWeekCommits}
                </p>
                <span className="text-xs sm:text-sm font-mono text-subtext flex items-center gap-1">
                  <GitCommit size={12} /> commits
                </span>
              </div>
            </div>
            {contributions?.codingTime && (
              <div className="text-right">
                <p className="text-[10px] sm:text-xs text-subtext font-mono uppercase tracking-wider mb-1">
                  Est. Coding
                </p>
                <p className="text-lg sm:text-xl font-mono font-bold text-pine tabular-nums">
                  ~{contributions.codingTime.avgPerWeek}h<span className="text-subtext font-normal text-xs">/wk</span>
                </p>
              </div>
            )}
          </div>

          {/* Language breakdown — htop-style bars */}
          {topLanguages.length > 0 && (
            <div className="space-y-2 sm:space-y-2.5">
              <p className="text-[10px] sm:text-xs text-subtext font-mono uppercase tracking-wider">
                Top Languages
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

          {/* Footer stats */}
          <div className="pt-2 border-t border-border flex flex-wrap gap-x-4 gap-y-1">
            {contributions?.codingTime?.totalHours != null && (
              <p className="text-[10px] sm:text-xs font-mono text-subtext">
                <span className="text-text font-medium">~{contributions.codingTime.totalHours.toLocaleString()}h</span> total coding
              </p>
            )}
            {stats?.totalRepos != null && (
              <p className="text-[10px] sm:text-xs font-mono text-subtext">
                <span className="text-text font-medium">{stats.totalRepos}</span> repos
              </p>
            )}
            {stats?.totalBytes != null && (
              <p className="text-[10px] sm:text-xs font-mono text-subtext">
                <span className="text-text font-medium">{formatBytes(stats.totalBytes)}</span> total code
              </p>
            )}
            {(stats?.languages?.length ?? 0) > 0 && (
              <p className="text-[10px] sm:text-xs font-mono text-subtext">
                <span className="text-text font-medium">{stats!.languages.length}</span> languages
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
