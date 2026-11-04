import React from 'react';
import {
  Globe,
  Swords,
  Shield,
  Settings,
  BookOpen,
  LogOut,
  User,
  Sparkles,
  Scroll,
} from 'lucide-react';
import { soundSynth } from '../../game/audio/SoundSynth';

interface Props {
  onOpenMultiplayer: () => void;
  onOpenCreateMatch: () => void;
  onOpenSettings: () => void;
  onOpenMissions?: () => void;
  onLogout: () => void;
  playerName: string;
  playerLevel: number;
}

export const MainMenuScreen: React.FC<Props> = ({
  onOpenMultiplayer,
  onOpenCreateMatch,
  onOpenSettings,
  onOpenMissions,
  onLogout,
  playerName,
  playerLevel,
}) => {
  const menuItems = [
    {
      id: 'campaign',
      label: 'Campaign',
      icon: <Shield size={28} color="#ffd37a" />,
      active: true,
      onClick: () => {
        soundSynth.uiClick();
      },
    },
    {
      id: 'multiplayer',
      label: 'Multiplayer',
      icon: <Globe size={28} color="#ffd37a" />,
      active: false,
      onClick: () => {
        soundSynth.uiClick();
        onOpenMultiplayer();
      },
    },
    {
      id: 'missions',
      label: 'Daily Missions',
      icon: <Scroll size={28} color="#ffd37a" />,
      active: false,
      onClick: () => {
        soundSynth.uiClick();
        onOpenMissions?.();
      },
    },
    {
      id: 'free_battle',
      label: 'Free Battle',
      icon: <Swords size={28} color="#ffd37a" />,
      active: false,
      onClick: () => {
        soundSynth.uiClick();
        onOpenCreateMatch();
      },
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: <Settings size={28} color="#ffd37a" />,
      active: false,
      onClick: () => {
        soundSynth.uiClick();
        onOpenSettings();
      },
    },
    {
      id: 'archives',
      label: 'Archives',
      icon: <BookOpen size={28} color="#ffd37a" />,
      active: false,
      onClick: () => {
        soundSynth.uiClick();
      },
    },
    {
      id: 'exit',
      label: 'Exit Game',
      icon: <LogOut size={28} color="#f87171" />,
      active: false,
      onClick: () => {
        soundSynth.uiClick();
        onLogout();
      },
    },
  ];

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        backgroundImage: `url('./assets/IMG-20261102-WA0004_cf33fbdb.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        userSelect: 'none',
      }}
    >
      {/* Dark Vignette Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at 50% 45%, rgba(10,14,35,0.2) 0%, rgba(5,7,22,0.85) 100%), linear-gradient(90deg, rgba(5,8,22,0.92) 0%, rgba(5,8,22,0.6) 35%, rgba(5,8,22,0.15) 60%, rgba(5,8,22,0.7) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Top Left Logo & Title */}
      <div
        style={{
          position: 'absolute',
          left: 48,
          top: 36,
          zIndex: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Sparkles size={28} color="#e0a030" />
          <h1
            style={{
              margin: 0,
              fontSize: 54,
              fontWeight: 900,
              fontFamily: "'Marcellus', 'Cinzel', serif",
              letterSpacing: '0.08em',
              background: 'linear-gradient(180deg, #fff2cc 0%, #ffd37a 40%, #e0a030 75%, #8a5416 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.9))',
              lineHeight: 1.1,
            }}
          >
            REALMS AT WAR
          </h1>
        </div>
        <div
          style={{
            fontSize: 22,
            fontStyle: 'italic',
            letterSpacing: '0.12em',
            color: '#e2e8f0',
            textShadow: '0 2px 8px rgba(0,0,0,0.9)',
            marginTop: 4,
            paddingLeft: 40,
            fontFamily: "'Marcellus', serif",
          }}
        >
          Two Worlds. One War.
        </div>
      </div>

      {/* Top Right User Profile Badge */}
      <div
        style={{
          position: 'absolute',
          right: 48,
          top: 36,
          zIndex: 10,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          padding: '8px 20px',
          background: 'linear-gradient(180deg, rgba(22,26,62,0.92), rgba(11,14,38,0.95))',
          border: '1.5px solid rgba(224,160,48,0.5)',
          borderRadius: 8,
          boxShadow: '0 4px 16px rgba(0,0,0,0.6)',
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: '50%',
            background: 'radial-gradient(circle, #3b82f6, #1e1b4b)',
            border: '2px solid #ffd37a',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
          }}
        >
          <User size={24} />
        </div>
        <div style={{ textAlign: 'left', fontFamily: "'Marcellus', serif" }}>
          <div style={{ fontSize: 18, fontWeight: 900, color: '#fef08a' }}>
            Lv. {playerLevel || 12}
          </div>
          <div style={{ fontSize: 14, color: '#cbd5e1', letterSpacing: '0.04em' }}>
            {playerName || 'Commander'}
          </div>
        </div>
      </div>

      {/* Left Menu Column */}
      <div
        style={{
          position: 'absolute',
          left: 48,
          top: 155,
          width: 320,
          display: 'flex',
          flexDirection: 'column',
          gap: 13,
          zIndex: 10,
        }}
      >
        {menuItems.map((item) => {
          const isGold = item.id === 'campaign' || item.id === 'multiplayer' || item.id === 'missions';
          return (
            <button
              key={item.id}
              onClick={item.onClick}
              style={{
                width: '100%',
                height: 56,
                padding: '2px',
                border: 'none',
                cursor: 'pointer',
                background: isGold
                  ? 'linear-gradient(180deg, #ffd37a 0%, #e0a030 50%, #8a5416 100%)'
                  : 'linear-gradient(180deg, rgba(160,170,220,0.4) 0%, rgba(80,90,140,0.3) 100%)',
                clipPath:
                  'polygon(12px 0, calc(100% - 12px) 0, 100% 12px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 12px 100%, 0 calc(100% - 12px), 0 12px)',
                filter: isGold
                  ? 'drop-shadow(0 0 10px rgba(224,160,48,0.5))'
                  : 'drop-shadow(0 4px 8px rgba(0,0,0,0.5))',
                transition: 'transform 0.12s, filter 0.15s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.filter = 'drop-shadow(0 0 16px rgba(255,200,80,0.8))';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.filter = isGold
                  ? 'drop-shadow(0 0 10px rgba(224,160,48,0.5))'
                  : 'drop-shadow(0 4px 8px rgba(0,0,0,0.5))';
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  background: isGold
                    ? 'linear-gradient(90deg, #d97706 0%, #b45309 30%, #78350f 100%)'
                    : 'linear-gradient(90deg, rgba(20,24,55,0.95) 0%, rgba(10,12,32,0.95) 100%)',
                  clipPath:
                    'polygon(10px 0, calc(100% - 10px) 0, 100% 10px, 100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0 calc(100% - 10px), 0 10px)',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 20px',
                  gap: 16,
                  color: isGold ? '#fff' : '#e2e8f0',
                  fontFamily: "'Marcellus', serif",
                  fontSize: 24,
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                }}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom Tagline */}
      <div
        style={{
          position: 'absolute',
          left: 48,
          bottom: 24,
          fontSize: 24,
          fontStyle: 'italic',
          letterSpacing: '0.08em',
          color: '#fef08a',
          fontFamily: "'Marcellus', serif",
          textShadow: '0 2px 10px rgba(0,0,0,0.9)',
          zIndex: 10,
        }}
      >
        Conquer. Unify. Triumph.
      </div>
    </div>
  );
};
