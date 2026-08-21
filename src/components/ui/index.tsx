'use client';

import React from 'react';
import { cn } from '@/lib/utils';

/* ═══════════════════════════════════════════════
   WindowFrame — GTK/Adwaita-style title bar container
   ═══════════════════════════════════════════════ */

interface WindowFrameProps {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function WindowFrame({ title, icon, children, className }: WindowFrameProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-border overflow-hidden',
        'bg-surface/[var(--window-opacity)] backdrop-blur-[var(--window-blur)]',
        'transition-all duration-200',
        'shadow-sm hover:shadow-md',
        'hover:border-highlight/20 hover:shadow-[0_0_24px_rgba(137,180,250,0.06)]',
        className,
      )}
    >
      {/* Title bar */}
      <div className="relative flex items-center justify-between px-3 py-1.5 sm:px-4 sm:py-2 border-b border-border bg-surface/40">
        {/* Icon + title (left) */}
        <div className="flex items-center gap-1.5 text-subtext">
          <span className="h-2 w-2 rounded-full bg-pine/70 shrink-0" />
          {icon && <span className="text-sm sm:text-base">{icon}</span>}
          <span className="text-xs sm:text-sm font-mono truncate">{title}</span>
        </div>

        {/* GTK/Adwaita window buttons (right) — hidden on mobile */}
        <div className="hidden sm:flex items-center gap-0.5">
          <span className="flex items-center justify-center w-6 h-6 rounded-md text-muted hover:bg-overlay/40 hover:text-subtext active:bg-overlay/60 transition-colors text-xs cursor-default select-none" aria-label="Minimize">─</span>
          <span className="flex items-center justify-center w-6 h-6 rounded-md text-muted hover:bg-overlay/40 hover:text-subtext active:bg-overlay/60 transition-colors text-xs cursor-default select-none" aria-label="Maximize">□</span>
          <span className="flex items-center justify-center w-6 h-6 rounded-md text-muted hover:bg-love/20 hover:text-love active:bg-love/30 transition-colors text-xs cursor-default select-none" aria-label="Close">✕</span>
        </div>

        {/* Accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-highlight/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-3 sm:p-4 md:p-5">{children}</div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   GlassPanel — simple glass container
   ═══════════════════════════════════════════════ */

interface GlassPanelProps {
  children: React.ReactNode;
  className?: string;
  blur?: string;
  opacity?: number;
}

export function GlassPanel({
  children,
  className,
  blur = 'var(--window-blur)',
  opacity,
}: GlassPanelProps) {
  const opacityValue = opacity ?? 'var(--window-opacity)';
  return (
    <div
      className={cn(
        'rounded-xl border border-border',
        'transition-all duration-300',
        className,
      )}
      style={{
        backgroundColor: `rgba(var(--surface), ${opacityValue})`,
        backdropFilter: `blur(${blur})`,
        WebkitBackdropFilter: `blur(${blur})`,
      }}
    >
      {children}
    </div>
  );
}

/* ═══════════════════════════════════════════════
   Badge — pill-shaped label
   ═══════════════════════════════════════════════ */

const badgeVariants: Record<string, string> = {
  default: 'bg-overlay text-subtext',
  highlight: 'bg-highlight/20 text-highlight',
  love: 'bg-love/20 text-love',
  pine: 'bg-pine/20 text-pine',
  gold: 'bg-gold/20 text-gold',
  foam: 'bg-foam/20 text-foam',
  iris: 'bg-iris/20 text-iris',
  rose: 'bg-rose/20 text-rose',
};

interface BadgeProps {
  children: React.ReactNode;
  variant?: keyof typeof badgeVariants;
  className?: string;
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2 py-0.5 sm:px-2.5 sm:py-0.5',
        'text-[10px] sm:text-xs font-mono font-medium',
        'transition-colors duration-200',
        badgeVariants[variant] ?? badgeVariants.default,
        className,
      )}
    >
      {children}
    </span>
  );
}

/* ═══════════════════════════════════════════════
   Button — primary & ghost variants
   ═══════════════════════════════════════════════ */

const buttonVariants: Record<string, string> = {
  primary:
    'bg-highlight text-background hover:bg-highlight/90 shadow-lg shadow-highlight/20',
  ghost:
    'bg-transparent text-subtext hover:bg-overlay/50 hover:text-text',
};

const buttonSizes: Record<string, string> = {
  sm: 'px-2.5 py-1 sm:px-3 sm:py-1.5 text-xs sm:text-sm',
  md: 'px-3 py-1.5 sm:px-4 sm:py-2 text-sm sm:text-base',
  lg: 'px-4 py-2 sm:px-6 sm:py-2.5 text-base sm:text-lg',
};

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2',
        'rounded-xl font-mono font-medium',
        'transition-all duration-200 cursor-pointer',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight/50',
        'disabled:opacity-50 disabled:pointer-events-none',
        buttonVariants[variant],
        buttonSizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
