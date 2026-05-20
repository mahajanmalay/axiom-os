'use client';
import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import BootSequence from '@/components/boot/BootSequence';
import Desktop from '@/components/desktop/Desktop';

export default function Home() {
  const [phase, setPhase] = useState<'boot' | 'desktop'>('boot');
  const [hasBooted, setHasBooted] = useState(false);

  // Skip boot on reload within same session
  useEffect(() => {
    const booted = sessionStorage.getItem('axiom-booted');
    if (booted === 'true') {
      setPhase('desktop');
      setHasBooted(true);
    }
  }, []);

  const handleBootComplete = useCallback(() => {
    sessionStorage.setItem('axiom-booted', 'true');
    setHasBooted(true);
    setPhase('desktop');
  }, []);

  return (
    <div style={{ width: '100vw', height: '100vh', overflow: 'hidden', background: 'var(--bg-deep)' }}>
      <AnimatePresence mode="wait">
        {phase === 'boot' && !hasBooted ? (
          <BootSequence key="boot" onComplete={handleBootComplete} />
        ) : (
          <motion.div
            key="desktop"
            style={{ width: '100%', height: '100%' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <Desktop />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
