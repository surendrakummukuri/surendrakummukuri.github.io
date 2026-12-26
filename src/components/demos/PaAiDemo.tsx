import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Circle, KeyRound, Mic, Send, StickyNote, Trash2 } from 'lucide-react';

interface Message {
  id: number;
  sender: 'user' | 'bot';
  text: string;
  time: string;
  actions?: string[];
  provider?: string;
}

interface TaskItem {
  id: number;
  text: string;
  done: boolean;
  priority?: 'high' | 'normal' | 'low';
  due?: string;
}

interface NoteItem {
  id: number;
  text: string;
  tag?: string;
  time: string;
}

const STORAGE_TASKS = 'paai_demo_tasks_v2';
const STORAGE_NOTES = 'paai_demo_notes_v2';
const SESSION_KEY = 'paai_demo_gemini_key';

function safeArithmetic(expr: string): string | null {
  const cleaned = expr.replace(/[^0-9+\-*/().\s]/g, '');
  if (!cleaned.trim() || !/[0-9]/.test(cleaned)) return null;
  try {
    const tokens = cleaned.match(/\d+(?:\.\d+)?|[+\-*/()]/g);
    if (!tokens) return null;
    let pos = 0;

    const parseExpr = (): number => {
      let left = parseTerm();
      while (tokens[pos] === '+' || tokens[pos] === '-') {
        const op = tokens[pos++];
        const right = parseTerm();
        left = op === '+' ? left + right : left - right;
      }
      return left;
    };

    const parseTerm = (): number => {
      let left = parseFactor();
      while (tokens[pos] === '*' || tokens[pos] === '/') {
        const op = tokens[pos++];
        const right = parseFactor();
        left = op === '*' ? left * right : left / right;
      }
      return left;
    };

    const parseFactor = (): number => {
      if (tokens[pos] === '(') {
        pos++;
        const value = parseExpr();
        if (tokens[pos] === ')') pos++;
        return value;
      }
      if (tokens[pos] === '-') {
        pos++;
        return -parseFactor();
      }
      const num = Number(tokens[pos++]);
      if (Number.isNaN(num)) throw new Error('NaN');
      return num;
    };

    const result = parseExpr();
    if (!Number.isFinite(result) || pos !== tokens.length) return null;
    return Number.isInteger(result) ? String(result) : result.toFixed(4).replace(/\.?0+$/, '');
  } catch {
    return null;
  }
}

function convertUnits(text: string): string | null {
  const m = text
    .toLowerCase()
    .match(/(-?\d+(?:\.\d+)?)\s*(km|miles?|mi|kg|lbs?|lb|c|f|m|ft)\s+(?:to|in)\s+(km|miles?|mi|kg|lbs?|lb|c|f|m|ft)/);
  if (!m) return null;
  const val = parseFloat(m[1]);
  const norm: Record<string, string> = { mile: 'mi', miles: 'mi', lb: 'lb', lbs: 'lb' };
  const u1 = norm[m[2]] || m[2];
  const u2 = norm[m[3]] || m[3];
  const map: Record<string, (v: number) => string> = {
    'km->mi': (v) => `${(v * 0.621371).toFixed(2)} mi`,
    'mi->km': (v) => `${(v * 1.60934).toFixed(2)} km`,
    'kg->lb': (v) => `${(v * 2.20462).toFixed(2)} lb`,
    'lb->kg': (v) => `${(v * 0.453592).toFixed(2)} kg`,
    'c->f': (v) => `${((v * 9) / 5 + 32).toFixed(1)} °F`,
    'f->c': (v) => `${(((v - 32) * 5) / 9).toFixed(1)} °C`,
    'm->ft': (v) => `${(v * 3.28084).toFixed(2)} ft`,
    'ft->m': (v) => `${(v * 0.3048).toFixed(2)} m`,
  };
  const fn = map[`${u1}->${u2}`];
  return fn ? `${val} ${u1} = ${fn(val)}` : null;
}

export function PaAiDemo() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: 'bot',
      text: 'Hi Surendra! I’m PA AI v2. Talk naturally: "I need to review FastAPI docs tomorrow urgent", "remember that API uses port 8000", "18% of 4500", "50 km to miles", or connect your own Gemini key for live generative AI.',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      provider: 'local-nlu',
    },
  ]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [showKeyBox, setShowKeyBox] = useState(false);
  const [apiKey, setApiKey] = useState<string>(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY) || '';
    } catch {
      return '';
    }
  });
  const [tasks, setTasks] = useState<TaskItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_TASKS);
      return saved
        ? (JSON.parse(saved) as TaskItem[])
        : [
            { id: 1, text: 'Claim free student .me domain', done: false, priority: 'high', due: 'today' },
            { id: 2, text: 'Review ShopKart SQL indexes', done: true, priority: 'normal' },
          ];
    } catch {
      return [];
    }
  });
  const [notes, setNotes] = useState<NoteItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_NOTES);
      return saved
        ? (JSON.parse(saved) as NoteItem[])
        : [{ id: 1, text: 'PA AI supports Gemini, Groq/OpenAI & Ollama', tag: 'dev', time: 'Saved' }];
    } catch {
      return [];
    }
  });

  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_TASKS, JSON.stringify(tasks));
    } catch {
      // ignore
    }
  }, [tasks]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_NOTES, JSON.stringify(notes));
    } catch {
      // ignore
    }
  }, [notes]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const nowTime = () =>
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const saveApiKey = (val: string) => {
    setApiKey(val);
    try {
      if (val.trim()) sessionStorage.setItem(SESSION_KEY, val.trim());
      else sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore
    }
  };

  const askGeminiDirectly = async (
    text: string,
    history: Message[]
  ): Promise<{ reply: string; provider: string } | null> => {
    const key = apiKey.trim();
    if (!key) return null;
    try {
      const openTasks = tasks
        .filter((t) => !t.done)
        .map((t) => `- [#${t.id}] ${t.text} (${t.priority || 'normal'})`)
        .join('\n');
      const noteText = notes
        .slice(0, 6)
        .map((n) => `- ${n.text}`)
        .join('\n');
      const systemPrompt = `You are PA AI, a calm, sharp personal assistant built by Surendra Kummukuri.\nOpen tasks:\n${openTasks || '(none)'}\nNotes:\n${noteText || '(none)'}`;
      const contents = history.slice(-6).map((m) => ({
        role: m.sender === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }],
      }));
      contents.push({ role: 'user', parts: [{ text }] });

      const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(key)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: systemPrompt }] },
            contents,
          }),
        }
      );
      if (!resp.ok) {
        return { reply: `Gemini returned HTTP ${resp.status}. Check your API key.`, provider: 'gemini:error' };
      }
      const data = await resp.json();
      const out = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (typeof out === 'string' && out.trim()) {
        return { reply: out.trim(), provider: 'gemini-2.5-flash' };
      }
      return null;
    } catch {
      return { reply: 'Could not reach Gemini API from browser.', provider: 'gemini:error' };
    }
  };

  const sendMessage = async (raw?: string) => {
    const text = (raw ?? input).trim();
    if (!text || busy) return;

    const userMsg: Message = { id: Date.now(), sender: 'user', text, time: nowTime() };
    const lower = text.toLowerCase();
    setMessages((prev) => [...prev, userMsg]);
    setInput('');

    if (lower === 'clear') {
      setMessages([
        {
          id: Date.now() + 1,
          sender: 'bot',
          text: 'Chat cleared. Your saved tasks and notes are still intact!',
          time: nowTime(),
          provider: 'local-nlu',
        },
      ]);
      return;
    }

    let reply = '';
    const actions: string[] = [];
    let provider = 'local-nlu';

    const taskMatch = text.match(/^(?:remind me to|add task|task:|i need to|don'?t forget to|todo:?)\s+(.+)$/i);
    const noteMatch = text.match(/^(?:note:|save note:?|remember that|keep in mind that|jot down)\s+(.+)$/i);
    const pctMatch = lower.match(/(\d+(?:\.\d+)?)\s*%\s*of\s*(\d+(?:\.\d+)?)/);
    const calcMatch = lower.match(/^(?:calc(?:ulate)?|what'?s|compute)\s+([0-9+\-*/().%\s]+)\??$/);
    const unitAns = convertUnits(text);

    if (taskMatch) {
      const taskText = taskMatch[1].trim();
      const priority: TaskItem['priority'] = /urgent|asap|important|high priority/i.test(taskText)
        ? 'high'
        : /later|someday|low/i.test(taskText)
        ? 'low'
        : 'normal';
      const dueMatch = taskText.match(/\b(today|tomorrow|tonight|monday|tuesday|wednesday|thursday|friday|\d{1,2}(?::\d{2})?\s?(?:am|pm))\b/i);
      const due = dueMatch ? dueMatch[1].toLowerCase() : '';
      const nextId = tasks.length ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;
      setTasks((prev) => [{ id: nextId, text: taskText, done: false, priority, due }, ...prev]);
      actions.push(`Added task #${nextId}`);
      reply = `Saved task #${nextId}: "${taskText}" (${priority}${due ? `, due ${due}` : ''}). Synced to Web UI & Telegram mirror.`;
    } else if (noteMatch) {
      const noteText = noteMatch[1].trim();
      const tag = /api|sql|python|git|code|fastapi/i.test(noteText) ? 'dev' : 'general';
      const nextId = notes.length ? Math.max(...notes.map((n) => n.id)) + 1 : 1;
      setNotes((prev) => [{ id: nextId, text: noteText, tag, time: nowTime() }, ...prev]);
      actions.push(`Saved note #${nextId}`);
      reply = `Saved note #${nextId} (#${tag}): "${noteText}".`;
    } else if (pctMatch) {
      const p = parseFloat(pctMatch[1]);
      const tot = parseFloat(pctMatch[2]);
      const ans = ((p / 100) * tot).toLocaleString(undefined, { maximumFractionDigits: 2 });
      actions.push(`Calc: ${ans}`);
      reply = `${p}% of ${tot} = ${ans}`;
    } else if (unitAns) {
      actions.push('Converted');
      reply = unitAns;
    } else if (calcMatch || /^[0-9][0-9+\-*/().%\s]+[0-9)]$/.test(lower)) {
      const expr = calcMatch ? calcMatch[1] : lower;
      const ans = safeArithmetic(expr);
      if (ans !== null) {
        actions.push(`Calc: ${ans}`);
        reply = `${expr.trim()} = ${ans}`;
      }
    } else if (lower.includes('summary') || lower === 'tasks' || lower === 'todo' || lower.includes('schedule')) {
      const openCount = tasks.filter((t) => !t.done).length;
      const doneCount = tasks.length - openCount;
      actions.push('Checked summary');
      reply = `Summary: ${openCount} open task(s), ${doneCount} completed, and ${notes.length} note(s).`;
    } else if (lower.includes('time') || lower.includes('date')) {
      reply = `Current local time: ${new Date().toLocaleString()}.`;
    } else if (lower.includes('fastapi')) {
      reply = 'FastAPI is a fast Python framework with automatic Swagger docs (/docs), Pydantic validation, and async support — powering ShopKart, PA AI, and Resume Builder.';
    } else if (apiKey.trim()) {
      setBusy(true);
      const llm = await askGeminiDirectly(text, messages);
      setBusy(false);
      if (llm) {
        reply = llm.reply;
        provider = llm.provider;
      }
    }

    if (!reply) {
      reply = `Got it: "${text}". In local NLU mode I handle natural tasks, notes, percentages, unit conversions, safe math & summaries. Click the key icon above to connect your own Gemini key right in your browser (session-only).`;
    }

    setMessages((prev) => [
      ...prev,
      { id: Date.now() + 1, sender: 'bot', text: reply, time: nowTime(), actions, provider },
    ]);
  };

  const handleVoice = () => {
    const win = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        onresult: (ev: { results: { 0: { 0: { transcript: string } } } }) => void;
        start: () => void;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        onresult: (ev: { results: { 0: { 0: { transcript: string } } } }) => void;
        start: () => void;
      };
    };
    const SR = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SR) return;
    const rec = new SR();
    rec.lang = 'en-IN';
    rec.onresult = (ev) => sendMessage(ev.results[0][0].transcript);
    rec.start();
  };

  const quickPrompts = [
    'I need to deploy FastAPI tomorrow urgent',
    'remember that PA AI uses tool calling',
    '18% of 4500',
    '50 km to miles',
    'summary',
  ];

  const hasSpeech =
    typeof window !== 'undefined' &&
    ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window);

  return (
    <div className="grid h-full grid-cols-1 gap-5 text-slate-100 lg:grid-cols-12">
      {/* Main Web Chat */}
      <div className="flex flex-col rounded-xl border border-white/10 bg-[#0b101c]/90 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3">
          <div>
            <h4 className="text-sm font-semibold text-white">PA AI v2 · Web UI</h4>
            <p className="font-mono text-[10px] text-slate-400">
              {apiKey.trim()
                ? 'Live Gemini 2.5 Flash (your session key)'
                : 'Smart local NLU + tool calling'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowKeyBox((v) => !v)}
              title="Connect your own Gemini API key (session only)"
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[10px] transition ${
                apiKey.trim()
                  ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                  : 'border-white/15 bg-white/[0.04] text-slate-300 hover:bg-white/10'
              }`}
            >
              <KeyRound size={11} />
              <span>{apiKey.trim() ? 'Gemini Live' : 'API Key'}</span>
            </button>
            <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
              Online
            </span>
          </div>
        </div>

        {showKeyBox && (
          <div className="flex items-center gap-2 border-b border-white/10 bg-black/25 px-4 py-2.5">
            <input
              type="password"
              value={apiKey}
              onChange={(e) => saveApiKey(e.target.value)}
              placeholder="Paste your Gemini API key (stored in browser session only)"
              className="flex-1 rounded-lg border border-white/10 bg-white/[0.06] px-2.5 py-1.5 text-[11px] text-white outline-none focus:border-[#3b82f6]"
            />
            {apiKey && (
              <button
                type="button"
                onClick={() => saveApiKey('')}
                className="rounded-lg border border-white/10 px-2 py-1 text-[10px] text-slate-300 hover:bg-white/10"
              >
                Clear
              </button>
            )}
          </div>
        )}

        <div className="flex-1 space-y-3 overflow-y-auto p-4" style={{ maxHeight: 300 }}>
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-[#3b82f6] text-white'
                    : 'border border-white/10 bg-white/[0.05] text-slate-200'
                }`}
              >
                {msg.actions && msg.actions.length > 0 && (
                  <div className="mb-1.5 flex flex-wrap gap-1">
                    {msg.actions.map((a) => (
                      <span
                        key={a}
                        className="rounded-full bg-emerald-500/20 px-2 py-0.5 font-mono text-[9px] text-emerald-300"
                      >
                        ✓ {a}
                      </span>
                    ))}
                  </div>
                )}
                <p className="whitespace-pre-wrap">{msg.text}</p>
                <p className="mt-1 text-right font-mono text-[9px] opacity-60">
                  {msg.provider ? `${msg.provider} · ` : ''}
                  {msg.time}
                </p>
              </div>
            </div>
          ))}
          {busy && (
            <div className="text-xs italic text-slate-400">Thinking…</div>
          )}
          <div ref={endRef} />
        </div>

        {/* Quick prompts */}
        <div className="flex flex-wrap gap-1.5 border-t border-white/[0.07] px-3 pt-2.5">
          {quickPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => sendMessage(prompt)}
              className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10px] text-slate-300 transition hover:border-[#3b82f6] hover:text-white"
            >
              {prompt}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
          className="flex gap-2 p-3"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Talk naturally to PA AI..."
            className="flex-1 rounded-lg border border-white/10 bg-white/[0.05] px-3 py-2 text-xs text-white placeholder-slate-400 outline-none focus:border-[#3b82f6]"
          />
          {hasSpeech && (
            <button
              type="button"
              onClick={handleVoice}
              title="Voice input"
              className="inline-flex items-center justify-center rounded-lg border border-white/15 px-3 text-slate-200 transition hover:bg-white/10"
            >
              <Mic size={14} />
            </button>
          )}
          <button
            type="submit"
            disabled={busy}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#3b82f6] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#2563eb] disabled:opacity-50"
          >
            <Send size={13} />
            Send
          </button>
        </form>
      </div>

      {/* Synced Tasks, Notes & Telegram Mirror */}
      <div className="flex flex-col gap-4 lg:col-span-5">
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">
            Synced Tasks ({tasks.filter((t) => !t.done).length} open)
          </h4>
          <div className="max-h-[165px] space-y-2 overflow-y-auto pr-1">
            {tasks.length === 0 ? (
              <p className="text-xs text-slate-500">No tasks yet.</p>
            ) : (
              tasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-center justify-between gap-2 rounded-lg border border-white/8 bg-[#0b101c]/70 px-3 py-2"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setTasks((prev) =>
                        prev.map((t) => (t.id === task.id ? { ...t, done: !t.done } : t))
                      )
                    }
                    className="flex min-w-0 items-center gap-2 text-left"
                  >
                    {task.done ? (
                      <CheckCircle2 size={14} className="shrink-0 text-emerald-400" />
                    ) : (
                      <Circle size={14} className="shrink-0 text-slate-500" />
                    )}
                    <span
                      className={`truncate text-xs ${
                        task.done ? 'text-slate-500 line-through' : 'text-slate-200'
                      }`}
                    >
                      {task.text}
                      {task.due && !task.done ? ` · ${task.due}` : ''}
                    </span>
                  </button>
                  <div className="flex shrink-0 items-center gap-1.5">
                    {task.priority === 'high' && !task.done && (
                      <span className="rounded bg-rose-500/20 px-1.5 py-0.5 font-mono text-[8px] text-rose-300">
                        HIGH
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => setTasks((prev) => prev.filter((t) => t.id !== task.id))}
                      aria-label={`Delete task ${task.text}`}
                      className="text-slate-500 hover:text-rose-300"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="flex-1 rounded-xl border border-[#229ED9]/30 bg-[#0e1e2e]/70 p-4">
          <div className="mb-3 flex items-center justify-between">
            <h4 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#7dd3fc]">
              <StickyNote size={13} />
              Telegram Notes Mirror
            </h4>
            <span className="font-mono text-[9px] text-[#7dd3fc]/70">Synced</span>
          </div>
          <div className="max-h-[165px] space-y-2 overflow-y-auto pr-1">
            {notes.length === 0 ? (
              <p className="text-xs text-slate-400">Type "remember that ..." in chat.</p>
            ) : (
              notes.map((note) => (
                <div
                  key={note.id}
                  className="flex items-start justify-between gap-2 rounded-lg border border-[#229ED9]/20 bg-black/20 px-3 py-2"
                >
                  <div>
                    <p className="text-xs text-slate-100">{note.text}</p>
                    <p className="mt-0.5 font-mono text-[9px] text-[#7dd3fc]/60">
                      {note.tag ? `#${note.tag} · ` : ''}
                      {note.time}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setNotes((prev) => prev.filter((n) => n.id !== note.id))}
                    aria-label={`Delete note ${note.text}`}
                    className="text-slate-400 hover:text-rose-300"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
