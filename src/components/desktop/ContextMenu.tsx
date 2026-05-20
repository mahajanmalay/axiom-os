'use client';
import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ContextMenuItem {
  label: string;
  icon?: string;
  action: () => void;
  separator?: boolean;
}

interface Props {
  x: number;
  y: number;
  items: ContextMenuItem[];
  onClose: () => void;
}

export default function ContextMenu({ x, y, items, onClose }: Props) {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [onClose]);

  // Clamp position to viewport
  const menuWidth = 200;
  const menuHeight = items.length * 34 + 16;
  const clampedX = Math.min(x, window.innerWidth - menuWidth - 8);
  const clampedY = Math.min(y, window.innerHeight - menuHeight - 8);

  return (
    <motion.div
      ref={menuRef}
      className="context-menu"
      style={{ left: clampedX, top: clampedY }}
      initial={{ opacity: 0, scale: 0.94, y: -6 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.1 }}
    >
      {items.map((item, i) => (
        item.separator ? (
          <div key={`sep-${i}`} className="context-sep" />
        ) : (
          <div
            key={i}
            className="context-item"
            onClick={() => { item.action(); onClose(); }}
          >
            {item.icon && <span style={{ width: '16px', textAlign: 'center', fontSize: '12px' }}>{item.icon}</span>}
            {item.label}
          </div>
        )
      ))}
    </motion.div>
  );
}
