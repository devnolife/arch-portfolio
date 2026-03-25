'use client';

import { useEffect, useState, useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { GitBranch, MapPin, BookOpen, Users, Star } from 'lucide-react';

interface HeroProps {
  profile: {
    login: string;
    name: string;
    avatar_url: string;
    bio: string;
    location: string;
    public_repos: number;
    followers: number;
  } | null;
}

const ROLES = [
  'Dosen @ Unismuh Makassar',
  'Full-Stack Developer',
  'Open Source Enthusiast',
  'Linux Ricer',
];

function AnimatedRole() {
  const shouldReduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (shouldReduce) {
      setDisplayed(ROLES[0]);
      return;
    }

    const currentRole = ROLES[index];

    if (!isDeleting) {
      if (displayed.length < currentRole.length) {
        const timer = setTimeout(() => {
          setDisplayed(currentRole.slice(0, displayed.length + 1));
        }, 50);
        return () => clearTimeout(timer);
      } else {
        const timer = setTimeout(() => setIsDeleting(true), 2000);
        return () => clearTimeout(timer);
      }
    } else {
      if (displayed.length > 0) {
        const timer = setTimeout(() => {
          setDisplayed(displayed.slice(0, -1));
        }, 30);
        return () => clearTimeout(timer);
      } else {
        setIsDeleting(false);
        setIndex((prev) => (prev + 1) % ROLES.length);
      }
    }
  }, [displayed, isDeleting, index, shouldReduce]);

  return (
    <span className="text-pine font-mono">
      {displayed}
      <span className="typing-cursor ml-0.5 text-highlight">&nbsp;</span>
    </span>
  );
}

function StatItem({ icon: Icon, label, value }: { icon: typeof GitBranch; label: string; value: number | string }) {
  return (
    <div className="flex items-center gap-1 sm:gap-1.5 text-[11px] sm:text-xs font-mono">
      <Icon size={12} className="text-muted" />
      <span className="text-subtext">{label}:</span>
      <span className="text-highlight tabular-nums">{typeof value === 'number' ? value.toLocaleString() : value}</span>
    </div>
  );
}

export function HeroSection({ profile }: HeroProps) {
  const shouldReduce = useReducedMotion();
  const avatarUrl = profile?.avatar_url ?? 'https://github.com/devnolife.png';
  const name = profile?.name ?? 'devnolife';
  const location = profile?.location ?? 'Makassar, Indonesia';
  const repos = profile?.public_repos ?? 0;
  const followers = profile?.followers ?? 0;

  const terminalLine = useMemo(() => '> devnolife@arch ~ $ neofetch --hero', []);
  const [cmdText, setCmdText] = useState(shouldReduce ? terminalLine : '');

  useEffect(() => {
    if (shouldReduce) return;
    let i = 0;
    const id = setInterval(() => {
      i++;
      setCmdText(terminalLine.slice(0, i));
      if (i >= terminalLine.length) clearInterval(id);
    }, 25);
    return () => clearInterval(id);
  }, [shouldReduce, terminalLine]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0, 0, 0.2, 1] as const }}
      className="relative rounded-xl border border-border bg-base/80 overflow-hidden"
    >
      {/* Terminal command line */}
      <div className="px-3 sm:px-4 py-2 border-b border-border/50">
        <span className="font-mono text-[11px] sm:text-xs text-muted">
          {cmdText}
          {cmdText.length < terminalLine.length && (
            <span className="typing-cursor ml-0.5">&nbsp;</span>
          )}
        </span>
      </div>

      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 p-4 sm:p-6">
        {/* Avatar with glow ring */}
        <div className="relative shrink-0">
          <div className="absolute -inset-0.5 sm:-inset-1 rounded-full bg-gradient-to-tr from-iris via-highlight to-pine opacity-40 blur-md animate-pulse-slow" />
          <Image
            src={avatarUrl}
            alt={name}
            width={64}
            height={64}
            className="relative rounded-full border-2 border-border ring-2 ring-highlight/20 w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20"
          />
          <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-pine border-2 border-base" />
        </div>

        {/* Info */}
        <div className="flex-1 text-center sm:text-left space-y-2">
          <div>
            <h1 className="font-mono text-base sm:text-lg font-bold text-text">{name}</h1>
            <div className="text-sm sm:text-base min-h-[1.5em]">
              <AnimatedRole />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 sm:gap-x-4 gap-y-1.5">
            <StatItem icon={MapPin} label="loc" value={location} />
            <StatItem icon={BookOpen} label="repos" value={repos} />
            <StatItem icon={Users} label="followers" value={followers} />
          </div>
        </div>

        {/* Quick badge */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-overlay/50 border border-border/50">
          <Star size={14} className="text-gold" />
          <span className="font-mono text-[10px] text-subtext">btw, I use Arch</span>
        </div>
      </div>
    </motion.div>
  );
}
