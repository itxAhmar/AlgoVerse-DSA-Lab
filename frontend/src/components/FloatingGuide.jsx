import React, { Suspense, lazy, useState } from 'react';
import { X } from 'lucide-react';

const MuseGuide = lazy(() => import('./three/MuseGuide.jsx'));

const MOOD_TEXT = {
  neutral: 'Muse is watching your work.',
  thinking: 'Muse is thinking through the steps…',
  happy: 'Muse liked that result!',
  wow: 'Muse is impressed!',
};

export default function FloatingGuide({ mood = 'neutral' }) {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;
  return (
    <div className="floating-guide" role="complementary" aria-label="Muse, your AlgoVerse guide">
      <button className="floating-guide-close" aria-label="Hide the guide" onClick={() => setDismissed(true)}><X size={13} /></button>
      <Suspense fallback={<div className="guide-fallback" aria-hidden="true" />}><MuseGuide mood={mood} /></Suspense>
      <span className="floating-guide-label">{MOOD_TEXT[mood] || MOOD_TEXT.neutral}</span>
    </div>
  );
}
