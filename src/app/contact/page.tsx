'use client';

import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Terminal,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  User,
  Mail,
  MessageSquare,
  GitBranch,
  MapPin,
  Globe,
  ExternalLink,
  Link2,
} from 'lucide-react';
import { WindowFrame, Button } from '@/components/ui';
import { cn } from '@/lib/utils';

type FormStatus = 'idle' | 'sending' | 'sent' | 'error';

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0, 0, 0.2, 1] as const } },
};

const CONTACT_INFO = [
  { icon: Mail, label: 'Email', value: 'devnolife@unismuh.ac.id', href: 'mailto:devnolife@unismuh.ac.id' },
  { icon: GitBranch, label: 'GitHub', value: 'github.com/devnolife', href: 'https://github.com/devnolife' },
  { icon: Link2, label: 'LinkedIn', value: 'devnolife', href: 'https://linkedin.com/in/devnolife' },
  { icon: Globe, label: 'Website', value: 'devnolife.dev', href: 'https://devnolife.dev' },
  { icon: MapPin, label: 'Location', value: 'Makassar, Indonesia', href: undefined },
];

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<FormStatus>('idle');

  const lineCount = message.split('\n').length;
  const colCount = (message.split('\n').at(-1)?.length ?? 0) + 1;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) throw new Error('Failed');
      setStatus('sent');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
    }
  }

  return (
    <div className="h-full overflow-y-auto p-3 sm:p-4 md:p-6">
      <motion.div
        className="mx-auto max-w-7xl"
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-12">
          {/* ═══ LEFT COLUMN: Info Cards ═══ */}
          <div className="flex flex-col gap-3 sm:gap-4 lg:col-span-5">
            {/* Header card */}
            <motion.div variants={fadeUp}>
              <WindowFrame title="cat ~/contact/README.md" icon={<Terminal className="w-4 h-4" />}>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-iris/20 text-iris">
                      <Send className="w-6 h-6" />
                    </div>
                    <div>
                      <h1 className="font-mono text-sm sm:text-base text-text font-semibold">
                        Let&apos;s Connect
                      </h1>
                      <p className="font-mono text-[10px] sm:text-xs text-muted">
                        # open a channel to devnolife
                      </p>
                    </div>
                  </div>

                  <div className="font-mono text-xs text-subtext leading-relaxed">
                    <span className="text-pine">$</span> echo &quot;Tertarik kolaborasi, punya pertanyaan, 
                    atau hanya ingin say hi? Kirim pesan dan saya akan merespons secepatnya.&quot;
                  </div>
                </div>
              </WindowFrame>
            </motion.div>

            {/* Contact links */}
            <motion.div variants={fadeUp}>
              <WindowFrame title="cat ~/.contact-info" icon={<Terminal className="w-4 h-4" />}>
                <div className="space-y-1">
                  {CONTACT_INFO.map(({ icon: Icon, label, value, href }) => (
                    <div key={label} className="group flex items-center gap-3 rounded-lg px-2 py-3 sm:py-2 transition-colors hover:bg-overlay/30 min-h-[2.75rem] active:bg-overlay/40">
                      <Icon className="w-4 h-4 text-muted shrink-0 group-hover:text-iris transition-colors" />
                      <div className="flex-1 min-w-0">
                        <div className="font-mono text-[10px] text-muted uppercase tracking-wider">{label}</div>
                        {href ? (
                          <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-xs text-highlight hover:underline flex items-center gap-1"
                          >
                            {value}
                            <ExternalLink className="w-2.5 h-2.5 opacity-50" />
                          </a>
                        ) : (
                          <span className="font-mono text-xs text-text">{value}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </WindowFrame>
            </motion.div>

            {/* Terminal-style availability */}
            <motion.div variants={fadeUp}>
              <WindowFrame title="systemctl status availability" icon={<Terminal className="w-4 h-4" />}>
                <div className="font-mono text-xs space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-pine animate-pulse" />
                    <span className="text-pine">● active (available)</span>
                  </div>
                  <div className="text-muted pl-4 space-y-0.5">
                    <div>Loaded: freelance &amp; collaboration</div>
                    <div>Active: <span className="text-pine">yes</span> since 2020</div>
                    <div>Response: within <span className="text-gold">24 hours</span></div>
                    <div>Timezone: WITA (UTC+8)</div>
                  </div>
                </div>
              </WindowFrame>
            </motion.div>
          </div>

          {/* ═══ RIGHT COLUMN: Form ═══ */}
          <motion.div variants={fadeUp} className="lg:col-span-7">
            <WindowFrame
              title="vim ~/contact/compose.msg"
              icon={<Terminal className="w-4 h-4" />}
              className="h-full"
            >
              <div className="space-y-4 sm:space-y-5">
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="flex items-center gap-1.5 font-mono text-xs sm:text-sm text-pine">
                      <User className="w-3.5 h-3.5" />
                      <span className="text-foam">{'>'}</span> set_variable:
                      <span className="text-gold">sender_identity</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="your_name"
                      disabled={status !== 'idle'}
                      className={cn(
                        'w-full rounded-lg border border-border bg-surface/80 px-3 py-2.5 sm:px-4 sm:py-3 min-h-[2.75rem]',
                        'font-mono text-sm text-text placeholder:text-muted',
                        'outline-none focus:ring-2 focus:ring-iris/40 transition-all',
                        'disabled:opacity-50',
                      )}
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="flex items-center gap-1.5 font-mono text-xs sm:text-sm text-pine">
                      <Mail className="w-3.5 h-3.5" />
                      <span className="text-foam">{'>'}</span> set_variable:
                      <span className="text-gold">return_address</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.tld"
                      disabled={status !== 'idle'}
                      className={cn(
                        'w-full rounded-lg border border-border bg-surface/80 px-3 py-2.5 sm:px-4 sm:py-3 min-h-[2.75rem]',
                        'font-mono text-sm text-text placeholder:text-muted',
                        'outline-none focus:ring-2 focus:ring-iris/40 transition-all',
                        'disabled:opacity-50',
                      )}
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label className="flex items-center gap-1.5 font-mono text-xs sm:text-sm text-pine">
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span className="text-foam">{'>'}</span> set_variable:
                      <span className="text-gold">payload_content</span>
                    </label>
                    <textarea
                      required
                      rows={8}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message here..."
                      disabled={status !== 'idle'}
                      className={cn(
                        'w-full rounded-lg border border-border bg-surface/80 px-3 py-2.5 sm:px-4 sm:py-3',
                        'font-mono text-sm text-text placeholder:text-muted',
                        'outline-none focus:ring-2 focus:ring-iris/40 transition-all resize-y min-h-[120px] sm:min-h-[160px]',
                        'disabled:opacity-50',
                      )}
                    />
                  </div>

                  {/* Submit */}
                  {status === 'sent' ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex items-center gap-3 rounded-lg border border-pine/30 bg-pine/10 p-4 font-mono text-sm text-pine"
                    >
                      <CheckCircle2 className="w-5 h-5 shrink-0" />
                      <div>
                        <div className="font-semibold">Transmission Successful</div>
                        <div className="text-xs text-pine/70 mt-0.5">Message delivered. You&apos;ll hear back within 24h.</div>
                      </div>
                    </motion.div>
                  ) : status === 'error' ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex items-center gap-3 rounded-lg border border-love/30 bg-love/10 p-4 font-mono text-sm text-love"
                    >
                      <AlertCircle className="w-5 h-5 shrink-0" />
                      <div>
                        <div className="font-semibold">Transmission Failed</div>
                        <div className="text-xs text-love/70 mt-0.5">Something went wrong. Please try again.</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setStatus('idle')}
                        className="ml-auto text-xs underline hover:text-love/80"
                      >
                        Retry
                      </button>
                    </motion.div>
                  ) : (
                    <Button
                      type="submit"
                      disabled={status === 'sending'}
                      className="w-full sm:w-auto min-h-[2.75rem]"
                    >
                      {status === 'sending' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Executing…
                        </>
                      ) : (
                        <>
                          <Terminal className="w-4 h-4" />
                          EXECUTE SEND_MSG
                        </>
                      )}
                    </Button>
                  )}
                </form>

                {/* Status bar */}
                <div
                  className={cn(
                    'flex items-center justify-between flex-wrap gap-y-1',
                    'rounded-lg border border-border bg-surface/60 px-3 py-1.5 sm:px-4 sm:py-2',
                    'font-mono text-[10px] sm:text-xs text-muted',
                  )}
                >
                  <span className="text-pine font-semibold">-- INSERT --</span>
                  <div className="flex items-center gap-3 sm:gap-4">
                    <span>master*</span>
                    <span>utf-8</span>
                    <span>
                      ln {lineCount}, col {colCount}
                    </span>
                  </div>
                </div>
              </div>
            </WindowFrame>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
