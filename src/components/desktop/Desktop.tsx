'use client';
import { useState, useCallback, useEffect, MouseEvent as RMouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Taskbar from './Taskbar';
import DesktopIcon from './DesktopIcon';
import ContextMenu from './ContextMenu';
import WindowFrame from '@/components/windows/WindowFrame';
import ProjectsWindow from '@/components/windows/ProjectsWindow';
import TerminalWindow from '@/components/windows/TerminalWindow';
import AboutWindow from '@/components/windows/AboutWindow';
import BlogWindow from '@/components/windows/BlogWindow';
import FileManagerWindow from '@/components/windows/FileManagerWindow';
import ContactWindow from '@/components/windows/ContactWindow';

/* ── Window definitions ──────────────────────────── */
const WINDOW_DEFS = [
  { id: 'projects',    label: 'Projects',     icon: '⬡',  emoji: '⬡',  defaultW: 720, defaultH: 520 },
  { id: 'terminal',    label: 'Terminal',     icon: '$',   emoji: '▸',  defaultW: 680, defaultH: 460 },
  { id: 'about',       label: 'About.md',     icon: '◎',  emoji: '◎',  defaultW: 660, defaultH: 540 },
  { id: 'blog',        label: 'Blog',         icon: '✦',  emoji: '✦',  defaultW: 780, defaultH: 560 },
  { id: 'filemanager', label: 'File Manager', icon: '⊟',  emoji: '⊟',  defaultW: 700, defaultH: 500 },
  { id: 'contact',     label: 'Contact',      icon: '✉',  emoji: '✉',  defaultW: 580, defaultH: 560 },
];

/* ── Desktop Icons layout ────────────────────────── */
const DESKTOP_ICONS = [
  { id: 'projects',    label: 'Projects',   icon: '⬡' },
  { id: 'terminal',    label: 'Terminal',   icon: '▸' },
  { id: 'about',       label: 'About',      icon: '◎' },
  { id: 'blog',        label: 'Blog',       icon: '✦' },
  { id: 'filemanager', label: 'Files',      icon: '⊟' },
  { id: 'contact',     label: 'Contact',    icon: '✉' },
];

interface WindowState {
  id: string;
  open: boolean;
  minimized: boolean;
  zIndex: number;
  x: number;
  y: number;
}

let zTop = 10;

function getInitialPosition(index: number, w: number, h: number) {
  const cols = 3;
  const row = Math.floor(index / cols);
  const col = index % cols;
  const offsetX = 120 + col * 40;
  const offsetY = 60 + row * 40;
  const centerX = Math.max(0, (window.innerWidth - w) / 2);
  const centerY = Math.max(0, (window.innerHeight - 44 - h) / 2);
  return {
    x: Math.min(centerX + offsetX - 60, window.innerWidth - w - 20),
    y: Math.max(0, Math.min(centerY + offsetY - 40, window.innerHeight - h - 60)),
  };
}

export default function Desktop() {
  const [windows, setWindows] = useState<WindowState[]>(
    WINDOW_DEFS.map((w, i) => ({
      id: w.id, open: false, minimized: false,
      zIndex: zTop, x: 100 + i * 20, y: 60 + i * 20,
    }))
  );
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);

  const openWindow = useCallback((id: string) => {
    setWindows(prev => prev.map(w => {
      if (w.id !== id) return w;
      const def = WINDOW_DEFS.find(d => d.id === id)!;
      const pos = getInitialPosition(
        WINDOW_DEFS.indexOf(def),
        def.defaultW,
        def.defaultH
      );
      return {
        ...w,
        open: true,
        minimized: false,
        zIndex: ++zTop,
        x: w.open ? w.x : pos.x,
        y: w.open ? w.y : pos.y,
      };
    }));
    setContextMenu(null);
  }, []);

  const closeWindow = useCallback((id: string) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, open: false, minimized: false } : w));
  }, []);

  const minimizeWindow = useCallback((id: string) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, minimized: !w.minimized } : w));
  }, []);

  const focusWindow = useCallback((id: string) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, zIndex: ++zTop } : w));
  }, []);

  const handleTaskbarClick = useCallback((id: string) => {
    const win = windows.find(w => w.id === id);
    if (!win) return;
    if (win.minimized) {
      setWindows(prev => prev.map(w => w.id === id ? { ...w, minimized: false, zIndex: ++zTop } : w));
    } else {
      setWindows(prev => prev.map(w => w.id === id ? { ...w, minimized: true } : w));
    }
  }, [windows]);

  // Right-click context menu on desktop
  const handleContextMenu = useCallback((e: RMouseEvent) => {
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY });
  }, []);

  // Close context menu on click
  const handleDesktopClick = useCallback(() => {
    setContextMenu(null);
  }, []);

  // ESC key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setContextMenu(null);
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  // Auto-open terminal on first load with delay
  useEffect(() => {
    const t = setTimeout(() => openWindow('terminal'), 400);
    return () => clearTimeout(t);
  }, [openWindow]);

  const openWindowsList = windows.filter(w => w.open).map(w => w.id);
  const minimizedList = windows.filter(w => w.minimized).map(w => w.id);

  const contextItems = [
    { label: 'Open Terminal', icon: '▸', action: () => openWindow('terminal') },
    { label: 'Open Projects', icon: '⬡', action: () => openWindow('projects') },
    { label: 'Open About',    icon: '◎', action: () => openWindow('about') },
    { separator: true, label: '', action: () => {} },
    { label: 'Open Blog',    icon: '✦', action: () => openWindow('blog') },
    { label: 'Open Files',   icon: '⊟', action: () => openWindow('filemanager') },
    { label: 'Contact',      icon: '✉', action: () => openWindow('contact') },
  ];

  return (
    <div
      className="os-grid-bg crt-flicker"
      style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden', paddingBottom: 'var(--taskbar-h)' }}
      onContextMenu={handleContextMenu}
      onClick={handleDesktopClick}
    >
      {/* CRT Effects */}
      <div className="crt-scanlines" />
      <div className="crt-vignette" />

      {/* Desktop icons — left column */}
      <div style={{
        position: 'absolute', top: '20px', left: '16px',
        display: 'flex', flexDirection: 'column', gap: '4px',
      }}>
        {DESKTOP_ICONS.map(icon => (
          <DesktopIcon
            key={icon.id}
            id={icon.id}
            label={icon.label}
            icon={icon.icon}
            onOpen={openWindow}
            isOpen={windows.find(w => w.id === icon.id)?.open ?? false}
          />
        ))}
      </div>

      {/* Subtle OS watermark */}
      <div style={{
        position: 'absolute', bottom: '60px', right: '24px',
        fontFamily: 'var(--font-mono)', fontSize: '10px',
        color: 'var(--text-ghost)', opacity: 0.4,
        letterSpacing: '0.1em', lineHeight: '1.8', textAlign: 'right',
        pointerEvents: 'none',
      }}>
        <div style={{ color: 'var(--green-dim)', fontSize: '11px', marginBottom: '4px', textShadow: 'var(--bloom-text)' }}>
          AXIOM OS v1.0.0
        </div>
        <div>Full-Stack Developer</div>
        <div>Software Engineer Intern @ Crayod</div>
        <div style={{ marginTop: '8px', fontSize: '9px' }}>
          Double-click icons to open windows
        </div>
        <div style={{ fontSize: '9px' }}>
          Right-click for menu
        </div>
      </div>

      {/* Windows */}
      {WINDOW_DEFS.map(def => {
        const state = windows.find(w => w.id === def.id)!;
        if (!state.open) return null;
        return (
          <WindowFrame
            key={def.id}
            id={def.id}
            title={def.label}
            icon={def.icon}
            initialX={state.x}
            initialY={state.y}
            initialWidth={def.defaultW}
            initialHeight={def.defaultH}
            focused={state.zIndex === Math.max(...windows.map(w => w.zIndex))}
            minimized={state.minimized}
            onFocus={() => focusWindow(def.id)}
            onClose={() => closeWindow(def.id)}
            onMinimize={() => minimizeWindow(def.id)}
            zIndex={state.zIndex}
          >
            {def.id === 'projects'    && <ProjectsWindow />}
            {def.id === 'terminal'    && <TerminalWindow onWindowOpen={openWindow} />}
            {def.id === 'about'       && <AboutWindow />}
            {def.id === 'blog'        && <BlogWindow />}
            {def.id === 'filemanager' && <FileManagerWindow />}
            {def.id === 'contact'     && <ContactWindow />}
          </WindowFrame>
        );
      })}

      {/* Context Menu */}
      <AnimatePresence>
        {contextMenu && (
          <ContextMenu
            x={contextMenu.x}
            y={contextMenu.y}
            items={contextItems}
            onClose={() => setContextMenu(null)}
          />
        )}
      </AnimatePresence>

      {/* Taskbar */}
      <Taskbar
        openWindows={openWindowsList}
        minimized={minimizedList}
        onWindowClick={handleTaskbarClick}
      />
    </div>
  );
}
