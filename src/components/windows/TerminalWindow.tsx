'use client';
import { useState, useEffect, useRef, useCallback, KeyboardEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { parseCommand, TerminalLine } from '@/lib/terminal-commands';

const PROMPT = '$ malay_dev@axiom-os:~';

const WELCOME: TerminalLine[] = [
  { id: 'w0', type: 'system', content: '╔══════════════════════════════════════════════╗' },
  { id: 'w1', type: 'system', content: '║  AXIOM OS Terminal  v1.0.0                   ║' },
  { id: 'w2', type: 'system', content: '║  malay_dev — Full-Stack Developer            ║' },
  { id: 'w3', type: 'system', content: '║  Type "help" for available commands          ║' },
  { id: 'w4', type: 'system', content: '╚══════════════════════════════════════════════╝' },
  { id: 'w5', type: 'output', content: '' },
];

interface Props {
  onWindowOpen?: (id: string) => void;
}

export default function TerminalWindow({ onWindowOpen }: Props) {
  const [lines, setLines] = useState<TerminalLine[]>(WELCOME);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [isRunning, setIsRunning] = useState(false);

  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    requestAnimationFrame(() => {
      if (outputRef.current) {
        outputRef.current.scrollTop = outputRef.current.scrollHeight;
      }
    });
  }, []);

  useEffect(() => { scrollToBottom(); }, [lines, scrollToBottom]);

  const addLines = useCallback((newLines: TerminalLine[]) => {
    setLines(prev => [...prev, ...newLines]);
  }, []);

  const execCommand = useCallback(async (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    // Add input line
    const inputLine: TerminalLine = {
      id: `input-${Date.now()}`,
      type: 'input',
      content: `${PROMPT} ${trimmed}`,
    };
    setLines(prev => [...prev, inputLine]);
    setHistory(prev => [trimmed, ...prev.slice(0, 49)]);
    setHistoryIdx(-1);
    setInput('');

    const result = parseCommand(trimmed);

    // Handle actions
    if (result.action === 'clear') {
      setLines([]);
      return;
    }
    if (result.action?.startsWith('open:')) {
      const winId = result.action.split(':')[1];
      onWindowOpen?.(winId);
    }

    // Sync lines
    if (result.lines.length > 0) {
      addLines(result.lines);
    }

    // Async generator (e.g. run tests)
    if (result.isAsync && result.asyncGen) {
      setIsRunning(true);
      for await (const line of result.asyncGen) {
        setLines(prev => [...prev, line]);
        scrollToBottom();
        await new Promise(r => setTimeout(r, 0));
      }
      setIsRunning(false);
    }
  }, [addLines, onWindowOpen, scrollToBottom]);

  const handleKeyDown = useCallback((e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      if (!isRunning) execCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const newIdx = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(newIdx);
      setInput(history[newIdx] || '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const newIdx = Math.max(historyIdx - 1, -1);
      setHistoryIdx(newIdx);
      setInput(newIdx === -1 ? '' : history[newIdx]);
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  }, [execCommand, input, isRunning, history, historyIdx]);

  const getLineColor = (type: TerminalLine['type']) => {
    switch (type) {
      case 'input':   return 'var(--text)';
      case 'error':   return '#ff6b6b';
      case 'success': return 'var(--green)';
      case 'info':    return 'var(--blue)';
      case 'system':  return 'var(--green-dim)';
      default:        return 'var(--text-dim)';
    }
  };

  return (
    <div
      style={{
        display: 'flex', flexDirection: 'column', height: '100%',
        fontFamily: 'var(--font-mono)', fontSize: '12px',
        background: 'var(--bg-deep)',
      }}
      onClick={() => inputRef.current?.focus()}
    >
      {/* Output area */}
      <div
        ref={outputRef}
        className="allow-select"
        style={{
          flex: 1, overflowY: 'auto', padding: '16px',
          display: 'flex', flexDirection: 'column', gap: '2px',
        }}
      >
        <AnimatePresence initial={false}>
          {lines.map(line => (
            <motion.div
              key={line.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.08 }}
              style={{
                color: getLineColor(line.type),
                lineHeight: '1.6',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-all',
              }}
            >
              {line.html
                ? <span dangerouslySetInnerHTML={{ __html: line.content }} />
                : line.content
              }
            </motion.div>
          ))}
        </AnimatePresence>

        {isRunning && (
          <div style={{ color: 'var(--text-ghost)', fontSize: '11px' }}>
            <span style={{ marginRight: '6px' }}>⟳</span>running...
          </div>
        )}
      </div>

      {/* Input row */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '8px',
        padding: '10px 16px', borderTop: '1px solid var(--border)',
        background: 'rgba(5,20,12,0.5)',
      }}>
        <span style={{ color: 'var(--green)', flexShrink: 0, fontSize: '11px', textShadow: 'var(--bloom-text)' }}>
          {PROMPT}
        </span>
        <input
          ref={inputRef}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isRunning}
          style={{
            flex: 1, background: 'transparent', border: 'none', outline: 'none',
            color: 'var(--text)', fontFamily: 'var(--font-mono)', fontSize: '12px',
            caretColor: 'var(--green)', userSelect: 'text',
          }}
          placeholder={isRunning ? 'running...' : 'type a command or "help"'}
          spellCheck={false}
          autoComplete="off"
          autoFocus
        />
        <span className="cursor-blink" style={{ display: isRunning ? 'none' : 'inline-block' }} />
      </div>
    </div>
  );
}
