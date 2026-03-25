'use client';

import { Code, User, Globe } from 'lucide-react';
import { cn } from '@/lib/utils';

const SOCIALS = [
  {
    label: 'GitHub',
    href: 'https://github.com/devnolife',
    icon: Code,
    color: 'hover:text-text',
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/devnolife',
    icon: User,
    color: 'hover:text-highlight',
  },
  {
    label: 'Website',
    href: 'https://devnolife.site',
    icon: Globe,
    color: 'hover:text-foam',
  },
];

export function SocialsWidget() {
  return (
    <div className="flex items-center justify-center gap-4">
      {SOCIALS.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          title={s.label}
          className={cn(
            'rounded-lg p-2 text-subtext transition-all duration-200',
            'hover:bg-overlay/40',
            s.color,
          )}
        >
          <s.icon className="h-5 w-5" />
        </a>
      ))}
    </div>
  );
}
