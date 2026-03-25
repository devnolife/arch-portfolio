'use client';

import { cn } from '@/lib/utils';

/* eslint-disable @typescript-eslint/no-explicit-any */
interface TerminalNeofetchProps {
  profile: any;
}

const ARCH_ASCII = [
  "                   -`                 ",
  "                  .o+`                ",
  "                 `ooo/                ",
  "                `+oooo:               ",
  "               `+oooooo:              ",
  "               -+oooooo+:             ",
  "             `/:-:++oooo+:            ",
  "            `/++++/+++++++:           ",
  "           `/++++++++++++++:          ",
  "          `/+++ooooooooooooo/`        ",
  "         ./ooosssso++osssssso+`       ",
  "        .oossssso-````/ossssss+`      ",
  "       -osssssso.      :ssssssso.     ",
  "      :osssssss/        osssso+++.    ",
  "     /ossssssss/        +ssssooo/-    ",
  "   `/ossssso+/:-        -:/+osssso+-  ",
  "  `+sso+:-`                 `.-/+oso: ",
  " `++:.                           `-/+/",
  " .`                                 `/",
];

const PALETTE_COLORS = [
  'bg-love', 'bg-gold', 'bg-pine', 'bg-foam',
  'bg-iris', 'bg-rose', 'bg-highlight', 'bg-text',
];

export function TerminalNeofetch({ profile }: TerminalNeofetchProps) {
  const login = profile?.login ?? 'devnolife';
  const name = profile?.name ?? 'devnolife';
  const bio = profile?.bio ?? '';
  const company = profile?.company ?? '';
  const location = profile?.location ?? '';
  const repos = profile?.public_repos ?? '??';
  const followers = profile?.followers ?? '??';
  const following = profile?.following ?? '??';

  const INFO_LINES = [
    ...(name ? [{ label: 'User', value: name, color: 'text-foam' }] : []),
    ...(bio ? [{ label: 'Bio', value: bio, color: 'text-foam' }] : []),
    { label: '', value: '', color: '' },
    { label: 'OS', value: 'Arch Linux x86_64', color: 'text-highlight' },
    { label: 'Kernel', value: '6.12.1-arch1-1', color: 'text-highlight' },
    { label: 'Shell', value: 'zsh 5.9', color: 'text-pine' },
    { label: 'WM', value: 'Hyprland (Caelestia)', color: 'text-iris' },
    { label: 'Theme', value: 'Catppuccin Mocha [GTK3]', color: 'text-rose' },
    { label: 'Terminal', value: 'kitty 0.36.0', color: 'text-pine' },
    { label: 'Editor', value: 'nvim 0.10', color: 'text-gold' },
    { label: '', value: '', color: '' },
    ...(company ? [{ label: 'Work', value: company, color: 'text-gold' }] : []),
    ...(location ? [{ label: 'Location', value: location, color: 'text-iris' }] : []),
    { label: 'Repos', value: String(repos), color: 'text-gold' },
    { label: 'Followers', value: String(followers), color: 'text-love' },
    { label: 'Following', value: String(following), color: 'text-love' },
  ];

  return (
    <div className="flex flex-col gap-3 font-mono text-xs sm:text-sm">
      <div className="flex gap-4 md:gap-6">
        {/* ASCII Logo */}
        <pre
          className={cn(
            'hidden shrink-0 leading-tight text-highlight md:block',
            'text-[10px] sm:text-xs',
          )}
          aria-hidden="true"
        >
          {ARCH_ASCII.join('\n')}
        </pre>

        {/* Info lines */}
        <div className="flex flex-col gap-0.5 min-w-0">
          <span className="text-highlight font-bold">
            {login}<span className="text-subtext">@</span><span className="text-pine">arch</span>
          </span>
          <span className="text-muted text-[10px] sm:text-xs">{'─'.repeat(22)}</span>

          {INFO_LINES.map((line, i) => {
            if (!line.label && !line.value) {
              return <div key={`spacer-${i}`} className="h-1" />;
            }
            return (
              <div key={line.label} className="flex gap-1.5">
                <span className={cn('font-bold min-w-[72px] sm:min-w-[80px] text-right', line.color)}>
                  {line.label}
                </span>
                <span className="text-subtext">~</span>
                <span className="text-text truncate">{line.value}</span>
              </div>
            );
          })}

          {/* Color palette */}
          <div className="mt-2 flex gap-1">
            {PALETTE_COLORS.map((c) => (
              <span key={c} className={cn('h-3 w-3 rounded-sm', c)} />
            ))}
          </div>
          <div className="flex gap-1">
            {PALETTE_COLORS.map((c) => (
              <span key={`${c}-dim`} className={cn('h-3 w-3 rounded-sm opacity-50', c)} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
