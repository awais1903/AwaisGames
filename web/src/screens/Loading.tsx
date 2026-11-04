import React, { useEffect, useState } from 'react';

const ASSETS = [
  './assets/loading_bg.jpg',
  './assets/logo.png',
  './assets/lobby_bg.jpg',
  './assets/banner1.jpg',
  './assets/banner2.jpg',
  './assets/banner3.jpg',
  './assets/fallback_char.jpg',
];

const STAGES = ['Checking for updates...', 'Loading resources...', 'Preparing the battlefield...', 'Connecting to server...'];
const TIPS = [
  'Two worlds, one war: build your army and invade the other realm.',
  'Upgrade your World Tree to raise the supply cap of your army.',
  'Complete missions to earn Gold and Gems.',
  'Combine technology and magic with Equipment Fusion.',
];

const MIN_MS = 2000;

/** Loading screen: art + progress bar + tips (real image preloading + minimum time). */
export const Loading: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  const [progress, setProgress] = useState(0);
  const [tip] = useState(() => TIPS[Math.floor(Math.random() * TIPS.length)]);

  useEffect(() => {
    let loaded = 0;
    ASSETS.forEach((src) => {
      const img = new Image();
      const done = () => { loaded++; };
      img.onload = done;
      img.onerror = done;
      img.src = src;
    });

    const start = performance.now();
    let finished = false;
    const id = setInterval(() => {
      const timeFrac = Math.min(1, (performance.now() - start) / MIN_MS);
      const assetFrac = loaded / ASSETS.length;
      // ease so the bar feels natural (slows near the end)
      const target = Math.min(timeFrac, assetFrac);
      const eased = 1 - Math.pow(1 - target, 2);
      setProgress(eased);
      if (target >= 1 && !finished) {
        finished = true;
        clearInterval(id);
        setTimeout(onDone, 250);
      }
    }, 60);
    return () => clearInterval(id);
  }, [onDone]);

  const pct = Math.round(progress * 100);
  const stage = STAGES[Math.min(STAGES.length - 1, Math.floor(progress * STAGES.length))];

  return (
    <div className="screen loading">
      <div className="loading-bg" />
      <div className="loading-shade" />

      {/* Quick Skip button */}
      <button
        onClick={onDone}
        style={{
          position: 'absolute',
          top: 20,
          right: 24,
          zIndex: 30,
          padding: '6px 16px',
          background: 'rgba(8,12,32,0.85)',
          border: '1.5px solid #ffd37a',
          borderRadius: 20,
          color: '#ffd37a',
          fontSize: 13,
          fontWeight: 700,
          cursor: 'pointer',
          letterSpacing: '0.05em',
        }}
      >
        Skip Loading &gt;&gt;
      </button>

      <div className="loading-bottom">
        <div className="loading-tip">TIP: {tip}</div>
        <div className="loading-row">
          <span>{stage}</span>
          <span>{pct}%</span>
        </div>
        <div className="bar"><div className="bar-fill" style={{ width: `${pct}%` }} /></div>
      </div>
      <div className="version">v0.1.0</div>
    </div>
  );
};
