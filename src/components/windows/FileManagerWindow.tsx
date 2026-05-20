'use client';
import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS } from '@/data/defaults';

const FILES = [
  ...PROJECTS.filter(p => p.apk).map(p => ({
    id: p.id,
    name: `${p.id}-${p.version}.apk`,
    displayName: p.name,
    version: p.version,
    size: p.size,
    type: 'APK',
    description: p.description,
    icon: '📱',
    color: p.color,
    changelog: [
      `• Performance improvements and bug fixes`,
      `• Enhanced test coverage to ${p.coverage}%`,
      `• Migrated to latest React Native`,
      `• CI/CD pipeline hardened`,
    ],
  })),
  {
    id: 'resume',
    name: 'resume-2026.pdf',
    displayName: 'Resume 2026',
    version: 'latest',
    size: '142 KB',
    type: 'PDF',
    description: 'Full professional resume — QA Engineer & Product Engineer.',
    icon: '📄',
    color: '#52a8ff',
    changelog: ['• Updated with latest projects', '• Added AXIOM OS portfolio', '• Refreshed skill matrix'],
  },
];

export default function FileManagerWindow() {
  const [selected, setSelected] = useState<string | null>(null);
  const [downloading, setDownloading] = useState<string | null>(null);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [downloaded, setDownloaded] = useState<Set<string>>(new Set());
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const file = FILES.find(f => f.id === selected);

  const handleDownload = (fileId: string) => {
    if (downloading) return;
    setDownloading(fileId);
    setDownloadProgress(0);

    let prog = 0;
    progressRef.current = setInterval(() => {
      prog += Math.random() * 12 + 4;
      if (prog >= 100) {
        prog = 100;
        clearInterval(progressRef.current!);
        setDownloadProgress(100);
        setTimeout(() => {
          setDownloading(null);
          setDownloadProgress(0);
          setDownloaded(prev => new Set([...prev, fileId]));
        }, 500);
      }
      setDownloadProgress(Math.min(prog, 100));
    }, 120);
  };

  return (
    <div style={{ display: 'flex', height: '100%', fontFamily: 'var(--font-mono)' }}>
      {/* File list */}
      <div style={{
        width: '220px', borderRight: '1px solid var(--border)',
        flexShrink: 0, padding: '12px 8px',
        display: 'flex', flexDirection: 'column', gap: '4px',
      }}>
        {/* Path bar */}
        <div style={{
          fontSize: '9px', color: 'var(--text-ghost)', letterSpacing: '0.12em',
          padding: '4px 8px', marginBottom: '4px',
        }}>
          ~/downloads ({FILES.length} files)
        </div>

        {FILES.map(f => (
          <button
            key={f.id}
            onClick={() => setSelected(f.id)}
            style={{
              display: 'flex', alignItems: 'center', gap: '10px',
              padding: '10px 10px', borderRadius: '5px',
              border: selected === f.id ? '1px solid var(--border-hi)' : '1px solid transparent',
              background: selected === f.id ? 'rgba(0,255,136,0.08)' : 'transparent',
              fontFamily: 'var(--font-mono)', cursor: 'pointer', textAlign: 'left',
              width: '100%', transition: 'all 0.15s',
            }}
          >
            <span style={{ fontSize: '20px', filter: `drop-shadow(0 0 4px ${f.color}60)` }}>{f.icon}</span>
            <div>
              <div style={{ fontSize: '11px', color: selected === f.id ? 'var(--green)' : 'var(--text-dim)', lineHeight: '1.3' }}>
                {f.displayName}
              </div>
              <div style={{ fontSize: '9px', color: 'var(--text-ghost)' }}>
                <span style={{
                  padding: '1px 5px', borderRadius: '2px',
                  background: f.type === 'APK' ? 'rgba(0,255,136,0.08)' : 'rgba(82,168,255,0.08)',
                  color: f.type === 'APK' ? 'var(--green-dim)' : 'var(--blue)',
                  marginRight: '4px',
                }}>{f.type}</span>
                {f.size}
              </div>
            </div>
            {downloaded.has(f.id) && (
              <span style={{ marginLeft: 'auto', color: 'var(--green)', fontSize: '12px' }}>✓</span>
            )}
          </button>
        ))}
      </div>

      {/* Detail panel */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px' }}>
        <AnimatePresence mode="wait">
          {!file ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              style={{
                height: '100%', display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                color: 'var(--text-ghost)', gap: '12px',
              }}
            >
              <div style={{ fontSize: '40px', opacity: 0.3 }}>⊟</div>
              <div style={{ fontSize: '11px', letterSpacing: '0.12em' }}>SELECT A FILE</div>
            </motion.div>
          ) : (
            <motion.div
              key={file.id}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
            >
              {/* File header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                <div style={{
                  width: '56px', height: '56px', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontSize: '32px',
                  background: 'var(--surface)', border: '1px solid var(--border)',
                  borderRadius: '8px', filter: `drop-shadow(0 0 8px ${file.color}40)`,
                }}>
                  {file.icon}
                </div>
                <div>
                  <div style={{ fontSize: '16px', color: file.color, fontWeight: 600, textShadow: `0 0 10px ${file.color}60` }}>
                    {file.displayName}
                  </div>
                  <div style={{ fontSize: '10px', color: 'var(--text-ghost)', marginTop: '2px' }}>
                    {file.name} · {file.size} · {file.version}
                  </div>
                </div>
              </div>

              {/* Description */}
              <div style={{
                background: 'var(--surface)', border: '1px solid var(--border)',
                borderRadius: '6px', padding: '12px 16px', marginBottom: '16px',
                fontSize: '12px', color: 'var(--text-dim)', lineHeight: '1.7',
              }}>
                {file.description}
              </div>

              {/* Metadata grid */}
              <div style={{
                display: 'grid', gridTemplateColumns: '1fr 1fr',
                gap: '8px', marginBottom: '16px',
              }}>
                {[
                  { label: 'FILE TYPE', value: file.type },
                  { label: 'VERSION', value: file.version },
                  { label: 'FILE SIZE', value: file.size },
                  { label: 'STATUS', value: downloaded.has(file.id) ? '✓ DOWNLOADED' : 'READY' },
                ].map(m => (
                  <div key={m.label} style={{
                    background: 'var(--surface)', border: '1px solid var(--border)',
                    borderRadius: '6px', padding: '10px 14px',
                  }}>
                    <div style={{ fontSize: '8px', color: 'var(--text-ghost)', letterSpacing: '0.12em', marginBottom: '3px' }}>{m.label}</div>
                    <div style={{ fontSize: '12px', color: m.label === 'STATUS' && downloaded.has(file.id) ? 'var(--green)' : 'var(--text-dim)' }}>{m.value}</div>
                  </div>
                ))}
              </div>

              {/* Changelog */}
              <div style={{
                background: 'var(--surface)', border: '1px solid var(--border)',
                borderRadius: '6px', padding: '12px 16px', marginBottom: '20px',
              }}>
                <div style={{ fontSize: '9px', color: 'var(--text-ghost)', letterSpacing: '0.12em', marginBottom: '10px' }}>
                  CHANGELOG — {file.version}
                </div>
                {file.changelog.map((c, i) => (
                  <div key={i} style={{ fontSize: '11px', color: 'var(--text-dim)', lineHeight: '1.8' }}>{c}</div>
                ))}
              </div>

              {/* Download button + progress */}
              {downloading === file.id ? (
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: 'var(--text-ghost)', marginBottom: '6px' }}>
                    <span>DOWNLOADING {file.name}</span>
                    <span style={{ color: 'var(--green)' }}>{Math.round(downloadProgress)}%</span>
                  </div>
                  <div className="process-bar" style={{ height: '6px' }}>
                    <motion.div
                      className="process-bar-fill"
                      style={{ width: `${downloadProgress}%` }}
                    />
                  </div>
                  <div style={{ fontSize: '10px', color: 'var(--text-ghost)', marginTop: '6px' }}>
                    {(downloadProgress * parseFloat(file.size.replace(/[^0-9.]/g, '')) / 100).toFixed(1)} MB of {file.size}
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => handleDownload(file.id)}
                    className="btn-primary"
                    style={{ flex: 1 }}
                  >
                    {downloaded.has(file.id) ? '✓ DOWNLOADED — GET AGAIN' : `↓ DOWNLOAD ${file.type}`}
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
