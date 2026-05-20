'use client';
import { useEffect, useState } from 'react';
import { PROFILE } from '@/data/defaults';

export default function Taskbar({
  openWindows,
  minimized,
  onWindowClick,
}: {
  openWindows: string[];
  minimized: string[];
  onWindowClick: (id: string) => void;
}) {
  const [time, setTime] = useState('');
  const [uptime, setUptime] = useState('0:00:00');
  const [startTime] = useState(Date.now());

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', {
        hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
      }));

      const elapsed = Math.floor((Date.now() - startTime) / 1000);
      const h = Math.floor(elapsed / 3600);
      const m = Math.floor((elapsed % 3600) / 60);
      const s = elapsed % 60;
      setUptime(`${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [startTime]);

  const WINDOW_LABELS: Record<string, string> = {
    projects:    '⬡ PROJECTS',
    terminal:    '$ TERMINAL',
    about:       '◎ ABOUT',
    blog:        '✦ BLOG',
    filemanager: '⊟ FILES',
    contact:     '✉ CONTACT',
  };

  return (
    <div className="taskbar">
      {/* Logo */}
      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '11px',
          color: 'var(--green)',
          textShadow: 'var(--bloom-text)',
          letterSpacing: '0.12em',
          fontWeight: 600,
          marginRight: '8px',
          flexShrink: 0,
          padding: '4px 10px',
          border: '1px solid var(--border)',
          borderRadius: '4px',
          background: 'rgba(0,255,136,0.06)',
        }}
      >
        ◆ AXIOM
      </div>

      {/* Open app buttons */}
      <div className="taskbar-apps">
        {openWindows.map(id => (
          <button
            key={id}
            className={`taskbar-btn ${minimized.includes(id) ? 'minimized' : 'active'}`}
            onClick={() => onWindowClick(id)}
          >
            {WINDOW_LABELS[id] || id.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Status area */}
      <div className="taskbar-status">
        <span className="status-item">
          uptime <span className="term-green">{uptime}</span>
        </span>
        <span className="status-item" style={{ color: 'var(--green)', fontSize: '9px' }}>
          ● ONLINE
        </span>
        <span className="status-item live">{time}</span>
      </div>
    </div>
  );
}
