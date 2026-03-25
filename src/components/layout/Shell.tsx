'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  Terminal, User, FolderOpen, Mail, ScrollText,
  Wifi, Volume2, Battery, Cpu, MemoryStick, Clock,
  Power, Settings, Moon, Sun, Bluetooth, Lock, LogOut,
  Menu, X, Monitor,
  Sparkles, GitBranch as GitBranchIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';

/* ─── Navigation / Workspace items ─── */
const NAV_ITEMS = [
  { href: '/', label: 'terminal', icon: Terminal, workspace: 1, wsIcon: '󰣇' },
  { href: '/projects', label: 'thunar', icon: FolderOpen, workspace: 2, wsIcon: '' },
  { href: '/resume', label: 'evince', icon: ScrollText, workspace: 3, wsIcon: '' },
  { href: '/about', label: 'info', icon: User, workspace: 4, wsIcon: '' },
  { href: '/contact', label: 'mail', icon: Mail, workspace: 5, wsIcon: '' },
] as const;

/* ─── Page transition variants ─── */
const pageVariants = {
  initial: { opacity: 0, y: 12, filter: 'blur(4px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.35, ease: [0, 0, 0.2, 1] as const } },
  exit: { opacity: 0, y: -8, filter: 'blur(4px)', transition: { duration: 0.2, ease: [0.4, 0, 1, 1] as const } },
};

/* ─── Helpers ─── */
function useClockTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    tick();
    const id = setInterval(tick, 10_000);
    return () => clearInterval(id);
  }, []);
  return time;
}

/* ═══════════════════════════════════════════════
   Shell — Caelestia desktop environment wrapper
   ═══════════════════════════════════════════════ */
export default function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const clockTime = useClockTime();

  /* ── UI state ── */
  const [mobileOpen, setMobileOpen] = useState(false);
  const [trayOpen, setTrayOpen] = useState(false);
  const [shutdownActive, setShutdownActive] = useState(false);

  /* ── Theme state ── */
  const [isDark, setIsDark] = useState(true);
  const [isGlass, setIsGlass] = useState(false);

  /* ── Refs for outside‑click ── */
  const trayRef = useRef<HTMLDivElement>(null);
  const trayButtonRef = useRef<HTMLButtonElement>(null);

  /* hydrate from localStorage */
  useEffect(() => {
    const storedTheme = localStorage.getItem('theme');
    const storedGlass = localStorage.getItem('glass');
    if (storedTheme === 'light') {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }
    if (storedGlass === 'on') {
      setIsGlass(true);
      document.documentElement.classList.remove('no-glass');
    } else {
      document.documentElement.classList.add('no-glass');
    }
  }, []);

  /* close tray on outside click */
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        trayRef.current &&
        !trayRef.current.contains(e.target as Node) &&
        trayButtonRef.current &&
        !trayButtonRef.current.contains(e.target as Node)
      ) {
        setTrayOpen(false);
      }
    }
    if (trayOpen) document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [trayOpen]);

  /* close mobile nav on route change */
  useEffect(() => { setMobileOpen(false); }, [pathname]);

  /* ── Theme toggles ── */
  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
      }
      return next;
    });
  }, []);

  const toggleGlass = useCallback(() => {
    setIsGlass((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.remove('no-glass');
        localStorage.setItem('glass', 'on');
      } else {
        document.documentElement.classList.add('no-glass');
        localStorage.setItem('glass', 'off');
      }
      return next;
    });
  }, []);

  /* ── Shutdown ── */
  const handleShutdown = useCallback(() => {
    setTrayOpen(false);
    setShutdownActive(true);
    setTimeout(() => window.location.reload(), 3000);
  }, []);

  /* ═══════════════════ RENDER ═══════════════════ */

  if (shutdownActive) {
    return (
      <div className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-black">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex flex-col items-center gap-4"
        >
          <Power className="h-12 w-12 text-love" />
          <p className="font-mono text-xl text-love">System Halted</p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="font-mono text-sm text-muted"
          >
            Rebooting…
          </motion.p>
          <motion.div
            className="mt-4 h-1 rounded-full bg-love"
            initial={{ width: 0 }}
            animate={{ width: 200 }}
            transition={{ duration: 2.5, ease: 'linear' }}
          />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="dot-grid relative flex h-screen w-screen flex-col overflow-hidden bg-background">

      {/* ════════════════ TOP PANEL (WAYBAR) ════════════════ */}
      <header className="relative z-40 px-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-4 sm:pt-4 md:px-6 md:pt-4">
        <div className="mx-auto max-w-7xl relative">
        <div
          className={cn(
            'flex h-10 items-center justify-between rounded-xl border border-border px-2 sm:h-11 sm:px-3',
            'bg-surface/[var(--window-opacity)] backdrop-blur-[var(--window-blur)]',
            'shadow-lg shadow-black/10 transition-all duration-300'
          )}
        >
          {/* ── Left: Workspace indicators ── */}
          <div className="flex items-center gap-1">
            {/* Desktop: workspace numbers */}
            <nav className="hidden items-center gap-0.5 md:flex">
              {NAV_ITEMS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'flex items-center justify-center w-8 h-7 rounded-lg transition-all duration-200',
                      active
                        ? 'bg-highlight text-background'
                        : 'text-muted hover:text-subtext hover:bg-overlay/30'
                    )}
                    title={`${item.workspace}: ${item.label}`}
                  >
                    <item.icon className="h-3.5 w-3.5" />
                  </Link>
                );
              })}
            </nav>

            {/* Mobile: hamburger + active workspace */}
            <div className="flex items-center gap-1.5 md:hidden">
              <button
                className="flex items-center justify-center rounded-lg p-2.5 sm:p-1.5 text-subtext transition-colors hover:bg-overlay/40 hover:text-text active:scale-95"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="h-5 w-5 sm:h-4 sm:w-4" /> : <Menu className="h-5 w-5 sm:h-4 sm:w-4" />}
              </button>
              <span className="flex items-center justify-center w-7 h-7 sm:w-6 sm:h-6 rounded-md bg-highlight text-background">
                {(() => {
                  const active = NAV_ITEMS.find((i) => i.href === pathname);
                  if (active) {
                    const Icon = active.icon;
                    return <Icon className="h-4 w-4 sm:h-3.5 sm:w-3.5" />;
                  }
                  return <Terminal className="h-4 w-4 sm:h-3.5 sm:w-3.5" />;
                })()}
              </span>
            </div>
          </div>

          {/* ── Center: Active window title ── */}
          <div className="flex items-center gap-1.5">
            <Monitor className="hidden sm:block h-3.5 w-3.5 text-subtext" />
            <span className="font-mono text-[11px] sm:text-xs text-subtext truncate max-w-[120px] sm:max-w-none">
              {(() => {
                const activeItem = NAV_ITEMS.find((i) => i.href === pathname);
                return activeItem ? `${activeItem.label} ~ devnolife` : 'devnolife';
              })()}
            </span>
          </div>

          {/* ── Right: Waybar modules (tray) ── */}
          <div className="flex items-center gap-0.5 sm:gap-1">
            {/* System stats */}
            <div className="hidden items-center gap-2 xl:flex">
              <span className="flex items-center gap-1 font-mono text-[11px] text-subtext">
                <Cpu className="h-3 w-3" /> 12%
              </span>
              <span className="waybar-separator" />
              <span className="flex items-center gap-1 font-mono text-[11px] text-subtext">
                <MemoryStick className="h-3 w-3" /> 4.2G
              </span>
              <span className="waybar-separator" />
            </div>

            {/* Tray icons + clock */}
            <button
              ref={trayButtonRef}
              onClick={() => setTrayOpen((v) => !v)}
              className={cn(
                'flex items-center gap-1 sm:gap-2 rounded-lg px-2 py-2 sm:py-1 text-[11px] text-subtext transition-all duration-200 active:scale-95',
                trayOpen ? 'bg-overlay/60 text-text' : 'hover:bg-overlay/30 hover:text-text'
              )}
            >
              <Wifi className="hidden sm:block h-3 w-3" />
              <Volume2 className="hidden sm:block h-3 w-3" />
              <Battery className="hidden sm:block h-3 w-3" />
              <span className="waybar-separator hidden sm:block" />
              <span className="flex items-center gap-1 font-mono font-semibold text-text">
                <Clock className="h-3.5 w-3.5 sm:h-3 sm:w-3 text-subtext" />
                {clockTime}
              </span>
            </button>
          </div>
        </div>

        {/* ════════════════ CONTROL CENTER ════════════════ */}
        <AnimatePresence>
          {trayOpen && (
            <motion.div
              ref={trayRef}
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className={cn(
                'absolute right-0 top-full mt-2 w-[calc(100vw-1.5rem)] sm:w-72 rounded-xl border border-border p-4',
                'bg-surface/[var(--window-opacity)] backdrop-blur-[var(--window-blur)]',
                'shadow-xl shadow-black/20'
              )}
            >
              {/* Quick toggles grid */}
              <div className="mb-4 grid grid-cols-2 gap-2">
                <ControlToggle icon={Wifi} label="WiFi" active />
                <ControlToggle icon={Bluetooth} label="Bluetooth" active={false} />
                <ControlToggle
                  icon={isDark ? Moon : Sun}
                  label={isDark ? 'Dark' : 'Light'}
                  active={isDark}
                  onClick={toggleTheme}
                />
                <ControlToggle
                  icon={Sparkles}
                  label={isGlass ? 'Glass' : 'Solid'}
                  active={isGlass}
                  onClick={toggleGlass}
                />
              </div>

              {/* Sliders */}
              <div className="mb-4 space-y-3">
                <SliderRow icon={Sun} label="Brightness" value={80} />
                <SliderRow icon={Volume2} label="Volume" value={65} />
              </div>

              {/* Divider */}
              <div className="mb-3 h-px bg-border" />

              {/* Footer actions */}
              <div className="flex items-center justify-between">
                <button className="rounded-lg p-2 text-subtext transition-colors hover:bg-overlay/40 hover:text-text" aria-label="Settings">
                  <Settings className="h-4 w-4" />
                </button>
                <button className="rounded-lg p-2 text-subtext transition-colors hover:bg-overlay/40 hover:text-text" aria-label="Lock">
                  <Lock className="h-4 w-4" />
                </button>
                <button className="rounded-lg p-2 text-subtext transition-colors hover:bg-overlay/40 hover:text-text" aria-label="Logout">
                  <LogOut className="h-4 w-4" />
                </button>
                <button
                  onClick={handleShutdown}
                  className="rounded-lg p-2 text-love transition-colors hover:bg-love/20"
                  aria-label="Shutdown"
                >
                  <Power className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ════════════════ MOBILE DRAWER ════════════════ */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className={cn(
                'absolute left-0 right-0 top-full mt-2 rounded-xl border border-border p-2 md:hidden',
                'bg-surface/[var(--window-opacity)] backdrop-blur-[var(--window-blur)]',
                'shadow-xl shadow-black/20',
                'max-h-[calc(100vh-6rem)] overflow-y-auto'
              )}
            >
              {NAV_ITEMS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'flex items-center gap-3 rounded-lg px-4 py-3.5 sm:py-3 text-sm font-mono transition-all duration-200 active:scale-[0.98]',
                      active
                        ? 'text-highlight bg-overlay/60'
                        : 'text-subtext hover:text-text hover:bg-overlay/30'
                    )}
                  >
                    <span className={cn(
                      'flex items-center justify-center w-6 h-6 rounded-md',
                      active ? 'bg-highlight text-background' : 'bg-overlay/40 text-subtext'
                    )}>
                      <item.icon className="h-3.5 w-3.5" />
                    </span>
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </motion.nav>
          )}
        </AnimatePresence>
        </div>
      </header>

      {/* ════════════════ MAIN CONTENT ════════════════ */}
      <main className="relative z-10 flex-1 overflow-y-auto overflow-x-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="h-full"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* ════════════════ BOTTOM STATUS BAR ════════════════ */}
      <footer className="relative z-40 px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:px-4 sm:pb-3 md:px-6 md:pb-3">
        <div className="mx-auto max-w-7xl">
          <div className={cn(
            'flex h-7 items-center justify-between rounded-lg border border-border/50 px-2 sm:px-3',
            'bg-surface/[var(--window-opacity)] backdrop-blur-[var(--window-blur)]',
            'font-mono text-[10px] text-muted'
          )}>
            {/* Left: mode + branch */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="flex items-center gap-1">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-pine" />
                <span className="hidden xs:inline">NORMAL</span>
              </span>
              <span className="waybar-separator hidden sm:block" />
              <span className="hidden sm:flex items-center gap-1">
                <GitBranchIcon className="h-3 w-3" />
                main
              </span>
            </div>

            {/* Center: built with */}
            <div className="hidden sm:flex items-center gap-1.5">
              <span className="text-subtext">Next.js 16</span>
              <span className="waybar-separator" />
              <span className="text-subtext">TypeScript</span>
              <span className="waybar-separator" />
              <span className="text-subtext">Tailwind v4</span>
            </div>

            {/* Right: page + position */}
            <div className="flex items-center gap-2">
              <span className="text-subtext">
                {(() => {
                  const p = NAV_ITEMS.find((i) => i.href === pathname);
                  return p ? `~/${p.label}` : '~/';
                })()}
              </span>
              <span className="waybar-separator" />
              <span className="tabular-nums">{clockTime}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ═══════════════════ SUB‑COMPONENTS ═══════════════════ */

function ControlToggle({
  icon: Icon,
  label,
  active,
  onClick,
}: {
  icon: React.ElementType;
  label: string;
  active: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex items-center gap-2 rounded-lg px-3 py-2.5 text-xs font-medium transition-all duration-200',
        active
          ? 'bg-highlight/20 text-highlight'
          : 'bg-overlay/30 text-subtext hover:bg-overlay/50'
      )}
    >
      <Icon className="h-4 w-4" />
      <span>{label}</span>
    </button>
  );
}

function SliderRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: number;
}) {
  return (
    <div className="flex items-center gap-3">
      <Icon className="h-4 w-4 shrink-0 text-subtext" />
      <div className="flex-1">
        <div className="mb-1 text-[10px] font-medium uppercase tracking-wider text-muted">
          {label}
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-overlay/40">
          <div
            className="h-full rounded-full bg-highlight transition-all duration-300"
            style={{ width: `${value}%` }}
          />
        </div>
      </div>
    </div>
  );
}
