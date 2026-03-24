import React from 'react';
import { WindowFrame } from '../components/ui';
import { Code2, Cpu, Activity, Database, Server, Wand2 } from 'lucide-react';

export const About: React.FC = () => {
  // Generate fake contribution data for the visualization
  const contributionData = Array.from({ length: 52 * 7 }).map((_, i) => {
      const random = Math.random();
      if (random > 0.8) return 'bg-iris'; // High activity
      if (random > 0.6) return 'bg-iris/70'; // Medium
      if (random > 0.4) return 'bg-iris/40'; // Low
      return 'bg-surface border border-white/5'; // None
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full max-w-[1600px] mx-auto">
       
       {/* Left: Profile Card */}
       <aside className="lg:col-span-4 xl:col-span-3 flex flex-col gap-6">
          <WindowFrame className="overflow-visible border-highlight/20 bg-surface/[var(--window-opacity)]">
             <div className="relative h-24 bg-gradient-to-r from-iris to-highlight opacity-30"></div>
             <div className="px-6 pb-6 -mt-12 flex flex-col items-center">
                <div className="size-24 rounded-full border-4 border-surface overflow-hidden bg-background shadow-xl hover:scale-105 transition-transform duration-300">
                   <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover" alt="Profile" />
                </div>
                <div className="mt-4 text-center">
                   <h2 className="text-xl font-bold text-text cursor-default hover:text-highlight transition-colors flex items-center justify-center gap-2">
                     devnolife <Wand2 size={16} className="text-iris" />
                   </h2>
                   <p className="text-highlight font-mono text-sm cursor-pointer hover:underline">@arch_wizard</p>
                </div>
                
                <div className="mt-6 w-full space-y-3 font-mono text-sm">
                   <div className="flex justify-between border-b border-border pb-2 hover:bg-white/5 px-2 -mx-2 rounded transition-colors cursor-default">
                      <span className="text-subtext">Class</span>
                      <span className="text-text">Code Sorcerer</span>
                   </div>
                   <div className="flex justify-between border-b border-border pb-2 hover:bg-white/5 px-2 -mx-2 rounded transition-colors cursor-default">
                      <span className="text-subtext">Realm</span>
                      <span className="text-text">Tokyo, Japan</span>
                   </div>
                   <div className="flex justify-between border-b border-border pb-2 hover:bg-white/5 px-2 -mx-2 rounded transition-colors cursor-default">
                      <span className="text-subtext">Lvl</span>
                      <span className="text-text">5+ Years</span>
                   </div>
                </div>

                <div className="mt-6 flex gap-2 w-full">
                   <button className="flex-1 bg-iris text-background py-2 rounded font-bold font-mono text-sm hover:opacity-90 hover:shadow-lg hover:shadow-iris/20 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all">Summon</button>
                   <button className="flex-1 bg-surface border border-border text-text py-2 rounded font-bold font-mono text-sm hover:bg-overlay hover:border-highlight/50 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all">Whisper</button>
                </div>
             </div>
          </WindowFrame>

          {/* Skills / "System Resources" */}
          <WindowFrame title="htop --mana" icon={<Activity size={14} />} className="flex-1">
             <div className="p-4 space-y-6">
                
                <div className="space-y-2">
                   <div className="flex justify-between text-xs font-bold text-subtext">
                      <span>FRONTEND_MAGIC</span>
                      <span>PID: 8080</span>
                   </div>
                   {['React.js', 'TypeScript', 'Tailwind', 'Next.js'].map((skill, i) => (
                      <div key={skill} className="group cursor-default">
                         <div className="flex justify-between text-xs mb-1">
                            <span className="text-text group-hover:text-highlight transition-colors group-hover:font-bold">{skill}</span>
                            <span className="text-pine group-hover:scale-110 transition-transform origin-right">{98 - i * 5}%</span>
                         </div>
                         <div className="h-1.5 bg-surface rounded-full overflow-hidden">
                            <div style={{ width: `${98 - i * 5}%` }} className="h-full bg-gradient-to-r from-pine to-foam rounded-full group-hover:brightness-125 transition-all duration-300"></div>
                         </div>
                      </div>
                   ))}
                </div>

                <div className="h-px bg-border border-t border-dashed border-subtext/30"></div>

                <div className="space-y-2">
                   <div className="flex justify-between text-xs font-bold text-subtext">
                      <span>BACKEND_ALCHEMY</span>
                      <span>PID: 3000</span>
                   </div>
                   {['Node.js', 'Go', 'PostgreSQL', 'Docker'].map((skill, i) => (
                      <div key={skill} className="group cursor-default">
                         <div className="flex justify-between text-xs mb-1">
                            <span className="text-text group-hover:text-iris transition-colors group-hover:font-bold">{skill}</span>
                            <span className="text-iris group-hover:scale-110 transition-transform origin-right">{90 - i * 8}%</span>
                         </div>
                         <div className="h-1.5 bg-surface rounded-full overflow-hidden">
                            <div style={{ width: `${90 - i * 8}%` }} className="h-full bg-gradient-to-r from-iris to-highlight rounded-full group-hover:brightness-125 transition-all duration-300"></div>
                         </div>
                      </div>
                   ))}
                </div>

                <div className="h-px bg-border border-t border-dashed border-subtext/30"></div>

                <div className="space-y-2">
                   <div className="flex justify-between text-xs font-bold text-subtext">
                      <span>SPELL_BOOK_LOG</span>
                      <span className="text-highlight animate-pulse">LIVE</span>
                   </div>
                   <div className="bg-background/40 rounded-lg p-2 border border-border hover:border-highlight/30 transition-colors cursor-pointer group">
                      {/* CSS Grid Contribution Graph Placeholder */}
                      <div className="flex flex-col gap-1">
                        <div className="grid grid-rows-7 grid-flow-col gap-1 h-24 overflow-hidden">
                            {contributionData.slice(0, 160).map((colorClass, i) => (
                                <div key={i} className={`size-2 rounded-[1px] ${colorClass} hover:scale-150 hover:z-10 transition-transform duration-200 cursor-none`}></div>
                            ))}
                        </div>
                      </div>
                      
                      <div className="flex justify-between mt-2 text-[10px] font-mono text-muted group-hover:text-subtext">
                         <span>Less</span>
                         <div className="flex gap-0.5">
                            <div className="size-2 rounded-[1px] bg-surface border border-white/5"></div>
                            <div className="size-2 rounded-[1px] bg-iris/40"></div>
                            <div className="size-2 rounded-[1px] bg-iris/70"></div>
                            <div className="size-2 rounded-[1px] bg-iris"></div>
                         </div>
                         <span>More</span>
                      </div>
                   </div>
                </div>

             </div>
          </WindowFrame>
       </aside>

       {/* Center: Editor */}
       <section className="lg:col-span-8 xl:col-span-9 flex flex-col h-full">
          <WindowFrame className="h-full flex flex-col bg-[#11111b]" controls={false}>
             {/* Tabs */}
             <div className="flex bg-surface border-b border-border">
                <div className="px-4 py-2 bg-[#11111b] border-t-2 border-t-iris flex items-center gap-2 min-w-[120px] cursor-pointer hover:bg-[#161622] transition-colors">
                   <span className="text-gold"><Code2 size={14} /></span>
                   <span className="text-sm text-text font-medium font-mono">grimoire.tsx</span>
                   <span className="ml-auto text-subtext text-xs hover:text-love hover:scale-110 transition-transform cursor-pointer">×</span>
                </div>
                <div className="px-4 py-2 border-r border-border flex items-center gap-2 min-w-[120px] opacity-60 hover:opacity-100 transition-opacity cursor-pointer hover:bg-[#161622]">
                   <span className="text-pine"><Database size={14} /></span>
                   <span className="text-sm text-subtext font-medium font-mono">artifacts.json</span>
                </div>
             </div>

             {/* Code Area */}
             <div className="flex-1 overflow-auto p-0 font-mono text-sm md:text-base leading-relaxed relative group cursor-text">
                <div className="flex min-h-full">
                   {/* Line Numbers */}
                   <div className="bg-surface/50 text-subtext/40 text-right pr-4 pl-3 py-4 select-none border-r border-border/50">
                      {Array.from({length: 20}).map((_, i) => (
                         <div key={i}>{i + 1}</div>
                      ))}
                   </div>
                   {/* Code */}
                   <div className="p-4 text-text w-full">
                      <span className="text-subtext italic hover:text-subtext/80 transition-colors">// Importing arcane modules...</span><br/>
                      <span className="text-iris">import</span> <span className="text-gold hover:underline cursor-pointer">{`{ Magic, Logic }`}</span> <span className="text-iris">from</span> <span className="text-pine hover:underline cursor-pointer">'@universe/core'</span>;<br/>
                      <br/>
                      <span className="text-iris">export const</span> <span className="text-highlight">devnolife</span> <span className="text-text">=</span> <span className="text-gold">()</span> <span className="text-iris">{`=>`}</span> <span className="text-gold">{`{`}</span><br/>
                      <div className="pl-4">
                         <span className="text-iris">const</span> <span className="text-text">character</span> <span className="text-iris">=</span> <span className="text-pine">"Fullstack Sorcerer based in Tokyo"</span>;<br/>
                         <br/>
                         <span className="text-iris">const</span> <span className="text-text">stats</span> <span className="text-iris">=</span> <span className="text-gold">{`{`}</span><br/>
                         <div className="pl-4">
                            <span className="text-text">mana_pool:</span> <span className="text-rose">Infinity</span>,<br/>
                            <span className="text-text">code_cleanliness:</span> <span className="text-rose">true</span>,<br/>
                            <span className="text-text">alignment:</span> <span className="text-pine">"Chaotic Good"</span><br/>
                         </div>
                         <span className="text-gold">{`}`}</span>;<br/>
                         <br/>
                         <span className="text-subtext italic">// Casting spells, one commit at a time.</span><br/>
                         <span className="text-iris">return</span> (<br/>
                         <div className="pl-4">
                            <span className="text-text">{`<`}</span><span className="text-gold">Quest</span><span className="text-text">{`>`}</span><br/>
                            <div className="pl-4 text-subtext hover:text-text transition-colors duration-500">
                               Crafting accessible, high-performance web artifacts that function like ancient artifacts of power. I specialize in the React grimoire and distributed leylines.
                            </div>
                            <span className="text-text">{`</`}</span><span className="text-gold">Quest</span><span className="text-text">{`>`}</span><br/>
                         </div>
                         );<br/>
                      </div>
                      <span className="text-gold">{`}`}</span>;<br/>
                   </div>
                </div>
             </div>

             {/* Status Bar */}
             <div className="bg-iris text-background px-3 py-1 text-xs font-bold font-mono flex justify-between">
                <div className="flex gap-4">
                   <span className="hover:animate-pulse cursor-default">ARCANE</span>
                   <span className="hover:underline cursor-pointer">grimoire.tsx</span>
                   <span className="hover:underline cursor-pointer">typescript</span>
                </div>
                <div className="flex gap-4">
                   <span>ln 16, col 42</span>
                   <span>UTF-8</span>
                </div>
             </div>
          </WindowFrame>
       </section>
    </div>
  );
};