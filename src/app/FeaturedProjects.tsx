'use client';

import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Repo {
  name: string;
  description?: string | null;
  url: string;
  stargazerCount: number;
  primaryLanguage?: { name: string; color: string } | null;
}

export function FeaturedProjects({ projects }: { projects: Repo[] }) {
  return (
    <div className="flex flex-col gap-2.5">
      {projects.slice(0, 4).map((repo) => (
        <a
          key={repo.name}
          href={repo.url}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'group flex flex-col gap-1 rounded-xl p-2.5 transition-all duration-200',
            'hover:bg-overlay/30',
          )}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-sm font-semibold text-highlight group-hover:text-foam transition-colors">
              {repo.name}
            </span>
            <span className="flex items-center gap-1 text-xs text-gold">
              <Star className="h-3 w-3" />
              {repo.stargazerCount}
            </span>
          </div>
          {repo.description && (
            <p className="text-xs text-subtext line-clamp-1">{repo.description}</p>
          )}
          {repo.primaryLanguage && (
            <div className="flex items-center gap-1.5">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: repo.primaryLanguage.color }}
              />
              <span className="text-[10px] font-mono text-muted">
                {repo.primaryLanguage.name}
              </span>
            </div>
          )}
        </a>
      ))}
    </div>
  );
}
