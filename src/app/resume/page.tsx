import type { Metadata } from 'next';
import {
  GitCommit,
  Package,
  Shield,
  Cpu,
  Terminal,
  ChevronRight,
  Briefcase,
  GraduationCap,
  Code2,
  Globe,
  Users,
  BookOpen,
} from 'lucide-react';
import { WindowFrame, Badge } from '@/components/ui';
import { cn } from '@/lib/utils';
import { getUserProfile } from '@/lib/github';
import { ResumeAnimations } from './ResumeAnimations';

export const metadata: Metadata = {
  title: 'Resume',
  description: 'devnolife — experience, education, and certifications.',
};

/* ─── data ─── */

const experience = [
  {
    hash: 'a3f7c2d',
    role: 'Dosen (Lecturer)',
    company: 'Universitas Muhammadiyah Makassar',
    period: '2022 – Present',
    description:
      'Mengajar mata kuliah Pemrograman Web, Mobile Development, dan Basis Data. Membimbing mahasiswa dalam proyek akhir dan penelitian. Aktif mengembangkan sistem informasi kampus.',
    tags: ['Teaching', 'Research', 'Full-Stack'],
  },
  {
    hash: 'e91b4f8',
    role: 'Full-Stack Developer',
    company: 'Freelance & Open Source',
    period: '2020 – Present',
    description:
      'Membangun aplikasi web dan mobile untuk berbagai klien. Kontributor aktif di GitHub dengan 80+ repository. Fokus pada React/Next.js, Node.js, dan PostgreSQL.',
    tags: ['React', 'Next.js', 'Node.js', 'PostgreSQL'],
  },
  {
    hash: '5d0ca16',
    role: 'Software Developer',
    company: 'Projects & Startups',
    period: '2018 – 2022',
    description:
      'Mengembangkan berbagai aplikasi termasuk sistem akademik, e-commerce, dan dashboard analytics. Berpengalaman dengan REST/GraphQL API dan microservices architecture.',
    tags: ['TypeScript', 'GraphQL', 'Docker', 'CI/CD'],
  },
];

const education = [
  {
    name: 'Teknik Informatika',
    version: 'S1 (Sarjana Komputer)',
    description: 'Fokus pada software engineering, web development, dan database systems',
    installDate: '2014 – 2018',
    url: 'https://unismuh.ac.id',
    architecture: 'x86_64',
    packager: 'Universitas Muhammadiyah Makassar',
  },
];

const certifications = [
  {
    unit: 'google-analytics.service',
    state: 'active' as const,
    description: 'Google Analytics Certification',
  },
  {
    unit: 'meta-frontend.service',
    state: 'active' as const,
    description: 'Meta Frontend Developer Certificate',
  },
  {
    unit: 'aws-cloud-practitioner.service',
    state: 'active' as const,
    description: 'AWS Cloud Practitioner',
  },
  {
    unit: 'oracle-mysql.service',
    state: 'active' as const,
    description: 'Oracle MySQL Database Administration',
  },
];

const skills = {
  frontend: [
    { name: 'React / Next.js', pct: 95 },
    { name: 'TypeScript', pct: 90 },
    { name: 'Tailwind CSS', pct: 92 },
    { name: 'React Native', pct: 78 },
  ],
  backend: [
    { name: 'Node.js', pct: 88 },
    { name: 'PostgreSQL', pct: 82 },
    { name: 'REST / GraphQL', pct: 85 },
    { name: 'Docker', pct: 70 },
  ],
  other: [
    { name: 'Git / GitHub', pct: 92 },
    { name: 'Linux / Shell', pct: 85 },
    { name: 'PHP / Laravel', pct: 75 },
    { name: 'Python', pct: 68 },
  ],
};

/* ─── helpers ─── */

function SkillBar({ name, pct, color }: { name: string; pct: number; color: string }) {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between font-mono text-[10px] sm:text-xs">
        <span className="text-subtext">{name}</span>
        <span className="text-muted tabular-nums">{pct}%</span>
      </div>
      <div className="h-1.5 sm:h-2 w-full rounded-full bg-overlay/40 overflow-hidden">
        <div
          className={cn('h-full rounded-full transition-all duration-1000 ease-out', color)}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function SectionHeader({
  icon,
  command,
}: {
  icon: React.ReactNode;
  command: string;
}) {
  return (
    <div className="flex items-center gap-2 mb-4 sm:mb-5">
      <span className="text-pine">{icon}</span>
      <span className="font-mono text-xs sm:text-sm text-pine">
        <span className="text-foam">❯</span> {command}
      </span>
    </div>
  );
}

/* ─── page ─── */

export default async function ResumePage() {
  const profile = await getUserProfile();

  return (
    <div className="dot-grid h-full overflow-y-auto p-3 sm:p-4 md:p-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:gap-4">

        <ResumeAnimations>
          {/* ═══ TOP ROW ═══ */}
          <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-12 lg:grid-cols-12">

            {/* ── Left: Experience (git log) ── */}
            <div className="md:col-span-7 lg:col-span-8">
              <WindowFrame title="git log --oneline --graph" icon={<GitCommit className="w-4 h-4" />}>
                <div className="space-y-0">
                  {experience.map((entry, i) => (
                    <div key={entry.hash} className="group relative flex gap-3 sm:gap-4">
                      {/* Vertical connector */}
                      <div className="flex flex-col items-center">
                        <div className={cn(
                          'w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full border-2 shrink-0 mt-1 transition-colors',
                          i === 0
                            ? 'bg-pine border-pine/50'
                            : 'bg-overlay border-iris/50 group-hover:bg-iris/50',
                        )} />
                        {i < experience.length - 1 && (
                          <div className="w-px flex-1 bg-overlay/60" />
                        )}
                      </div>

                      {/* Content */}
                      <div className={cn(
                        'pb-6 sm:pb-8 min-w-0 rounded-lg p-2 -ml-1 transition-colors',
                        'hover:bg-overlay/40',
                        i === experience.length - 1 && 'pb-2',
                      )}>
                        <div className="flex items-start gap-2 flex-wrap">
                          <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-iris/15 text-iris shrink-0">
                            {entry.hash}
                          </span>
                          <span className="font-mono text-[10px] sm:text-xs text-muted">
                            {entry.period}
                          </span>
                        </div>
                        <p className="font-mono text-xs sm:text-sm mt-1.5">
                          <span className="text-text font-semibold">{entry.role}</span>
                          <span className="text-subtext"> @ </span>
                          <span className="text-foam">{entry.company}</span>
                        </p>
                        <p className="text-subtext text-xs sm:text-sm mt-1.5 leading-relaxed">
                          {entry.description}
                        </p>
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {entry.tags.map((tag) => (
                            <Badge key={tag} variant="iris">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </WindowFrame>
            </div>

            {/* ── Right: Profile Stats + Quick Info ── */}
            <div className="flex flex-col gap-3 sm:gap-4 md:col-span-5 lg:col-span-4">
              {/* Profile Stats */}
              <WindowFrame title="whoami" icon={<Terminal className="w-4 h-4" />}>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    {profile?.avatar_url && (
                      <img
                        src={profile.avatar_url}
                        alt={profile.name || 'devnolife'}
                        className="w-12 h-12 rounded-xl border border-border"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="font-mono text-sm font-bold text-text truncate">
                        {profile?.name || 'Andi Agung Dwi Arya'}
                      </p>
                      <p className="font-mono text-[10px] text-foam truncate">
                        @{profile?.login || 'devnolife'}
                      </p>
                    </div>
                  </div>

                  {profile?.bio && (
                    <p className="font-mono text-xs text-subtext leading-relaxed">{profile.bio}</p>
                  )}

                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-border">
                    <div className="text-center">
                      <p className="font-mono text-lg font-bold text-highlight tabular-nums">
                        {profile?.public_repos ?? '80+'}
                      </p>
                      <p className="font-mono text-[10px] sm:text-xs text-muted uppercase">Repos</p>
                    </div>
                    <div className="text-center">
                      <p className="font-mono text-lg font-bold text-iris tabular-nums">
                        {profile?.followers ?? '70'}
                      </p>
                      <p className="font-mono text-[10px] sm:text-xs text-muted uppercase">Followers</p>
                    </div>
                    <div className="text-center">
                      <p className="font-mono text-lg font-bold text-gold tabular-nums">
                        {profile?.following ?? '30'}
                      </p>
                      <p className="font-mono text-[10px] sm:text-xs text-muted uppercase">Following</p>
                    </div>
                  </div>
                </div>
              </WindowFrame>

              {/* Quick Info */}
              <WindowFrame title="cat ~/.profile" icon={<BookOpen className="w-4 h-4" />}>
                <div className="space-y-2 font-mono text-xs">
                  <InfoRow icon={<Briefcase className="w-3.5 h-3.5 text-foam" />} label="Role" value="Dosen & Developer" />
                  <InfoRow icon={<GraduationCap className="w-3.5 h-3.5 text-iris" />} label="Edu" value="S.Kom" />
                  <InfoRow icon={<Globe className="w-3.5 h-3.5 text-gold" />} label="Loc" value={profile?.location || 'Makassar, Indonesia'} />
                  <InfoRow icon={<Code2 className="w-3.5 h-3.5 text-pine" />} label="Stack" value="React, Next.js, Node" />
                  <InfoRow icon={<Users className="w-3.5 h-3.5 text-rose" />} label="Org" value="Unismuh Makassar" />
                </div>
              </WindowFrame>

              {/* Certifications */}
              <WindowFrame title="systemctl list-units --type=cert" icon={<Shield className="w-4 h-4" />}>
                <div className="space-y-2">
                  {certifications.map((cert) => (
                    <div
                      key={cert.unit}
                      className="flex items-start gap-2 font-mono text-[10px] sm:text-xs"
                    >
                      <span className={cn(
                        'mt-0.5 shrink-0',
                        cert.state === 'active' ? 'text-pine' : 'text-love',
                      )}>
                        ●
                      </span>
                      <div className="min-w-0">
                        <p className="text-text truncate">{cert.description}</p>
                        <p className="text-muted truncate">{cert.unit}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </WindowFrame>
            </div>
          </div>

          {/* ═══ BOTTOM ROW ═══ */}
          <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-12 lg:grid-cols-12">

            {/* ── Education ── */}
            <div className="md:col-span-5 lg:col-span-5">
              <WindowFrame title="pacman -Qi education" icon={<Package className="w-4 h-4" />}>
                {education.map((edu) => (
                  <div
                    key={edu.name}
                    className="font-mono text-xs sm:text-sm space-y-1.5"
                  >
                    {([
                      ['Name', edu.name],
                      ['Version', edu.version],
                      ['Description', edu.description],
                      ['Architecture', edu.architecture],
                      ['URL', edu.url],
                      ['Packager', edu.packager],
                      ['Install Date', edu.installDate],
                    ] as const).map(([label, value]) => (
                      <div key={label} className="flex flex-col sm:flex-row sm:gap-2">
                        <span className="text-foam w-20 sm:w-28 lg:w-32 shrink-0 font-semibold">
                          {label}
                        </span>
                        <span className="text-subtext break-words">
                          <ChevronRight className="inline w-3 h-3 text-muted mr-1 hidden sm:inline" />
                          {value}
                        </span>
                      </div>
                    ))}
                  </div>
                ))}
              </WindowFrame>
            </div>

            {/* ── Skills ── */}
            <div className="md:col-span-7 lg:col-span-7">
              <WindowFrame title="neofetch --skills" icon={<Cpu className="w-4 h-4" />}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
                  {/* Frontend */}
                  <div>
                    <h3 className="font-mono text-xs text-foam mb-3 flex items-center gap-2">
                      <Terminal className="w-3.5 h-3.5" /> Frontend
                    </h3>
                    <div className="space-y-2.5">
                      {skills.frontend.map((s) => (
                        <SkillBar key={s.name} {...s} color="bg-foam" />
                      ))}
                    </div>
                  </div>

                  {/* Backend */}
                  <div>
                    <h3 className="font-mono text-xs text-iris mb-3 flex items-center gap-2">
                      <Terminal className="w-3.5 h-3.5" /> Backend
                    </h3>
                    <div className="space-y-2.5">
                      {skills.backend.map((s) => (
                        <SkillBar key={s.name} {...s} color="bg-iris" />
                      ))}
                    </div>
                  </div>

                  {/* Other */}
                  <div>
                    <h3 className="font-mono text-xs text-gold mb-3 flex items-center gap-2">
                      <Terminal className="w-3.5 h-3.5" /> Other
                    </h3>
                    <div className="space-y-2.5">
                      {skills.other.map((s) => (
                        <SkillBar key={s.name} {...s} color="bg-gold" />
                      ))}
                    </div>
                  </div>
                </div>
              </WindowFrame>
            </div>
          </div>
        </ResumeAnimations>
      </div>
    </div>
  );
}

/* ─── InfoRow ─── */
function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-2">
      {icon}
      <span className="text-muted w-10 shrink-0">{label}</span>
      <span className="text-text truncate">{value}</span>
    </div>
  );
}
