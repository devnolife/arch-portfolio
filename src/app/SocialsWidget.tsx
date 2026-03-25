'use client';

import { Code, User, Globe } from 'lucide-react';
import { cn } from '@/lib/utils';

const SOCIALS = [
  {
    label: 'GitHub',
    href: 'https://github.com/devnolife',
    icon: Code,
    color: 'hover:text-text hover:bg-overlay/50',
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/devnolife',
    icon: User,
    color: 'hover:text-highlight hover:bg-highlight/10',
  },
  {
    label: 'Website',
    href: 'https://devnolife.site',
    icon: Globe,
    color: 'hover:text-foam hover:bg-foam/10',
  },
];

export function SocialsWidget() {
  return (
    <div className="flex items-center justify-center gap-3">
      {SOCIALS.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'group flex flex-col items-center gap-1.5 rounded-lg p-2.5 text-subtext transition-all duration-200',
            'hover:scale-105',
            s.color,
          )}
        >
          <s.icon className="h-5 w-5 transition-transform duration-200 group-hover:scale-110" />
          <span className="text-[9px] font-mono opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            {s.label}
          </span>
        </a>
      ))}
    </div>
  );
}
