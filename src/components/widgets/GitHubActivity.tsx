'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import { GitBranch, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ContributionDay {
  date: string;
  contributionCount: number;
  color: string;
}

interface ContributionWeek {
  contributionDays: ContributionDay[];
}

interface ContributionsData {
  totalContributions: number;
  weeks: ContributionWeek[];
}

interface ProfileData {
  login: string;
  name: string;
  public_repos: number;
  followers: number;
  following: number;
  avatar_url: string;
}

function intensityClass(count: number): string {
  if (count === 0) return 'bg-surface';
  if (count <= 3) return 'bg-iris/30';
  if (count <= 6) return 'bg-iris/55';
  return 'bg-iris';
}

function SkeletonGrid() {
  return (
    <div className="grid grid-rows-7 grid-flow-col gap-[3px] sm:gap-1">
      {Array.from({ length: 7 * 20 }).map((_, i) => (
        <div
          key={i}
          className="w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 rounded-[2px] bg-overlay/40 animate-pulse"
        />
      ))}
    </div>
  );
}

export function GitHubActivity({ className }: { className?: string }) {
  const [contributions, setContributions] = useState<ContributionsData | null>(null);
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const [contribRes, profileRes] = await Promise.all([
        fetch('/api/github?type=contributions'),
        fetch('/api/github?type=profile'),
      ]);

      const contribData = contribRes.ok ? await contribRes.json() : null;
      const profileData = profileRes.ok ? await profileRes.json() : null;

      setContributions(contribData);
      setProfile(profileData);

      if (!contribData && !profileData) setError(true);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const visibleWeeks = useMemo(() => {
    if (!contributions?.weeks) return [];
    return contributions.weeks.slice(-20);
  }, [contributions]);

  return (
    <div className={cn('w-full', className)}>
      {/* Loading */}
      {loading && (
        <div className="space-y-4">
          <SkeletonGrid />
          <div className="flex gap-4">
            <div className="h-5 w-28 rounded bg-overlay/50 animate-pulse" />
            <div className="h-4 w-16 rounded bg-overlay/50 animate-pulse" />
            <div className="h-4 w-16 rounded bg-overlay/50 animate-pulse" />
          </div>
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="flex flex-col items-center justify-center py-6 sm:py-8 text-subtext gap-3">
          <GitBranch size={24} className="opacity-40" />
          <p className="text-xs sm:text-sm font-mono">No GitHub data available</p>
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
          {/* Contribution graph */}
          {visibleWeeks.length > 0 && (
            <div className="overflow-x-auto -mx-1 px-1">
              <div className="grid grid-rows-7 grid-flow-col gap-[3px] sm:gap-1 w-fit">
                {visibleWeeks.map((week) =>
                  week.contributionDays.map((day) => (
                    <div
                      key={day.date}
                      title={`${day.date}: ${day.contributionCount} contribution${day.contributionCount !== 1 ? 's' : ''}`}
                      className={cn(
                        'w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 rounded-[2px]',
                        'transition-all duration-200 hover:scale-150 hover:ring-1 hover:ring-highlight/50',
                        intensityClass(day.contributionCount),
                      )}
                    />
                  )),
                )}
              </div>

              {/* Intensity legend */}
              <div className="flex items-center gap-1 mt-2 text-[9px] sm:text-[10px] font-mono text-muted">
                <span>Less</span>
                <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-[2px] bg-surface" />
                <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-[2px] bg-iris/30" />
                <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-[2px] bg-iris/55" />
                <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-[2px] bg-iris" />
                <span>More</span>
              </div>
            </div>
          )}

          {/* Stats row */}
          <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-1 pt-2 border-t border-border">
            {contributions?.totalContributions != null && (
              <div>
                <span className="text-lg sm:text-xl font-mono font-bold text-highlight tabular-nums">
                  {contributions.totalContributions.toLocaleString()}
                </span>
                <span className="text-[10px] sm:text-xs font-mono text-subtext ml-1.5">
                  contributions this year
                </span>
              </div>
            )}

            {profile?.public_repos != null && (
              <div className="text-[10px] sm:text-xs font-mono text-subtext">
                <span className="text-text font-medium">{profile.public_repos}</span> repos
              </div>
            )}

            {profile?.followers != null && (
              <div className="text-[10px] sm:text-xs font-mono text-subtext">
                <span className="text-text font-medium">{profile.followers}</span> followers
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
