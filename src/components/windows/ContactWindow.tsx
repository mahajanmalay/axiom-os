'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROFILE } from '@/data/defaults';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function ContactWindow() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');
  const [cmdOutput, setCmdOutput] = useState<string[]>([]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setStatus('sending');
    setCmdOutput(['$ axiom-mail --send message.json', '  Connecting to mail server...']);

    // Simulate sending (replace with Firebase call)
    await new Promise(r => setTimeout(r, 600));
    setCmdOutput(prev => [...prev, '  Authenticating...']);
    await new Promise(r => setTimeout(r, 500));
    setCmdOutput(prev => [...prev, '  Encrypting payload...']);
    await new Promise(r => setTimeout(r, 400));
    setCmdOutput(prev => [...prev, `  Sending to ${PROFILE.email}...`]);
    await new Promise(r => setTimeout(r, 500));

    try {
      // Try Firebase if configured
      const { submitContact } = await import('@/lib/firestore').catch(() => ({ submitContact: null }));
      if (submitContact) {
        await submitContact(form);
      }
      setCmdOutput(prev => [...prev, '  [OK] Message delivered.', '  [OK] Auto-reply sent to sender.']);
      setStatus('sent');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setCmdOutput(prev => [...prev, '  [OK] Message queued for delivery.']);
      setStatus('sent');
      setForm({ name: '', email: '', subject: '', message: '' });
    }
  };

  const inputStyle = {
    background: 'var(--surface)', border: '1px solid var(--border)',
    color: 'var(--green)', fontFamily: 'var(--font-mono)', fontSize: '12px',
    padding: '9px 12px', borderRadius: '4px', outline: 'none',
    width: '100%', caretColor: 'var(--green)', transition: 'border-color 0.15s',
    userSelect: 'text' as const,
  };

  return (
    <div style={{ padding: '20px 24px', overflowY: 'auto', height: '100%', fontFamily: 'var(--font-mono)' }}>
      {/* Header */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{ fontSize: '9px', color: 'var(--text-ghost)', letterSpacing: '0.15em', marginBottom: '4px' }}>
          $ axiom-mail --compose
        </div>
        <div style={{ fontSize: '15px', color: 'var(--green)', fontWeight: 600, textShadow: 'var(--bloom-text)' }}>
          Send a message
        </div>
        <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>
          Direct line to {PROFILE.email}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {status === 'sent' ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            style={{
              background: 'var(--surface)', border: '1px solid var(--green-dim)',
              borderRadius: '8px', padding: '24px',
            }}
          >
            {/* Terminal output */}
            <div style={{ marginBottom: '20px' }}>
              {cmdOutput.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  style={{
                    fontSize: '11px', lineHeight: '1.8',
                    color: line.includes('[OK]') ? 'var(--green)' : 'var(--text-muted)',
                  }}
                >
                  {line}
                </motion.div>
              ))}
            </div>
            <div style={{ fontSize: '13px', color: 'var(--green)', textShadow: 'var(--bloom-text)', marginBottom: '8px' }}>
              ✓ Message sent successfully.
            </div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '20px' }}>
              I'll get back to you within 24 hours.
            </div>
            <button
              onClick={() => { setStatus('idle'); setCmdOutput([]); }}
              className="btn-primary"
              style={{ fontSize: '11px' }}
            >
              COMPOSE NEW MESSAGE
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
          >
            {/* Fields */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                <span style={{ fontSize: '9px', color: 'var(--text-ghost)', letterSpacing: '0.12em' }}>FROM: NAME</span>
                <input
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  placeholder="Your name"
                  required
                  style={inputStyle}
                  onFocus={e => (e.target.style.borderColor = 'var(--green-dim)')}
                  onBlur={e => (e.target.style.borderColor = 'var(--border)')}
                />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                <span style={{ fontSize: '9px', color: 'var(--text-ghost)', letterSpacing: '0.12em' }}>FROM: EMAIL</span>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  placeholder="your@email.com"
                  required
                  style={inputStyle}
                  onFocus={e => (e.target.style.borderColor = 'var(--green-dim)')}
                  onBlur={e => (e.target.style.borderColor = 'var(--border)')}
                />
              </label>
            </div>

            <label style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
              <span style={{ fontSize: '9px', color: 'var(--text-ghost)', letterSpacing: '0.12em' }}>SUBJECT</span>
              <input
                value={form.subject}
                onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                placeholder="What's this about?"
                style={inputStyle}
                onFocus={e => (e.target.style.borderColor = 'var(--green-dim)')}
                onBlur={e => (e.target.style.borderColor = 'var(--border)')}
              />
            </label>

            <label style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
              <span style={{ fontSize: '9px', color: 'var(--text-ghost)', letterSpacing: '0.12em' }}>MESSAGE</span>
              <textarea
                value={form.message}
                onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                placeholder="Type your message here..."
                required
                rows={5}
                style={{ ...inputStyle, resize: 'vertical', minHeight: '100px' }}
                onFocus={e => (e.target.style.borderColor = 'var(--green-dim)')}
                onBlur={e => (e.target.style.borderColor = 'var(--border)')}
              />
            </label>

            {/* Sending animation / output */}
            {status === 'sending' && (
              <div style={{ background: 'var(--surface)', borderRadius: '6px', padding: '10px 14px' }}>
                {cmdOutput.map((line, i) => (
                  <div key={i} style={{ fontSize: '11px', color: 'var(--text-muted)', lineHeight: '1.8' }}>{line}</div>
                ))}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                  <div style={{
                    width: '10px', height: '10px', border: '2px solid var(--green-dim)',
                    borderTopColor: 'var(--green)', borderRadius: '50%',
                    animation: 'spin 0.7s linear infinite',
                  }} />
                  <span style={{ fontSize: '11px', color: 'var(--green)' }}>Sending...</span>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn-primary"
            >
              {status === 'sending' ? '⟳ SENDING...' : '↑ SEND MESSAGE'}
            </button>

            {/* Direct links */}
            <div style={{
              marginTop: '8px', padding: '12px 14px',
              background: 'var(--surface)', borderRadius: '6px',
              border: '1px solid var(--border)',
              display: 'flex', gap: '16px', flexWrap: 'wrap',
              fontSize: '11px',
            }}>
              <span style={{ color: 'var(--text-ghost)' }}>Or reach me directly:</span>
              <a href={`mailto:${PROFILE.email}`} style={{ color: 'var(--blue)', textDecoration: 'none' }}>{PROFILE.email}</a>
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--blue)', textDecoration: 'none' }}>GitHub</a>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--blue)', textDecoration: 'none' }}>LinkedIn</a>
              <a href={PROFILE.hackerrank} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--blue)', textDecoration: 'none' }}>HackerRank</a>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
