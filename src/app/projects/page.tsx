'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Folder,
  FolderOpen,
  Search,
  Star,
  GitFork,
  Clock,
  ArrowLeft,
  ExternalLink,
  Globe,
  Terminal,
  ChevronRight,
  AlertCircle,
  RefreshCw,
  Code2,
  Activity,
} from 'lucide-react';
import Image from 'next/image';
import { WindowFrame, Badge, Button } from '@/components/ui';
import { cn } from '@/lib/utils';
import { getProjectImage } from '@/lib/project-images';
import type { GitHubRepo } from '@/types';

/* ─── Language color map ─── */
const LANG_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Python: '#3572A5',
  Go: '#00ADD8',
  Rust: '#dea584',
  Shell: '#89e051',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Java: '#b07219',
  Dart: '#00B4AB',
  Kotlin: '#A97BFF',
  PHP: '#4F5D95',
  Ruby: '#701516',
  C: '#555555',
  'C++': '#f34b7d',
  'C#': '#178600',
  Vue: '#41b883',
  Svelte: '#ff3e00',
  Lua: '#000080',
};

/* ─── Accent colors for folder icons (Catppuccin) ─── */
const FOLDER_ACCENTS = [
  'text-foam',
  'text-iris',
  'text-gold',
  'text-pine',
  'text-rose',
  'text-love',
  'text-highlight',
];

/* ─── Relative time helper ─── */
function relativeTime(dateStr: string): string {
  const now = Date.now();
  const then = new Date(dateStr).getTime();
  const diffSec = Math.floor((now - then) / 1000);
  if (diffSec < 60) return 'just now';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay < 30) return `${diffDay}d ago`;
  const diffMo = Math.floor(diffDay / 30);
  if (diffMo < 12) return `${diffMo}mo ago`;
  const diffYr = Math.floor(diffMo / 12);
  return `${diffYr}y ago`;
}

/* ─── Motion variants ─── */
const cardVariants = {
  hidden: { opacity: 0, y: 16, scale: 0.97 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: i * 0.04, duration: 0.35, ease: [0, 0, 0.2, 1] as const },
  }),
};

const detailVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.3, ease: [0, 0, 0.2, 1] as const } },
  exit: { opacity: 0, x: -20, transition: { duration: 0.2 } },
};

/* ═══════════════════════════════════════════════
   ProjectsPage
   ═══════════════════════════════════════════════ */
export default function ProjectsPage() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [selectedRepo, setSelectedRepo] = useState<GitHubRepo | null>(null);
  const [langFilter, setLangFilter] = useState<string | null>(null);
  const shouldReduce = useReducedMotion();

  /* ── Fetch repos ── */
  const fetchRepos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/github?type=repos');
      if (!res.ok) throw new Error('Failed to fetch');
      const data: GitHubRepo[] = await res.json();
      const owned = data
        .filter((r) => !r.fork)
        .sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime());
      setRepos(owned);
    } catch {
      setError('Failed to load projects. Try refreshing.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRepos();
  }, [fetchRepos]);

  /* ── Stats ── */
  const stats = useMemo(() => {
    const totalStars = repos.reduce((s, r) => s + r.stargazers_count, 0);
    const totalForks = repos.reduce((s, r) => s + r.forks_count, 0);
    const languages = [...new Set(repos.map((r) => r.language).filter(Boolean))] as string[];
    return { totalStars, totalForks, languages, total: repos.length };
  }, [repos]);

  /* ── Filtered repos ── */
  const filtered = useMemo(
    () =>
      repos.filter((r) => {
        const matchesSearch = r.name.toLowerCase().includes(search.toLowerCase());
        const matchesLang = !langFilter || r.language === langFilter;
        return matchesSearch && matchesLang;
      }),
    [repos, search, langFilter],
  );

  /* ── Select / deselect ── */
  function selectProject(repo: GitHubRepo | null) {
    setSelectedRepo(repo);
  }

  return (
    <div className="dot-grid h-full overflow-y-auto p-3 sm:p-4 md:p-6">
      <div className="mx-auto max-w-7xl">
      <div className="flex gap-4 lg:gap-6">
        {/* ════════════════════════════════
           NERDTree Sidebar (md+)
           ════════════════════════════════ */}
        <div className="hidden md:block w-56 lg:w-64 flex-shrink-0">
          <WindowFrame title="NERD_TREE" icon={<FolderOpen className="w-4 h-4 text-gold" />}>
            <nav className="space-y-0.5 max-h-[70vh] overflow-y-auto -mx-1">
              {/* Back to grid */}
              <button
                onClick={() => selectProject(null)}
                className={cn(
                  'flex items-center gap-2 w-full px-2 py-1.5 rounded-lg text-left',
                  'font-mono text-xs text-muted hover:text-text hover:bg-overlay/50 transition-colors cursor-pointer',
                )}
              >
                <span className="text-gold">..</span>
                <span className="text-subtext">/</span>
              </button>

              {loading
                ? Array.from({ length: 6 }).map((_, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 px-2 py-1.5"
                    >
                      <div className="w-4 h-4 rounded bg-overlay/40" />
                      <div className="h-3 rounded bg-overlay/40 flex-1" />
                    </div>
                  ))
                : filtered.map((repo, idx) => (
                    <button
                      key={repo.id}
                      onClick={() => selectProject(repo)}
                      className={cn(
                        'group flex items-center gap-2 w-full px-2 py-1.5 rounded-lg text-left',
                        'font-mono text-xs transition-all duration-150 truncate cursor-pointer',
                        selectedRepo?.id === repo.id
                          ? 'bg-highlight/20 text-highlight'
                          : 'text-subtext hover:text-text hover:bg-overlay/50 hover:translate-x-0.5',
                      )}
                    >
                      <Folder
                        className={cn(
                          'w-3.5 h-3.5 flex-shrink-0 transition-transform duration-150 group-hover:scale-110',
                          FOLDER_ACCENTS[idx % FOLDER_ACCENTS.length],
                        )}
                      />
                      <span className="truncate">{repo.name}</span>
                      {repo.stargazers_count > 0 && (
                        <span className="ml-auto text-[9px] text-gold/60 font-mono tabular-nums">
                          ★{repo.stargazers_count}
                        </span>
                      )}
                    </button>
                  ))}
            </nav>
          </WindowFrame>
        </div>

        {/* ════════════════════════════════
           Main Content
           ════════════════════════════════ */}
        <div className="flex-1 min-w-0">
          <WindowFrame
            title={`devnolife@arch:~/projects${selectedRepo ? `/${selectedRepo.name}` : ''}`}
            icon={<Terminal className="w-4 h-4" />}
          >
            {/* ── Search bar ── */}
            <div className="mb-4 sm:mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    if (selectedRepo) selectProject(null);
                  }}
                  placeholder="grep projects..."
                  className={cn(
                    'w-full pl-9 pr-4 py-2.5 sm:py-2.5 rounded-lg min-h-[2.75rem]',
                    'border border-border bg-surface/50',
                    'font-mono text-xs sm:text-sm text-text placeholder:text-muted',
                    'outline-none focus:ring-2 focus:ring-highlight/40 focus:border-highlight/30 transition-all',
                  )}
                />
              </div>

              {/* Breadcrumb path */}
              <div className="flex items-center gap-1 mt-2 font-mono text-[10px] sm:text-xs text-muted">
                <span className="text-pine">~</span>
                <ChevronRight className="w-3 h-3" />
                <span className="text-foam">projects</span>
                {langFilter && (
                  <>
                    <ChevronRight className="w-3 h-3" />
                    <span className="text-gold">{langFilter.toLowerCase()}</span>
                  </>
                )}
                {selectedRepo && (
                  <>
                    <ChevronRight className="w-3 h-3" />
                    <span className="text-highlight">{selectedRepo.name}</span>
                  </>
                )}
                <span className="animate-blink text-highlight ml-0.5">▋</span>
              </div>
            </div>

            {/* ── Stats Summary ── */}
            {!loading && !error && !selectedRepo && repos.length > 0 && (
              <div className="mb-4 flex flex-wrap items-center gap-3 sm:gap-5 px-1">
                <div className="flex items-center gap-1.5 text-xs font-mono text-subtext">
                  <Code2 className="w-3.5 h-3.5 text-highlight" />
                  <span className="text-text font-medium">{stats.total}</span> repos
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono text-subtext">
                  <Star className="w-3.5 h-3.5 text-gold" />
                  <span className="text-text font-medium">{stats.totalStars}</span> stars
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono text-subtext">
                  <GitFork className="w-3.5 h-3.5 text-iris" />
                  <span className="text-text font-medium">{stats.totalForks}</span> forks
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono text-subtext">
                  <Activity className="w-3.5 h-3.5 text-pine" />
                  <span className="text-text font-medium">{stats.languages.length}</span> languages
                </div>
              </div>
            )}

            {/* ── Language Filter Tabs ── */}
            {!loading && !error && !selectedRepo && stats.languages.length > 0 && (
              <div className="mb-4 flex gap-1.5 overflow-x-auto pb-2 -mx-3 px-3 sm:mx-0 sm:px-0 sm:flex-wrap sm:overflow-visible sm:pb-0">
                <button
                  onClick={() => setLangFilter(null)}
                  className={cn(
                    'px-2.5 py-1.5 sm:py-1 rounded-lg font-mono text-[10px] sm:text-xs transition-all duration-150 cursor-pointer whitespace-nowrap min-h-[2rem]',
                    !langFilter
                      ? 'bg-highlight/20 text-highlight'
                      : 'bg-overlay/50 text-muted hover:text-subtext hover:bg-overlay/50',
                  )}
                >
                  All
                </button>
                {stats.languages.slice(0, 8).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setLangFilter(langFilter === lang ? null : lang)}
                    className={cn(
                      'flex items-center gap-1.5 px-2.5 py-1.5 sm:py-1 rounded-lg font-mono text-[10px] sm:text-xs transition-all duration-150 cursor-pointer whitespace-nowrap min-h-[2rem]',
                      langFilter === lang
                        ? 'bg-highlight/20 text-highlight'
                        : 'bg-overlay/50 text-muted hover:text-subtext hover:bg-overlay/50',
                    )}
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: LANG_COLORS[lang] ?? '#888' }}
                    />
                    {lang}
                  </button>
                ))}
              </div>
            )}

            {/* ── Loading ── */}
            {loading && (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <SkeletonCard key={i} />
                ))}
              </div>
            )}

            {/* ── Error ── */}
            {error && (
              <div className="flex flex-col items-center justify-center py-16 text-center space-y-3">
                <AlertCircle className="w-10 h-10 text-love/60" />
                <p className="font-mono text-sm text-love">{error}</p>
                <button
                  onClick={fetchRepos}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-overlay/50 text-subtext hover:bg-overlay hover:text-text transition-colors cursor-pointer"
                >
                  <RefreshCw size={12} />
                  Retry
                </button>
              </div>
            )}

            {/* ── Empty ── */}
            {!loading && !error && filtered.length === 0 && (
              <div className="flex flex-col items-center justify-center py-16 text-center space-y-3">
                <Search className="w-10 h-10 text-muted/40" />
                <p className="font-mono text-sm text-muted">
                  No projects match &quot;{search || langFilter}&quot;
                </p>
                {(search || langFilter) && (
                  <button
                    onClick={() => { setSearch(''); setLangFilter(null); }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-overlay/50 text-subtext hover:bg-overlay hover:text-text transition-colors cursor-pointer"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            )}

            {/* ── Detail View ── */}
            <AnimatePresence mode="wait">
              {!loading && !error && selectedRepo && (
                <motion.div
                  key={`detail-${selectedRepo.id}`}
                  variants={shouldReduce ? undefined : detailVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  <DetailView repo={selectedRepo} onBack={() => selectProject(null)} />
                </motion.div>
              )}
            </AnimatePresence>

            {/* ── Grid View ── */}
            {!loading && !error && !selectedRepo && filtered.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
                {filtered.map((repo, idx) => (
                  <ProjectCard
                    key={repo.id}
                    repo={repo}
                    index={idx}
                    onClick={() => selectProject(repo)}
                    shouldReduce={shouldReduce}
                  />
                ))}
              </div>
            )}
          </WindowFrame>
        </div>
      </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   ProjectCard
   ═══════════════════════════════════════════════ */
function ProjectCard({
  repo,
  index,
  onClick,
  shouldReduce,
}: {
  repo: GitHubRepo;
  index: number;
  onClick: () => void;
  shouldReduce: boolean | null;
}) {
  const langColor = repo.language ? (LANG_COLORS[repo.language] ?? '#888') : 'var(--muted)';

  return (
    <motion.button
      custom={index}
      variants={shouldReduce ? undefined : cardVariants}
      initial="hidden"
      animate="visible"
      onClick={onClick}
      className={cn(
        'group text-left w-full rounded-xl border border-border overflow-hidden',
        'bg-surface/50 hover:bg-surface/80',
        'hover:border-highlight/30 hover:shadow-[0_0_24px_rgba(137,180,250,0.06)]',
        'hover:scale-[1.01] active:scale-[0.99]',
        'transition-all duration-200 cursor-pointer',
      )}
    >
      {/* Top accent line — language color */}
      <div
        className="h-0.5 w-full transition-all duration-300 group-hover:h-1"
        style={{ backgroundColor: langColor }}
      />

      {/* Project image preview */}
      <div className="relative w-full aspect-[2/1] overflow-hidden bg-surface/50">
        <Image
          src={getProjectImage(repo.name)}
          alt={repo.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface/80 via-transparent to-transparent" />
      </div>

      <div className="p-4">
        {/* Header */}
        <div className="flex items-start gap-3 mb-2">
          <Folder
            className={cn(
              'w-5 h-5 mt-0.5 flex-shrink-0 transition-transform duration-200 group-hover:scale-110',
              FOLDER_ACCENTS[index % FOLDER_ACCENTS.length],
            )}
          />
          <h3 className="font-mono text-sm font-bold text-text truncate group-hover:text-highlight transition-colors">
            {repo.name}
          </h3>
        </div>

        {/* Description */}
        <p className="font-mono text-xs text-subtext line-clamp-2 mb-3 min-h-[2rem]">
          {repo.description || 'No description'}
        </p>

        {/* Footer meta */}
        <div className="flex items-center gap-3 flex-wrap font-mono text-[10px] text-muted">
          {repo.language && (
            <span className="flex items-center gap-1">
              <span
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: langColor }}
              />
              {repo.language}
            </span>
          )}
          <span className="flex items-center gap-1">
            <Star className="w-3 h-3" />
            {repo.stargazers_count}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {relativeTime(repo.updated_at)}
          </span>
        </div>
      </div>
    </motion.button>
  );
}

/* ═══════════════════════════════════════════════
   DetailView
   ═══════════════════════════════════════════════ */
function DetailView({
  repo,
  onBack,
}: {
  repo: GitHubRepo;
  onBack: () => void;
}) {
  const langColor = repo.language ? (LANG_COLORS[repo.language] ?? '#888') : undefined;

  return (
    <div className="space-y-6">
      {/* Back */}
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 font-mono text-xs text-muted hover:text-highlight transition-colors cursor-pointer group"
      >
        <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-150 group-hover:-translate-x-0.5" />
        cd ..
      </button>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 lg:gap-6">
        {/* ── Left: info ── */}
        <div className="xl:col-span-2 space-y-4">
          {/* Hero image */}
          <div className="relative w-full aspect-[2/1] rounded-xl overflow-hidden border border-border bg-surface/80">
            <Image
              src={getProjectImage(repo.name)}
              alt={repo.name}
              fill
              className="object-cover"
              sizes="(max-width: 1280px) 100vw, 66vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface/60 via-transparent to-transparent" />
          </div>

          <div>
            <h2 className="font-mono text-lg sm:text-xl font-bold text-text flex items-center gap-2">
              <FolderOpen className="w-5 h-5 text-gold" />
              {repo.name}
            </h2>
            <p className="font-mono text-sm text-subtext mt-2 leading-relaxed">
              {repo.description || 'No description available.'}
            </p>
          </div>

          {/* Topics */}
          {repo.topics && repo.topics.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {repo.topics.map((topic) => (
                <Badge key={topic} variant="foam">
                  {topic}
                </Badge>
              ))}
            </div>
          )}

          {/* Quick stats row */}
          <div className="flex flex-wrap gap-4 pt-2 border-t border-border">
            {repo.language && (
              <div className="flex items-center gap-2 text-xs font-mono text-subtext">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: langColor }} />
                <span className="text-text font-medium">{repo.language}</span>
              </div>
            )}
            <div className="flex items-center gap-1.5 text-xs font-mono text-subtext">
              <Star className="w-3.5 h-3.5 text-gold" />
              <span className="text-text font-medium">{repo.stargazers_count}</span> stars
            </div>
            <div className="flex items-center gap-1.5 text-xs font-mono text-subtext">
              <GitFork className="w-3.5 h-3.5 text-iris" />
              <span className="text-text font-medium">{repo.forks_count}</span> forks
            </div>
            <div className="flex items-center gap-1.5 text-xs font-mono text-subtext">
              <Clock className="w-3.5 h-3.5 text-foam" />
              {relativeTime(repo.updated_at)}
            </div>
          </div>
        </div>

        {/* ── Right: metadata card ── */}
        <div className="rounded-xl border border-border bg-surface/80 overflow-hidden">
          {/* Top accent */}
          {langColor && <div className="h-1 w-full" style={{ backgroundColor: langColor }} />}

          <div className="p-4 space-y-4">
            <h4 className="font-mono text-xs font-semibold text-muted uppercase tracking-wider">
              Metadata
            </h4>

            <div className="space-y-3 font-mono text-xs">
              {repo.language && (
                <MetaRow
                  icon={
                    <span
                      className="w-3 h-3 rounded-full inline-block"
                      style={{ backgroundColor: langColor }}
                    />
                  }
                  label="Language"
                  value={repo.language}
                />
              )}
              <MetaRow
                icon={<Star className="w-3.5 h-3.5 text-gold" />}
                label="Stars"
                value={String(repo.stargazers_count)}
              />
              <MetaRow
                icon={<GitFork className="w-3.5 h-3.5 text-iris" />}
                label="Forks"
                value={String(repo.forks_count)}
              />
              <MetaRow
                icon={<Clock className="w-3.5 h-3.5 text-foam" />}
                label="Updated"
                value={relativeTime(repo.updated_at)}
              />
            </div>

            {/* Action buttons */}
            <div className="flex flex-col gap-2 pt-2 border-t border-border">
              <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
                <Button variant="primary" size="sm" className="w-full">
                  <ExternalLink className="w-3.5 h-3.5" />
                  View Source
                </Button>
              </a>
              {repo.homepage && (
                <a href={repo.homepage} target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" size="sm" className="w-full">
                    <Globe className="w-3.5 h-3.5" />
                    Live Demo
                  </Button>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── MetaRow ─── */
function MetaRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="flex items-center gap-2 text-muted">
        {icon}
        {label}
      </span>
      <span className="text-text">{value}</span>
    </div>
  );
}

/* ─── SkeletonCard ─── */
function SkeletonCard() {
  return (
    <div className="rounded-xl border border-border overflow-hidden bg-surface/80">
      <div className="h-0.5 w-full bg-overlay/40" />
      <div className="p-4 space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 rounded bg-overlay/40" />
          <div className="h-4 rounded bg-overlay/40 w-2/3" />
        </div>
        <div className="space-y-1.5">
          <div className="h-3 rounded bg-overlay/50 w-full" />
          <div className="h-3 rounded bg-overlay/50 w-4/5" />
        </div>
        <div className="flex gap-3">
          <div className="h-3 rounded bg-overlay/40 w-16" />
          <div className="h-3 rounded bg-overlay/40 w-10" />
          <div className="h-3 rounded bg-overlay/40 w-14" />
        </div>
      </div>
    </div>
  );
}
