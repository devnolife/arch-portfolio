import type { Metadata } from 'next';
import {
  GitCommit,
  Package,
  Shield,
  Cpu,
  Terminal,
  ChevronRight,
} from 'lucide-react';
import { WindowFrame, Badge } from '@/components/ui';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Resume',
  description: 'devnolife — experience, education, and certifications.',
};

/* ─── data ─── */

const experience = [
  {
    hash: 'a3f7c2d',
    role: 'Senior Frontend Developer',
    company: 'TechCorp',
    period: '2023 – Present',
    description:
      'Leading the frontend architecture migration to Next.js App Router. Designing component libraries and establishing design-system tokens for the organisation.',
    tags: ['Next.js', 'TypeScript', 'Design Systems'],
  },
  {
    hash: 'e91b4f8',
    role: 'Full Stack Developer',
    company: 'StartupXYZ',
    period: '2021 – 2023',
    description:
      'Built real-time dashboards and REST/GraphQL APIs serving 50k+ daily users. Introduced CI/CD pipelines that cut deploy time by 60 %.',
    tags: ['React', 'Node.js', 'PostgreSQL'],
  },
  {
    hash: '5d0ca16',
    role: 'Junior Developer',
    company: 'WebAgency',
    period: '2019 – 2021',
    description:
      'Developed responsive marketing sites and e-commerce storefronts for agency clients. Collaborated closely with designers to ship pixel-perfect UIs.',
    tags: ['JavaScript', 'CSS', 'WordPress'],
  },
];

const education = [
  {
    name: 'Computer Science',
    version: 'Bachelor of Science (B.Sc.)',
    description: 'Focus on software engineering, algorithms & data structures',
    installDate: '2015 – 2019',
    url: 'https://university.edu',
    architecture: 'x86_64',
    packager: 'University of Technology',
  },
  {
    name: 'Web Development',
    version: 'Professional Certificate',
    description: 'Full-stack web development intensive programme',
    installDate: '2019',
    url: 'https://bootcamp.dev',
    architecture: 'x86_64',
    packager: 'Code Academy',
  },
];

const certifications = [
  {
    unit: 'aws-solutions-architect.service',
    state: 'active' as const,
    description: 'AWS Solutions Architect Associate',
  },
  {
    unit: 'google-cloud-dev.service',
    state: 'active' as const,
    description: 'Google Cloud Professional Developer',
  },
  {
    unit: 'meta-frontend.service',
    state: 'active' as const,
    description: 'Meta Frontend Developer Certificate',
  },
  {
    unit: 'oracle-java-se.service',
    state: 'expired' as const,
    description: 'Oracle Certified Java SE Programmer',
  },
];

const skills = {
  frontend: [
    { name: 'React / Next.js', pct: 95 },
    { name: 'TypeScript', pct: 90 },
    { name: 'Tailwind CSS', pct: 92 },
    { name: 'HTML / CSS', pct: 95 },
  ],
  backend: [
    { name: 'Node.js', pct: 85 },
    { name: 'PostgreSQL', pct: 78 },
    { name: 'REST / GraphQL', pct: 82 },
    { name: 'Docker', pct: 70 },
  ],
};

/* ─── helpers ─── */

function SkillBar({ name, pct }: { name: string; pct: number }) {
  const filled = Math.round(pct / 5);
  const empty = 20 - filled;
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 font-mono text-xs sm:text-sm">
      <span className="w-36 shrink-0 text-subtext">{name}</span>
      <div className="flex items-center gap-2 min-w-0">
        <span className="text-iris whitespace-nowrap">
          {'█'.repeat(filled)}
          <span className="text-overlay">{'░'.repeat(empty)}</span>
        </span>
        <span className="text-subtext shrink-0">{pct}%</span>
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

export default function ResumePage() {
  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 sm:space-y-8 p-3 sm:p-5 lg:p-8">
      <WindowFrame title="devnolife@arch: ~/resume" icon={<Terminal className="w-4 h-4" />}>
        <div className="space-y-10 sm:space-y-12">

          {/* ── Experience ── */}
          <section>
            <SectionHeader
              icon={<GitCommit className="w-4 h-4" />}
              command="git log --oneline --graph"
            />

            <div className="space-y-0">
              {experience.map((entry, i) => (
                <div key={entry.hash} className="relative flex gap-3 sm:gap-4">
                  {/* Vertical connector */}
                  <div className="flex flex-col items-center">
                    <GitCommit className="w-4 h-4 sm:w-5 sm:h-5 text-iris shrink-0 mt-0.5" />
                    {i < experience.length - 1 && (
                      <div className="w-px flex-1 bg-overlay" />
                    )}
                  </div>

                  {/* Content */}
                  <div className={cn('pb-6 sm:pb-8 min-w-0', i === experience.length - 1 && 'pb-0')}>
                    <p className="font-mono text-xs sm:text-sm leading-relaxed">
                      <span className="text-iris">{entry.hash}</span>
                      <span className="text-muted mx-1.5">—</span>
                      <span className="text-text font-semibold">{entry.role}</span>
                      <span className="text-subtext"> @ {entry.company}</span>
                    </p>
                    <p className="font-mono text-[10px] sm:text-xs text-muted mt-0.5">
                      {entry.period}
                    </p>
                    <p className="text-subtext text-xs sm:text-sm mt-2 leading-relaxed">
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
          </section>

          {/* ── Education ── */}
          <section>
            <SectionHeader
              icon={<Package className="w-4 h-4" />}
              command="pacman -Qi education"
            />

            <div className="space-y-6">
              {education.map((edu) => (
                <div
                  key={edu.name}
                  className="rounded-xl border border-border bg-surface/30 p-3 sm:p-4 font-mono text-xs sm:text-sm space-y-1"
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
                      <span className="text-foam w-28 sm:w-36 shrink-0 font-semibold">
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
            </div>
          </section>

          {/* ── Certifications ── */}
          <section>
            <SectionHeader
              icon={<Shield className="w-4 h-4" />}
              command="systemctl list-units --type=cert"
            />

            {/* Table */}
            <div className="overflow-x-auto -mx-3 px-3 sm:mx-0 sm:px-0">
              <table className="w-full font-mono text-[10px] sm:text-xs md:text-sm border-collapse">
                <thead>
                  <tr className="text-left text-muted border-b border-border">
                    <th className="pb-2 pr-3 sm:pr-4">UNIT</th>
                    <th className="pb-2 pr-3 sm:pr-4">STATE</th>
                    <th className="pb-2">DESCRIPTION</th>
                  </tr>
                </thead>
                <tbody>
                  {certifications.map((cert) => (
                    <tr
                      key={cert.unit}
                      className="border-b border-border/50 last:border-0"
                    >
                      <td className="py-2 pr-3 sm:pr-4 text-text whitespace-nowrap">
                        {cert.unit}
                      </td>
                      <td
                        className={cn(
                          'py-2 pr-3 sm:pr-4 font-semibold whitespace-nowrap',
                          cert.state === 'active' ? 'text-pine' : 'text-love',
                        )}
                      >
                        ● {cert.state}
                      </td>
                      <td className="py-2 text-subtext">{cert.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* ── Skills ── */}
          <section>
            <SectionHeader
              icon={<Cpu className="w-4 h-4" />}
              command="neofetch --skills"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {/* Frontend */}
              <div>
                <h3 className="font-mono text-xs sm:text-sm text-foam mb-3 flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5" /> Frontend
                </h3>
                <div className="space-y-2">
                  {skills.frontend.map((s) => (
                    <SkillBar key={s.name} {...s} />
                  ))}
                </div>
              </div>

              {/* Backend */}
              <div>
                <h3 className="font-mono text-xs sm:text-sm text-foam mb-3 flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5" /> Backend
                </h3>
                <div className="space-y-2">
                  {skills.backend.map((s) => (
                    <SkillBar key={s.name} {...s} />
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      </WindowFrame>
    </div>
  );
}
