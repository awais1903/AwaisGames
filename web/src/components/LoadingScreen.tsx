import React, { useEffect, useState } from 'react';
import { Shield, Sparkles, ChevronRight, Swords, Cpu } from 'lucide-react';
import { useGameStore } from '../state/useGameStore';

export const LoadingScreen: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const { setScreen, initializeFromStorage } = useGameStore();

  useEffect(() => {
    initializeFromStorage();

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsReady(true);
          return 100;
        }
        return prev + Math.floor(Math.random() * 12) + 6;
      });
    }, 120);

    return () => clearInterval(interval);
  }, [initializeFromStorage]);

  const tips = [
    'Use Dimensional Portals to shift tactical battles between Modern cyber tech and Fantasy magic.',
    'Command your friendly army using [E] or the HUD command wheel: Charge targets or Hold ground.',
    'Right-click or hold [Shield] to block 80% of incoming damage.',
    'Coins recruit infantry; Mana Stones unlock dragons and sorcerers.',
    'Consult the War Oracle for strategic countermeasures against enemy factions.',
  ];

  const currentTip = tips[Math.floor((progress / 25) % tips.length)];

  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      background: 'radial-gradient(circle at center, #0f172a 0%, #020617 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      color: '#f8fafc',
      zIndex: 100,
    }}>
      {/* Dimensional Rift Core Art */}
      <div style={{ position: 'relative', marginBottom: '32px' }}>
        <div style={{
          width: '130px',
          height: '130px',
          borderRadius: '50%',
          border: '3px solid #38bdf8',
          boxShadow: '0 0 35px #0284c7, inset 0 0 35px #a855f7',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          animation: 'spin 8s linear infinite',
        }}>
          <div style={{
            width: '90px',
            height: '90px',
            borderRadius: '50%',
            border: '2px dashed #a855f7',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Swords size={40} color="#38bdf8" />
          </div>
        </div>
      </div>

      <h1 style={{
        fontSize: '2.5rem',
        fontWeight: 900,
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
        background: 'linear-gradient(135deg, #38bdf8 0%, #ec4899 50%, #f59e0b 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        marginBottom: '6px',
        textAlign: 'center',
      }}>
        PORTAL DOMINION
      </h1>

      <p style={{
        fontSize: '0.9rem',
        color: '#94a3b8',
        letterSpacing: '0.25em',
        textTransform: 'uppercase',
        marginBottom: '40px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
      }}>
        <Cpu size={16} color="#06b6d4" /> Modern Tech vs Fantasy Magic <Sparkles size={16} color="#c084fc" />
      </p>

      {/* Progress Bar Container */}
      <div style={{ width: '100%', maxWidth: '380px', marginBottom: '16px' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '0.8rem',
          color: '#cbd5e1',
          marginBottom: '8px',
          fontWeight: 600,
        }}>
          <span>{isReady ? 'DIMENSIONAL CONDUIT CHARGED' : 'SYNCHRONIZING REALMS...'}</span>
          <span>{Math.min(100, progress)}%</span>
        </div>
        <div style={{
          width: '100%',
          height: '10px',
          background: 'rgba(30, 41, 59, 0.8)',
          borderRadius: '999px',
          overflow: 'hidden',
          border: '1px solid rgba(56, 189, 248, 0.3)',
        }}>
          <div style={{
            width: `${Math.min(100, progress)}%`,
            height: '100%',
            background: 'linear-gradient(90deg, #0284c7, #38bdf8, #a855f7)',
            borderRadius: '999px',
            transition: 'width 0.2s ease-out',
            boxShadow: '0 0 12px #38bdf8',
          }} />
        </div>
      </div>

      {/* Lore Tip */}
      <div style={{
        maxWidth: '420px',
        textAlign: 'center',
        fontSize: '0.85rem',
        color: '#64748b',
        minHeight: '44px',
        marginBottom: '32px',
        lineHeight: 1.4,
      }}>
        <span style={{ color: '#e2e8f0', fontWeight: 600 }}>TACTICAL ADVICE: </span>
        {currentTip}
      </div>

      {/* Enter Game Button */}
      {isReady && (
        <button
          onClick={() => setScreen('MENU')}
          style={{
            background: 'linear-gradient(135deg, #0284c7 0%, #2563eb 100%)',
            color: '#ffffff',
            border: 'none',
            padding: '14px 36px',
            borderRadius: '12px',
            fontSize: '1rem',
            fontWeight: 800,
            letterSpacing: '0.08em',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            boxShadow: '0 0 25px rgba(37, 99, 235, 0.6)',
            animation: 'pulse 1.8s infinite',
          }}
        >
          ENTER REALMS <ChevronRight size={20} />
        </button>
      )}

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.04); }
        }
      `}</style>
    </div>
  );
};
