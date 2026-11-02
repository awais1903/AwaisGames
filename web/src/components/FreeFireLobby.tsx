import React, { useState } from 'react';
import {
  Swords,
  Map,
  Users,
  Brain,
  Sliders,
  Gift,
  Shield,
  Volume2,
  VolumeX,
  Sparkles,
  Coins,
  Gem,
  Flame,
  ChevronRight,
  Compass,
  Trophy,
  FlameKindling,
  UserCheck,
  Radio,
  Settings,
} from 'lucide-react';
import { useGameStore } from '../state/useGameStore';
import { useRealmsAtWarStore } from '../state/useRealmsAtWarStore';
import { Lobby3DCanvas } from './Lobby3DCanvas';
import { soundSynth } from '../game/audio/SoundSynth';

export const FreeFireLobby: React.FC = () => {
  const {
    stats,
    currencies,
    heroes,
    activeRealm,
    soundEnabled,
    setScreen,
    setRealm,
    toggleSound,
  } = useGameStore();

  const [isSquadMode, setIsSquadMode] = useState(true);

  const activeHero = heroes.find((h) => h.id === stats.activeCharacterId) || heroes[0];

  const handleStartGame = () => {
    soundSynth.levelUp();
    setScreen('PLAYING');
  };

  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      background: 'radial-gradient(circle at 50% 30%, #1e1b4b 0%, #090a16 65%, #020617 100%)',
      color: '#f8fafc',
      overflow: 'hidden',
      userSelect: 'none',
    }}>
      {/* 1. 3D Character Showcase Viewport in Center */}
      <Lobby3DCanvas />

      {/* 2. Top Header Bar (Free Fire Style: Profile, Currencies, Settings) */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        padding: '16px 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.9) 0%, transparent 100%)',
        zIndex: 10,
        pointerEvents: 'none',
      }}>
        {/* Left Profile Card */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          background: 'rgba(15, 23, 42, 0.75)',
          backdropFilter: 'blur(8px)',
          padding: '6px 14px',
          borderRadius: '999px',
          border: '1px solid rgba(56, 189, 248, 0.3)',
          pointerEvents: 'auto',
          cursor: 'pointer',
        }}
        onClick={() => setScreen('CHARACTER_TRAINING')}
        >
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            background: activeHero.armorColor,
            border: '2px solid #ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 900,
            fontSize: '0.9rem',
          }}>
            {activeHero.name[0]}
          </div>

          <div>
            <div style={{ fontWeight: 900, fontSize: '0.85rem', color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>{activeHero.name}</span>
              <span style={{ fontSize: '0.7rem', color: '#f59e0b', fontWeight: 800 }}>★ GRANDMASTER</span>
            </div>
            <div style={{ fontSize: '0.7rem', color: '#38bdf8', fontWeight: 700 }}>
              LVL {stats.level} COMMANDER • XP {stats.xp}/{stats.xpToNextLevel}
            </div>
          </div>
        </div>

        {/* Center Currencies Bar */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '14px',
          background: 'rgba(15, 23, 42, 0.75)',
          backdropFilter: 'blur(8px)',
          padding: '6px 16px',
          borderRadius: '999px',
          border: '1px solid rgba(148, 163, 184, 0.2)',
          pointerEvents: 'auto',
        }}>
          {/* Gold Coins */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', fontWeight: 800, color: '#facc15' }}>
            <Coins size={16} />
            <span>{currencies.coins.toLocaleString()}</span>
          </div>

          {/* Tech Gems / Diamonds */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', fontWeight: 800, color: '#38bdf8' }}>
            <Gem size={16} />
            <span>{currencies.gems}</span>
          </div>

          {/* Astral Mana */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', fontWeight: 800, color: '#c084fc' }}>
            <Flame size={16} />
            <span>{currencies.manaStones}</span>
          </div>
        </div>

        {/* Right Settings */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', pointerEvents: 'auto' }}>
          <button
            onClick={() => useRealmsAtWarStore.getState().setScreen('MAIN_MENU')}
            title="Realms at War Main Menu"
            style={{
              background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
              border: '1px solid #fef08a',
              color: '#000000',
              padding: '6px 14px',
              borderRadius: '12px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontWeight: 900,
              fontSize: '0.78rem',
            }}
          >
            <Swords size={16} />
            <span>WAR ROOM</span>
          </button>

          <button
            onClick={() => setScreen('CUSTOM_HUD')}
            title="Custom HUD"
            style={{
              background: 'rgba(15, 23, 42, 0.8)',
              border: '1px solid rgba(56, 189, 248, 0.4)',
              color: '#38bdf8',
              padding: '8px',
              borderRadius: '50%',
              cursor: 'pointer',
              display: 'flex',
            }}
          >
            <Sliders size={18} />
          </button>

          <button
            onClick={toggleSound}
            style={{
              background: 'rgba(15, 23, 42, 0.8)',
              border: '1px solid rgba(148, 163, 184, 0.3)',
              color: '#f8fafc',
              padding: '8px',
              borderRadius: '50%',
              cursor: 'pointer',
              display: 'flex',
            }}
          >
            {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} color="#ef4444" />}
          </button>
        </div>
      </div>

      {/* 3. Left Sidebar (Free Fire Events, Pass, Armory) */}
      <div style={{
        position: 'absolute',
        top: '90px',
        left: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        zIndex: 10,
      }}>
        {/* EVENTS Button with glowing badge */}
        <button
          onClick={() => setScreen('EVENTS')}
          style={{
            background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.85), rgba(185, 28, 28, 0.85))',
            border: '2px solid #f87171',
            borderRadius: '16px',
            padding: '12px 16px',
            color: '#ffffff',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            boxShadow: '0 0 20px rgba(239, 68, 68, 0.5)',
            textAlign: 'left',
          }}
        >
          <Gift size={22} color="#facc15" />
          <div>
            <div style={{ fontWeight: 900, fontSize: '0.85rem', letterSpacing: '0.05em' }}>NEW EVENTS</div>
            <div style={{ fontSize: '0.65rem', color: '#fef08a', fontWeight: 700 }}>Claim Free Gems</div>
          </div>
        </button>

        {/* DOMINION BATTLE PASS */}
        <button
          onClick={() => setScreen('EVENTS')}
          style={{
            background: 'rgba(15, 23, 42, 0.8)',
            border: '1px solid rgba(245, 158, 11, 0.4)',
            borderRadius: '16px',
            padding: '12px 16px',
            color: '#ffffff',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            textAlign: 'left',
          }}
        >
          <Trophy size={20} color="#f59e0b" />
          <div>
            <div style={{ fontWeight: 800, fontSize: '0.8rem' }}>ELITE PASS</div>
            <div style={{ fontSize: '0.65rem', color: '#94a3b8' }}>Tier 14 • 800/1000</div>
          </div>
        </button>

        {/* CUSTOM HUD QUICK BUTTON */}
        <button
          onClick={() => setScreen('CUSTOM_HUD')}
          style={{
            background: 'rgba(15, 23, 42, 0.8)',
            border: '1px solid rgba(56, 189, 248, 0.4)',
            borderRadius: '16px',
            padding: '12px 16px',
            color: '#ffffff',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            textAlign: 'left',
          }}
        >
          <Sliders size={20} color="#38bdf8" />
          <div>
            <div style={{ fontWeight: 800, fontSize: '0.8rem' }}>CUSTOM HUD</div>
            <div style={{ fontSize: '0.65rem', color: '#94a3b8' }}>Edit Touch Layout</div>
          </div>
        </button>
      </div>

      {/* 4. Right Sidebar (Free Fire Character, Training, War Map, Oracle) */}
      <div style={{
        position: 'absolute',
        top: '90px',
        right: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        zIndex: 10,
      }}>
        {/* CHARACTERS (BUY & TRAIN) */}
        <button
          onClick={() => setScreen('CHARACTER_TRAINING')}
          style={{
            background: 'linear-gradient(135deg, rgba(2, 132, 199, 0.85), rgba(37, 99, 235, 0.85))',
            border: '2px solid #38bdf8',
            borderRadius: '16px',
            padding: '12px 16px',
            color: '#ffffff',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            boxShadow: '0 0 20px rgba(56, 189, 248, 0.4)',
            textAlign: 'left',
          }}
        >
          <UserCheck size={22} color="#facc15" />
          <div>
            <div style={{ fontWeight: 900, fontSize: '0.85rem' }}>CHARACTERS</div>
            <div style={{ fontSize: '0.65rem', color: '#bae6fd' }}>Buy & Train Skills</div>
          </div>
        </button>

        {/* ARMY BARRACKS */}
        <button
          onClick={() => setScreen('BARRACKS')}
          style={{
            background: 'rgba(15, 23, 42, 0.8)',
            border: '1px solid rgba(192, 132, 252, 0.4)',
            borderRadius: '16px',
            padding: '12px 16px',
            color: '#ffffff',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            textAlign: 'left',
          }}
        >
          <Users size={20} color="#c084fc" />
          <div>
            <div style={{ fontWeight: 800, fontSize: '0.8rem' }}>ARMY TRAINING</div>
            <div style={{ fontSize: '0.65rem', color: '#94a3b8' }}>Mechs, Knights, Drakes</div>
          </div>
        </button>

        {/* CONQUEST WAR MAP */}
        <button
          onClick={() => setScreen('CONQUEST_MAP')}
          style={{
            background: 'rgba(15, 23, 42, 0.8)',
            border: '1px solid rgba(56, 189, 248, 0.3)',
            borderRadius: '16px',
            padding: '12px 16px',
            color: '#ffffff',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            textAlign: 'left',
          }}
        >
          <Map size={20} color="#38bdf8" />
          <div>
            <div style={{ fontWeight: 800, fontSize: '0.8rem' }}>WAR CONQUEST</div>
            <div style={{ fontSize: '0.65rem', color: '#94a3b8' }}>Territory Control</div>
          </div>
        </button>

        {/* DIMENSIONAL ORACLE */}
        <button
          onClick={() => setScreen('ORACLE')}
          style={{
            background: 'rgba(15, 23, 42, 0.8)',
            border: '1px solid rgba(245, 158, 11, 0.4)',
            borderRadius: '16px',
            padding: '12px 16px',
            color: '#ffffff',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            textAlign: 'left',
          }}
        >
          <Brain size={20} color="#f59e0b" />
          <div>
            <div style={{ fontWeight: 800, fontSize: '0.8rem' }}>WAR ORACLE</div>
            <div style={{ fontSize: '0.65rem', color: '#94a3b8' }}>AI Military Mind</div>
          </div>
        </button>
      </div>

      {/* 5. Bottom Left World Broadcast Ticker */}
      <div style={{
        position: 'absolute',
        bottom: '24px',
        left: '20px',
        maxWidth: '360px',
        background: 'rgba(15, 23, 42, 0.8)',
        backdropFilter: 'blur(8px)',
        border: '1px solid rgba(148, 163, 184, 0.2)',
        borderRadius: '14px',
        padding: '10px 14px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        zIndex: 10,
      }}>
        <Radio size={16} color="#38bdf8" className="animate-pulse" />
        <div style={{ fontSize: '0.75rem', color: '#cbd5e1' }}>
          <b style={{ color: '#38bdf8' }}>Legion Broadcast:</b> Dimensional Rift detected in {activeRealm === 'FANTASY_REALM' ? 'Valkaria Realm' : 'Sector 9 Grid'}!
        </div>
      </div>

      {/* 6. Bottom Right Matchmaking / Start Invasion Box (Free Fire Style) */}
      <div style={{
        position: 'absolute',
        bottom: '24px',
        right: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        zIndex: 10,
        alignItems: 'flex-end',
      }}>
        {/* Mode Selector & Squad Toggle */}
        <div style={{ display: 'flex', gap: '8px' }}>
          {/* Realm Selector Pill */}
          <button
            onClick={() => setRealm(activeRealm === 'FANTASY_REALM' ? 'MODERN_SECTOR' : 'FANTASY_REALM')}
            style={{
              background: 'rgba(15, 23, 42, 0.85)',
              border: '1px solid rgba(56, 189, 248, 0.4)',
              color: activeRealm === 'FANTASY_REALM' ? '#c084fc' : '#38bdf8',
              padding: '8px 16px',
              borderRadius: '12px',
              fontWeight: 800,
              fontSize: '0.8rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            {activeRealm === 'FANTASY_REALM' ? <Sparkles size={14} /> : <Compass size={14} />}
            {activeRealm === 'FANTASY_REALM' ? 'VALKARIA (FANTASY)' : 'SECTOR 9 (MODERN)'}
          </button>

          {/* Squad Mode Toggle */}
          <button
            onClick={() => setIsSquadMode(!isSquadMode)}
            style={{
              background: 'rgba(15, 23, 42, 0.85)',
              border: '1px solid rgba(148, 163, 184, 0.3)',
              color: isSquadMode ? '#4ade80' : '#94a3b8',
              padding: '8px 14px',
              borderRadius: '12px',
              fontWeight: 800,
              fontSize: '0.8rem',
              cursor: 'pointer',
            }}
          >
            {isSquadMode ? 'SQUAD (3 UNITS)' : 'SOLO'}
          </button>
        </div>

        {/* Big Start Battle Button */}
        <button
          onClick={handleStartGame}
          style={{
            background: 'linear-gradient(135deg, #f59e0b 0%, #ea580c 50%, #dc2626 100%)',
            border: '2px solid #fef08a',
            borderRadius: '18px',
            padding: '16px 42px',
            color: '#ffffff',
            fontSize: '1.25rem',
            fontWeight: 900,
            letterSpacing: '0.1em',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            boxShadow: '0 0 35px rgba(234, 88, 12, 0.65)',
            textShadow: '0 2px 4px rgba(0,0,0,0.4)',
          }}
        >
          <Swords size={26} /> START INVASION <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
};
