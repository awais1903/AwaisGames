import React from 'react';
import { soundSynth } from '../../game/audio/SoundSynth';
import { Maximize2, Shield, Globe, Swords, Users } from 'lucide-react';

interface Props {
  onSelectScreen: (screen: 'MAIN_MENU' | 'MULTIPLAYER' | 'CREATE_MATCH' | 'ROOM') => void;
  playerName: string;
  playerLevel: number;
}

export const FourPanelOverview: React.FC<Props> = ({ onSelectScreen }) => {
  const quadrants = [
    {
      id: 'MAIN_MENU' as const,
      title: 'Main Menu',
      sub: 'Two Worlds. One War.',
      icon: <Shield size={20} color="#ffd37a" />,
      style: { left: 0, top: 0, width: '50%', height: '50%' },
    },
    {
      id: 'MULTIPLAYER' as const,
      title: 'Multiplayer Lobby',
      sub: 'Public & Custom Rooms',
      icon: <Globe size={20} color="#38bdf8" />,
      style: { left: '50%', top: 0, width: '50%', height: '50%' },
    },
    {
      id: 'CREATE_MATCH' as const,
      title: 'Create Match',
      sub: 'Conquest, Domination, Survival',
      icon: <Swords size={20} color="#e0a030" />,
      style: { left: 0, top: '50%', width: '50%', height: '50%' },
    },
    {
      id: 'ROOM' as const,
      title: 'Room: Epic Showdown',
      sub: 'Live Chat & Players (8/16)',
      icon: <Users size={20} color="#a855f7" />,
      style: { left: '50%', top: '50%', width: '50%', height: '50%' },
    },
  ];

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        background: '#040614',
      }}
    >
      {/* High-Res Image Backdrop Matching User Screenshot */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url('./assets/IMG-20261103-WA0001_1__b7158312.jpg')`,
          backgroundSize: '100% 100%',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />

      {/* Grid Divider Lines */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 0,
          bottom: 0,
          width: 2,
          background: 'linear-gradient(180deg, rgba(224,160,48,0.8), rgba(168,85,247,0.8), rgba(224,160,48,0.8))',
          boxShadow: '0 0 10px rgba(224,160,48,0.6)',
          zIndex: 10,
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: '50%',
          height: 2,
          background: 'linear-gradient(90deg, rgba(224,160,48,0.8), rgba(168,85,247,0.8), rgba(224,160,48,0.8))',
          boxShadow: '0 0 10px rgba(224,160,48,0.6)',
          zIndex: 10,
          pointerEvents: 'none',
        }}
      />

      {/* Interactive Quadrants with Hover and Tap */}
      {quadrants.map((q) => (
        <div
          key={q.id}
          onClick={() => {
            soundSynth.uiClick();
            onSelectScreen(q.id);
          }}
          style={{
            position: 'absolute',
            ...q.style,
            cursor: 'pointer',
            zIndex: 15,
            transition: 'background 0.2s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(224,160,48,0.08)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
          }}
        >
          {/* Subtle Tag / Corner Button */}
          <div
            style={{
              position: 'absolute',
              right: 14,
              bottom: 14,
              padding: '6px 14px',
              background: 'rgba(8,12,36,0.92)',
              border: '1.5px solid rgba(224,160,48,0.7)',
              borderRadius: 6,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              color: '#f8fafc',
              fontFamily: "'Marcellus', serif",
              fontSize: 15,
              fontWeight: 700,
              boxShadow: '0 4px 14px rgba(0,0,0,0.8)',
              pointerEvents: 'none',
            }}
          >
            {q.icon}
            <span>Open {q.title}</span>
            <Maximize2 size={16} color="#ffd37a" />
          </div>
        </div>
      ))}
    </div>
  );
};
