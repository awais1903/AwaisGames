import React, { useState } from 'react';
import {
  Settings,
  Volume2,
  VolumeX,
  Monitor,
  Zap,
  Sliders,
  X,
  Gauge,
} from 'lucide-react';
import { useRealmsAtWarStore } from '../../state/useRealmsAtWarStore';
import { rtsAudio } from '../../game/rts/RTSAudio';

export const SettingsModal: React.FC = () => {
  const {
    setScreen,
    isSoundEnabled,
    toggleSound,
    masterVolume,
    setMasterVolume,
  } = useRealmsAtWarStore();

  const [graphicsQuality, setGraphicsQuality] = useState<'ULTRA' | 'HIGH' | 'MEDIUM'>('HIGH');
  const [battleSpeed, setBattleSpeed] = useState<number>(1);
  const [showDamageNumbers, setShowDamageNumbers] = useState<boolean>(true);
  const [screenShake, setScreenShake] = useState<boolean>(true);

  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      background: 'rgba(5, 10, 20, 0.94)',
      backdropFilter: 'blur(12px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      zIndex: 100,
      color: '#f8fafc',
    }}>
      <div style={{
        width: '100%',
        maxWidth: '680px',
        background: 'linear-gradient(180deg, #1e293b 0%, #0f172a 100%)',
        border: '1px solid rgba(148, 163, 184, 0.4)',
        borderRadius: '16px',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8), 0 0 30px rgba(148, 163, 184, 0.2)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}>
        {/* Header */}
        <div style={{
          padding: '18px 24px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'rgba(0, 0, 0, 0.4)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Settings color="#94a3b8" size={26} />
            <div>
              <h2 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 900, letterSpacing: '0.05em' }}>
                WARFARE ENGINE SETTINGS
              </h2>
              <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                Audio synthesizers, battlefield visual detail, and simulation telemetry
              </div>
            </div>
          </div>
          <button
            onClick={() => setScreen('MAIN_MENU')}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#94a3b8',
              cursor: 'pointer',
              padding: '6px',
              borderRadius: '8px',
            }}
          >
            <X size={22} />
          </button>
        </div>

        {/* Settings Body */}
        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Audio Controls */}
          <div style={{
            background: 'rgba(15, 23, 42, 0.7)',
            padding: '16px',
            borderRadius: '12px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800 }}>
                {isSoundEnabled ? <Volume2 size={20} color="#10b981" /> : <VolumeX size={20} color="#ef4444" />}
                <span>Synthesizer Audio & Combat SFX</span>
              </div>

              <button
                onClick={toggleSound}
                style={{
                  background: isSoundEnabled ? '#10b981' : '#ef4444',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '6px',
                  padding: '6px 14px',
                  fontSize: '0.8rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                }}
              >
                {isSoundEnabled ? 'ENABLED' : 'MUTED'}
              </button>
            </div>

            {/* Master Volume Slider */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '6px' }}>
                <span style={{ color: '#94a3b8' }}>Master Volume:</span>
                <b style={{ color: '#f8fafc' }}>{Math.round(masterVolume * 100)}%</b>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={masterVolume}
                onChange={(e) => setMasterVolume(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#38bdf8' }}
              />
            </div>
          </div>

          {/* Graphics & Visual Quality */}
          <div style={{
            background: 'rgba(15, 23, 42, 0.7)',
            padding: '16px',
            borderRadius: '12px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800, marginBottom: '12px' }}>
              <Monitor size={20} color="#38bdf8" />
              <span>Canvas Renderer & Particle Effects</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
              {(['MEDIUM', 'HIGH', 'ULTRA'] as const).map((q) => (
                <button
                  key={q}
                  onClick={() => setGraphicsQuality(q)}
                  style={{
                    background: graphicsQuality === q ? '#0284c7' : '#1e293b',
                    color: '#ffffff',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px',
                    padding: '8px',
                    fontWeight: 800,
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                  }}
                >
                  {q} QUALITY
                </button>
              ))}
            </div>
          </div>

          {/* Gameplay Telemetry Toggles */}
          <div style={{
            background: 'rgba(15, 23, 42, 0.7)',
            padding: '16px',
            borderRadius: '12px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}>
            <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', fontSize: '0.85rem' }}>
              <span>Floating Combat Damage & Crit Counters</span>
              <input
                type="checkbox"
                checked={showDamageNumbers}
                onChange={(e) => setShowDamageNumbers(e.target.checked)}
                style={{ accentColor: '#10b981', width: '18px', height: '18px' }}
              />
            </label>

            <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', fontSize: '0.85rem' }}>
              <span>Nuclear Detonation Camera Shake</span>
              <input
                type="checkbox"
                checked={screenShake}
                onChange={(e) => setScreenShake(e.target.checked)}
                style={{ accentColor: '#f59e0b', width: '18px', height: '18px' }}
              />
            </label>
          </div>
        </div>

        {/* Footer */}
        <div style={{
          padding: '16px 24px',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'rgba(0, 0, 0, 0.4)',
        }}>
          <button
            onClick={() => setScreen('LOADING')}
            style={{
              background: 'rgba(234, 179, 8, 0.15)',
              border: '1px solid rgba(234, 179, 8, 0.4)',
              borderRadius: '8px',
              padding: '10px 16px',
              color: '#fef08a',
              fontWeight: 700,
              fontSize: '0.82rem',
              cursor: 'pointer',
            }}
          >
            🎬 Replay Opening Loading Screen
          </button>

          <button
            onClick={() => setScreen('MAIN_MENU')}
            style={{
              background: '#0284c7',
              border: 'none',
              borderRadius: '8px',
              padding: '10px 24px',
              color: '#ffffff',
              fontWeight: 800,
              fontSize: '0.9rem',
              cursor: 'pointer',
            }}
          >
            Apply & Return
          </button>
        </div>
      </div>
    </div>
  );
};
