import React, { useState } from 'react';
import { WindowFrame, Badge } from '../components/ui';
import { 
  Folder, FileCode, FileText, ChevronRight, HardDrive, 
  Star, GitBranch, TerminalSquare, ArrowLeft, ExternalLink, 
  Github, Layers, Cpu, Box, Share2, Tag, Search
} from 'lucide-react';
import { FileItem } from '../types';

const projects: FileItem[] = [
  { 
    name: 'E-Commerce-API', 
    type: 'folder', 
    language: 'Go', 
    size: '4.2 MB', 
    date: '4d ago', 
    version: 'v1.2.0',
    status: 'Completed',
    description: 'High-performance REST API built with Go and Gin.',
    fullDescription: 'A robust backend solution designed for high-traffic e-commerce platforms. Implements a microservices architecture pattern handling authentication, product inventory, and payment processing asynchronously.',
    features: [
        'JWT Authentication & RBAC',
        'Redis Caching Layer for Products',
        'PostgreSQL with GORM',
        'Dockerized Microservices'
    ],
    tags: ['Backend', 'Go', 'Docker', 'API'],
    links: { repo: 'https://github.com', demo: 'https://api.example.com' }
  },
  { 
    name: 'Portfolio-v2', 
    type: 'folder', 
    language: 'React', 
    size: '1.8 MB', 
    date: '1h ago', 
    version: 'v2.0.1',
    status: 'In Progress',
    description: 'Current portfolio site. Arch Linux themed UI using Tailwind.',
    fullDescription: 'An immersive single-page application that mimics a desktop environment (specifically an Arch Linux setup with Hyprland). Heavily focused on UI/UX with glassmorphism and terminal-based interactions.',
    features: [
        'Custom Window Manager System',
        'Theme Switching (Latte/Mocha)',
        'Interactive Terminal',
        'Responsive Grid Layout'
    ],
    tags: ['Frontend', 'React', 'Tailwind', 'Design'],
    links: { repo: 'https://github.com' }
  },
  { 
    name: 'Task-Manager', 
    type: 'folder', 
    language: 'React Native', 
    size: '12 MB', 
    date: '1mo ago', 
    version: 'v0.9.beta',
    status: 'In Progress',
    description: 'React Native mobile app for task tracking with local sync.',
    fullDescription: 'A cross-platform mobile application for personal productivity. Uses local-first architecture to ensure data availability offline, syncing with the cloud when connection is restored.',
    features: [
        'Offline-first Architecture',
        'Biometric Authentication',
        'Push Notifications',
        'Dark Mode Support'
    ],
    tags: ['Mobile', 'iOS', 'Android', 'SQLite'],
    links: { repo: 'https://github.com', demo: 'https://expo.dev' }
  },
  { 
    name: 'dotfiles', 
    type: 'folder', 
    language: 'Lua', 
    size: '840 KB', 
    date: '2w ago', 
    version: 'rolling',
    status: 'Maintained',
    description: 'My personal Hyprland and Neovim configuration files.',
    fullDescription: 'Comprehensive collection of configuration files for my daily driver Arch Linux setup. Includes scripts for automation, ricing assets, and optimized development environment settings.',
    features: [
        'Neovim LSP Config',
        'Hyprland Animations',
        'Waybar Custom Modules',
        'Zsh Aliases'
    ],
    tags: ['Linux', 'Config', 'Lua', 'Bash'],
    links: { repo: 'https://github.com' }
  },
  { 
    name: 'Thesis.pdf', 
    type: 'file', 
    language: 'PDF', 
    size: '2.4 MB', 
    date: '2023', 
    version: 'final',
    status: 'Archived',
    description: 'Research on distributed systems and eventual consistency.',
    fullDescription: 'Academic paper exploring the trade-offs between consistency and availability in distributed databases, proposing a new conflict resolution algorithm for edge computing scenarios.',
    features: [
        'Mathematical Proofs',
        'Simulation Data',
        'Peer Reviewed'
    ],
    tags: ['Research', 'Academic', 'Systems'],
    links: { demo: 'https://scholar.google.com' }
  },
];

const getStatusColor = (status?: string) => {
  switch (status) {
    case 'In Progress': return 'bg-gold/10 text-gold border-gold/20';
    case 'Completed': return 'bg-pine/10 text-pine border-pine/20';
    case 'Archived': return 'bg-subtext/10 text-subtext border-subtext/20';
    case 'Maintained': return 'bg-iris/10 text-iris border-iris/20';
    default: return 'bg-highlight/10 text-highlight border-highlight/20';
  }
};

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<FileItem | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = projects.filter(project => {
    const query = searchQuery.toLowerCase();
    return (
      project.name.toLowerCase().includes(query) ||
      project.tags?.some(tag => tag.toLowerCase().includes(query))
    );
  });

  return (
    <div className="h-full flex gap-3 md:gap-4">
       {/* Sidebar (NerdTree style) */}
       <WindowFrame className="hidden md:flex w-64 shrink-0 bg-surface/40 flex-col" title="NERD_TREE" icon={<HardDrive size={14} />}>
          <div className="p-2 flex flex-col gap-1 font-mono text-sm">
             <div 
                className="flex items-center gap-2 px-2 py-1 text-subtext hover:text-text cursor-pointer hover:bg-white/5 rounded transition-colors"
                onClick={() => setSelectedProject(null)}
             >
                <ChevronRight size={14} className={selectedProject ? "rotate-90" : ""} />
                <Folder size={14} className="text-highlight" />
                <span>..</span>
             </div>
             
             <div className="pl-6 flex flex-col gap-1 border-l border-border ml-2.5">
                {filteredProjects.map((p, i) => (
                   <div 
                      key={p.name} 
                      onClick={() => setSelectedProject(p)}
                      className={`flex items-center gap-2 px-2 py-1 rounded cursor-pointer transition-all active:scale-[0.98] ${selectedProject?.name === p.name ? 'bg-highlight/20 text-text font-bold' : 'text-subtext hover:text-highlight hover:bg-white/5'}`}
                   >
                      {p.type === 'folder' ? <Folder size={14} className={selectedProject?.name === p.name ? "text-highlight" : "text-iris"} /> : <FileText size={14} className="text-muted" />}
                      <span className="truncate">{p.name}</span>
                   </div>
                ))}
                {filteredProjects.length === 0 && (
                    <div className="px-2 py-1 text-muted italic text-xs">No match found</div>
                )}
             </div>
          </div>
       </WindowFrame>

       {/* Main Content Area */}
       <WindowFrame className="flex-1 bg-background/50" title={selectedProject ? `~/projects/${selectedProject.name}` : "~/projects"} icon={<TerminalSquare size={14} />}>
          {/* Top Navigation Bar */}
          <div className="px-3 sm:px-4 py-2 sm:py-3 border-b border-border bg-surface/30 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4 sticky top-0 backdrop-blur-md z-10">
             <div className="flex items-center gap-1.5 sm:gap-2 font-mono text-xs sm:text-sm overflow-hidden whitespace-nowrap min-w-0">
                <span className="text-highlight font-bold shrink-0">devnolife@arch</span>
                <span className="text-subtext">:</span>
                <span className="text-text font-bold cursor-pointer hover:underline shrink-0" onClick={() => setSelectedProject(null)}>~/projects</span>
                {selectedProject && (
                    <>
                        <span className="text-subtext">/</span>
                        <span className="text-gold font-bold truncate">{selectedProject.name}</span>
                    </>
                )}
                <span className="text-subtext">$</span>
                <span className="animate-pulse w-1.5 sm:w-2 h-3.5 sm:h-4 bg-text inline-block align-middle ml-1 shrink-0"></span>
             </div>
             
             {!selectedProject && (
                <div className="flex items-center w-full sm:w-auto">
                    {/* Search Input */}
                    <div className="relative group w-full sm:w-auto">
                        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-subtext group-focus-within:text-highlight transition-colors" size={14} />
                        <input
                            type="text"
                            placeholder="grep projects..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="bg-surface/50 border border-border rounded-md pl-8 pr-3 py-1.5 text-xs font-mono text-text focus:outline-none focus:border-highlight/50 focus:bg-surface/80 transition-all w-full sm:w-48 sm:focus:w-64 placeholder:text-muted/50"
                        />
                    </div>
                </div>
             )}
          </div>

          {/* Conditional Content: Grid OR Detail */}
          <div className="p-3 sm:p-6 overflow-y-auto flex-1">
             
             {selectedProject ? (
                // DETAIL VIEW
                <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                    <button 
                        onClick={() => setSelectedProject(null)}
                        className="mb-4 sm:mb-6 flex items-center gap-2 text-xs font-mono text-subtext hover:text-highlight transition-colors group"
                    >
                        <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                        cd ..
                    </button>

                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-6 xl:gap-8">
                        {/* Left: Main Info */}
                        <div className="xl:col-span-2 space-y-4 sm:space-y-6">
                            <div className="space-y-3 sm:space-y-4">
                                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4">
                                    <h1 className="text-xl sm:text-3xl font-bold text-text flex items-center gap-2 sm:gap-3">
                                        {selectedProject.type === 'folder' ? <Folder size={22} className="text-iris shrink-0 sm:[&]:size-7" /> : <FileText size={22} className="text-muted shrink-0 sm:[&]:size-7" />}
                                        <span className="truncate">{selectedProject.name}</span>
                                    </h1>
                                    <div className="flex flex-wrap gap-2 shrink-0">
                                        <Badge className="bg-highlight/10 text-highlight border-highlight/20 text-xs sm:text-sm px-2 sm:px-3 py-0.5 sm:py-1">
                                            {selectedProject.version || 'v1.0.0'}
                                        </Badge>
                                        {selectedProject.status && (
                                            <Badge className={`${getStatusColor(selectedProject.status)} text-xs sm:text-sm px-2 sm:px-3 py-0.5 sm:py-1`}>
                                                {selectedProject.status}
                                            </Badge>
                                        )}
                                    </div>
                                </div>
                                <p className="text-sm sm:text-lg text-subtext leading-relaxed">
                                    {selectedProject.fullDescription || selectedProject.description}
                                </p>
                            </div>

                            {/* Features "Readme" */}
                            <div className="bg-[#11111b] rounded-lg border border-border overflow-hidden">
                                <div className="bg-surface/50 border-b border-border px-3 sm:px-4 py-2 flex items-center gap-2">
                                    <FileText size={14} className="text-subtext" />
                                    <span className="text-xs font-mono text-subtext font-bold uppercase">readme.md</span>
                                </div>
                                <div className="p-3 sm:p-6 font-mono text-xs sm:text-sm">
                                    <h3 className="text-pine font-bold mb-3 sm:mb-4 text-sm sm:text-base">## Key Features</h3>
                                    <ul className="space-y-2 sm:space-y-3">
                                        {selectedProject.features?.map((feature, i) => (
                                            <li key={i} className="flex items-start gap-2 sm:gap-3 text-text/90">
                                                <span className="text-iris mt-0.5 sm:mt-1 shrink-0">➜</span>
                                                {feature}
                                            </li>
                                        )) || <span className="text-muted italic">No detailed features listed.</span>}
                                    </ul>

                                    <h3 className="text-pine font-bold mt-6 sm:mt-8 mb-3 sm:mb-4 text-sm sm:text-base">## Tech Stack</h3>
                                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                                        {selectedProject.tags?.map(tag => (
                                            <span key={tag} className="bg-surface border border-border px-2 sm:px-3 py-0.5 sm:py-1 rounded text-[10px] sm:text-xs text-subtext">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right: Metadata Sidebar */}
                        <div className="space-y-4 sm:space-y-6">
                            <div className="bg-surface/30 rounded-lg border border-border p-3 sm:p-5 space-y-3 sm:space-y-4">
                                <div className="flex items-center gap-2 text-sm font-bold text-text pb-2 border-b border-border/50">
                                    <Box size={16} className="text-gold" />
                                    Project Details
                                </div>
                                
                                <div className="space-y-3 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-subtext">Language</span>
                                        <span className="text-highlight font-mono">{selectedProject.language}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-subtext">Size</span>
                                        <span className="text-text font-mono">{selectedProject.size}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-subtext">Last Updated</span>
                                        <span className="text-text font-mono">{selectedProject.date}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-subtext">License</span>
                                        <span className="text-text font-mono">MIT</span>
                                    </div>
                                </div>

                                <div className="pt-4 flex flex-col gap-2">
                                    {selectedProject.links?.repo && (
                                        <a href={selectedProject.links.repo} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 bg-surface hover:bg-white/10 border border-border text-text py-2 rounded text-sm font-bold transition-all hover:scale-[1.02]">
                                            <Github size={16} /> View Source
                                        </a>
                                    )}
                                    {selectedProject.links?.demo && (
                                        <a href={selectedProject.links.demo} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 bg-highlight hover:bg-highlight/90 text-background py-2 rounded text-sm font-bold transition-all hover:scale-[1.02] shadow-lg shadow-highlight/20">
                                            <ExternalLink size={16} /> Live Demo
                                        </a>
                                    )}
                                </div>
                            </div>

                            {/* Tags / Topics */}
                            <div className="flex flex-wrap gap-2">
                                {selectedProject.tags?.map((tag) => (
                                    <span key={tag} className="flex items-center gap-1 text-[10px] px-2 py-1 bg-surface/50 border border-border rounded-full text-subtext">
                                        <Tag size={10} /> {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
             ) : (
                // GRID VIEW
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4 animate-in fade-in zoom-in-95 duration-300">
                    {filteredProjects.map((p, i) => (
                    <div 
                        key={p.name} 
                        onClick={() => setSelectedProject(p)}
                        className="group relative bg-surface/40 rounded-lg p-3 sm:p-4 border border-border hover:border-highlight/50 hover:bg-surface/60 transition-all duration-300 cursor-pointer flex flex-col min-h-[140px] shadow-sm hover:shadow-lg hover:shadow-highlight/5 hover:-translate-y-1 active:scale-[0.98] active:translate-y-0"
                    >
                        <div className="flex justify-between items-start mb-2">
                            <div className="flex items-center gap-3">
                                {p.type === 'folder' 
                                ? <Folder size={24} className={i % 2 === 0 ? "text-highlight" : "text-iris group-hover:text-iris/80"} /> 
                                : <FileText size={24} className="text-rose group-hover:text-rose/80" />
                                }
                                <h3 className="text-text font-bold font-mono tracking-tight group-hover:text-highlight transition-colors">{p.name}</h3>
                            </div>
                            {/* Status Badge */}
                            {p.status && (
                                <Badge className={`text-[10px] px-1.5 py-0.5 whitespace-nowrap shrink-0 max-w-[90px] truncate ${getStatusColor(p.status)}`}>{p.status}</Badge>
                            )}
                        </div>
                        
                        <p className="text-subtext text-sm leading-snug flex-1 mt-1 line-clamp-3 group-hover:text-text/90 transition-colors">
                            {p.description}
                        </p>
                        
                        <div className="flex items-center justify-between mt-3 pt-3 border-t border-border group-hover:border-white/10">
                            <div className="flex items-center gap-2">
                                <div className={`size-2.5 rounded-full ${i % 2 === 0 ? 'bg-highlight' : 'bg-iris'} group-hover:scale-110 transition-transform`}></div>
                                <span className="text-xs text-subtext font-mono">{p.language}</span>
                            </div>
                            <div className="flex gap-3 text-[10px] font-mono text-muted group-hover:text-subtext transition-colors">
                                <span>{p.size}</span>
                                <span>{p.date}</span>
                            </div>
                        </div>
                    </div>
                    ))}
                    
                    {filteredProjects.length === 0 && (
                        <div className="col-span-full flex flex-col items-center justify-center min-h-[140px] text-subtext border-2 border-dashed border-border rounded-lg">
                            <Search size={24} className="mb-2 opacity-50" />
                            <p className="font-mono text-sm">grep: pattern not found</p>
                        </div>
                    )}
                    
                    {/* New Project Placeholder (only show if not searching or if searching matches 'new') */}
                    {!searchQuery && (
                        <div className="border-2 border-dashed border-border rounded-lg p-3 sm:p-4 flex flex-col items-center justify-center gap-2 text-subtext hover:text-highlight hover:border-highlight/50 hover:bg-white/5 transition-all cursor-pointer min-h-[140px] active:scale-[0.98] group">
                            <div className="size-10 rounded-full bg-surface border border-border flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                <span className="text-2xl">+</span>
                            </div>
                            <span className="font-mono text-sm">mkdir new_project</span>
                        </div>
                    )}
                </div>
             )}
          </div>
          
          {/* Status Bar */}
          <div className="bg-surface/50 border-t border-border px-3 sm:px-4 py-1 sm:py-1.5 flex justify-between text-[9px] sm:text-[10px] font-mono text-muted">
             <div className="flex gap-4">
                <span>{selectedProject ? 'VISUAL' : 'NORMAL'}</span>
                <span>{selectedProject ? selectedProject.version : 'master*'}</span>
             </div>
             <div>
                {selectedProject ? '1 object selected' : `${filteredProjects.length} objects, ${filteredProjects.reduce((acc, curr) => acc + (parseFloat(curr.size || '0') || 0), 0).toFixed(1)} MB total`}
             </div>
          </div>
       </WindowFrame>
    </div>
  );
};
