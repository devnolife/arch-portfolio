import React, { useState, useEffect, useRef } from 'react';
import { 
  Terminal, User, FolderOpen, Mail, 
  Wifi, Volume2, Battery, Cpu, Disc, MemoryStick, Clock,
  Power, Settings, Moon, Sun, Bluetooth, Lock, LogOut,
  Sparkles, Layers, ScrollText, Menu, X
} from 'lucide-react';
import { Page } from '../types';
import { cn } from './ui';

interface LayoutProps {
  children: React.ReactNode;
  activePage: Page;
  onNavigate: (page: Page) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activePage, onNavigate }) => {
  const [time, setTime] = useState(new Date());
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isShuttingDown, setIsShuttingDown] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [isGlass, setIsGlass] = useState(true);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'dark' | 'light';
    if (savedTheme) {
        setTheme(savedTheme);
        document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('no-glass', !isGlass);
  }, [isGlass]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    if (isMenuOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMenuOpen]);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  const handleShutdown = () => {
    setIsMenuOpen(false);
    setIsShuttingDown(true);
    setTimeout(() => {
        window.location.reload();
    }, 3000);
  };

  const handleNavigate = (page: Page) => {
    onNavigate(page);
    setIsMobileNavOpen(false);
  };

  const navItems = [
    { id: Page.HOME, label: 'Home', icon: Terminal, color: "text-highlight", hoverBg: "hover:bg-highlight/20", activeBg: "bg-highlight/20", borderColor: "border-highlight/50" },
    { id: Page.PROJECTS, label: 'Projects', icon: FolderOpen, color: "text-gold", hoverBg: "hover:bg-gold/20", activeBg: "bg-gold/20", borderColor: "border-gold/50" },
    { id: Page.RESUME, label: 'Resume', icon: ScrollText, color: "text-rose", hoverBg: "hover:bg-rose/20", activeBg: "bg-rose/20", borderColor: "border-rose/50" },
    { id: Page.ABOUT, label: 'About', icon: User, color: "text-pine", hoverBg: "hover:bg-pine/20", activeBg: "bg-pine/20", borderColor: "border-pine/50" },
    { id: Page.CONTACT, label: 'Contact', icon: Mail, color: "text-love", hoverBg: "hover:bg-love/20", activeBg: "bg-love/20", borderColor: "border-love/50" },
  ];

  return (
    <div className="h-screen w-screen bg-background text-text font-sans overflow-hidden flex flex-col relative selection:bg-rose selection:text-background transition-colors duration-300">
      {/* Background Wallpaper */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center pointer-events-none transition-opacity duration-300"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=2568&auto=format&fit=crop')`,
          filter: 'blur(3px) brightness(0.6) contrast(1.1)',
          opacity: theme === 'dark' ? 0.4 : 0.15
        }}
      />
      <div className="scanlines absolute inset-0 z-10 pointer-events-none"></div>

      {/* Shutdown Overlay */}
      {isShuttingDown && (
        <div className="absolute inset-0 z-[100] bg-black flex flex-col items-center justify-center text-text font-mono">
            <div className="mb-4">
                <Power size={48} className="text-love animate-pulse" />
            </div>
            <div className="text-xl font-bold">System Halted</div>
            <div className="text-subtext mt-2">Powering off...</div>
        </div>
      )}

      {/* Waybar (Top Bar) */}
      <header className="relative z-50 px-2 sm:px-4 pt-2 sm:pt-3 pb-1 shrink-0">
        <div className="bg-surface/80 backdrop-blur-xl border border-border rounded-xl sm:rounded-2xl px-2 sm:px-3 h-12 sm:h-14 flex items-center justify-between shadow-2xl transition-all hover:border-border/80">
          
          {/* Left: Mobile hamburger + Desktop nav */}
          <div className="flex items-center gap-2 sm:gap-3">
             {/* Mobile hamburger */}
             <button 
               className="sm:hidden size-9 rounded-lg flex items-center justify-center text-subtext hover:text-text hover:bg-surface/60 transition-colors"
               onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
             >
               {isMobileNavOpen ? <X size={18} /> : <Menu size={18} />}
             </button>

             <div className="hidden sm:flex group items-center justify-center size-9 sm:size-10 rounded-xl bg-surface border border-border text-iris shadow-lg hover:border-iris/50 transition-colors cursor-pointer">
                <Disc className="animate-spin-slow w-4 h-4 sm:w-5 sm:h-5 group-hover:text-iris transition-colors" />
             </div>
             
             {/* Desktop nav */}
             <nav className="hidden sm:flex items-center gap-1.5 sm:gap-2 bg-surface/40 p-1 sm:p-1.5 rounded-lg sm:rounded-xl border border-border/50 backdrop-blur-md">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activePage === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavigate(item.id)}
                      className={cn(
                        "relative size-8 sm:size-9 rounded-lg flex items-center justify-center transition-all duration-300 group",
                        item.color,
                        isActive 
                          ? cn(item.activeBg, "border border-black/10 dark:border-white/10 shadow-lg scale-110", item.borderColor)
                          : cn(item.hoverBg, "hover:scale-110 opacity-70 hover:opacity-100")
                      )}
                      aria-label={item.label}
                      title={item.label}
                    >
                      <Icon size={16} strokeWidth={isActive ? 2.5 : 2} className={cn("transition-all duration-300", isActive ? "drop-shadow-md" : "")} />
                      {isActive && (
                        <span className="absolute -bottom-1 w-3 h-1 rounded-full bg-current opacity-80 shadow-sm" />
                      )}
                    </button>
                  )
                })}
             </nav>
          </div>

          {/* Center: Title — hide on small mobile */}
          <div className="hidden md:flex items-center px-4 lg:px-6 py-1.5 rounded-full bg-surface/40 border border-white/5 backdrop-blur-md shadow-inner group cursor-default hover:border-iris/30 transition-colors">
             <span className="text-subtext text-xs font-mono tracking-widest uppercase flex items-center gap-2 opacity-80 group-hover:opacity-100 transition-opacity">
                <span className="text-iris text-lg animate-pulse"><Sparkles size={14} /></span> 
                <span className="font-bold text-text group-hover:text-iris transition-colors">devnolife</span>
             </span>
          </div>

          {/* Right: System Tray */}
          <div className="flex items-center gap-2 sm:gap-3 relative" ref={menuRef}>
             
             {/* Stats Modules — desktop only */}
             <div className="hidden xl:flex items-center gap-2 font-mono text-xs font-bold">
                <div className="group flex items-center gap-2 bg-surface/40 border border-border/50 px-3 py-2 rounded-xl hover:border-love/30 transition-all cursor-default">
                   <Cpu size={14} className="text-love group-hover:scale-110 transition-transform" />
                   <span className="text-subtext group-hover:text-text">12%</span>
                </div>
                <div className="group flex items-center gap-2 bg-surface/40 border border-border/50 px-3 py-2 rounded-xl hover:border-gold/30 transition-all cursor-default">
                   <MemoryStick size={14} className="text-gold group-hover:scale-110 transition-transform" />
                   <span className="text-subtext group-hover:text-text">2.4G</span>
                </div>
             </div>

             {/* System Tray & Clock */}
             <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={cn(
                    "flex items-center gap-1.5 sm:gap-2 p-1 rounded-lg sm:rounded-xl border transition-all duration-200 outline-none",
                    isMenuOpen ? "bg-surface/80 border-highlight/50 shadow-lg shadow-highlight/10" : "bg-surface/40 border-border/50 hover:bg-surface/60 hover:border-border"
                )}
             >
                 <div className="hidden sm:flex items-center gap-1 px-2">
                    <Wifi size={14} className="text-highlight" />
                    <Volume2 size={14} className="text-foam" />
                    <Battery size={14} className="text-pine" />
                 </div>

                 <div className="flex items-center gap-1.5 sm:gap-2 bg-gradient-to-r from-iris to-highlight text-background px-2 sm:px-3 py-1 sm:py-1.5 rounded-md sm:rounded-lg font-bold font-mono text-[10px] sm:text-xs shadow-md">
                    <Clock size={12} />
                    {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                 </div>
             </button>

             {/* Dropdown Control Center */}
             <div className={cn(
                 "absolute top-14 sm:top-16 right-0 w-72 sm:w-80 bg-surface/95 backdrop-blur-xl border border-border rounded-2xl shadow-2xl p-3 sm:p-4 transition-all duration-300 origin-top-right z-[60]",
                 isMenuOpen ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
             )}>
                <div className="grid grid-cols-4 gap-2 sm:gap-3 mb-4 sm:mb-6">
                    <div className="flex flex-col items-center gap-1.5 sm:gap-2 group cursor-pointer">
                        <div className="size-10 sm:size-12 rounded-full bg-highlight text-background flex items-center justify-center shadow-lg shadow-highlight/20 group-hover:scale-105 transition-transform">
                            <Wifi size={18} />
                        </div>
                        <span className="text-[9px] sm:text-[10px] font-bold text-text">Wi-Fi</span>
                    </div>
                    <div className="flex flex-col items-center gap-1.5 sm:gap-2 group cursor-pointer">
                        <div className="size-10 sm:size-12 rounded-full bg-surface border border-border text-subtext flex items-center justify-center group-hover:border-iris group-hover:text-iris transition-all">
                            <Bluetooth size={18} />
                        </div>
                        <span className="text-[9px] sm:text-[10px] font-bold text-subtext">Bluetooth</span>
                    </div>
                    <div onClick={toggleTheme} className="flex flex-col items-center gap-1.5 sm:gap-2 group cursor-pointer">
                        <div className="size-10 sm:size-12 rounded-full bg-surface border border-border text-subtext flex items-center justify-center group-hover:border-gold group-hover:text-gold transition-all">
                            {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
                        </div>
                        <span className="text-[9px] sm:text-[10px] font-bold text-subtext">
                            {theme === 'dark' ? 'Dark' : 'Light'}
                        </span>
                    </div>
                    <div onClick={() => setIsGlass(!isGlass)} className="flex flex-col items-center gap-1.5 sm:gap-2 group cursor-pointer">
                        <div className={cn(
                            "size-10 sm:size-12 rounded-full border border-border flex items-center justify-center transition-all group-hover:scale-105",
                            isGlass ? "bg-surface text-foam border-foam shadow-lg shadow-foam/10" : "bg-surface text-subtext"
                        )}>
                            <Layers size={18} />
                        </div>
                        <span className="text-[9px] sm:text-[10px] font-bold text-subtext">
                            {isGlass ? 'Glass' : 'Solid'}
                        </span>
                    </div>
                </div>

                <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
                    <div className="space-y-1.5">
                        <div className="flex justify-between text-[10px] font-bold text-subtext px-1">
                            <span>Brightness</span><span>80%</span>
                        </div>
                        <div className="h-2 bg-surface rounded-full overflow-hidden border border-white/5">
                            <div className="h-full w-[80%] bg-text rounded-full"></div>
                        </div>
                    </div>
                    <div className="space-y-1.5">
                         <div className="flex justify-between text-[10px] font-bold text-subtext px-1">
                            <span>Volume</span><span>42%</span>
                        </div>
                        <div className="h-2 bg-surface rounded-full overflow-hidden border border-white/5">
                            <div className="h-full w-[42%] bg-foam rounded-full"></div>
                        </div>
                    </div>
                </div>

                <div className="pt-3 sm:pt-4 border-t border-border flex justify-between items-center">
                    <button className="p-2 rounded-lg hover:bg-surface text-subtext hover:text-text transition-colors">
                        <Settings size={18} />
                    </button>
                    <div className="flex gap-2">
                        <button className="p-2 rounded-lg bg-surface border border-border text-gold hover:border-gold hover:bg-gold/10 transition-colors" title="Lock">
                            <Lock size={18} />
                        </button>
                        <button className="p-2 rounded-lg bg-surface border border-border text-iris hover:border-iris hover:bg-iris/10 transition-colors" title="Log Out">
                            <LogOut size={18} />
                        </button>
                        <button 
                            onClick={handleShutdown}
                            className="p-2 rounded-lg bg-love/10 border border-love/50 text-love hover:bg-love hover:text-background transition-colors shadow-lg shadow-love/10" 
                            title="Shutdown"
                        >
                            <Power size={18} />
                        </button>
                    </div>
                </div>
             </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div className={cn(
        "sm:hidden fixed inset-0 z-[55] transition-all duration-300",
        isMobileNavOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      )}>
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMobileNavOpen(false)} />
        <div className={cn(
          "absolute top-14 left-2 right-2 bg-surface/95 backdrop-blur-xl border border-border rounded-2xl shadow-2xl p-3 transition-all duration-300 origin-top",
          isMobileNavOpen ? "scale-100 translate-y-0" : "scale-95 -translate-y-4"
        )}>
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-left",
                    item.color,
                    isActive 
                      ? cn(item.activeBg, "border border-white/10 font-bold", item.borderColor)
                      : "hover:bg-surface/60 opacity-70 hover:opacity-100"
                  )}
                >
                  <Icon size={18} strokeWidth={isActive ? 2.5 : 2} />
                  <span className="font-mono text-sm">{item.label}</span>
                  {isActive && <span className="ml-auto text-[10px] font-mono opacity-60">●</span>}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="relative z-40 flex-1 p-2 sm:p-4 min-h-0 overflow-hidden">
        {children}
      </main>
    </div>
  );
};