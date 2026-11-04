import React, { useState } from 'react';
import {
  X,
  Swords,
  Star,
  ShieldAlert,
  Crown,
  Castle,
  ChevronLeft,
  ChevronRight,
  Check,
  ArrowLeftRight,
} from 'lucide-react';
import { soundSynth } from '../../game/audio/SoundSynth';

interface Props {
  onBack: () => void;
  onStartMatch: () => void;
}

const MODES = [
  { id: 'conquest', name: 'Conquest', icon: Swords },
  { id: 'domination', name: 'Domination', icon: Star },
  { id: 'survival', name: 'Survival', icon: ShieldAlert },
  { id: 'battleroyale', name: 'Battle Royale', icon: Crown },
  { id: 'defense', name: 'Defense', icon: Castle },
];

const MAPS = [
  { name: 'Ruined Fortress', image: './assets/IMG-20261102-WA0004_cf33fbdb.jpg' },
  { name: 'Lost Kingdom', image: './assets/IMG-20261102-WA0002_6ea49fe9.jpg' },
  { name: 'Dragon Spire', image: './assets/IMG-20261102-WA0003_0b6d6930.jpg' },
  { name: 'Iron Frontier', image: './assets/IMG-20261102-WA0001_a89a6db9.jpg' },
];

export const CreateMatchScreen: React.FC<Props> = ({ onBack, onStartMatch }) => {
  const [selectedMode, setSelectedMode] = useState('conquest');
  const [selectedFaction, setSelectedFaction] = useState<'MODERN' | 'FANTASY'>('MODERN');
  const [mapIndex, setMapIndex] = useState(0);
  const [allowAi, setAllowAi] = useState(false);
  const [fogOfWar, setFogOfWar] = useState(true);
  const [randomEvents, setRandomEvents] = useState(true);
  const [playerCount, setPlayerCount] = useState('2 - 16');
  const [difficulty, setDifficulty] = useState('Normal');

  const currentMap = MAPS[mapIndex];

  const nextMap = () => {
    soundSynth.uiClick();
    setMapIndex((i) => (i + 1) % MAPS.length);
  };

  const prevMap = () => {
    soundSynth.uiClick();
    setMapIndex((i) => (i - 1 + MAPS.length) % MAPS.length);
  };

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #090c24 0%, #060818 100%)',
        color: '#f8fafc',
        fontFamily: "'Marcellus', 'Cinzel', serif",
        userSelect: 'none',
      }}
    >
      {/* Background Military / Castle subtle texture */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url('./assets/IMG-20261102-WA0004_cf33fbdb.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.22,
          filter: 'blur(2px)',
          pointerEvents: 'none',
        }}
      />

      {/* Outer Border with corner ornaments */}
      <div
        style={{
          position: 'absolute',
          inset: 8,
          border: '2px solid rgba(176,140,255,0.4)',
          boxShadow: 'inset 0 0 50px rgba(90,50,200,0.3)',
          pointerEvents: 'none',
        }}
      />

      {/* Header */}
      <div
        style={{
          position: 'absolute',
          left: 32,
          top: 24,
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          zIndex: 10,
        }}
      >
        <button
          onClick={() => {
            soundSynth.uiClick();
            onBack();
          }}
          style={{
            background: 'none',
            border: 'none',
            color: '#ffd37a',
            cursor: 'pointer',
            padding: 4,
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <X size={38} strokeWidth={2.5} />
        </button>
        <h2
          style={{
            margin: 0,
            fontSize: 42,
            fontWeight: 800,
            color: '#f8fafc',
            letterSpacing: '0.04em',
            textShadow: '0 2px 10px rgba(0,0,0,0.8)',
          }}
        >
          Create Match
        </h2>
      </div>

      {/* Main 3-Column Content Layout */}
      <div
        style={{
          position: 'absolute',
          left: 48,
          right: 48,
          top: 96,
          bottom: 120,
          display: 'flex',
          gap: 36,
          zIndex: 10,
        }}
      >
        {/* Left Column: Game Mode */}
        <div style={{ width: 280 }}>
          <div
            style={{
              fontSize: 26,
              color: '#d6d3ee',
              marginBottom: 16,
              letterSpacing: '0.02em',
            }}
          >
            Game Mode
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {MODES.map((mode) => {
              const active = selectedMode === mode.id;
              const Icon = mode.icon;
              return (
                <button
                  key={mode.id}
                  onClick={() => {
                    soundSynth.uiClick();
                    setSelectedMode(mode.id);
                  }}
                  style={{
                    width: '100%',
                    height: 58,
                    padding: active ? 2 : 1,
                    border: 'none',
                    cursor: 'pointer',
                    background: active
                      ? 'linear-gradient(180deg, #ffd37a 0%, #e0a030 50%, #8a5416 100%)'
                      : 'linear-gradient(180deg, rgba(80,90,140,0.5), rgba(30,35,70,0.5))',
                    clipPath:
                      'polygon(10px 0, calc(100% - 10px) 0, 100% 10px, 100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0 calc(100% - 10px), 0 10px)',
                    filter: active
                      ? 'drop-shadow(0 0 10px rgba(224,160,48,0.6))'
                      : 'none',
                  }}
                >
                  <div
                    style={{
                      width: '100%',
                      height: '100%',
                      background: active
                        ? 'linear-gradient(90deg, #b45309 0%, #78350f 100%)'
                        : 'rgba(12,16,42,0.85)',
                      clipPath:
                        'polygon(8px 0, calc(100% - 8px) 0, 100% 8px, 100% calc(100% - 8px), calc(100% - 8px) 100%, 8px 100%, 0 calc(100% - 8px), 0 8px)',
                      display: 'flex',
                      alignItems: 'center',
                      padding: '0 18px',
                      gap: 14,
                      color: active ? '#fff' : '#cbd5e1',
                      fontSize: 24,
                      fontWeight: 700,
                      fontFamily: "'Marcellus', serif",
                    }}
                  >
                    <Icon size={26} color={active ? '#ffd37a' : '#94a3b8'} />
                    <span>{mode.name}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Center Column: Select Faction */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              fontSize: 26,
              color: '#d6d3ee',
              marginBottom: 16,
              letterSpacing: '0.02em',
            }}
          >
            Select Faction
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 24,
              flex: 1,
            }}
          >
            {/* Modern Humans Card */}
            <div
              onClick={() => {
                soundSynth.uiClick();
                setSelectedFaction('MODERN');
              }}
              style={{
                flex: 1,
                maxWidth: 240,
                height: 290,
                background:
                  selectedFaction === 'MODERN'
                    ? 'radial-gradient(circle at 50% 35%, rgba(30,64,175,0.6), rgba(10,18,50,0.95))'
                    : 'rgba(12,16,42,0.8)',
                border:
                  selectedFaction === 'MODERN'
                    ? '2.5px solid #38bdf8'
                    : '1.5px solid rgba(148,163,184,0.3)',
                boxShadow:
                  selectedFaction === 'MODERN'
                    ? '0 0 25px rgba(56,189,248,0.5)'
                    : 'none',
                borderRadius: 8,
                padding: '24px 16px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {/* Eagle Crest */}
              <div
                style={{
                  width: 108,
                  height: 108,
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, #1e40af, #0f172a)',
                  border: '2px solid #60a5fa',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 54,
                  marginBottom: 20,
                  boxShadow: '0 0 16px rgba(59,130,246,0.6)',
                }}
              >
                🦅
              </div>
              <div style={{ fontSize: 26, fontWeight: 900, color: '#f8fafc' }}>
                Modern
              </div>
              <div style={{ fontSize: 22, color: '#93c5fd' }}>Humans</div>
            </div>

            {/* Swap Button */}
            <button
              onClick={() => {
                soundSynth.uiClick();
                setSelectedFaction((f) => (f === 'MODERN' ? 'FANTASY' : 'MODERN'));
              }}
              style={{
                width: 52,
                height: 52,
                borderRadius: '50%',
                background: 'rgba(30,41,80,0.85)',
                border: '1.5px solid #ffd37a',
                color: '#ffd37a',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ArrowLeftRight size={24} />
            </button>

            {/* Fantasy Realm Card */}
            <div
              onClick={() => {
                soundSynth.uiClick();
                setSelectedFaction('FANTASY');
              }}
              style={{
                flex: 1,
                maxWidth: 240,
                height: 290,
                background:
                  selectedFaction === 'FANTASY'
                    ? 'radial-gradient(circle at 50% 35%, rgba(126,34,206,0.6), rgba(15,10,38,0.95))'
                    : 'rgba(12,16,42,0.8)',
                border:
                  selectedFaction === 'FANTASY'
                    ? '2.5px solid #c084fc'
                    : '1.5px solid rgba(148,163,184,0.3)',
                boxShadow:
                  selectedFaction === 'FANTASY'
                    ? '0 0 25px rgba(192,132,252,0.5)'
                    : 'none',
                borderRadius: 8,
                padding: '24px 16px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {/* World Tree Crest */}
              <div
                style={{
                  width: 108,
                  height: 108,
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, #7e22ce, #0f172a)',
                  border: '2px solid #c084fc',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 54,
                  marginBottom: 20,
                  boxShadow: '0 0 16px rgba(168,85,247,0.6)',
                }}
              >
                🌳
              </div>
              <div style={{ fontSize: 26, fontWeight: 900, color: '#f8fafc' }}>
                Fantasy
              </div>
              <div style={{ fontSize: 22, color: '#e9d5ff' }}>Realm</div>
            </div>
          </div>
        </div>

        {/* Right Column: Map & Settings */}
        <div style={{ width: 340, display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              fontSize: 26,
              color: '#d6d3ee',
              marginBottom: 16,
              letterSpacing: '0.02em',
            }}
          >
            Map
          </div>

          {/* Map Carousel */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: 180,
              borderRadius: 8,
              border: '2px solid rgba(224,160,48,0.6)',
              overflow: 'hidden',
              boxShadow: '0 0 16px rgba(0,0,0,0.6)',
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                backgroundImage: `url('${currentMap.image}')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
            {/* Arrows */}
            <button
              onClick={prevMap}
              style={{
                position: 'absolute',
                left: 8,
                top: '50%',
                transform: 'translateY(-50%)',
                width: 38,
                height: 38,
                borderRadius: '50%',
                background: 'rgba(0,0,0,0.6)',
                border: '1px solid #ffd37a',
                color: '#ffd37a',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextMap}
              style={{
                position: 'absolute',
                right: 8,
                top: '50%',
                transform: 'translateY(-50%)',
                width: 38,
                height: 38,
                borderRadius: '50%',
                background: 'rgba(0,0,0,0.6)',
                border: '1px solid #ffd37a',
                color: '#ffd37a',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ChevronRight size={24} />
            </button>
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 0,
                padding: '6px 0',
                background: 'rgba(5,7,20,0.85)',
                textAlign: 'center',
                fontSize: 20,
                fontWeight: 700,
                color: '#ffd37a',
              }}
            >
              {currentMap.name}
            </div>
          </div>

          {/* Players Picker */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: 20,
              padding: '10px 14px',
              background: 'rgba(14,18,48,0.7)',
              borderRadius: 6,
              border: '1px solid rgba(224,160,48,0.3)',
              cursor: 'pointer',
            }}
            onClick={() => {
              soundSynth.uiClick();
              setPlayerCount((p) => (p === '2 - 16' ? '4 - 8' : p === '4 - 8' ? '8 - 16' : '2 - 16'));
            }}
          >
            <span style={{ fontSize: 22, color: '#cbd5e1' }}>Players</span>
            <span style={{ fontSize: 22, color: '#ffd37a', fontWeight: 700 }}>
              👤 {playerCount} &gt;
            </span>
          </div>

          {/* Difficulty Picker */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: 12,
              padding: '10px 14px',
              background: 'rgba(14,18,48,0.7)',
              borderRadius: 6,
              border: '1px solid rgba(224,160,48,0.3)',
              cursor: 'pointer',
            }}
            onClick={() => {
              soundSynth.uiClick();
              setDifficulty((d) => (d === 'Normal' ? 'Hard' : d === 'Hard' ? 'Nightmare' : 'Normal'));
            }}
          >
            <span style={{ fontSize: 22, color: '#cbd5e1' }}>Difficulty</span>
            <span style={{ fontSize: 22, color: '#38bdf8', fontWeight: 700 }}>
              📶 {difficulty} &gt;
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Checkbox Options and Start Button */}
      <div
        style={{
          position: 'absolute',
          left: 48,
          right: 48,
          bottom: 28,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 10,
        }}
      >
        {/* Checkbox Options */}
        <div style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
          {[
            { label: 'Allow AI', val: allowAi, set: setAllowAi },
            { label: 'Fog of War', val: fogOfWar, set: setFogOfWar },
            { label: 'Random Events', val: randomEvents, set: setRandomEvents },
          ].map((item) => (
            <label
              key={item.label}
              onClick={() => {
                soundSynth.uiClick();
                item.set(!item.val);
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                cursor: 'pointer',
                fontSize: 22,
                color: item.val ? '#ffd37a' : '#cbd5e1',
              }}
            >
              <div
                style={{
                  width: 24,
                  height: 24,
                  border: item.val ? '2px solid #ffd37a' : '2px solid #64748b',
                  borderRadius: 4,
                  background: item.val ? '#b45309' : 'rgba(0,0,0,0.5)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {item.val && <Check size={18} color="#fff" strokeWidth={3} />}
              </div>
              <span>{item.label}</span>
            </label>
          ))}
        </div>

        {/* Start Match Chamfered Gold Button */}
        <button
          onClick={() => {
            soundSynth.levelUp();
            onStartMatch();
          }}
          style={{
            width: 290,
            height: 72,
            padding: 3,
            border: 'none',
            cursor: 'pointer',
            background: 'linear-gradient(180deg, #ffd37a 0%, #e0a030 50%, #8a5416 100%)',
            clipPath:
              'polygon(14px 0, calc(100% - 14px) 0, 100% 14px, 100% calc(100% - 14px), calc(100% - 14px) 100%, 14px 100%, 0 calc(100% - 14px), 0 14px)',
            filter: 'drop-shadow(0 0 14px rgba(255,160,30,0.75))',
            transition: 'transform 0.1s, filter 0.15s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.filter = 'drop-shadow(0 0 20px rgba(255,200,80,0.9))';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.filter = 'drop-shadow(0 0 14px rgba(255,160,30,0.75))';
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              background: 'linear-gradient(180deg, #b45309 0%, #78350f 100%)',
              clipPath:
                'polygon(12px 0, calc(100% - 12px) 0, 100% 12px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 12px 100%, 0 calc(100% - 12px), 0 12px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 34,
              fontWeight: 900,
              color: '#fff',
              letterSpacing: '0.04em',
              textShadow: '0 2px 6px rgba(0,0,0,0.8)',
            }}
          >
            Start Match
          </div>
        </button>
      </div>
    </div>
  );
};
