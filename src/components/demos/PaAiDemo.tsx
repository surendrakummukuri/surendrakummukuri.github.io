import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Circle, Send, StickyNote, Trash2 } from 'lucide-react';

interface Message {
  id: number;
  sender: 'user' | 'bot';
  text: string;
  time: string;
}

interface TaskItem {
  id: number;
  text: string;
  done: boolean;
}

interface NoteItem {
  id: number;
  text: string;
  time: string;
}

const STORAGE_TASKS = 'paai_demo_tasks_v1';
const STORAGE_NOTES = 'paai_demo_notes_v1';

function safeArithmetic(expr: string): string | null {
  const cleaned = expr.replace(/[^0-9+\-*/().\s]/g, '');
  if (!cleaned.trim() || !/[0-9]/.test(cleaned)) return null;
  try {
    // Tokenized safe math evaluator (no eval / Function constructor)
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

export function PaAiDemo() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: 'bot',
      text: 'Hi Surendra! I’m PA AI. Try: "remind me to push portfolio at 7pm", "note: FastAPI schema check", "calc 45 * 12", or "summary".',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [tasks, setTasks] = useState<TaskItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_TASKS);
      return saved
        ? (JSON.parse(saved) as TaskItem[])
        : [
            { id: 1, text: 'Deploy portfolio to GitHub Pages', done: false },
            { id: 2, text: 'Review ShopKart SQL indexes', done: true },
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
        : [{ id: 1, text: 'Add FastAPI Swagger link to README', time: 'Saved' }];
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

  const sendMessage = (raw?: string) => {
    const text = (raw ?? input).trim();
    if (!text) return;

    const userMsg: Message = { id: Date.now(), sender: 'user', text, time: nowTime() };
    const lower = text.toLowerCase();
    let reply = '';

    if (lower === 'clear') {
      setMessages([
        {
          id: Date.now() + 1,
          sender: 'bot',
          text: 'Chat cleared. Your saved tasks and notes are still intact!',
          time: nowTime(),
        },
      ]);
      setInput('');
      return;
    } else if (lower.startsWith('remind me to ') || lower.startsWith('add task ')) {
      const taskText = text.replace(/^(remind me to |add task )/i, '').trim();
      setTasks((prev) => [{ id: Date.now(), text: taskText, done: false }, ...prev]);
      reply = `Added task: "${taskText}". Synced to Web UI & Telegram bot mirror.`;
    } else if (lower.startsWith('note:') || lower.startsWith('note ')) {
      const noteText = text.replace(/^note[: ]+/i, '').trim();
      setNotes((prev) => [{ id: Date.now(), text: noteText, time: nowTime() }, ...prev]);
      reply = `Saved note: "${noteText}".`;
    } else if (lower.startsWith('calc ')) {
      const expr = text.slice(5);
      const ans = safeArithmetic(expr);
      reply = ans !== null ? `${expr.trim()} = ${ans}` : `Could not parse "${expr}". Try "calc (12 + 8) * 3".`;
    } else if (lower.includes('summary') || lower === 'tasks' || lower === 'todo') {
      const openCount = tasks.filter((t) => !t.done).length;
      const doneCount = tasks.filter((t) => t.done).length;
      reply = `Daily summary: ${openCount} open task(s), ${doneCount} completed, and ${notes.length} saved note(s).`;
    } else if (lower.includes('time') || lower.includes('date')) {
      reply = `Current local time: ${new Date().toLocaleString()}.`;
    } else if (lower.includes('help')) {
      reply =
        'Commands: "remind me to <task>", "note: <text>", "calc <expression>", "summary", "time", or "clear".';
    } else {
      reply = `Got it: "${text}". In production this routes through FastAPI to your AI logic + Telegram bot. Try "remind me to ...", "note: ...", or "calc ...".`;
    }

    const botMsg: Message = { id: Date.now() + 1, sender: 'bot', text: reply, time: nowTime() };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const quickPrompts = [
    'remind me to deploy portfolio tonight',
    'note: prepare FastAPI interview notes',
    'calc (250 * 4) + 125',
    'summary',
  ];

  return (
    <div className="grid h-full grid-cols-1 gap-5 text-slate-100 lg:grid-cols-12">
      {/* Main Web Chat */}
      <div className="flex flex-col rounded-xl border border-white/10 bg-[#0b101c]/90 lg:col-span-7">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <div>
            <h4 className="text-sm font-semibold text-white">PA AI · Web UI</h4>
            <p className="font-mono text-[10px] text-slate-400">
              Web UI → FastAPI → AI Logic → Telegram (browser simulation)
            </p>
          </div>
          <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
            Online
          </span>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-4" style={{ maxHeight: 310 }}>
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
                <p>{msg.text}</p>
                <p className="mt-1 text-right font-mono text-[9px] opacity-60">{msg.time}</p>
              </div>
            </div>
          ))}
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
            placeholder="Ask PA AI, add a reminder, note, or calc..."
            className="flex-1 rounded-lg border border-white/10 bg-white/[0.05] px-3 py-2 text-xs text-white placeholder-slate-400 outline-none focus:border-[#3b82f6]"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#3b82f6] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#2563eb]"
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
          <div className="max-h-[155px] space-y-2 overflow-y-auto pr-1">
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
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTasks((prev) => prev.filter((t) => t.id !== task.id))}
                    aria-label={`Delete task ${task.text}`}
                    className="text-slate-500 hover:text-rose-300"
                  >
                    <Trash2 size={12} />
                  </button>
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
          <div className="max-h-[155px] space-y-2 overflow-y-auto pr-1">
            {notes.length === 0 ? (
              <p className="text-xs text-slate-400">Type "note: your idea" in chat.</p>
            ) : (
              notes.map((note) => (
                <div
                  key={note.id}
                  className="flex items-start justify-between gap-2 rounded-lg border border-[#229ED9]/20 bg-black/20 px-3 py-2"
                >
                  <div>
                    <p className="text-xs text-slate-100">{note.text}</p>
                    <p className="mt-0.5 font-mono text-[9px] text-[#7dd3fc]/60">{note.time}</p>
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
