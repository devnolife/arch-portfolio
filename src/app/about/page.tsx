import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getUserProfile } from '@/lib/github';
import { WindowFrame } from '@/components/ui';
import { TiltCard } from '@/components/ui/TiltCard';

export const metadata: Metadata = {
  title: 'About',
  description: 'About devnolife — skills, experience, and contribution graph.',
};
import { cn } from '@/lib/utils';
import { GitHubActivity } from '@/components/widgets/GitHubActivity';

/* ═══════════════════════════════════════════════
   Skill data
   ═══════════════════════════════════════════════ */

const FRONTEND_SKILLS = [
  { name: 'React.js', pct: 98, color: 'from-foam to-highlight' },
  { name: 'TypeScript', pct: 93, color: 'from-highlight to-iris' },
  { name: 'Tailwind', pct: 88, color: 'from-foam to-pine' },
  { name: 'Next.js', pct: 83, color: 'from-iris to-highlight' },
];

const BACKEND_SKILLS = [
  { name: 'Node.js', pct: 90, color: 'from-pine to-foam' },
  { name: 'Go', pct: 82, color: 'from-foam to-highlight' },
  { name: 'PostgreSQL', pct: 74, color: 'from-iris to-foam' },
  { name: 'Docker', pct: 66, color: 'from-highlight to-iris' },
];

const TOOLS = [
  { name: 'Neovim', icon: '⌨️' },
  { name: 'Hyprland', icon: '🪟' },
  { name: 'Arch Linux', icon: '🐧' },
  { name: 'Git', icon: '🔀' },
  { name: 'Figma', icon: '🎨' },
  { name: 'Vercel', icon: '▲' },
];

const INTERESTS = [
  { label: 'Open Source', emoji: '🌐', color: 'bg-pine/10 text-pine border-pine/20' },
  { label: 'Linux Ricing', emoji: '🎨', color: 'bg-iris/10 text-iris border-iris/20' },
  { label: 'Clean Architecture', emoji: '🏗️', color: 'bg-highlight/10 text-highlight border-highlight/20' },
  { label: 'System Design', emoji: '⚙️', color: 'bg-foam/10 text-foam border-foam/20' },
  { label: 'UI/UX', emoji: '✨', color: 'bg-gold/10 text-gold border-gold/20' },
  { label: 'DevOps', emoji: '🚀', color: 'bg-rose/10 text-rose border-rose/20' },
];

/* ═══════════════════════════════════════════════
   Skill bar component
   ═══════════════════════════════════════════════ */

function SkillBar({ name, pct, color }: { name: string; pct: number; color: string }) {
  return (
    <div className="group space-y-1.5">
      <div className="flex items-center justify-between text-[10px] sm:text-xs font-mono">
        <span className="text-text group-hover:text-highlight transition-colors">{name}</span>
        <span className="text-muted tabular-nums">{pct}%</span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-overlay/50 overflow-hidden">
        <div
          className={cn('h-full rounded-full bg-gradient-to-r transition-all duration-700', color)}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   Code editor lines
   ═══════════════════════════════════════════════ */

const CODE_LINES = [
  { num: 1, tokens: [{ text: 'import', cls: 'text-iris' }, { text: ' { Magic, Potion }', cls: 'text-text' }, { text: ' from', cls: 'text-iris' }, { text: " '@arcane/core'", cls: 'text-pine' }, { text: ';', cls: 'text-subtext' }] },
  { num: 2, tokens: [{ text: 'import', cls: 'text-iris' }, { text: ' { Blueprint }', cls: 'text-text' }, { text: ' from', cls: 'text-iris' }, { text: " '@caelestia/arch'", cls: 'text-pine' }, { text: ';', cls: 'text-subtext' }] },
  { num: 3, tokens: [] },
  { num: 4, tokens: [{ text: 'const', cls: 'text-iris' }, { text: ' devnolife', cls: 'text-highlight' }, { text: ' = ', cls: 'text-subtext' }, { text: '() => {', cls: 'text-gold' }] },
  { num: 5, tokens: [{ text: '  const', cls: 'text-iris' }, { text: ' skills', cls: 'text-highlight' }, { text: ' = ', cls: 'text-subtext' }, { text: 'Magic', cls: 'text-foam' }, { text: '.combine(', cls: 'text-text' }] },
  { num: 6, tokens: [{ text: "    'React'", cls: 'text-pine' }, { text: ',', cls: 'text-subtext' }, { text: " 'TypeScript'", cls: 'text-pine' }, { text: ',', cls: 'text-subtext' }, { text: " 'Go'", cls: 'text-pine' }, { text: ',', cls: 'text-subtext' }] },
  { num: 7, tokens: [{ text: "    'Next.js'", cls: 'text-pine' }, { text: ',', cls: 'text-subtext' }, { text: " 'Node.js'", cls: 'text-pine' }, { text: ',', cls: 'text-subtext' }, { text: " 'Docker'", cls: 'text-pine' }] },
  { num: 8, tokens: [{ text: '  );', cls: 'text-subtext' }] },
  { num: 9, tokens: [] },
  { num: 10, tokens: [{ text: '  const', cls: 'text-iris' }, { text: ' passion', cls: 'text-highlight' }, { text: ' = ', cls: 'text-subtext' }, { text: 'Potion', cls: 'text-foam' }, { text: '.brew(', cls: 'text-text' }] },
  { num: 11, tokens: [{ text: "    'clean-architecture'", cls: 'text-pine' }, { text: ',', cls: 'text-subtext' }] },
  { num: 12, tokens: [{ text: "    'open-source'", cls: 'text-pine' }, { text: ',', cls: 'text-subtext' }] },
  { num: 13, tokens: [{ text: "    'linux-ricing'", cls: 'text-pine' }] },
  { num: 14, tokens: [{ text: '  );', cls: 'text-subtext' }] },
  { num: 15, tokens: [] },
  { num: 16, tokens: [{ text: '  return', cls: 'text-iris' }, { text: ' Blueprint', cls: 'text-foam' }, { text: '.forge({', cls: 'text-text' }] },
  { num: 17, tokens: [{ text: '    skills,', cls: 'text-text' }] },
  { num: 18, tokens: [{ text: '    passion,', cls: 'text-text' }] },
  { num: 19, tokens: [{ text: '    motto:', cls: 'text-text' }, { text: " 'Build → Break → Learn → Repeat'", cls: 'text-pine' }] },
  { num: 20, tokens: [{ text: '  });', cls: 'text-subtext' }] },
  { num: 21, tokens: [{ text: '};', cls: 'text-gold' }] },
  { num: 22, tokens: [] },
  { num: 23, tokens: [{ text: 'export default', cls: 'text-iris' }, { text: ' devnolife;', cls: 'text-highlight' }] },
];

/* ═══════════════════════════════════════════════
   Page component (server)
   ═══════════════════════════════════════════════ */

export default async function AboutPage() {
  const profile = await getUserProfile();

  const avatarUrl =
    profile?.avatar_url ??
    'https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=400&h=400&fit=crop';
  const location = profile?.location ?? 'Indonesia';
  const bio = profile?.bio ?? 'Full-stack developer & Linux enthusiast';
  const repos = profile?.public_repos ?? 0;
  const followers = profile?.followers ?? 0;

  return (
    <div className="gradient-mesh h-full overflow-y-auto p-3 sm:p-4 md:p-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:gap-4">

        {/* ═══ ROW 1: Profile Hero + Code Editor ═══ */}
        <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-12">

          {/* ── Profile Card ── */}
          <div className="lg:col-span-4">
            <TiltCard>
              <div className="rounded-xl border border-border overflow-hidden bg-surface/[var(--window-opacity)] backdrop-blur-[var(--window-blur)] transition-all duration-300 hover:border-highlight/20 h-full">
                {/* Banner with gradient */}
                <div className="relative h-28 sm:h-32 bg-gradient-to-br from-iris/80 via-highlight/60 to-foam/40 overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(137,180,250,0.3),transparent_60%)]" />
                  <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-surface to-transparent" />
                </div>

                <div className="px-4 sm:px-5 pb-5 -mt-10 sm:-mt-12 relative">
                  {/* Avatar */}
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl border-3 border-surface overflow-hidden shadow-xl">
                    <Image
                      src={avatarUrl}
                      alt="devnolife"
                      fill
                      className="object-cover"
                      sizes="96px"
                      priority
                    />
                  </div>

                  {/* Name + bio */}
                  <div className="mt-3 space-y-1">
                    <h1 className="text-lg sm:text-xl font-bold font-mono text-text flex items-center gap-2">
                      devnolife
                      <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-iris/15 text-iris font-medium">PRO</span>
                    </h1>
                    <p className="text-xs font-mono text-subtext">{bio}</p>
                  </div>

                  {/* Stats row */}
                  <div className="mt-4 flex items-center gap-4">
                    <StatPill value={repos} label="repos" />
                    <StatPill value={followers} label="followers" />
                    <StatPill value="5+" label="years" />
                  </div>

                  {/* Info rows */}
                  <div className="mt-4 space-y-2 pt-4 border-t border-border">
                    <InfoRow icon="📍" label="Location" value={location} />
                    <InfoRow icon="💼" label="Role" value="Full-Stack Developer" />
                    <InfoRow icon="🐧" label="System" value="Arch Linux + Hyprland" />
                  </div>

                  {/* Action buttons */}
                  <div className="mt-5 flex gap-2">
                    <Link
                      href="/contact"
                      className={cn(
                        'flex-1 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-mono font-medium text-center',
                        'bg-highlight text-background hover:bg-highlight/90',
                        'transition-all duration-200 active:scale-95',
                      )}
                    >
                      Get in Touch
                    </Link>
                    <a
                      href="https://github.com/devnolife"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        'flex-1 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-mono font-medium text-center',
                        'bg-overlay/50 text-subtext border border-border',
                        'hover:bg-overlay/70 hover:text-text',
                        'transition-all duration-200 active:scale-95',
                      )}
                    >
                      GitHub ↗
                    </a>
                  </div>
                </div>
              </div>
            </TiltCard>
          </div>

          {/* ── Code Editor ── */}
          <div className="lg:col-span-8">
            <TiltCard>
              <div className="rounded-xl border border-border overflow-hidden bg-code-bg transition-all duration-300 hover:border-highlight/20 flex flex-col h-full">
                {/* Tab bar */}
                <div className="flex items-center border-b border-border bg-code-surface">
                  <div className="flex items-center gap-1.5 px-1.5 py-1.5">
                    <span className="w-3 h-3 rounded-full bg-love/60" />
                    <span className="w-3 h-3 rounded-full bg-gold/60" />
                    <span className="w-3 h-3 rounded-full bg-pine/60" />
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2 border-b-2 border-b-iris text-text text-xs sm:text-sm font-mono">
                    <span className="text-iris text-xs">◆</span>
                    grimoire.tsx
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2 text-muted text-xs sm:text-sm font-mono hover:text-subtext transition-colors cursor-pointer">
                    artifacts.json
                  </div>
                </div>

                {/* Code area */}
                <div className="flex-1 overflow-x-auto p-3 sm:p-4">
                  <pre className="text-[11px] sm:text-xs md:text-sm leading-5 sm:leading-6 font-mono">
                    {CODE_LINES.map((line) => (
                      <div key={line.num} className="flex hover:bg-text/[0.03] rounded transition-colors">
                        <span className="hidden sm:inline-block w-8 text-right mr-4 text-muted/40 select-none shrink-0 tabular-nums">
                          {line.num}
                        </span>
                        <span>
                          {line.tokens.length === 0 ? '\n' : line.tokens.map((t, i) => (
                            <span key={i} className={t.cls}>{t.text}</span>
                          ))}
                        </span>
                      </div>
                    ))}
                  </pre>
                </div>

                {/* Status bar */}
                <div className="flex items-center justify-between px-3 sm:px-4 py-1.5 bg-code-surface border-t border-border text-[10px] sm:text-xs font-mono shrink-0">
                  <div className="flex items-center gap-3 sm:gap-4 text-subtext">
                    <span className="text-iris font-bold">ARCANE</span>
                    <span className="hidden sm:inline text-muted">grimoire.tsx</span>
                  </div>
                  <div className="flex items-center gap-3 sm:gap-4 text-muted">
                    <span>TypeScript TSX</span>
                    <span className="hidden sm:inline">Ln 23, Col 1</span>
                    <span>UTF-8</span>
                  </div>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>

        {/* ═══ ROW 2: Skills + Tools + Interests ═══ */}
        <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-12">

          {/* ── Skills ── */}
          <div className="md:col-span-5">
            <TiltCard>
              <WindowFrame title="htop --skills">
                <div className="space-y-5">
                  <div>
                    <p className="text-[10px] sm:text-xs font-mono font-semibold text-iris mb-3 tracking-wider uppercase flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-iris" />
                      Frontend
                    </p>
                    <div className="space-y-3">
                      {FRONTEND_SKILLS.map((s) => (
                        <SkillBar key={s.name} {...s} />
                      ))}
                    </div>
                  </div>
                  <div className="border-t border-border pt-4">
                    <p className="text-[10px] sm:text-xs font-mono font-semibold text-foam mb-3 tracking-wider uppercase flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-foam" />
                      Backend
                    </p>
                    <div className="space-y-3">
                      {BACKEND_SKILLS.map((s) => (
                        <SkillBar key={s.name} {...s} />
                      ))}
                    </div>
                  </div>
                </div>
              </WindowFrame>
            </TiltCard>
          </div>

          {/* ── Tools + Interests stacked ── */}
          <div className="md:col-span-7 flex flex-col gap-3 sm:gap-4">

            {/* Tools */}
            <TiltCard>
              <WindowFrame title="pacman -Q --tools">
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {TOOLS.map((tool) => (
                    <div
                      key={tool.name}
                      className={cn(
                        'flex flex-col items-center gap-1.5 rounded-lg p-3',
                        'bg-overlay/30 border border-border',
                        'hover:bg-overlay/50 hover:border-highlight/20 hover:scale-105',
                        'transition-all duration-200',
                      )}
                    >
                      <span className="text-lg">{tool.icon}</span>
                      <span className="text-[9px] sm:text-[10px] font-mono text-subtext text-center leading-tight">
                        {tool.name}
                      </span>
                    </div>
                  ))}
                </div>
              </WindowFrame>
            </TiltCard>

            {/* Interests */}
            <TiltCard>
              <WindowFrame title="cat ~/.interests">
                <div className="flex flex-wrap gap-2">
                  {INTERESTS.map((item) => (
                    <span
                      key={item.label}
                      className={cn(
                        'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg',
                        'text-xs font-mono border transition-all duration-200',
                        'hover:scale-105',
                        item.color,
                      )}
                    >
                      <span>{item.emoji}</span>
                      {item.label}
                    </span>
                  ))}
                </div>
              </WindowFrame>
            </TiltCard>

            {/* Motto */}
            <TiltCard>
              <div className="rounded-xl border border-border overflow-hidden bg-surface/[var(--window-opacity)] p-4 sm:p-5">
                <blockquote className="font-mono text-sm sm:text-base text-center">
                  <span className="text-iris text-lg">&ldquo;</span>
                  <span className="text-text italic"> Build → Break → Learn → Repeat </span>
                  <span className="text-iris text-lg">&rdquo;</span>
                </blockquote>
                <p className="text-center text-[10px] font-mono text-muted mt-2">— devnolife</p>
              </div>
            </TiltCard>
          </div>
        </div>

        {/* ═══ ROW 3: Activity Graph (full width) ═══ */}
        <TiltCard>
          <GitHubActivity />
        </TiltCard>

      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   Helper components
   ═══════════════════════════════════════════════ */

function InfoRow({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="flex items-center gap-2.5 text-xs font-mono">
      <span className="text-sm">{icon}</span>
      <span className="text-muted">{label}</span>
      <span className="text-text font-medium ml-auto">{value}</span>
    </div>
  );
}

function StatPill({ value, label }: { value: string | number; label: string }) {
  return (
    <div className="flex items-center gap-1.5 text-xs font-mono">
      <span className="text-text font-bold tabular-nums">{value}</span>
      <span className="text-muted">{label}</span>
    </div>
  );
}
