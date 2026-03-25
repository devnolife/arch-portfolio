'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import { GitBranch, RefreshCw, Clock, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';
import { CountUpNumber } from '@/hooks/useCountUp';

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
  allTimeContributions: number;
  allTimeCommits: number;
  perYear: { year: number; contributions: number; commits: number }[];
  codingTime: {
    totalHours: number;
    avgPerDay: number;
    avgPerWeek: number;
    avgPerYear: number;
  };
  accountCreated: string;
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
  if (count <= 3) return 'bg-pine/30';
  if (count <= 6) return 'bg-pine/55';
  return 'bg-pine';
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
    return contributions.weeks;
  }, [contributions]);

  // Build month labels from the weeks data
  const monthLabels = useMemo(() => {
    if (visibleWeeks.length === 0) return [];
    const labels: { label: string; col: number }[] = [];
    let lastMonth = -1;
    visibleWeeks.forEach((week, i) => {
      const firstDay = week.contributionDays[0];
      if (!firstDay) return;
      const month = new Date(firstDay.date).getMonth();
      if (month !== lastMonth) {
        lastMonth = month;
        const monthName = new Date(firstDay.date).toLocaleString('default', { month: 'short' });
        labels.push({ label: monthName, col: i });
      }
    });
    return labels;
  }, [visibleWeeks]);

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
              {/* Month labels */}
              <div className="flex text-[9px] sm:text-[10px] font-mono text-muted mb-1" style={{ paddingLeft: '20px' }}>
                <div className="relative w-fit" style={{ display: 'grid', gridTemplateColumns: `repeat(${visibleWeeks.length}, 1fr)`, gap: '3px' }}>
                  {monthLabels.map(({ label, col }) => (
                    <span key={`${label}-${col}`} style={{ gridColumn: col + 1 }} className="whitespace-nowrap">
                      {label}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-[3px] sm:gap-1">
                {/* Day-of-week labels */}
                <div className="grid grid-rows-7 gap-[3px] sm:gap-1 text-[8px] sm:text-[9px] font-mono text-muted shrink-0 w-4">
                  <span />
                  <span className="flex items-center">M</span>
                  <span />
                  <span className="flex items-center">W</span>
                  <span />
                  <span className="flex items-center">F</span>
                  <span />
                </div>

                {/* Grid */}
                <div className="grid grid-rows-7 grid-flow-col gap-[3px] sm:gap-1 w-fit">
                  {visibleWeeks.map((week) =>
                    week.contributionDays.map((day) => (
                      <div
                        key={day.date}
                        title={`${day.date}: ${day.contributionCount} contribution${day.contributionCount !== 1 ? 's' : ''}`}
                        className={cn(
                          'w-[10px] h-[10px] sm:w-[11px] sm:h-[11px] md:w-3 md:h-3 rounded-[2px]',
                          'transition-all duration-200 hover:scale-150 hover:ring-1 hover:ring-pine/50',
                          intensityClass(day.contributionCount),
                        )}
                      />
                    )),
                  )}
                </div>
              </div>

              {/* Intensity legend */}
              <div className="flex items-center gap-1 mt-2 text-[9px] sm:text-[10px] font-mono text-muted">
                <span>Less</span>
                <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-[2px] bg-surface" />
                <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-[2px] bg-pine/30" />
                <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-[2px] bg-pine/55" />
                <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-[2px] bg-pine" />
                <span>More</span>
              </div>
            </div>
          )}

          {/* Coding time estimates */}
          {contributions?.codingTime && (
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              <div className="rounded-lg bg-overlay/30 p-2 sm:p-3 text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Clock size={10} className="text-pine" />
                  <span className="text-[9px] sm:text-[10px] font-mono text-muted uppercase">/ Day</span>
                </div>
                <p className="text-sm sm:text-base font-mono font-bold text-pine tabular-nums">
                  <CountUpNumber end={contributions.codingTime.avgPerDay} decimals={1} />h
                </p>
              </div>
              <div className="rounded-lg bg-overlay/30 p-2 sm:p-3 text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Calendar size={10} className="text-iris" />
                  <span className="text-[9px] sm:text-[10px] font-mono text-muted uppercase">/ Week</span>
                </div>
                <p className="text-sm sm:text-base font-mono font-bold text-iris tabular-nums">
                  <CountUpNumber end={contributions.codingTime.avgPerWeek} decimals={1} />h
                </p>
              </div>
              <div className="rounded-lg bg-overlay/30 p-2 sm:p-3 text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Clock size={10} className="text-gold" />
                  <span className="text-[9px] sm:text-[10px] font-mono text-muted uppercase">Total</span>
                </div>
                <p className="text-sm sm:text-base font-mono font-bold text-gold tabular-nums">
                  <CountUpNumber end={contributions.codingTime.totalHours} duration={2000} />h
                </p>
              </div>
            </div>
          )}

          {/* Stats row */}
          <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-1 pt-2 border-t border-border">
            {contributions?.allTimeContributions != null && (
              <div>
                <span className="text-lg sm:text-xl font-mono font-bold text-highlight tabular-nums">
                  <CountUpNumber end={contributions.allTimeContributions} duration={2000} />
                </span>
                <span className="text-[10px] sm:text-xs font-mono text-subtext ml-1.5">
                  all-time contributions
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

            {contributions?.accountCreated && (
              <div className="text-[10px] sm:text-xs font-mono text-subtext">
                since <span className="text-text font-medium">{new Date(contributions.accountCreated).getFullYear()}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
