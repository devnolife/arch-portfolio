import React from 'react';
import { WindowFrame } from '../components/ui';
import { GitCommit, Package, Shield, Terminal, Award, Briefcase, GraduationCap } from 'lucide-react';
import type { ExperienceItem, EducationItem, CertificationItem, Skill } from '../types';

// ── Dummy Data ──────────────────────────────────────────────────────────────────

const experiences: ExperienceItem[] = [
  {
    hash: 'a1b2c3d',
    role: 'Senior Frontend Developer',
    company: 'TechCorp',
    period: '2023–Present',
    description: 'Leading frontend architecture and design-system initiatives.',
    tags: ['React', 'TypeScript', 'Design System', 'Team Lead'],
  },
  {
    hash: 'f4e5d6c',
    role: 'Full Stack Developer',
    company: 'StartupXYZ',
    period: '2021–2023',
    description: 'Built customer-facing SaaS platform from zero to production.',
    tags: ['Next.js', 'Node.js', 'PostgreSQL', 'AWS'],
  },
  {
    hash: 'b7c8d9e',
    role: 'Frontend Engineer',
    company: 'DigitalAgency',
    period: '2019–2021',
    description: 'Delivered pixel-perfect UIs for enterprise clients.',
    tags: ['Vue.js', 'SCSS', 'Figma', 'REST'],
  },
  {
    hash: 'c0d1e2f',
    role: 'Junior Developer',
    company: 'CodeCamp Inc.',
    period: '2017–2019',
    description: 'Full-stack web development with mentorship focus.',
    tags: ['JavaScript', 'Python', 'Django', 'MySQL'],
  },
];

const education: EducationItem[] = [
  {
    name: 'Computer Science',
    institution: 'University of Technology',
    year: '2017–2021',
    description: 'B.Sc — Focus on distributed systems & HCI',
  },
  {
    name: 'Web Development Bootcamp',
    institution: 'CodeAcademy Pro',
    year: '2016',
    description: 'Cert — Intensive 12-week full-stack programme',
  },
];

const certifications: CertificationItem[] = [
  { name: 'aws-solutions-arch', issuer: 'Amazon Web Services', year: '2023', status: 'active' },
  { name: 'k8s-admin', issuer: 'CNCF', year: '2022', status: 'active' },
  { name: 'gcp-cloud-eng', issuer: 'Google Cloud', year: '2021', status: 'active' },
  { name: 'react-advanced', issuer: 'Meta', year: '2020', status: 'permanent' },
];

const skills: Skill[] = [
  { name: 'React / Next.js', level: 95, color: 'from-iris to-highlight' },
  { name: 'TypeScript', level: 92, color: 'from-foam to-pine' },
  { name: 'Node.js', level: 85, color: 'from-pine to-foam' },
  { name: 'Go', level: 70, color: 'from-gold to-rose' },
  { name: 'Docker / K8s', level: 75, color: 'from-love to-gold' },
  { name: 'PostgreSQL', level: 80, color: 'from-highlight to-iris' },
];

// ── Sub-Components ──────────────────────────────────────────────────────────────

const Prompt: React.FC<{ command: string }> = ({ command }) => (
  <div className="flex items-center gap-1.5 flex-wrap font-mono text-xs sm:text-sm mb-3">
    <span className="text-pine font-bold shrink-0">devnolife@arch</span>
    <span className="text-muted shrink-0">:</span>
    <span className="text-iris font-bold shrink-0">~/resume</span>
    <span className="text-muted shrink-0">$</span>
    <span className="text-text">{command}</span>
    <span className="animate-pulse text-highlight">▌</span>
  </div>
);

const SectionDivider: React.FC = () => (
  <div className="my-6 sm:my-8 border-t border-dashed border-border" />
);

// ── Experience Section ──────────────────────────────────────────────────────────

const ExperienceSection: React.FC = () => (
  <section>
    <Prompt command="git log --oneline --graph career" />

    <div className="space-y-4">
      {experiences.map((exp, idx) => (
        <div
          key={exp.hash}
          className="group pl-3 sm:pl-4 border-l-2 border-border hover:border-iris transition-colors duration-300"
        >
          {/* Commit line */}
          <div className="flex items-start gap-2 flex-wrap">
            <GitCommit size={14} className="text-gold shrink-0 mt-1" />
            <span className="text-gold font-mono text-xs sm:text-sm">{exp.hash}</span>
            {idx === 0 && (
              <span className="text-xs font-mono text-pine">
                (HEAD -&gt; career)
              </span>
            )}
          </div>

          {/* Role & company */}
          <h3 className="text-sm sm:text-base font-bold text-text mt-1 group-hover:text-highlight transition-colors">
            {exp.role}{' '}
            <span className="text-subtext font-normal">@</span>{' '}
            <span className="text-iris">{exp.company}</span>{' '}
            <span className="text-muted text-xs">({exp.period})</span>
          </h3>

          {/* Description */}
          <p className="text-subtext text-xs sm:text-sm mt-1 leading-relaxed pl-1">
            — {exp.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mt-2">
            {exp.tags.map((tag) => (
              <span
                key={tag}
                className="px-1.5 py-0.5 text-[10px] sm:text-xs font-mono rounded bg-surface border border-border text-foam hover:border-foam/50 transition-colors"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
);

// ── Education Section ───────────────────────────────────────────────────────────

const EducationSection: React.FC = () => (
  <section>
    <Prompt command="pacman -Qi education" />

    <div className="space-y-4">
      {education.map((edu) => (
        <div
          key={edu.name}
          className="bg-surface/50 border border-border rounded-lg p-3 sm:p-4 hover:border-pine/40 transition-colors group"
        >
          <div className="flex items-center gap-2 mb-2">
            <Package size={14} className="text-pine shrink-0" />
            <span className="text-pine font-bold text-xs sm:text-sm font-mono">
              :: Package Info
            </span>
          </div>

          <div className="font-mono text-xs sm:text-sm space-y-1 pl-1">
            <Row label="Name" value={edu.name} valueClass="text-text" />
            <Row label="Version" value={edu.description.split('—')[0].trim()} valueClass="text-gold" />
            <Row label="Description" value={edu.description.split('—').slice(1).join('—').trim() || edu.description} valueClass="text-subtext" />
            <Row label="Institute" value={edu.institution} valueClass="text-iris" />
            <Row label="Installed" value={edu.year} valueClass="text-foam" />
          </div>
        </div>
      ))}
    </div>
  </section>
);

const Row: React.FC<{ label: string; value: string; valueClass?: string }> = ({
  label,
  value,
  valueClass = 'text-text',
}) => (
  <div className="flex flex-col sm:flex-row sm:gap-2">
    <span className="text-highlight font-bold w-28 shrink-0">{label}</span>
    <span className="text-muted hidden sm:inline shrink-0">:</span>
    <span className={valueClass}>{value}</span>
  </div>
);

// ── Certifications Section ──────────────────────────────────────────────────────

const CertificationsSection: React.FC = () => {
  const statusColor = (s: CertificationItem['status']) => {
    switch (s) {
      case 'active':
        return 'text-pine';
      case 'permanent':
        return 'text-foam';
      case 'expired':
        return 'text-love';
    }
  };

  return (
    <section>
      <Prompt command="systemctl list-units --type=cert" />

      {/* Header */}
      <div className="hidden sm:grid sm:grid-cols-[1fr_80px_1fr] gap-2 font-mono text-[10px] sm:text-xs text-muted border-b border-border pb-1 mb-2 uppercase tracking-wider px-1">
        <span>Unit</span>
        <span>State</span>
        <span>Description</span>
      </div>

      <div className="space-y-1">
        {certifications.map((cert) => (
          <div
            key={cert.name}
            className="grid grid-cols-1 sm:grid-cols-[1fr_80px_1fr] gap-1 sm:gap-2 font-mono text-xs sm:text-sm px-1 py-1.5 rounded hover:bg-surface/60 transition-colors group"
          >
            <div className="flex items-center gap-2">
              <Shield size={12} className="text-gold shrink-0" />
              <span className="text-text group-hover:text-highlight transition-colors truncate">
                {cert.name}
              </span>
            </div>

            <span className={`${statusColor(cert.status)} font-bold`}>
              {cert.status}
            </span>

            <span className="text-subtext truncate">
              {cert.issuer} ({cert.year})
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

// ── Skills Section (neofetch-style) ─────────────────────────────────────────────

const SkillsSection: React.FC = () => (
  <section>
    <Prompt command="neofetch --skills" />

    <div className="flex flex-col md:flex-row gap-4 sm:gap-6">
      {/* ASCII Logo */}
      <div className="hidden md:flex items-start justify-center shrink-0 pt-1">
        <pre className="text-iris text-[10px] lg:text-xs leading-tight font-mono select-none">
{`      /\\
     /  \\
    /\\   \\
   /  ..  \\
  /  '  '  \\
 / ..'  '.. \\
/____________\\`}
        </pre>
      </div>

      {/* Skill bars */}
      <div className="flex-1 space-y-2.5 min-w-0">
        <div className="flex items-center gap-2 mb-3">
          <Terminal size={14} className="text-highlight shrink-0" />
          <span className="text-highlight font-mono font-bold text-xs sm:text-sm">
            devnolife@arch
          </span>
        </div>

        <div className="font-mono text-xs sm:text-sm space-y-1 mb-4 pl-1">
          <div className="flex gap-2">
            <span className="text-iris font-bold w-16 shrink-0">OS</span>
            <span className="text-text">Arch Linux x86_64</span>
          </div>
          <div className="flex gap-2">
            <span className="text-iris font-bold w-16 shrink-0">Shell</span>
            <span className="text-text">zsh 5.9</span>
          </div>
          <div className="flex gap-2">
            <span className="text-iris font-bold w-16 shrink-0">Editor</span>
            <span className="text-text">Neovim 0.10</span>
          </div>
          <div className="flex gap-2">
            <span className="text-iris font-bold w-16 shrink-0">WM</span>
            <span className="text-text">Hyprland</span>
          </div>
        </div>

        <div className="h-px bg-border border-t border-dashed border-subtext/30 my-3" />

        {skills.map((skill) => (
          <div key={skill.name} className="group cursor-default">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-text group-hover:text-highlight transition-colors font-bold">
                {skill.name}
              </span>
              <span className="text-pine group-hover:scale-110 transition-transform origin-right">
                {skill.level}%
              </span>
            </div>
            <div className="h-1.5 bg-surface rounded-full overflow-hidden">
              <div
                style={{ width: `${skill.level}%` }}
                className={`h-full bg-gradient-to-r ${skill.color} rounded-full group-hover:brightness-125 transition-all duration-300`}
              />
            </div>
          </div>
        ))}

        {/* Color palette row */}
        <div className="flex gap-1.5 pt-3">
          {['bg-love', 'bg-gold', 'bg-pine', 'bg-foam', 'bg-iris', 'bg-highlight', 'bg-rose', 'bg-text'].map(
            (c) => (
              <div key={c} className={`h-3 flex-1 rounded-sm ${c}`} />
            ),
          )}
        </div>
      </div>
    </div>
  </section>
);

// ── Main Resume Component ───────────────────────────────────────────────────────

export const Resume: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto w-full h-full">
      <WindowFrame
        title="devnolife@arch: ~/resume"
        icon={<Briefcase size={14} />}
        className="h-full"
      >
        <div className="p-4 sm:p-6 md:p-8 font-mono text-sm sm:text-base overflow-y-auto scroll-smooth space-y-0">
          <ExperienceSection />
          <SectionDivider />
          <EducationSection />
          <SectionDivider />
          <CertificationsSection />
          <SectionDivider />
          <SkillsSection />

          {/* EOF marker */}
          <div className="mt-8 text-center text-muted text-xs font-mono select-none">
            <span className="text-pine">~</span> End of resume — press{' '}
            <span className="text-gold">q</span> to quit{' '}
            <span className="text-pine">~</span>
          </div>
        </div>
      </WindowFrame>
    </div>
  );
};
