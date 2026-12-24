'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import { SITE_CONFIG } from '@/src/constants/seo';

const api = 'https://ai-customer-support-agent-nine.vercel.app/api';
const ownerId = 'usp_140281927985791494';
type Message = { from: 'You' | 'Assistant'; text: string };

// Never replay a message. A timed-out POST may already have reached support.
function retryTime(response: Response) {
  const hint = response.headers.get('Retry-After');
  if (hint && /^\d+$/.test(hint)) return Date.now() + Number(hint) * 1000;
  if (hint && Number.isFinite(Date.parse(hint))) return Date.parse(hint);
  return Date.now() + (response.status === 429 ? 60000 : 5000);
}

function MessageText({ text }: { text: string }) {
  // Keep emphasis and lists without inserting provider HTML into the page.
  return text.replace(/^#{1,3} /gm, '').replace(/^[-*] /gm, '• ').split(/(\*\*[^*]+\*\*)/g)
    .map((part, i) => i % 2 ? <strong key={i}>{part.slice(2, -2)}</strong> : part);
}

export default function SupportChat() {
  const panel = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const validUntil = useRef(0);
  const pending = useRef<AbortController | null>(null);
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<'loading' | 'ready' | 'offline' | 'disabled'>('loading');
  const [title, setTitle] = useState('MedocBills');
  const [messages, setMessages] = useState<Message[]>([]);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [retryAt, setRetryAt] = useState(0);

  useEffect(() => () => pending.current?.abort(), []);
  useEffect(() => {
    if (!retryAt) return;
    const timer = window.setInterval(() => {
      if (Date.now() >= retryAt) setRetryAt(0);
    }, 1000);
    return () => clearInterval(timer);
  }, [retryAt]);
  useEffect(() => {
    if (open && log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, open]);
  useEffect(() => {
    if (open && state === 'ready' && !panel.current?.querySelector('a:focus')) {
      input.current?.focus();
    }
  }, [open, state]);

  async function connect() {
    if (pending.current || retryAt || Date.now() < validUntil.current) return;
    setState('loading');
    const controller = new AbortController();
    pending.current = controller;
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch(`${api}/settings/get?ownerId=${ownerId}`, {
        signal: controller.signal, referrerPolicy: 'no-referrer',
      });
      if (!response.ok) {
        setRetryAt(retryTime(response));
        setState('offline');
        return;
      }
      const settings = await response.json();
      if (typeof settings?.isActive !== 'boolean') throw new Error('Missing chat status');
      validUntil.current = Date.now() + 300000;
      if (!settings.isActive) {
        setState('disabled');
        return;
      }
      if (typeof settings.chatbotName === 'string') setTitle(settings.chatbotName || 'MedocBills');
      const greeting = typeof settings.greetingMessage === 'string' && settings.greetingMessage;
      setMessages(current => current.length ? current : [{ from: 'Assistant', text: greeting || 'How can we help?' }]);
      setState('ready');
    } catch {
      setState('offline');
      setRetryAt(Date.now() + 5000);
    } finally {
      clearTimeout(timer);
      pending.current = null;
    }
  }

  async function send(event: FormEvent) {
    event.preventDefault();
    const message = input.current?.value.trim();
    if (!message || pending.current || retryAt || state !== 'ready') return;
    const controller = new AbortController();
    pending.current = controller;
    const timer = setTimeout(() => controller.abort(), 45000);
    setError('');
    setSending(true);
    input.current?.focus();
    let answer = '';
    try {
      const response = await fetch(api + '/chat', {
        method: 'POST', signal: controller.signal, referrerPolicy: 'no-referrer',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ownerId, message }),
      });
      if (!response.ok || !response.body) {
        setRetryAt(retryTime(response));
        throw new Error('Chat unavailable');
      }
      const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
      const thread: Message[] = [...messages, { from: 'You', text: message }];
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        answer += value;
        setMessages([...thread, { from: 'Assistant', text: answer }]);
      }
      if (!answer.trim()) throw new Error('Empty reply');
      if (input.current) input.current.value = '';
    } catch {
      setError(answer ? 'The reply was interrupted. Your question is still in the box.' :
        'No reply received. Your message may have reached support. Try again later or contact us directly.');
    } finally {
      clearTimeout(timer);
      pending.current = null;
      setSending(false);
    }
  }

  return <>
    <button className="support-launch" aria-label="Open support chat" aria-haspopup="dialog"
      aria-controls="support-panel" aria-expanded={open} ref={trigger}
      onClick={() => { panel.current?.showModal(); setOpen(true); void connect(); }}>
      <MessageCircle aria-hidden />
    </button>
    <dialog ref={panel} id="support-panel" aria-labelledby="support-title"
      onClose={() => { setOpen(false); trigger.current?.focus(); }}>
      <header><h2 id="support-title">{title} support</h2>
        <button aria-label="Close support chat" onClick={() => panel.current?.close()}><X aria-hidden /></button>
      </header>
      <p id="support-notice">Business questions only. Do not share patient, medical or claim information.</p>
      <div role="status">
        {state === 'loading' && 'Connecting to support…'}
        {state === 'disabled' && 'Chat is currently closed. Please contact us directly.'}
        {state === 'offline' && 'Chat is temporarily unavailable. You can still reach us below.'}
        {sending && 'Waiting for a reply…'}
        {error}
        {retryAt > 0 && ' Please wait before retrying.'}
      </div>
      {state === 'offline' && <button disabled={!!retryAt} onClick={connect}>Retry connection</button>}
      {state === 'ready' && <>
        <div ref={log} role="log" aria-label="Conversation" aria-busy={sending} tabIndex={0}>
          {messages.map(({ from, text }, i) => <p key={i}><strong>{from}</strong><br /><MessageText text={text} /></p>)}
        </div>
        <form onSubmit={send}>
          <input ref={input} aria-label="Message support" aria-describedby="support-notice" required
            readOnly={sending} autoComplete="off" placeholder="Ask a billing question" />
          <button disabled={sending || !!retryAt} aria-label="Send message"><Send size={19} aria-hidden /></button>
        </form>
      </>}
      <footer><a href={SITE_CONFIG.contact.phoneE164}>{SITE_CONFIG.contact.phoneDisplay}</a>
        <a href="/contactus" onClick={() => panel.current?.close()}>Contact us</a></footer>
    </dialog>
  </>;
}
