import React from 'react';
import {
  Swords,
  Map,
  Users,
  Brain,
  Shield,
  Volume2,
  VolumeX,
  Sparkles,
  Coins,
  Gem,
  Flame,
  ChevronRight,
  Compass,
} from 'lucide-react';
import { useGameStore } from '../state/useGameStore';

export const MainMenu: React.FC = () => {
  const {
    stats,
    currencies,
    army,
    territories,
    activeRealm,
    soundEnabled,
    setScreen,
    toggleSound,
    setRealm,
  } = useGameStore();

  const controlledCount = territories.filter((t) => t.status === 'CONTROLLED').length;
  const totalArmyCount = army.reduce((acc, u) => acc + u.count, 0);

  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      background: 'radial-gradient(ellipse at top, #1e1b4b 0%, #090a16 60%, #020617 100%)',
      color: '#f8fafc',
      display: 'flex',
      flexDirection: 'column',
      overflowY: 'auto',
      padding: '24px 20px',
      zIndex: 50,
    }}>
      {/* Top Header Bar with Currencies and Sound */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px',
        marginBottom: '28px',
        background: 'rgba(15, 23, 42, 0.65)',
        backdropFilter: 'blur(10px)',
        padding: '12px 18px',
        borderRadius: '16px',
        border: '1px solid rgba(56, 189, 248, 0.2)',
      }}>
        {/* Currencies Pill */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem', fontWeight: 700, color: '#facc15' }}>
            <Coins size={18} />
            <span>{currencies.coins.toLocaleString()}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem', fontWeight: 700, color: '#38bdf8' }}>
            <Gem size={18} />
            <span>{currencies.gems}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem', fontWeight: 700, color: '#c084fc' }}>
            <Flame size={18} />
            <span>{currencies.manaStones}</span>
          </div>
        </div>

        {/* Commander Rank & Audio */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{
            background: 'rgba(30, 41, 59, 0.8)',
            padding: '6px 12px',
            borderRadius: '999px',
            fontSize: '0.8rem',
            fontWeight: 700,
            color: '#38bdf8',
            border: '1px solid rgba(56, 189, 248, 0.4)',
          }}>
            LVL {stats.level} COMMANDER
          </div>
          <button
            onClick={toggleSound}
            style={{
              background: 'rgba(30, 41, 59, 0.8)',
              border: '1px solid rgba(148, 163, 184, 0.25)',
              color: '#e2e8f0',
              padding: '8px',
              borderRadius: '50%',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} color="#ef4444" />}
          </button>
        </div>
      </div>

      {/* Hero Title & Realm Selector */}
      <div style={{ textAlign: 'center', margin: 'auto 0', padding: '16px 0' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 16px',
          background: 'rgba(56, 189, 248, 0.1)',
          borderRadius: '999px',
          border: '1px solid rgba(56, 189, 248, 0.3)',
          color: '#38bdf8',
          fontSize: '0.8rem',
          fontWeight: 700,
          letterSpacing: '0.1em',
          marginBottom: '16px',
        }}>
          <Sparkles size={14} /> DIMENSIONAL CONQUEST STRATEGY
        </div>

        <h1 style={{
          fontSize: 'clamp(2.4rem, 6vw, 3.8rem)',
          fontWeight: 900,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          background: 'linear-gradient(135deg, #ffffff 0%, #38bdf8 50%, #c084fc 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '12px',
        }}>
          PORTAL DOMINION
        </h1>

        <p style={{
          fontSize: '1rem',
          color: '#94a3b8',
          maxWidth: '560px',
          margin: '0 auto 28px',
          lineHeight: 1.5,
        }}>
          Lead futuristic assault battalions and ancient magical legions through dimensional tears. Conquer territories across Modern and Fantasy realms.
        </p>

        {/* Realm Invasion Selector Tabs */}
        <div style={{
          display: 'inline-flex',
          background: 'rgba(15, 23, 42, 0.8)',
          padding: '6px',
          borderRadius: '16px',
          border: '1px solid rgba(148, 163, 184, 0.2)',
          marginBottom: '36px',
          gap: '6px',
        }}>
          <button
            onClick={() => setRealm('FANTASY_REALM')}
            style={{
              padding: '10px 22px',
              borderRadius: '12px',
              border: 'none',
              background: activeRealm === 'FANTASY_REALM' ? 'linear-gradient(135deg, #7c3aed, #9333ea)' : 'transparent',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '0.85rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: activeRealm === 'FANTASY_REALM' ? '0 0 16px rgba(147, 51, 234, 0.5)' : 'none',
            }}
          >
            <Sparkles size={16} /> Fantasy Realm (Valkaria)
          </button>
          <button
            onClick={() => setRealm('MODERN_SECTOR')}
            style={{
              padding: '10px 22px',
              borderRadius: '12px',
              border: 'none',
              background: activeRealm === 'MODERN_SECTOR' ? 'linear-gradient(135deg, #0284c7, #2563eb)' : 'transparent',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '0.85rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: activeRealm === 'MODERN_SECTOR' ? '0 0 16px rgba(37, 99, 235, 0.5)' : 'none',
            }}
          >
            <Compass size={16} /> Modern Sector (Grid 9)
          </button>
        </div>

        {/* Primary Deploy Button */}
        <div>
          <button
            onClick={() => setScreen('PLAYING')}
            style={{
              background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
              color: '#ffffff',
              border: 'none',
              padding: '18px 48px',
              borderRadius: '16px',
              fontSize: '1.2rem',
              fontWeight: 900,
              letterSpacing: '0.1em',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              boxShadow: '0 0 35px rgba(124, 58, 237, 0.6)',
              transition: 'transform 0.15s ease',
            }}
          >
            <Swords size={24} /> DEPLOY TO BATTLEFIELD <ChevronRight size={24} />
          </button>
        </div>
      </div>

      {/* Bottom Grid Navigation */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: '14px',
        maxWidth: '900px',
        margin: '0 auto',
        width: '100%',
      }}>
        <button
          onClick={() => setScreen('CONQUEST_MAP')}
          style={{
            background: 'rgba(15, 23, 42, 0.75)',
            border: '1px solid rgba(56, 189, 248, 0.25)',
            borderRadius: '14px',
            padding: '16px',
            color: '#ffffff',
            cursor: 'pointer',
            textAlign: 'left',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Map size={22} color="#38bdf8" />
            <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{controlledCount}/{territories.length} Held</span>
          </div>
          <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>War Conquest Map</div>
          <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Select invasion targets</div>
        </button>

        <button
          onClick={() => setScreen('BARRACKS')}
          style={{
            background: 'rgba(15, 23, 42, 0.75)',
            border: '1px solid rgba(192, 132, 252, 0.25)',
            borderRadius: '14px',
            padding: '16px',
            color: '#ffffff',
            cursor: 'pointer',
            textAlign: 'left',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Users size={22} color="#c084fc" />
            <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{totalArmyCount} Active</span>
          </div>
          <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>Army Barracks</div>
          <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Recruit & upgrade units</div>
        </button>

        <button
          onClick={() => setScreen('ORACLE')}
          style={{
            background: 'rgba(15, 23, 42, 0.75)',
            border: '1px solid rgba(245, 158, 11, 0.25)',
            borderRadius: '14px',
            padding: '16px',
            color: '#ffffff',
            cursor: 'pointer',
            textAlign: 'left',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Brain size={22} color="#f59e0b" />
            <span style={{ fontSize: '0.75rem', color: '#f59e0b', fontWeight: 700 }}>AI Advisor</span>
          </div>
          <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>Dimensional Oracle</div>
          <div style={{ fontSize: '0.75rem', color: '#64748b' }}>High-thinking war advice</div>
        </button>

        <button
          onClick={() => setScreen('CUSTOMIZE')}
          style={{
            background: 'rgba(15, 23, 42, 0.75)',
            border: '1px solid rgba(34, 197, 94, 0.25)',
            borderRadius: '14px',
            padding: '16px',
            color: '#ffffff',
            cursor: 'pointer',
            textAlign: 'left',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Shield size={22} color="#22c55e" />
            <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Loadout</span>
          </div>
          <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>Commander Armory</div>
          <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Class & armor customization</div>
        </button>
      </div>
    </div>
  );
};
