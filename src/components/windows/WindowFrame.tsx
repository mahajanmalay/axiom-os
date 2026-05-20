'use client';
import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface WindowState {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  minimized: boolean;
  maximized: boolean;
  zIndex: number;
}

interface Props {
  id: string;
  title: string;
  icon?: string;
  initialX?: number;
  initialY?: number;
  initialWidth?: number;
  initialHeight?: number;
  focused: boolean;
  minimized: boolean;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  children: React.ReactNode;
  zIndex: number;
}

export default function WindowFrame({
  id, title, icon = '◈', initialX = 100, initialY = 80,
  initialWidth = 700, initialHeight = 500,
  focused, minimized, onFocus, onClose, onMinimize, children, zIndex,
}: Props) {
  const [pos, setPos] = useState({ x: initialX, y: initialY });
  const [size, setSize] = useState({ w: initialWidth, h: initialHeight });
  const [maximized, setMaximized] = useState(false);
  const [preMaxPos, setPreMaxPos] = useState({ x: initialX, y: initialY });
  const [preMaxSize, setPreMaxSize] = useState({ w: initialWidth, h: initialHeight });

  const isDragging = useRef(false);
  const isResizing = useRef(false);
  const dragOffset = useRef({ x: 0, y: 0 });
  const resizeStart = useRef({ x: 0, y: 0, w: 0, h: 0 });
  const frameRef = useRef<HTMLDivElement>(null);

  // Drag start
  const handleTitleMouseDown = useCallback((e: React.MouseEvent) => {
    if (maximized) return;
    e.preventDefault();
    onFocus();
    isDragging.current = true;
    dragOffset.current = { x: e.clientX - pos.x, y: e.clientY - pos.y };
  }, [maximized, pos, onFocus]);

  // Resize start
  const handleResizeMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onFocus();
    isResizing.current = true;
    resizeStart.current = { x: e.clientX, y: e.clientY, w: size.w, h: size.h };
  }, [size, onFocus]);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (isDragging.current) {
        const taskbarH = 44;
        const newX = Math.max(0, Math.min(window.innerWidth - size.w, e.clientX - dragOffset.current.x));
        const newY = Math.max(0, Math.min(window.innerHeight - taskbarH - 40, e.clientY - dragOffset.current.y));
        setPos({ x: newX, y: newY });
      }
      if (isResizing.current) {
        const dx = e.clientX - resizeStart.current.x;
        const dy = e.clientY - resizeStart.current.y;
        setSize({
          w: Math.max(320, resizeStart.current.w + dx),
          h: Math.max(200, resizeStart.current.h + dy),
        });
      }
    };
    const onMouseUp = () => {
      isDragging.current = false;
      isResizing.current = false;
    };
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };
  }, [size.w]);

  const handleMaximize = () => {
    if (maximized) {
      setPos(preMaxPos);
      setSize(preMaxSize);
      setMaximized(false);
    } else {
      setPreMaxPos(pos);
      setPreMaxSize(size);
      setPos({ x: 0, y: 0 });
      setSize({ w: window.innerWidth, h: window.innerHeight - 44 });
      setMaximized(true);
    }
  };

  const currentStyle = maximized
    ? { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight - 44 }
    : { left: pos.x, top: pos.y, width: size.w, height: size.h };

  return (
    <AnimatePresence>
      {!minimized && (
        <motion.div
          ref={frameRef}
          className={`window ${focused ? 'focused' : ''}`}
          style={{ ...currentStyle, zIndex, borderRadius: maximized ? 0 : undefined }}
          initial={{ scale: 0.92, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.88, opacity: 0, y: 20 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          onMouseDown={onFocus}
        >
          {/* Title bar */}
          <div
            className="titlebar"
            onMouseDown={handleTitleMouseDown}
            onDoubleClick={handleMaximize}
          >
            <div className="traffic-lights">
              <button
                className="tl-btn tl-close"
                onClick={e => { e.stopPropagation(); onClose(); }}
                title="Close"
              />
              <button
                className="tl-btn tl-min"
                onClick={e => { e.stopPropagation(); onMinimize(); }}
                title="Minimize"
              />
              <button
                className="tl-btn tl-max"
                onClick={e => { e.stopPropagation(); handleMaximize(); }}
                title="Maximize"
              />
            </div>
            <div className="titlebar-title">
              {icon} {title}
            </div>
          </div>

          {/* Content */}
          <div className="window-content">
            {children}
          </div>

          {/* Resize handle */}
          {!maximized && (
            <div
              className="resize-handle"
              onMouseDown={handleResizeMouseDown}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
