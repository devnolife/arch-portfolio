'use client';

import Image from 'next/image';
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { getProjectImage } from '@/lib/project-images';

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
            'group flex items-stretch gap-0 rounded-lg overflow-hidden transition-all duration-200',
            'hover:bg-overlay/40 hover:translate-x-0.5',
          )}
        >
          {/* Language accent bar */}
          <div
            className="w-1 shrink-0 rounded-l-lg transition-all duration-200 group-hover:w-1.5"
            style={{ backgroundColor: repo.primaryLanguage?.color ?? 'var(--muted)' }}
          />

          {/* Project thumbnail */}
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 shrink-0 overflow-hidden bg-surface/80">
            <Image
              src={getProjectImage(repo.name)}
              alt={repo.name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-110"
              sizes="80px"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-surface/60" />
          </div>

          <div className="flex flex-col gap-1 p-2.5 min-w-0 flex-1">
            <div className="flex items-center justify-between">
              <span className="font-mono text-sm font-semibold text-highlight group-hover:text-foam transition-colors truncate">
                {repo.name}
              </span>
              <span className="flex items-center gap-1 text-xs text-gold shrink-0 ml-2">
                <Star className="h-3 w-3" />
                {repo.stargazerCount}
              </span>
            </div>
            {repo.description && (
              <p className="text-xs text-subtext line-clamp-2">{repo.description}</p>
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
          </div>
        </a>
      ))}
    </div>
  );
}
