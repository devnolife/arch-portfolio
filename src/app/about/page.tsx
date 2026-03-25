import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getUserProfile } from '@/lib/github';
import { WindowFrame } from '@/components/ui';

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
  { name: 'React.js', pct: 98 },
  { name: 'TypeScript', pct: 93 },
  { name: 'Tailwind', pct: 88 },
  { name: 'Next.js', pct: 83 },
];

const BACKEND_SKILLS = [
  { name: 'Node.js', pct: 90 },
  { name: 'Go', pct: 82 },
  { name: 'PostgreSQL', pct: 74 },
  { name: 'Docker', pct: 66 },
];

/* ═══════════════════════════════════════════════
   Skill bar component
   ═══════════════════════════════════════════════ */

function SkillBar({ name, pct }: { name: string; pct: number }) {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-[10px] sm:text-xs font-mono">
        <span className="text-text">{name}</span>
        <span className="text-subtext tabular-nums">{pct}%</span>
      </div>
      <div className="h-1.5 sm:h-2 w-full rounded-full bg-overlay/40 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-iris to-highlight transition-all duration-700"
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

  return (
    <div className="h-full overflow-y-auto p-3 sm:p-4 md:p-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:gap-4">
        <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-12">

          {/* ═══ LEFT COLUMN ═══ */}
          <div className="flex flex-col gap-3 sm:gap-4 lg:col-span-4">

            {/* ── Profile Card ── */}
            <div className="rounded-2xl border border-border overflow-hidden bg-surface/[var(--window-opacity)] backdrop-blur-[var(--window-blur)] transition-all duration-300">
              {/* Gradient header */}
              <div className="h-24 sm:h-28 bg-gradient-to-r from-iris to-highlight" />

              <div className="px-4 sm:px-5 pb-5 -mt-12 sm:-mt-14">
                {/* Avatar */}
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl border-4 border-surface overflow-hidden shadow-xl">
                  <Image
                    src={avatarUrl}
                    alt="devnolife avatar"
                    fill
                    className="object-cover"
                    sizes="96px"
                    priority
                  />
                </div>

                {/* Name */}
                <div className="mt-3">
                  <h1 className="text-lg sm:text-xl font-bold font-mono text-text flex items-center gap-2">
                    devnolife
                    <span className="text-iris">✦</span>
                  </h1>
                  <p className="text-xs sm:text-sm font-mono text-subtext">@arch_wizard</p>
                </div>

                {/* Info rows */}
                <div className="mt-4 space-y-2.5">
                  <InfoRow icon="⚔️" label="Class" value="Code Sorcerer" />
                  <InfoRow icon="🌍" label="Realm" value={location} />
                  <InfoRow icon="⭐" label="Level" value="5+ Years" />
                </div>

                {/* Buttons */}
                <div className="mt-5 flex gap-2">
                  <Link
                    href="/contact"
                    className={cn(
                      'flex-1 rounded-xl px-3 py-2 text-xs sm:text-sm font-mono font-medium text-center',
                      'bg-highlight text-background hover:bg-highlight/90',
                      'transition-all duration-200 active:scale-95',
                      'shadow-lg shadow-highlight/20',
                    )}
                  >
                    ⚡ Summon
                  </Link>
                  <a
                    href="https://github.com/devnolife"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      'flex-1 rounded-xl px-3 py-2 text-xs sm:text-sm font-mono font-medium text-center',
                      'bg-transparent text-subtext border border-border',
                      'hover:bg-overlay/50 hover:text-text',
                      'transition-all duration-200 active:scale-95',
                    )}
                  >
                    💬 Whisper
                  </a>
                </div>
              </div>
            </div>

            {/* ── Skills (htop) ── */}
            <WindowFrame title="htop --mana">
              <div className="space-y-5">
                {/* Frontend */}
                <div>
                  <p className="text-[10px] sm:text-xs font-mono font-bold text-iris mb-2.5 tracking-wider uppercase">
                    Frontend_Magic
                  </p>
                  <div className="space-y-2.5">
                    {FRONTEND_SKILLS.map((s) => (
                      <SkillBar key={s.name} name={s.name} pct={s.pct} />
                    ))}
                  </div>
                </div>

                {/* Backend */}
                <div>
                  <p className="text-[10px] sm:text-xs font-mono font-bold text-foam mb-2.5 tracking-wider uppercase">
                    Backend_Alchemy
                  </p>
                  <div className="space-y-2.5">
                    {BACKEND_SKILLS.map((s) => (
                      <SkillBar key={s.name} name={s.name} pct={s.pct} />
                    ))}
                  </div>
                </div>
              </div>
            </WindowFrame>

            {/* ── Contribution graph ── */}
            <GitHubActivity />
          </div>

          {/* ═══ RIGHT COLUMN — Code Editor ═══ */}
          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-border overflow-hidden bg-[#11111b] transition-all duration-300 flex flex-col h-full">
              {/* Tab bar */}
              <div className="flex items-center border-b border-border bg-[#181825]">
                <div className="flex items-center gap-2 px-4 py-2 border-t-2 border-t-iris bg-[#11111b] text-text text-xs sm:text-sm font-mono">
                  <span className="text-iris">◆</span>
                  grimoire.tsx
                </div>
                <div className="flex items-center gap-2 px-4 py-2 text-subtext/60 text-xs sm:text-sm font-mono hover:text-subtext transition-colors cursor-pointer">
                  artifacts.json
                </div>
              </div>

              {/* Code area */}
              <div className="flex-1 overflow-x-auto p-3 sm:p-4">
                <pre className="text-[11px] sm:text-xs md:text-sm leading-5 sm:leading-6 font-mono">
                  {CODE_LINES.map((line) => (
                    <div key={line.num} className="flex">
                      <span className="hidden sm:inline-block w-8 text-right mr-4 text-muted/50 select-none shrink-0 tabular-nums">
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
              <div className="flex items-center justify-between px-3 sm:px-4 py-1.5 bg-iris text-background text-[10px] sm:text-xs font-mono shrink-0">
                <div className="flex items-center gap-3 sm:gap-4">
                  <span className="font-bold">ARCANE</span>
                  <span className="hidden sm:inline">grimoire.tsx</span>
                </div>
                <div className="flex items-center gap-3 sm:gap-4">
                  <span>TypeScript TSX</span>
                  <span className="hidden sm:inline">Ln 23, Col 1</span>
                  <span>UTF-8</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   Info row helper
   ═══════════════════════════════════════════════ */

function InfoRow({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="flex items-center gap-2 text-xs sm:text-sm font-mono">
      <span>{icon}</span>
      <span className="text-subtext">{label}:</span>
      <span className="text-text font-medium">{value}</span>
    </div>
  );
}
