import React, { useState } from 'react';
import { WindowFrame } from '../components/ui';
import { TerminalSquare, Send, CheckCircle2, Wifi } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formState, setFormState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [cursorStats, setCursorStats] = useState({ ln: 1, col: 1 });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('sending');
    setTimeout(() => {
        setFormState('sent');
    }, 1500);
  };

  const handleInput = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const val = e.target.value;
    const lines = val.split('\n').length;
    const lastLineLen = val.split('\n').pop()?.length || 0;
    setCursorStats({ ln: lines, col: lastLineLen + 1 });
  };

  return (
    <div className="h-full flex items-center justify-center p-2 sm:p-4">
        <WindowFrame className="w-full max-w-full sm:max-w-xl md:max-w-2xl lg:max-w-3xl bg-[#0d1016]/95 border-border shadow-2xl min-h-[350px] sm:min-h-[450px] md:min-h-[500px]" title="devnolife@arch: ~/contact" icon={<TerminalSquare size={14} />}>
            
            {/* Header / Intro */}
            <div className="bg-[#14181d] border-b border-border p-3 sm:p-4 md:p-6 flex flex-col gap-3 sm:gap-4">
                <div className="flex items-center gap-2 sm:gap-3">
                    <div className="size-10 sm:size-12 md:size-16 rounded-full bg-gradient-to-br from-highlight to-iris p-[2px] group hover:scale-105 transition-transform duration-300 shrink-0">
                        <div className="size-full rounded-full bg-background flex items-center justify-center group-hover:bg-background/80 transition-colors">
                            <TerminalSquare className="size-5 sm:size-6 md:size-8 text-text group-hover:text-highlight transition-colors" />
                        </div>
                    </div>
                    <div className="min-w-0">
                        <h2 className="text-sm sm:text-base md:text-xl font-bold text-text truncate">init_contact_protocol.sh</h2>
                        <p className="text-subtext font-mono text-[11px] sm:text-xs md:text-sm flex items-center gap-1">
                             <span className="truncate">Establish secure connection...</span>
                             <span className="w-1.5 h-3 bg-subtext animate-blink inline-block shrink-0"></span>
                        </p>
                    </div>
                </div>
            </div>

            {/* Terminal Form */}
            <div className="p-3 sm:p-5 lg:p-8 font-mono">
                {formState === 'sent' ? (
                    <div className="flex flex-col items-center justify-center h-48 sm:h-56 md:h-64 gap-3 sm:gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="size-12 sm:size-14 md:size-16 rounded-full bg-pine/20 flex items-center justify-center text-pine animate-pulse">
                            <CheckCircle2 className="size-7 sm:size-8 md:size-10" />
                        </div>
                        <h3 className="text-base sm:text-lg md:text-xl font-bold text-pine">Transmission Successful</h3>
                        <p className="text-subtext text-center max-w-md text-xs sm:text-sm">Your message has been encrypted and dispatched to the server. Estimated response time: &lt; 24h.</p>
                        <button 
                            onClick={() => setFormState('idle')}
                            className="mt-2 sm:mt-4 px-3 sm:px-4 py-1.5 sm:py-2 bg-surface border border-border rounded text-xs sm:text-sm hover:border-highlight hover:text-highlight hover:bg-white/5 transition-all active:scale-95"
                        >
                            Reset Protocol
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:gap-5 lg:gap-6">
                        <div className="group">
                            <label className="text-[10px] sm:text-xs font-bold text-subtext mb-1.5 sm:mb-2 group-focus-within:text-highlight transition-colors flex items-center gap-1 sm:gap-1.5 cursor-pointer">
                                <span className="truncate">&gt; set_variable: <span className="text-text">sender_identity</span></span>
                                <span className="w-1.5 h-3 bg-highlight animate-blink opacity-0 group-focus-within:opacity-100 transition-opacity shrink-0"></span>
                            </label>
                            <input 
                                required
                                type="text" 
                                placeholder="Enter your name..."
                                onChange={handleInput}
                                className="w-full bg-[#1c2127] border border-border rounded p-2 sm:p-2.5 md:p-3 text-sm sm:text-base text-text focus:outline-none focus:border-highlight focus:ring-1 focus:ring-highlight/50 transition-all placeholder:text-muted hover:border-border/80"
                            />
                        </div>

                        <div className="group">
                            <label className="text-[10px] sm:text-xs font-bold text-subtext mb-1.5 sm:mb-2 group-focus-within:text-highlight transition-colors flex items-center gap-1 sm:gap-1.5 cursor-pointer">
                                <span className="truncate">&gt; set_variable: <span className="text-text">return_address</span></span>
                                <span className="w-1.5 h-3 bg-highlight animate-blink opacity-0 group-focus-within:opacity-100 transition-opacity shrink-0"></span>
                            </label>
                            <input 
                                required
                                type="email" 
                                placeholder="Enter your email..."
                                onChange={handleInput}
                                className="w-full bg-[#1c2127] border border-border rounded p-2 sm:p-2.5 md:p-3 text-sm sm:text-base text-text focus:outline-none focus:border-highlight focus:ring-1 focus:ring-highlight/50 transition-all placeholder:text-muted hover:border-border/80"
                            />
                        </div>

                        <div className="group">
                            <label className="text-[10px] sm:text-xs font-bold text-subtext mb-1.5 sm:mb-2 group-focus-within:text-highlight transition-colors flex items-center gap-1 sm:gap-1.5 cursor-pointer">
                                <span className="truncate">&gt; set_variable: <span className="text-text">payload_content</span></span>
                                <span className="w-1.5 h-3 bg-highlight animate-blink opacity-0 group-focus-within:opacity-100 transition-opacity shrink-0"></span>
                            </label>
                            <div className="relative">
                                <textarea 
                                    required
                                    rows={4}
                                    placeholder="Type your message here..."
                                    onChange={handleInput}
                                    className="w-full bg-[#1c2127] border border-border rounded p-2 sm:p-2.5 md:p-3 text-sm sm:text-base text-text focus:outline-none focus:border-highlight focus:ring-1 focus:ring-highlight/50 transition-all placeholder:text-muted resize-none hover:border-border/80"
                                ></textarea>
                                <div className="absolute right-2 top-2 text-[10px] text-muted hidden sm:flex flex-col items-end pointer-events-none select-none">
                                    <span>01</span><span>02</span><span>03</span><span>04</span>
                                </div>
                            </div>
                        </div>

                        <div className="pt-1 sm:pt-2">
                            <button 
                                disabled={formState === 'sending'}
                                type="submit"
                                className="group relative w-full sm:w-auto flex items-center justify-center gap-2 bg-highlight/10 border border-highlight text-highlight hover:bg-highlight hover:text-background px-4 sm:px-6 py-2.5 sm:py-3 rounded text-sm sm:text-base font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_20px_rgba(137,180,250,0.3)] active:scale-95 hover:-translate-y-0.5"
                            >
                                {formState === 'sending' ? (
                                    <>
                                        <span className="animate-spin">⟳</span> Executing...
                                    </>
                                ) : (
                                    <>
                                        <TerminalSquare size={18} /> EXECUTE SEND_MSG
                                    </>
                                )}
                            </button>
                            <p className="mt-2 text-[10px] text-subtext opacity-0 group-hover:opacity-100 transition-opacity">
                                * executing script with current user privileges...
                            </p>
                        </div>
                    </form>
                )}
            </div>

            {/* Footer Status */}
            <div className="bg-highlight text-background px-2 sm:px-4 py-1 sm:py-1.5 text-[9px] sm:text-[10px] font-mono flex justify-between items-center relative overflow-hidden group cursor-default transition-all duration-300 hover:brightness-110">
                <div className="flex items-center gap-1.5 sm:gap-2 z-10">
                    <span className="font-bold animate-pulse">-- INSERT --</span>
                    <span className="hidden xs:inline w-px h-3 bg-background/40 mx-1 sm:mx-2"></span>
                    <span className="hidden xs:inline opacity-80">master*</span>
                </div>

                <div className="flex items-center gap-2 sm:gap-4 z-10">
                     <div className="hidden sm:flex items-center gap-1.5 opacity-80">
                        <Wifi size={10} />
                        <span>CONNECTED</span>
                     </div>
                     <div className="flex gap-1.5 sm:gap-2">
                        <span className="hidden sm:inline">utf-8</span>
                        <span>ln {cursorStats.ln}, col {cursorStats.col}</span>
                     </div>
                </div>
            </div>
        </WindowFrame>
    </div>
  );
};