'use client';

import { useState, useRef, useEffect, useCallback, type ReactNode, type KeyboardEvent } from 'react';
import { cn } from '@/lib/utils';
import { TerminalNeofetch } from '@/app/TerminalNeofetch';

/* eslint-disable @typescript-eslint/no-explicit-any */

/* ─── Types ─── */
interface TerminalLine {
  id: number;
  type: 'command' | 'output';
  content: string | ReactNode;
  prompt?: string;
}

/* ─── Simulated file system ─── */
type FSNode =
  | { type: 'dir'; children: Record<string, FSNode> }
  | { type: 'file'; content: string };

const FS: FSNode = {
  type: 'dir',
  children: {
    '.config': {
      type: 'dir',
      children: {
        hypr: {
          type: 'dir',
          children: {
            'hyprland.conf': {
              type: 'file',
              content:
                '# Hyprland configuration\nmonitor=,preferred,auto,1\n\ninput {\n  kb_layout = us\n  follow_mouse = 1\n}\n\ngeneral {\n  gaps_in = 5\n  gaps_out = 10\n  border_size = 2\n  col.active_border = rgba(c6a0f6ff)\n}\n\ndecoration {\n  rounding = 12\n  blur {\n    enabled = true\n    size = 6\n  }\n}',
            },
          },
        },
        kitty: {
          type: 'dir',
          children: {
            'kitty.conf': {
              type: 'file',
              content:
                '# Kitty terminal\nfont_family      JetBrainsMono Nerd Font\nfont_size        12.0\nbackground_opacity 0.95\ntheme            Catppuccin-Mocha',
            },
          },
        },
        nvim: {
          type: 'dir',
          children: {
            'init.lua': {
              type: 'file',
              content:
                '-- Neovim config\nvim.g.mapleader = " "\n\nrequire("lazy").setup({\n  "catppuccin/nvim",\n  "nvim-treesitter/nvim-treesitter",\n  "neovim/nvim-lspconfig",\n  "hrsh7th/nvim-cmp",\n})',
            },
          },
        },
      },
    },
    projects: {
      type: 'dir',
      children: {
        'arch-portfolio': {
          type: 'dir',
          children: {
            'README.md': {
              type: 'file',
              content: '# Arch Portfolio\n\nArch Linux–inspired developer portfolio built with Next.js, React 19, and Tailwind CSS v4.\n\nFeatures:\n- Hyprland desktop simulation\n- GitHub integration\n- WakaTime coding stats\n- Spotify now-playing\n- Catppuccin Mocha theme',
            },
            'package.json': {
              type: 'file',
              content: '{\n  "name": "arch-portfolio",\n  "version": "1.0.0",\n  "scripts": {\n    "dev": "next dev --turbopack",\n    "build": "next build",\n    "start": "next start"\n  }\n}',
            },
          },
        },
        dotfiles: {
          type: 'dir',
          children: {
            'README.md': {
              type: 'file',
              content: '# Dotfiles\n\nHyprland + Caelestia rice configs for Arch Linux.\nIncludes: hyprland, waybar, kitty, nvim, zsh, rofi.',
            },
          },
        },
      },
    },
    '.zshrc': {
      type: 'file',
      content:
        '# ~/.zshrc\nexport ZSH="$HOME/.oh-my-zsh"\nZSH_THEME="powerlevel10k/powerlevel10k"\nplugins=(git zsh-autosuggestions zsh-syntax-highlighting)\nsource $ZSH/oh-my-zsh.sh\n\nalias vim="nvim"\nalias ls="eza --icons"\nalias cat="bat"\nalias grep="rg"',
    },
    '.gitconfig': {
      type: 'file',
      content: '[user]\n  name = devnolife\n  email = devnolife@arch\n[core]\n  editor = nvim\n[init]\n  defaultBranch = main',
    },
    'README.md': {
      type: 'file',
      content: '# devnolife\n\nSoftware Developer | Arch Linux Enthusiast\nBuilding things with TypeScript, Go, and Python.',
    },
  },
};

function resolvePath(cwd: string, input: string): string {
  if (!input || input === '~') return '~';
  if (input === '..') {
    if (cwd === '~') return '~';
    const parts = cwd.split('/');
    parts.pop();
    return parts.join('/') || '~';
  }
  if (input === '.') return cwd;
  if (input.startsWith('~/')) return input;
  if (input.startsWith('/')) return '~' + input;
  return cwd === '~' ? `~/${input}` : `${cwd}/${input}`;
}

function getNode(path: string): FSNode | null {
  const normalized = path.replace(/^~\/?/, '');
  if (!normalized) return FS;
  const parts = normalized.split('/').filter(Boolean);
  let current: FSNode = FS;
  for (const part of parts) {
    if (current.type !== 'dir' || !(part in current.children)) return null;
    current = current.children[part];
  }
  return current;
}

function listDir(path: string, showHidden: boolean): string {
  const node = getNode(path);
  if (!node || node.type !== 'dir') return `ls: cannot access '${path}': No such file or directory`;
  const entries = Object.keys(node.children)
    .filter((n) => showHidden || !n.startsWith('.'))
    .sort((a, b) => {
      const aDir = node.children[a].type === 'dir';
      const bDir = node.children[b].type === 'dir';
      if (aDir !== bDir) return aDir ? -1 : 1;
      return a.localeCompare(b);
    });
  if (entries.length === 0) return '(empty)';
  return entries
    .map((e) => {
      const isDir = node.children[e].type === 'dir';
      return isDir ? `${e}/` : e;
    })
    .join('  ');
}

function listDirLong(path: string, showHidden: boolean): string {
  const node = getNode(path);
  if (!node || node.type !== 'dir') return `ls: cannot access '${path}': No such file or directory`;
  const entries = Object.keys(node.children)
    .filter((n) => showHidden || !n.startsWith('.'))
    .sort();
  const lines = [`total ${entries.length}`];
  for (const name of entries) {
    const child = node.children[name];
    const isDir = child.type === 'dir';
    const size = isDir ? 4096 : (child as { content: string }).content.length;
    const perm = isDir ? 'drwxr-xr-x' : '-rw-r--r--';
    lines.push(`${perm}  devnolife devnolife  ${String(size).padStart(5)}  Mar 25  ${name}${isDir ? '/' : ''}`);
  }
  return lines.join('\n');
}

/* ─── Component ─── */
interface InteractiveTerminalProps {
  profile: any;
  className?: string;
}

export function InteractiveTerminal({ profile, className }: InteractiveTerminalProps) {
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [cwd, setCwd] = useState('~');
  const nextId = useRef(0);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const getId = useCallback(() => nextId.current++, []);

  const prompt = `${profile?.login ?? 'devnolife'}@arch:${cwd}`;

  // Auto-scroll on new output
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [lines]);

  // Initial neofetch
  useEffect(() => {
    setLines([
      { id: getId(), type: 'command', content: 'neofetch', prompt: `${profile?.login ?? 'devnolife'}@arch:~` },
      { id: getId(), type: 'output', content: <TerminalNeofetch profile={profile} /> },
    ]);
  }, [profile, getId]);

  const addOutput = useCallback(
    (content: string | ReactNode) => {
      setLines((prev) => [...prev, { id: getId(), type: 'output', content }]);
    },
    [getId],
  );

  const processCommand = useCallback(
    (raw: string) => {
      const trimmed = raw.trim();

      // Add command line
      setLines((prev) => [...prev, { id: getId(), type: 'command', content: trimmed, prompt }]);

      if (!trimmed) return;

      // Save to history
      setCmdHistory((prev) => [trimmed, ...prev.filter((c) => c !== trimmed)].slice(0, 50));
      setHistIdx(-1);

      const [cmd, ...args] = trimmed.split(/\s+/);
      const argStr = args.join(' ');

      switch (cmd) {
        case 'neofetch':
          addOutput(<TerminalNeofetch profile={profile} />);
          break;

        case 'help':
          addOutput(
            [
              'Available commands:',
              '',
              '  neofetch       System info display',
              '  help           Show this help',
              '  ls [-la]       List directory',
              '  cd <dir>       Change directory',
              '  cat <file>     Show file contents',
              '  pwd            Print working directory',
              '  whoami         Current user',
              '  uname [-a]     System information',
              '  date           Current date & time',
              '  uptime         System uptime',
              '  echo <text>    Print text',
              '  history        Command history',
              '  clear          Clear terminal',
            ].join('\n'),
          );
          break;

        case 'clear':
          setLines([]);
          return;

        case 'ls': {
          const showAll = args.includes('-a') || args.includes('-la') || args.includes('-al');
          const showLong = args.includes('-l') || args.includes('-la') || args.includes('-al');
          const dirArg = args.find((a) => !a.startsWith('-'));
          const target = dirArg ? resolvePath(cwd, dirArg) : cwd;
          addOutput(showLong ? listDirLong(target, showAll) : listDir(target, showAll));
          break;
        }

        case 'cd': {
          if (!argStr || argStr === '~') {
            setCwd('~');
            break;
          }
          const target = resolvePath(cwd, argStr);
          const node = getNode(target);
          if (!node) {
            addOutput(`cd: no such file or directory: ${argStr}`);
          } else if (node.type !== 'dir') {
            addOutput(`cd: not a directory: ${argStr}`);
          } else {
            setCwd(target);
          }
          break;
        }

        case 'cat': {
          if (!argStr) {
            addOutput('cat: missing file operand');
            break;
          }
          const target = resolvePath(cwd, argStr);
          const node = getNode(target);
          if (!node) {
            addOutput(`cat: ${argStr}: No such file or directory`);
          } else if (node.type === 'dir') {
            addOutput(`cat: ${argStr}: Is a directory`);
          } else {
            addOutput(node.content);
          }
          break;
        }

        case 'pwd':
          addOutput(cwd === '~' ? '/home/devnolife' : cwd.replace('~', '/home/devnolife'));
          break;

        case 'whoami':
          addOutput(profile?.login ?? 'devnolife');
          break;

        case 'uname':
          if (args.includes('-a')) {
            addOutput('Linux arch 6.12.1-arch1-1 #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux');
          } else {
            addOutput('Linux');
          }
          break;

        case 'date':
          addOutput(new Date().toString());
          break;

        case 'uptime':
          addOutput(' ' + new Date().toLocaleTimeString() + ' up 42 days, 3:14, 1 user, load average: 0.42, 0.38, 0.35');
          break;

        case 'echo':
          addOutput(argStr);
          break;

        case 'history':
          addOutput(cmdHistory.map((c, i) => `  ${String(i + 1).padStart(4)}  ${c}`).join('\n') || '(empty)');
          break;

        case 'pacman':
          if (args[0] === '-Syu') {
            addOutput(':: Synchronizing package databases...\nerror: you cannot perform this operation unless you are root.\n(hint: this is a portfolio, not a real terminal 😄)');
          } else {
            addOutput(`pacman: '${args.join(' ')}' - operation not supported in this terminal`);
          }
          break;

        case 'sudo':
          addOutput(`[sudo] password for devnolife: \nSorry, this is a portfolio terminal. No sudo for you! 🔒`);
          break;

        case 'rm':
          addOutput('rm: nice try 😏');
          break;

        case 'exit':
          addOutput('logout\nWhy would you leave? Stay a while! 👋');
          break;

        case 'vim':
        case 'nvim':
        case 'nano':
          addOutput(`${cmd}: opening editor... just kidding, this is a portfolio terminal 📝`);
          break;

        default:
          addOutput(`zsh: command not found: ${cmd}`);
      }
    },
    [cwd, profile, prompt, cmdHistory, addOutput, getId],
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        processCommand(input);
        setInput('');
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (cmdHistory.length > 0) {
          const newIdx = Math.min(histIdx + 1, cmdHistory.length - 1);
          setHistIdx(newIdx);
          setInput(cmdHistory[newIdx]);
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (histIdx > 0) {
          const newIdx = histIdx - 1;
          setHistIdx(newIdx);
          setInput(cmdHistory[newIdx]);
        } else {
          setHistIdx(-1);
          setInput('');
        }
      } else if (e.key === 'Tab') {
        e.preventDefault();
        // Simple tab completion for commands
        const partial = input.trim();
        if (!partial) return;
        const cmds = ['neofetch', 'help', 'ls', 'cd', 'cat', 'pwd', 'whoami', 'uname', 'date', 'uptime', 'echo', 'history', 'clear'];
        const match = cmds.filter((c) => c.startsWith(partial));
        if (match.length === 1) setInput(match[0] + ' ');
      } else if (e.key === 'l' && e.ctrlKey) {
        e.preventDefault();
        setLines([]);
      }
    },
    [input, cmdHistory, histIdx, processCommand],
  );

  return (
    <div
      ref={scrollRef}
      onClick={() => inputRef.current?.focus()}
      className={cn(
        'font-mono text-[11px] sm:text-xs md:text-sm text-text',
        'overflow-y-auto max-h-[500px] cursor-text select-text',
        className,
      )}
    >
      {/* Output lines */}
      {lines.map((line) =>
        line.type === 'command' ? (
          <div key={line.id} className="flex flex-wrap">
            <span className="text-highlight font-bold">{line.prompt}</span>
            <span className="text-pine mx-1">❯</span>
            <span className="text-text">{line.content as string}</span>
          </div>
        ) : (
          <div key={line.id} className="whitespace-pre-wrap mb-1">
            {line.content}
          </div>
        ),
      )}

      {/* Input prompt */}
      <div className="flex items-center">
        <span className="text-highlight font-bold shrink-0">{prompt}</span>
        <span className="text-pine mx-1 shrink-0">❯</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setHistIdx(-1);
          }}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent outline-none border-none text-text caret-highlight min-w-0"
          spellCheck={false}
          autoComplete="off"
          autoFocus
        />
      </div>
    </div>
  );
}
