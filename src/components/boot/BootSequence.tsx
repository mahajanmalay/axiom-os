'use client';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ASCII_LOGO = `
 █████╗ ██╗  ██╗██╗ ██████╗ ███╗   ███╗      ██████╗ ███████╗
██╔══██╗╚██╗██╔╝██║██╔═══██╗████╗ ████║     ██╔═══██╗██╔════╝
███████║ ╚███╔╝ ██║██║   ██║██╔████╔██║     ██║   ██║███████╗
██╔══██║ ██╔██╗ ██║██║   ██║██║╚██╔╝██║     ██║   ██║╚════██║
██║  ██║██╔╝ ██╗██║╚██████╔╝██║ ╚═╝ ██║     ╚██████╔╝███████║
╚═╝  ╚═╝╚═╝  ╚═╝╚═╝ ╚═════╝ ╚═╝     ╚═╝      ╚═════╝ ╚══════╝
                                                    v1.0.0-stable
`.trim();

const BOOT_LINES = [
  { text: "BIOS v2.4.1 — AXIOM Systems Corporation", type: "info", delay: 0 },
  { text: "RAM check: 8192MB OK", type: "ok", delay: 200 },
  { text: "Initializing kernel modules...", type: "info", delay: 400 },
  { text: "[    0.000] Booting AXIOM OS kernel 6.9.0-axiom-amd64", type: "dim", delay: 600 },
  { text: "[    0.124] ACPI: Core revision 20231115", type: "dim", delay: 750 },
  { text: "[    0.312] Loading initial ramdisk...", type: "dim", delay: 900 },
  { text: "[    0.480] Mounting root filesystem... OK", type: "ok", delay: 1050 },
  { text: "[    0.621] Starting systemd v255...", type: "info", delay: 1200 },
  { text: "[  OK  ] Started Journal Service.", type: "ok", delay: 1350 },
  { text: "[  OK  ] Reached target Basic System.", type: "ok", delay: 1500 },
  { text: "[  OK  ] Loading Angular dev environment v17...", type: "ok", delay: 1650 },
  { text: "[  OK  ] Node.js runtime: ACTIVE (v20.x)", type: "ok", delay: 1800 },
  { text: "[  OK  ] Firebase connection pool: ACTIVE", type: "ok", delay: 1950 },
  { text: "[  OK  ] TypeScript LSP daemon started.", type: "ok", delay: 2100 },
  { text: "[  OK  ] MongoDB + MySQL adapters: CONNECTED", type: "ok", delay: 2250 },
  { text: "[ INFO ] Internship active: Crayod Market Research, Pune", type: "info", delay: 2350 },
  { text: "[  OK  ] Loading user profile: malay_dev...", type: "ok", delay: 2500 },
  { text: "[  OK  ] Mounting project workspace...", type: "ok", delay: 2650 },
  { text: "[  OK  ] Desktop environment: AXIOM WM 3.1", type: "ok", delay: 2800 },
  { text: "System ready. Welcome back, Malay.", type: "green", delay: 2950 },
];

interface Props {
  onComplete: () => void;
}

export default function BootSequence({ onComplete }: Props) {
  const [visibleLines, setVisibleLines] = useState<number>(0);
  const [progress, setProgress] = useState(0);
  const [logoVisible, setLogoVisible] = useState(false);
  const [done, setDone] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Show logo first
    const logoTimer = setTimeout(() => setLogoVisible(true), 100);

    // Schedule each boot line
    const timers: ReturnType<typeof setTimeout>[] = [];
    BOOT_LINES.forEach((line, i) => {
      const t = setTimeout(() => {
        setVisibleLines(i + 1);
        setProgress(Math.round(((i + 1) / BOOT_LINES.length) * 100));
        // Auto-scroll
        if (containerRef.current) {
          containerRef.current.scrollTop = containerRef.current.scrollHeight;
        }
      }, line.delay + 800);
      timers.push(t);
    });

    // Complete
    const completeTimer = setTimeout(() => {
      setDone(true);
      setTimeout(onComplete, 600);
    }, BOOT_LINES[BOOT_LINES.length - 1].delay + 1600);

    return () => {
      clearTimeout(logoTimer);
      timers.forEach(clearTimeout);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  const getLineClass = (type: string) => {
    switch (type) {
      case 'ok':    return 'boot-ok';
      case 'warn':  return 'boot-warn';
      case 'info':  return 'boot-info';
      case 'green': return 'term-green bloom';
      default:      return 'term-muted';
    }
  };

  return (
    <AnimatePresence>
      {!done ? (
        <motion.div
          className="boot-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Scanlines */}
          <div className="crt-scanlines" />
          <div className="crt-vignette" />

          <div className="boot-terminal">
            {/* ASCII Logo */}
            <AnimatePresence>
              {logoVisible && (
                <motion.pre
                  className="boot-ascii"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  {ASCII_LOGO}
                </motion.pre>
              )}
            </AnimatePresence>

            {/* Boot lines */}
            <div
              ref={containerRef}
              style={{
                maxHeight: '280px',
                overflowY: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                gap: '2px',
              }}
            >
              {BOOT_LINES.slice(0, visibleLines).map((line, i) => (
                <motion.div
                  key={i}
                  className={`boot-line ${getLineClass(line.type)}`}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.15 }}
                  style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}
                >
                  {line.text}
                </motion.div>
              ))}
              {visibleLines > 0 && visibleLines < BOOT_LINES.length && (
                <span className="cursor-blink" style={{ marginLeft: 0 }} />
              )}
            </div>

            {/* Progress */}
            <div className="boot-progress">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '10px',
                  color: 'var(--text-ghost)',
                  marginBottom: '4px',
                  letterSpacing: '0.1em',
                }}
              >
                <span>LOADING AXIOM OS</span>
                <span className="term-green">{progress}%</span>
              </div>
              <div className="boot-bar-track">
                <div
                  className="boot-bar-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Skip button */}
          <button className="boot-skip" onClick={onComplete}>
            SKIP [ESC]
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
