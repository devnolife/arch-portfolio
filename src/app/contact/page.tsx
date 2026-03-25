'use client';

import { useState, type FormEvent } from 'react';
import {
  Terminal,
  Send,
  Loader2,
  CheckCircle2,
  User,
  Mail,
  MessageSquare,
} from 'lucide-react';
import { WindowFrame, Button } from '@/components/ui';
import { cn } from '@/lib/utils';

type FormStatus = 'idle' | 'sending' | 'sent';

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
    // Simulate network request
    await new Promise((r) => setTimeout(r, 1800));
    setStatus('sent');
    setName('');
    setEmail('');
    setMessage('');
  }

  return (
    <div className="w-full max-w-2xl mx-auto p-3 sm:p-5 lg:p-8">
      <WindowFrame
        title="devnolife@arch: ~/contact"
        icon={<Terminal className="w-4 h-4" />}
      >
        <div className="space-y-6 sm:space-y-8">

          {/* ── Header ── */}
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-iris/20 text-iris">
              <Send className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h1 className="font-mono text-sm sm:text-base text-text font-semibold">
                ./init_contact_protocol.sh
              </h1>
              <p className="font-mono text-[10px] sm:text-xs text-muted">
                # open a channel to devnolife
              </p>
            </div>
          </div>

          {/* ── Form ── */}
          <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">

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
                  'w-full rounded-lg border border-border bg-surface/50 px-3 py-2 sm:px-4 sm:py-2.5',
                  'font-mono text-xs sm:text-sm text-text placeholder:text-muted',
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
                  'w-full rounded-lg border border-border bg-surface/50 px-3 py-2 sm:px-4 sm:py-2.5',
                  'font-mono text-xs sm:text-sm text-text placeholder:text-muted',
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
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message here..."
                disabled={status !== 'idle'}
                className={cn(
                  'w-full rounded-lg border border-border bg-surface/50 px-3 py-2 sm:px-4 sm:py-2.5',
                  'font-mono text-xs sm:text-sm text-text placeholder:text-muted',
                  'outline-none focus:ring-2 focus:ring-iris/40 transition-all resize-y min-h-[100px]',
                  'disabled:opacity-50',
                )}
              />
            </div>

            {/* Submit */}
            {status === 'sent' ? (
              <div className="flex items-center gap-2 font-mono text-sm text-pine">
                <CheckCircle2 className="w-5 h-5" />
                <span>Transmission Successful — message delivered.</span>
              </div>
            ) : (
              <Button
                type="submit"
                disabled={status === 'sending'}
                className="w-full sm:w-auto"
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

          {/* ── Status bar ── */}
          <div
            className={cn(
              'flex items-center justify-between flex-wrap gap-y-1',
              'rounded-lg border border-border bg-surface/30 px-3 py-1.5 sm:px-4 sm:py-2',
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
    </div>
  );
}
