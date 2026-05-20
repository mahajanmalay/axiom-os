'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { PROJECTS } from '@/data/defaults';

export default function ProjectsWindow() {
  const [selected, setSelected] = useState<string | null>(null);
  const project = PROJECTS.find(p => p.id === selected);

  return (
    <div style={{ display: 'flex', height: '100%', fontFamily: 'var(--font-mono)' }}>
      {/* Sidebar */}
      <div style={{
        width: '200px',
        borderRight: '1px solid var(--border)',
        flexShrink: 0,
        padding: '12px 8px',
        display: 'flex',
        flexDirection: 'column',
        gap: '2px',
      }}>
        <div style={{ fontSize: '9px', color: 'var(--text-ghost)', letterSpacing: '0.15em', padding: '4px 8px', marginBottom: '4px' }}>
          PROJECTS ({PROJECTS.length})
        </div>
        {PROJECTS.map(p => (
          <button
            key={p.id}
            onClick={() => setSelected(p.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 10px',
              borderRadius: '5px',
              border: 'none',
              background: selected === p.id ? 'rgba(0,255,136,0.1)' : 'transparent',
              color: selected === p.id ? 'var(--green)' : 'var(--text-dim)',
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              cursor: 'pointer',
              textAlign: 'left',
              width: '100%',
              transition: 'all 0.15s',
            }}
          >
            <span style={{
              width: '6px', height: '6px', borderRadius: '50%',
              background: p.status === 'RUNNING' ? 'var(--green)' : 'var(--text-ghost)',
              boxShadow: p.status === 'RUNNING' ? '0 0 6px var(--green)' : 'none',
              flexShrink: 0,
            }} />
            {p.name}
          </button>
        ))}
      </div>

      {/* Detail panel */}
      <div style={{ flex: 1, overflow: 'auto', padding: '20px 24px' }}>
        {!project ? (
          <EmptyState />
        ) : (
          <ProjectDetail project={project} />
        )}
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div style={{
      height: '100%', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', gap: '12px',
      color: 'var(--text-ghost)',
    }}>
      <div style={{ fontSize: '40px', opacity: 0.3 }}>⬡</div>
      <div style={{ fontSize: '11px', letterSpacing: '0.1em' }}>SELECT A PROJECT</div>
      <div style={{ fontSize: '10px', color: 'var(--text-ghost)' }}>← choose from sidebar</div>
    </div>
  );
}

function ProjectDetail({ project }: { project: typeof PROJECTS[0] }) {
  const [showProcess, setShowProcess] = useState(false);

  return (
    <motion.div
      key={project.id}
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.2 }}
    >
      {/* Header */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{ fontSize: '9px', color: 'var(--text-ghost)', letterSpacing: '0.15em', marginBottom: '4px' }}>
          ./{project.id}
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
          <h2 style={{ fontSize: '22px', color: project.color, textShadow: `0 0 12px ${project.color}60`, fontWeight: 600 }}>
            {project.name}
          </h2>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)', background: 'var(--surface)', padding: '2px 8px', borderRadius: '3px', border: '1px solid var(--border)' }}>
            {project.version}
          </span>
          <span style={{
            fontSize: '9px', padding: '2px 8px', borderRadius: '3px',
            background: project.status === 'RUNNING' ? 'rgba(0,255,136,0.1)' : 'rgba(255,255,255,0.04)',
            border: `1px solid ${project.status === 'RUNNING' ? 'var(--green-dim)' : 'var(--border)'}`,
            color: project.status === 'RUNNING' ? 'var(--green)' : 'var(--text-ghost)',
            letterSpacing: '0.1em',
          }}>
            {project.status === 'RUNNING' ? '● ' : '○ '}{project.status}
          </span>
        </div>
      </div>

      {/* Stats row */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '8px', marginBottom: '20px',
      }}>
        {[
          { label: 'DOWNLOADS', value: project.downloads },
          { label: 'RATING', value: `${project.stars}★` },
          { label: 'COVERAGE', value: `${project.coverage}%` },
          { label: 'SIZE', value: project.size },
        ].map(s => (
          <div key={s.label} style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: '6px', padding: '10px 12px',
          }}>
            <div style={{ fontSize: '8px', color: 'var(--text-ghost)', letterSpacing: '0.12em', marginBottom: '4px' }}>{s.label}</div>
            <div style={{ fontSize: '14px', color: 'var(--green)', fontWeight: 600 }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Description */}
      <div style={{
        background: 'var(--surface)', border: '1px solid var(--border)',
        borderRadius: '6px', padding: '14px 16px', marginBottom: '16px',
        fontSize: '12px', color: 'var(--text-dim)', lineHeight: '1.7',
      }}>
        {project.longDesc}
      </div>

      {/* Coverage bar */}
      <div style={{ marginBottom: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: 'var(--text-ghost)', marginBottom: '6px' }}>
          <span>TEST COVERAGE</span>
          <span style={{ color: 'var(--green)' }}>{project.coverage}%</span>
        </div>
        <div className="process-bar">
          <motion.div
            className="process-bar-fill"
            initial={{ width: 0 }}
            animate={{ width: `${project.coverage}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Tech stack */}
      <div style={{ marginBottom: '16px' }}>
        <div style={{ fontSize: '9px', color: 'var(--text-ghost)', letterSpacing: '0.12em', marginBottom: '8px' }}>TECH STACK</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {project.tech.map(t => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: '8px', marginTop: '20px' }}>
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            padding: '8px 16px', background: 'rgba(0,255,136,0.08)',
            border: '1px solid var(--border-hi)', borderRadius: '4px',
            color: 'var(--green)', fontSize: '11px', textDecoration: 'none',
            letterSpacing: '0.08em', transition: 'all 0.15s',
            fontFamily: 'var(--font-mono)',
          }}
          onMouseEnter={e => (e.currentTarget.style.background = 'rgba(0,255,136,0.16)')}
          onMouseLeave={e => (e.currentTarget.style.background = 'rgba(0,255,136,0.08)')}
        >
          ⌥ VIEW SOURCE
        </a>
        {project.apk && (
          <button
            style={{
              padding: '8px 16px', background: 'rgba(0,255,136,0.08)',
              border: '1px solid var(--border)', borderRadius: '4px',
              color: 'var(--text-muted)', fontSize: '11px', cursor: 'pointer',
              letterSpacing: '0.08em', fontFamily: 'var(--font-mono)',
              transition: 'all 0.15s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--green)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
          >
            ↓ DOWNLOAD APK
          </button>
        )}
        <button
          onClick={() => setShowProcess(!showProcess)}
          style={{
            padding: '8px 16px', background: 'transparent',
            border: '1px solid var(--border)', borderRadius: '4px',
            color: 'var(--text-ghost)', fontSize: '11px', cursor: 'pointer',
            letterSpacing: '0.08em', fontFamily: 'var(--font-mono)',
            transition: 'all 0.15s',
          }}
        >
          ⚙ PROCESS INFO
        </button>
      </div>

      {/* Process info panel */}
      {showProcess && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          style={{
            marginTop: '12px', background: 'var(--bg-deep)',
            border: '1px solid var(--border)', borderRadius: '6px',
            padding: '14px 16px', fontSize: '11px', color: 'var(--text-dim)',
          }}
        >
          <div style={{ color: 'var(--green)', marginBottom: '8px', fontSize: '10px', letterSpacing: '0.12em' }}>
            $ ps aux | grep {project.id}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {project.tech.map((t, i) => (
              <div key={t} style={{ display: 'flex', justifyContent: 'space-between', gap: '16px' }}>
                <span style={{ color: 'var(--text-muted)' }}>{1000 + i}  {t}</span>
                <span style={{ color: 'var(--green-dim)' }}>
                  CPU: {(Math.random() * 3 + 0.5).toFixed(1)}%  MEM: {(Math.random() * 80 + 20).toFixed(0)}MB
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
