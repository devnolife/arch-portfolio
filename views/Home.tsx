import React, { useState, useEffect } from 'react';
import { WindowFrame, Badge } from '../components/ui';
import { Music, ArrowRight, Github, Twitter, Linkedin, TerminalSquare, Loader2 } from 'lucide-react';

export const Home: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 h-full">
      {/* Terminal / Neofetch */}
      <div className="lg:col-span-7 h-full min-h-[280px] sm:min-h-[400px]">
        <WindowFrame title="devnolife@arch: ~" icon={<TerminalSquare size={14} />} className="h-full bg-[#11111b]/[var(--terminal-opacity)]">
          <div className="p-3 sm:p-5 md:p-6 font-mono text-xs sm:text-sm md:text-base text-text selection:bg-surface selection:text-highlight h-full">
            
            {isLoading ? (
                // Loading State (Skeleton / Spinner)
                <div className="flex flex-col h-full animate-pulse">
                    <div className="flex flex-wrap gap-1.5 sm:gap-2 items-center mb-4 sm:mb-6">
                        <span className="text-pine font-bold">➜</span>
                        <span className="text-highlight font-bold">~</span>
                        <span className="text-iris text-xs sm:text-sm">exec neofetch...</span>
                        <Loader2 className="animate-spin ml-1.5 sm:ml-2 text-subtext" size={14} />
                    </div>
                    
                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 flex-1">
                        {/* Skeleton Logo Area */}
                        <div className="hidden md:flex items-start justify-center pt-4">
                             <div className="w-[200px] lg:w-[280px] space-y-2 opacity-20">
                                {Array.from({length: 18}).map((_, i) => (
                                    <div key={i} className="h-2.5 sm:h-3 bg-highlight rounded w-full" style={{ width: `${Math.random() * 40 + 60}%` }}></div>
                                ))}
                             </div>
                        </div>
                        
                        {/* Skeleton Info Area */}
                        <div className="flex flex-col gap-3 sm:gap-4 flex-1 pt-2 w-full">
                            <div className="flex gap-3 sm:gap-4 mb-2 items-center">
                                <div className="h-3.5 sm:h-4 bg-iris/40 rounded w-20 sm:w-24"></div>
                                <div className="h-3.5 sm:h-4 bg-iris/40 rounded w-20 sm:w-24"></div>
                            </div>
                            <div className="h-px bg-border w-full mb-2"></div>

                            {Array.from({length: 8}).map((_, i) => (
                                <div key={i} className="flex gap-3 sm:gap-4">
                                    <div className="h-3.5 sm:h-4 bg-highlight/20 rounded w-16 sm:w-20"></div>
                                    <div className="h-3.5 sm:h-4 bg-white/10 rounded w-28 sm:w-32 md:w-48"></div>
                                </div>
                            ))}
                            
                            <div className="flex gap-2.5 sm:gap-3 mt-3 sm:mt-4">
                                {Array.from({length: 6}).map((_, i) => (
                                    <div key={i} className="size-2.5 sm:size-3 rounded-full bg-white/10"></div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                // Actual Content
                <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <div className="flex flex-wrap gap-1.5 sm:gap-2 items-center mb-4 sm:mb-6">
                    <span className="text-pine font-bold">➜</span>
                    <span className="text-highlight font-bold">~</span>
                    <span className="text-iris text-xs sm:text-sm">neofetch</span>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 md:gap-8">
                    {/* ASCII Art Logo - Arch Linux Standard */}
                    <div className="hidden md:block text-highlight whitespace-pre font-bold leading-tight select-none opacity-80 hover:opacity-100 transition-opacity duration-500 text-[10px] lg:text-xs">
{`                   -\`
                  .o+\`
                 \`ooo/
                \`+oooo:
               \`+oooooo:
               -+oooooo+:
             \`/:--:++oooo+:
            \`/++++/+++++++:
           \`/++++++++++++++:
          \`/+++ooooooooooooo:
         ./ooosssso++osssssso+\`
        .oossssso-\`\`\`\`/ossssss+\`
       -osssssso.      :ssssssso.
      :osssssss/        osssso+++.
     /ossssssss/        +ssssooo/-
   \`/ossssso+/:-        -:/+osssso+-
  \`+sso+:-                 \`.-/+oso:
 \`++:.                           \`-/+/
 .\`                                 \`\/`}
                    </div>
                    
                    {/* Info */}
                    <div className="flex flex-col gap-1 sm:gap-1.5 text-xs sm:text-sm flex-1 min-w-0">
                        <div className="flex gap-2 sm:gap-4 mb-1.5 sm:mb-2 flex-wrap">
                            <span className="text-iris font-bold">devnolife</span>
                            <span className="text-subtext">@</span>
                            <span className="text-iris font-bold">Grimoire</span>
                        </div>
                        <div className="h-px bg-border w-full mb-1.5 sm:mb-2"></div>

                        {[
                        ['OS', 'Arch Linux (Arcane Edition)'],
                        ['Host', 'Wizard Tower v4.2'],
                        ['Kernel', '6.8.9-zen'],
                        ['Uptime', '∞ (Timeless)'],
                        ['WM', 'Hyprland (Magic)'],
                        ['Shell', 'zsh (spell-casting)'],
                        ['Theme', 'Catppuccin Mocha'],
                        ['Mana', '100%']
                        ].map(([key, val]) => (
                        <div key={key} className="flex gap-2 sm:gap-4 hover:translate-x-1 transition-transform duration-200">
                            <span className="text-highlight font-bold min-w-[56px] sm:min-w-[80px]">{key}</span>
                            <span className="text-text truncate">{val}</span>
                        </div>
                        ))}
                        
                        <div className="flex gap-2 sm:gap-3 mt-3 sm:mt-4">
                            {['bg-background', 'bg-love', 'bg-pine', 'bg-gold', 'bg-highlight', 'bg-iris', 'bg-foam'].map((color, i) => (
                            <div key={i} className={`size-2.5 sm:size-3 rounded-full ${color} hover:scale-125 transition-transform duration-200 cursor-pointer shadow-[0_0_10px_currentColor] opacity-80 hover:opacity-100`}></div>
                            ))}
                        </div>
                    </div>
                    </div>

                    <div className="mt-5 sm:mt-8 mb-2">
                    <div className="flex flex-wrap gap-1.5 sm:gap-2 items-center mb-2">
                        <span className="text-pine font-bold">➜</span>
                        <span className="text-highlight font-bold">~</span>
                        <span className="text-iris text-xs sm:text-sm">cat</span>
                        <span className="text-subtext text-xs sm:text-sm truncate">grimoire_intro.md</span>
                    </div>
                    <div className="pl-3 sm:pl-4 border-l-2 border-iris/50 text-subtext italic hover:border-highlight hover:text-text transition-colors duration-300 text-xs sm:text-sm">
                        <p>Greetings, traveler. I am <span className="text-iris font-bold">devnolife</span>, a digital wizard weaving efficient, beautiful software spells. This sanctuary is styled after my daily driver Linux setup.</p>
                    </div>
                    </div>

                    <div className="mt-3 sm:mt-4 flex gap-2 items-center">
                        <span className="text-pine font-bold">➜</span>
                        <span className="text-highlight font-bold">~</span>
                        <span className="w-2 sm:w-2.5 h-3.5 sm:h-4 bg-text animate-blink"></span>
                    </div>
                </div>
            )}
          </div>
        </WindowFrame>
      </div>

      {/* Right Column Grid */}
      <div className="lg:col-span-5 flex flex-col gap-3 sm:gap-4 h-full">
        
        {/* Featured Projects - Mini */}
        <div className="flex-[3] min-h-[200px] sm:min-h-[240px]">
           <WindowFrame title="~/projects/featured" icon={<ArrowRight size={14} />} className="h-full">
              <div className="p-3 sm:p-4 flex flex-col gap-2.5 sm:gap-3">
                 {[
                   { name: "E-Commerce API", lang: "Go", color: "text-pine", border: "border-pine/30", bg: "bg-pine/10", desc: "Microservices with Redis caching" },
                   { name: "Analytics Dashboard", lang: "React", color: "text-highlight", border: "border-highlight/30", bg: "bg-highlight/10", desc: "Real-time visualization with D3.js" },
                   { name: "Game Engine", lang: "C++", color: "text-love", border: "border-love/30", bg: "bg-love/10", desc: "Custom 2D rendering physics" }
                 ].map((p, i) => (
                   <div key={i} className="group flex gap-3 sm:gap-4 p-2.5 sm:p-3 rounded-lg bg-surface/40 border border-border hover:bg-surface/60 hover:border-highlight/50 transition-all duration-200 cursor-pointer hover:scale-[1.02] active:scale-[0.98] hover:shadow-lg hover:shadow-highlight/5">
                      <div className={`size-10 sm:size-12 rounded-md shrink-0 flex items-center justify-center font-bold text-base sm:text-lg ${p.bg} ${p.color} border ${p.border} group-hover:shadow-md group-hover:shadow-current/10 transition-shadow`}>
                        {p.lang.slice(0, 2)}
                      </div>
                      <div className="min-w-0 flex-1">
                         <div className="flex justify-between items-center gap-2 mb-0.5">
                            <h4 className="font-bold text-xs sm:text-sm text-text group-hover:text-highlight truncate transition-colors">{p.name}</h4>
                            <Badge className={`${p.bg} ${p.color} border-transparent group-hover:scale-105 transition-transform shrink-0`}>{p.lang}</Badge>
                         </div>
                         <p className="text-[10px] sm:text-xs text-subtext truncate group-hover:text-subtext/80">{p.desc}</p>
                      </div>
                   </div>
                 ))}
              </div>
           </WindowFrame>
        </div>

        {/* Bottom Row: Stack & Spotify */}
        <div className="flex-[2] grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 min-h-[140px] sm:min-h-[160px]">
           {/* Socials */}
           <WindowFrame className="relative overflow-hidden group">
              <div className="absolute top-2 left-3 text-[10px] font-bold text-subtext uppercase tracking-widest group-hover:text-highlight transition-colors">Socials</div>
              <div className="h-full flex flex-col items-center justify-center gap-3 sm:gap-4 pt-4 pb-3 sm:pb-0">
                 <div className="flex gap-3 sm:gap-4">
                    <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="group/icon relative p-2.5 sm:p-3 bg-white/5 rounded-xl hover:bg-white/10 hover:text-white hover:scale-110 active:scale-95 transition-all text-subtext">
                        <Github size={18} className="sm:w-5 sm:h-5" />
                        <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-[#1e1e2e] border border-white/10 rounded text-[10px] font-bold text-white opacity-0 group-hover/icon:opacity-100 transition-all pointer-events-none whitespace-nowrap shadow-xl z-50">
                            GitHub
                        </span>
                    </a>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="group/icon relative p-2.5 sm:p-3 bg-white/5 rounded-xl hover:bg-white/10 hover:text-highlight hover:scale-110 active:scale-95 transition-all text-subtext">
                        <Linkedin size={18} className="sm:w-5 sm:h-5" />
                        <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-[#1e1e2e] border border-white/10 rounded text-[10px] font-bold text-white opacity-0 group-hover/icon:opacity-100 transition-all pointer-events-none whitespace-nowrap shadow-xl z-50">
                            LinkedIn
                        </span>
                    </a>
                    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="group/icon relative p-2.5 sm:p-3 bg-white/5 rounded-xl hover:bg-white/10 hover:text-highlight hover:scale-110 active:scale-95 transition-all text-subtext">
                        <Twitter size={18} className="sm:w-5 sm:h-5" />
                        <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-[#1e1e2e] border border-white/10 rounded text-[10px] font-bold text-white opacity-0 group-hover/icon:opacity-100 transition-all pointer-events-none whitespace-nowrap shadow-xl z-50">
                            Twitter
                        </span>
                    </a>
                 </div>
              </div>
           </WindowFrame>

           {/* Spotify Player */}
           <WindowFrame className="relative overflow-hidden cursor-pointer group">
             {/* Background blur image */}
             <div 
                className="absolute inset-0 bg-cover bg-center opacity-40 blur-md scale-110 transition-transform duration-[10s] group-hover:scale-125"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2670&auto=format&fit=crop')` }}
             />
             <div className="relative z-10 flex flex-col h-full p-3 sm:p-4 justify-between bg-gradient-to-t from-background via-background/60 to-transparent">
                <div className="flex justify-between items-start">
                   <div className="flex items-center gap-1.5 text-[10px] font-bold text-pine uppercase tracking-widest group-hover:text-green-400 transition-colors">
                      <Music size={12} className="animate-pulse" /> Spotify
                   </div>
                </div>
                <div>
                   <div className="font-bold text-white text-xs sm:text-sm leading-tight mb-1 group-hover:underline decoration-white/30 underline-offset-2">Wizard's Study</div>
                   <div className="text-[10px] text-subtext">Ambient Magic</div>
                   {/* Progress Bar */}
                   <div className="w-full h-0.5 sm:h-1 bg-white/20 rounded-full mt-2.5 sm:mt-3 overflow-hidden">
                      <div className="h-full bg-highlight w-[60%] rounded-full group-hover:bg-green-400 transition-colors"></div>
                   </div>
                </div>
             </div>
           </WindowFrame>
        </div>

      </div>
    </div>
  );
};