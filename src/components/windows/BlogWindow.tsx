'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BLOG_POSTS } from '@/data/defaults';

export default function BlogWindow() {
  const [selected, setSelected] = useState<string | null>(null);
  const post = BLOG_POSTS.find(p => p.id === selected);

  return (
    <div style={{ display: 'flex', height: '100%', fontFamily: 'var(--font-mono)' }}>
      {/* Sidebar */}
      <div style={{
        width: '220px', borderRight: '1px solid var(--border)',
        flexShrink: 0, padding: '12px 8px',
        display: 'flex', flexDirection: 'column', gap: '4px',
        overflowY: 'auto',
      }}>
        <div style={{ fontSize: '9px', color: 'var(--text-ghost)', letterSpacing: '0.15em', padding: '4px 8px', marginBottom: '4px' }}>
          ~/blog ({BLOG_POSTS.length} posts)
        </div>
        {BLOG_POSTS.map(p => (
          <button
            key={p.id}
            onClick={() => setSelected(p.id)}
            style={{
              display: 'flex', flexDirection: 'column', gap: '3px',
              padding: '10px 10px', borderRadius: '5px',
              border: selected === p.id ? '1px solid var(--border-hi)' : '1px solid transparent',
              background: selected === p.id ? 'rgba(0,255,136,0.08)' : 'transparent',
              color: selected === p.id ? 'var(--text)' : 'var(--text-dim)',
              fontFamily: 'var(--font-mono)', cursor: 'pointer', textAlign: 'left',
              width: '100%', transition: 'all 0.15s',
            }}
          >
            <div style={{ fontSize: '11px', lineHeight: '1.4', color: selected === p.id ? 'var(--green)' : 'var(--text-dim)' }}>
              {p.title}
            </div>
            <div style={{ fontSize: '9px', color: 'var(--text-ghost)' }}>{p.date}</div>
          </button>
        ))}
      </div>

      {/* Post content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 28px' }}>
        <AnimatePresence mode="wait">
          {!post ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              style={{
                height: '100%', display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                color: 'var(--text-ghost)', gap: '12px',
              }}
            >
              <div style={{ fontSize: '36px', opacity: 0.3 }}>✦</div>
              <div style={{ fontSize: '11px', letterSpacing: '0.12em' }}>SELECT A POST</div>
              <div style={{ fontSize: '10px' }}>← choose from sidebar</div>
            </motion.div>
          ) : (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}
              className="allow-select"
            >
              {/* Post header */}
              <div style={{ marginBottom: '20px', paddingBottom: '16px', borderBottom: '1px solid var(--border)' }}>
                <div style={{ fontSize: '9px', color: 'var(--text-ghost)', marginBottom: '8px' }}>
                  {post.date} · {post.tags.join(' · ')}
                </div>
                <h2 style={{ fontSize: '18px', color: 'var(--green)', fontWeight: 600, lineHeight: '1.3', marginBottom: '10px', textShadow: 'var(--bloom-text)' }}>
                  {post.title}
                </h2>
                <div style={{
                  fontSize: '12px', color: 'var(--text-muted)', lineHeight: '1.7',
                  padding: '10px 14px', background: 'var(--surface)', borderRadius: '6px',
                  borderLeft: '2px solid var(--green-dim)',
                }}>
                  {post.excerpt}
                </div>
              </div>

              {/* Post body - rendered as markdown-ish */}
              <div style={{ lineHeight: '1.9', color: 'var(--text-dim)' }}>
                {renderMarkdown(post.content)}
              </div>

              {/* Tags */}
              <div style={{ marginTop: '24px', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {post.tags.map(tag => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function renderMarkdown(md: string) {
  const lines = md.split('\n');
  return lines.map((line, i) => {
    if (line.startsWith('# ')) {
      return <h1 key={i} style={{ fontSize: '16px', color: 'var(--text)', fontWeight: 700, margin: '16px 0 8px', lineHeight: '1.3' }}>{line.slice(2)}</h1>;
    }
    if (line.startsWith('## ')) {
      return <h2 key={i} style={{ fontSize: '13px', color: 'var(--green)', fontWeight: 600, margin: '16px 0 6px', textShadow: 'var(--bloom-text)' }}>{line.slice(3)}</h2>;
    }
    if (line.startsWith('### ')) {
      return <h3 key={i} style={{ fontSize: '12px', color: 'var(--text)', fontWeight: 600, margin: '12px 0 4px' }}>{line.slice(4)}</h3>;
    }
    if (line.startsWith('```')) {
      return null; // handled by block logic below
    }
    if (line.startsWith('- ') || line.startsWith('  - ')) {
      return <div key={i} style={{ paddingLeft: line.startsWith('  ') ? '24px' : '8px', color: 'var(--text-dim)' }}>
        <span style={{ color: 'var(--green)', marginRight: '8px' }}>›</span>{line.replace(/^  ?- /, '')}
      </div>;
    }
    if (line.match(/^\d+\./)) {
      return <div key={i} style={{ paddingLeft: '8px', color: 'var(--text-dim)', marginBottom: '2px' }}>{line}</div>;
    }
    if (line === '') {
      return <div key={i} style={{ height: '8px' }} />;
    }
    // Code spans
    const processed = line.replace(/`([^`]+)`/g, `<code style="background:var(--surface);color:var(--green);padding:1px 6px;border-radius:3px;font-family:var(--font-mono)">$1</code>`);
    return <p key={i} dangerouslySetInnerHTML={{ __html: processed }} style={{ marginBottom: '2px' }} />;
  });
}
