import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Glassmorphism Window Frame
interface WindowFrameProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  icon?: React.ReactNode;
  controls?: boolean;
}

export const WindowFrame: React.FC<WindowFrameProps> = ({ 
  className, 
  children, 
  title, 
  icon,
  controls = true,
  ...props 
}) => {
  return (
    <div 
      className={cn(
        "flex flex-col bg-surface/[var(--window-opacity)] backdrop-blur-[var(--window-blur)] border border-border rounded-xl overflow-hidden shadow-xl transition-all duration-300 hover:border-highlight/30 hover:shadow-highlight/5 group",
        className
      )}
      {...props}
    >
      {(title || controls) && (
        <div className="flex items-center justify-between px-4 py-2 bg-black/20 border-b border-border shrink-0">
          <div className="flex items-center gap-2">
            {icon && <span className="text-subtext">{icon}</span>}
            {title && <span className="text-xs font-bold text-subtext font-mono tracking-wide">{title}</span>}
          </div>
          {controls && (
            <div className="flex items-center gap-1.5 opacity-60 group-hover:opacity-100 transition-opacity">
              <div className="w-2.5 h-2.5 rounded-full bg-love hover:bg-red-400 transition-colors cursor-pointer"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-gold hover:bg-yellow-300 transition-colors cursor-pointer"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-pine hover:bg-green-400 transition-colors cursor-pointer"></div>
            </div>
          )}
        </div>
      )}
      <div className="flex-1 overflow-auto min-h-0 relative">
        {children}
      </div>
    </div>
  );
};

export const Badge: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <span className={cn("px-2 py-0.5 rounded text-[10px] font-bold font-mono border", className)}>
    {children}
  </span>
);

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'ghost' }> = ({ 
  className, 
  variant = 'primary', 
  ...props 
}) => {
  return (
    <button 
      className={cn(
        "px-4 py-2 rounded-lg font-mono text-sm transition-all duration-200 flex items-center justify-center gap-2 active:scale-95",
        variant === 'primary' 
          ? "bg-highlight text-background hover:bg-highlight/90 font-bold hover:shadow-lg hover:shadow-highlight/20" 
          : "hover:bg-overlay text-text hover:text-white",
        className
      )}
      {...props}
    />
  );
};