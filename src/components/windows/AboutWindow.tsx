'use client';
import { motion } from 'framer-motion';
import { PROFILE, SKILLS } from '@/data/defaults';

export default function AboutWindow() {
  return (
    <div style={{
      padding: '24px 28px', fontFamily: 'var(--font-mono)', fontSize: '12px',
      overflowY: 'auto', height: '100%', color: 'var(--text-dim)',
    }}>
      {/* whoami header */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{ color: 'var(--text-ghost)', marginBottom: '6px', fontSize: '11px' }}>$ whoami</div>
        <div style={{
          display: 'flex', alignItems: 'flex-start', gap: '20px',
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: '8px', padding: '16px 20px',
        }}>
          {/* Avatar terminal box */}
          <div style={{
            width: '60px', height: '60px', flexShrink: 0,
            border: '1px solid var(--border-hi)', borderRadius: '6px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '28px', background: 'var(--bg-deep)',
            boxShadow: '0 0 16px rgba(0,255,136,0.1)',
          }}>
            👤
          </div>
          <div>
            <div style={{ fontSize: '16px', color: 'var(--green)', fontWeight: 600, textShadow: 'var(--bloom-text)', marginBottom: '2px' }}>
              {PROFILE.name}
            </div>
            <div style={{ color: 'var(--text-muted)', fontSize: '11px', marginBottom: '6px' }}>
              @{PROFILE.handle} · {PROFILE.location}
            </div>
            <div style={{ color: 'var(--text-dim)', lineHeight: '1.7', maxWidth: '420px' }}>
              {PROFILE.bio}
            </div>
          </div>
        </div>
      </div>

      {/* cat about.md sections */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{ color: 'var(--text-ghost)', marginBottom: '8px', fontSize: '11px' }}>$ cat about.md</div>
        <SectionBlock title="## Role">
          <div>{PROFILE.title}</div>
        </SectionBlock>

        <SectionBlock title="## Contact">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <div><span style={{ color: 'var(--text-ghost)' }}>email    </span>
              <a href={`mailto:${PROFILE.email}`} style={{ color: 'var(--blue)', textDecoration: 'none' }}>{PROFILE.email}</a>
            </div>
            <div><span style={{ color: 'var(--text-ghost)' }}>phone    </span>
              <a href={`tel:${PROFILE.phone}`} style={{ color: 'var(--blue)', textDecoration: 'none' }}>{PROFILE.phone}</a>
            </div>
            <div><span style={{ color: 'var(--text-ghost)' }}>github   </span>
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--blue)', textDecoration: 'none' }}>{PROFILE.github}</a>
            </div>
            <div><span style={{ color: 'var(--text-ghost)' }}>linkedin </span>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--blue)', textDecoration: 'none' }}>{PROFILE.linkedin}</a>
            </div>
            <div><span style={{ color: 'var(--text-ghost)' }}>hrank    </span>
              <a href={PROFILE.hackerrank} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--blue)', textDecoration: 'none' }}>{PROFILE.hackerrank}</a>
            </div>
          </div>
        </SectionBlock>
      </div>

      {/* ps aux — skills as processes */}
      <div>
        <div style={{ color: 'var(--text-ghost)', marginBottom: '8px', fontSize: '11px' }}>$ ps aux —— skill processes</div>
        <div style={{
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: '8px', overflow: 'hidden',
        }}>
          <div style={{
            display: 'grid', gridTemplateColumns: '50px 1fr 60px 60px',
            padding: '8px 16px', borderBottom: '1px solid var(--border)',
            fontSize: '9px', color: 'var(--text-ghost)', letterSpacing: '0.12em',
          }}>
            <span>PID</span><span>PROCESS</span><span>LEVEL</span><span>STATUS</span>
          </div>
          {SKILLS.map((skill, i) => (
            <motion.div
              key={skill.pid}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              style={{
                display: 'grid', gridTemplateColumns: '50px 1fr 60px 60px',
                padding: '10px 16px', borderBottom: '1px solid var(--border-dim)',
                alignItems: 'center',
              }}
            >
              <span style={{ color: 'var(--text-ghost)', fontSize: '10px' }}>{skill.pid}</span>
              <div>
                <div style={{ color: 'var(--text-dim)', marginBottom: '4px', fontSize: '11px' }}>{skill.name}</div>
                <div className="process-bar" style={{ width: '80%' }}>
                  <motion.div
                    className="process-bar-fill"
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ delay: i * 0.05 + 0.2, duration: 0.8, ease: 'easeOut' }}
                  />
                </div>
              </div>
              <span style={{ color: 'var(--green)', fontSize: '10px' }}>{skill.level}%</span>
              <span style={{
                fontSize: '9px', color: 'var(--green)', letterSpacing: '0.1em',
                textShadow: 'var(--bloom-text)',
              }}>ACTIVE</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Philosophy */}
      <div style={{
        marginTop: '20px', padding: '16px 20px',
        border: '1px solid var(--border)', borderRadius: '6px',
        borderLeft: '3px solid var(--green-dim)',
        background: 'var(--green-faint)',
      }}>
        <div style={{ fontSize: '9px', color: 'var(--text-ghost)', letterSpacing: '0.12em', marginBottom: '6px' }}>// PHILOSOPHY</div>
        <div style={{ color: 'var(--text-dim)', fontStyle: 'italic', lineHeight: '1.7' }}>
          "Quality is not an act, it is a habit. The best code is the code that never ships broken — not because it was tested after the fact, but because quality was engineered in from line one."
        </div>
      </div>
    </div>
  );
}

function SectionBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{
      marginBottom: '12px', background: 'var(--surface)',
      border: '1px solid var(--border)', borderRadius: '6px', overflow: 'hidden',
    }}>
      <div style={{
        padding: '6px 16px', borderBottom: '1px solid var(--border)',
        color: 'var(--green)', fontSize: '11px', fontWeight: 600,
        background: 'var(--bg-deep)',
      }}>
        {title}
      </div>
      <div style={{ padding: '12px 16px', lineHeight: '1.7' }}>
        {children}
      </div>
    </div>
  );
}
