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
    <div className="h-full flex items-center justify-center p-4">
        <WindowFrame className="w-full max-w-3xl bg-[#0d1016]/95 border-border shadow-2xl min-h-[500px]" title="devnolife@arch: ~/contact" icon={<TerminalSquare size={14} />}>
            
            {/* Header / Intro */}
            <div className="bg-[#14181d] border-b border-border p-6 flex flex-col gap-4">
                <div className="flex items-center gap-3">
                    <div className="size-16 rounded-full bg-gradient-to-br from-highlight to-iris p-[2px] group hover:scale-105 transition-transform duration-300">
                        <div className="size-full rounded-full bg-background flex items-center justify-center group-hover:bg-background/80 transition-colors">
                            <TerminalSquare size={32} className="text-text group-hover:text-highlight transition-colors" />
                        </div>
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-text">init_contact_protocol.sh</h2>
                        <p className="text-subtext font-mono text-sm flex items-center gap-1">
                             Establish secure connection...
                             <span className="w-1.5 h-3 bg-subtext animate-blink inline-block"></span>
                        </p>
                    </div>
                </div>
            </div>

            {/* Terminal Form */}
            <div className="p-8 font-mono">
                {formState === 'sent' ? (
                    <div className="flex flex-col items-center justify-center h-64 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="size-16 rounded-full bg-pine/20 flex items-center justify-center text-pine animate-pulse">
                            <CheckCircle2 size={40} />
                        </div>
                        <h3 className="text-xl font-bold text-pine">Transmission Successful</h3>
                        <p className="text-subtext text-center max-w-md">Your message has been encrypted and dispatched to the server. Estimated response time: &lt; 24h.</p>
                        <button 
                            onClick={() => setFormState('idle')}
                            className="mt-4 px-4 py-2 bg-surface border border-border rounded text-sm hover:border-highlight hover:text-highlight hover:bg-white/5 transition-all active:scale-95"
                        >
                            Reset Protocol
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                        <div className="group">
                            <label className="text-xs font-bold text-subtext mb-2 group-focus-within:text-highlight transition-colors flex items-center gap-1.5 cursor-pointer">
                                <span>&gt; set_variable: <span className="text-text">sender_identity</span></span>
                                <span className="w-1.5 h-3 bg-highlight animate-blink opacity-0 group-focus-within:opacity-100 transition-opacity"></span>
                            </label>
                            <input 
                                required
                                type="text" 
                                placeholder="Enter your name..."
                                onChange={handleInput}
                                className="w-full bg-[#1c2127] border border-border rounded p-3 text-text focus:outline-none focus:border-highlight focus:ring-1 focus:ring-highlight/50 transition-all placeholder:text-muted hover:border-border/80"
                            />
                        </div>

                        <div className="group">
                            <label className="text-xs font-bold text-subtext mb-2 group-focus-within:text-highlight transition-colors flex items-center gap-1.5 cursor-pointer">
                                <span>&gt; set_variable: <span className="text-text">return_address</span></span>
                                <span className="w-1.5 h-3 bg-highlight animate-blink opacity-0 group-focus-within:opacity-100 transition-opacity"></span>
                            </label>
                            <input 
                                required
                                type="email" 
                                placeholder="Enter your email..."
                                onChange={handleInput}
                                className="w-full bg-[#1c2127] border border-border rounded p-3 text-text focus:outline-none focus:border-highlight focus:ring-1 focus:ring-highlight/50 transition-all placeholder:text-muted hover:border-border/80"
                            />
                        </div>

                        <div className="group">
                            <label className="text-xs font-bold text-subtext mb-2 group-focus-within:text-highlight transition-colors flex items-center gap-1.5 cursor-pointer">
                                <span>&gt; set_variable: <span className="text-text">payload_content</span></span>
                                <span className="w-1.5 h-3 bg-highlight animate-blink opacity-0 group-focus-within:opacity-100 transition-opacity"></span>
                            </label>
                            <div className="relative">
                                <textarea 
                                    required
                                    rows={5}
                                    placeholder="Type your message here..."
                                    onChange={handleInput}
                                    className="w-full bg-[#1c2127] border border-border rounded p-3 text-text focus:outline-none focus:border-highlight focus:ring-1 focus:ring-highlight/50 transition-all placeholder:text-muted resize-none hover:border-border/80"
                                ></textarea>
                                <div className="absolute right-2 top-2 text-[10px] text-muted flex flex-col items-end pointer-events-none select-none">
                                    <span>01</span><span>02</span><span>03</span><span>04</span><span>05</span>
                                </div>
                            </div>
                        </div>

                        <div className="pt-2">
                            <button 
                                disabled={formState === 'sending'}
                                type="submit"
                                className="group relative w-full sm:w-auto flex items-center justify-center gap-2 bg-highlight/10 border border-highlight text-highlight hover:bg-highlight hover:text-background px-6 py-3 rounded font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_20px_rgba(137,180,250,0.3)] active:scale-95 hover:-translate-y-0.5"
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
            <div className="bg-highlight text-background px-4 py-1.5 text-[10px] font-mono flex justify-between items-center relative overflow-hidden group cursor-default transition-all duration-300 hover:brightness-110">
                <div className="flex items-center gap-2 z-10">
                    <span className="font-bold animate-pulse">-- INSERT --</span>
                    <span className="w-px h-3 bg-background/40 mx-2"></span>
                    <span className="opacity-80">master*</span>
                </div>

                <div className="flex items-center gap-4 z-10">
                     <div className="hidden sm:flex items-center gap-1.5 opacity-80">
                        <Wifi size={10} />
                        <span>CONNECTED</span>
                     </div>
                     <div className="flex gap-2">
                        <span>utf-8</span>
                        <span>ln {cursorStats.ln}, col {cursorStats.col}</span>
                     </div>
                </div>
            </div>
        </WindowFrame>
    </div>
  );
};