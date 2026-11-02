import React from 'react';
import {
  Shield,
  Zap,
  Heart,
  Swords,
  Users,
  Compass,
  Sparkles,
  Map,
  Brain,
  Home,
  Coins,
  Gem,
  Flame,
  Radio,
} from 'lucide-react';
import { useGameStore } from '../state/useGameStore';
import { ArmyCommand } from '../types/game';

interface GameHUDProps {
  hp: number;
  maxHp: number;
  stamina: number;
  maxStamina: number;
  mana: number;
  maxMana: number;
  onTravelPortal: () => void;
  onAttack: () => void;
  onDash: () => void;
  onBlock: (active: boolean) => void;
}

export const GameHUD: React.FC<GameHUDProps> = ({
  hp,
  maxHp,
  stamina,
  maxStamina,
  mana,
  maxMana,
  onTravelPortal,
  onAttack,
  onDash,
  onBlock,
}) => {
  const {
    stats,
    currencies,
    activeRealm,
    activeCommand,
    setActiveCommand,
    portalNearby,
    setScreen,
  } = useGameStore();

  const commands: { id: ArmyCommand; label: string; icon: string }[] = [
    { id: 'FOLLOW', label: 'Follow', icon: '🛡️' },
    { id: 'CHARGE', label: 'Charge', icon: '⚔️' },
    { id: 'GUARD', label: 'Guard', icon: '🏰' },
    { id: 'HOLD', label: 'Hold', icon: '🛑' },
  ];

  const hpPercent = Math.max(0, Math.min(100, (hp / maxHp) * 100));
  const staminaPercent = Math.max(0, Math.min(100, (stamina / maxStamina) * 100));
  const manaPercent = Math.max(0, Math.min(100, (mana / maxMana) * 100));

  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '16px',
      zIndex: 20,
    }}>
      {/* Top Bar: Commander Status & Currencies & Menus */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: '12px',
        pointerEvents: 'auto',
      }}>
        {/* Player Vital Bars */}
        <div style={{
          background: 'rgba(15, 23, 42, 0.75)',
          backdropFilter: 'blur(8px)',
          padding: '12px 16px',
          borderRadius: '16px',
          border: '1px solid rgba(56, 189, 248, 0.25)',
          width: '240px',
        }}>
          {/* Commander Name & Level */}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.8rem', fontWeight: 800 }}>
            <span style={{ color: '#f8fafc' }}>{stats.characterClass.replace('_', ' ')}</span>
            <span style={{ color: '#38bdf8' }}>LVL {stats.level}</span>
          </div>

          {/* HP Bar */}
          <div style={{ marginBottom: '6px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#f87171', fontWeight: 700, marginBottom: '2px' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Heart size={12} /> HP</span>
              <span>{Math.round(hp)} / {maxHp}</span>
            </div>
            <div style={{ width: '100%', height: '6px', background: 'rgba(0,0,0,0.5)', borderRadius: '999px', overflow: 'hidden' }}>
              <div style={{ width: `${hpPercent}%`, height: '100%', background: 'linear-gradient(90deg, #ef4444, #f87171)', transition: 'width 0.15s ease' }} />
            </div>
          </div>

          {/* Stamina Bar */}
          <div style={{ marginBottom: '6px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#4ade80', fontWeight: 700, marginBottom: '2px' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Zap size={12} /> STAMINA</span>
              <span>{Math.round(stamina)}%</span>
            </div>
            <div style={{ width: '100%', height: '5px', background: 'rgba(0,0,0,0.5)', borderRadius: '999px', overflow: 'hidden' }}>
              <div style={{ width: `${staminaPercent}%`, height: '100%', background: 'linear-gradient(90deg, #22c55e, #4ade80)', transition: 'width 0.15s ease' }} />
            </div>
          </div>

          {/* Mana Bar */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#c084fc', fontWeight: 700, marginBottom: '2px' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Sparkles size={12} /> MANA</span>
              <span>{Math.round(mana)} / {maxMana}</span>
            </div>
            <div style={{ width: '100%', height: '5px', background: 'rgba(0,0,0,0.5)', borderRadius: '999px', overflow: 'hidden' }}>
              <div style={{ width: `${manaPercent}%`, height: '100%', background: 'linear-gradient(90deg, #9333ea, #c084fc)', transition: 'width 0.15s ease' }} />
            </div>
          </div>
        </div>

        {/* Center: Realm Indicator */}
        <div style={{
          background: 'rgba(15, 23, 42, 0.8)',
          backdropFilter: 'blur(8px)',
          padding: '8px 18px',
          borderRadius: '999px',
          border: '1px solid rgba(148, 163, 184, 0.25)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '0.85rem',
          fontWeight: 800,
          color: activeRealm === 'FANTASY_REALM' ? '#c084fc' : '#38bdf8',
        }}>
          {activeRealm === 'FANTASY_REALM' ? <Sparkles size={16} /> : <Compass size={16} />}
          <span>{activeRealm === 'FANTASY_REALM' ? 'VALKARIA FANTASY REALM' : 'SECTOR 9 CYBER DOMINION'}</span>
        </div>

        {/* Right Menu Shortcuts */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            onClick={() => setScreen('CONQUEST_MAP')}
            title="Conquest Map"
            style={{
              background: 'rgba(15, 23, 42, 0.8)',
              border: '1px solid rgba(56, 189, 248, 0.3)',
              color: '#38bdf8',
              padding: '10px',
              borderRadius: '12px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Map size={18} />
          </button>

          <button
            onClick={() => setScreen('BARRACKS')}
            title="Army Barracks"
            style={{
              background: 'rgba(15, 23, 42, 0.8)',
              border: '1px solid rgba(192, 132, 252, 0.3)',
              color: '#c084fc',
              padding: '10px',
              borderRadius: '12px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Users size={18} />
          </button>

          <button
            onClick={() => setScreen('ORACLE')}
            title="War Oracle"
            style={{
              background: 'rgba(15, 23, 42, 0.8)',
              border: '1px solid rgba(245, 158, 11, 0.3)',
              color: '#f59e0b',
              padding: '10px',
              borderRadius: '12px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Brain size={18} />
          </button>

          <button
            onClick={() => setScreen('MENU')}
            title="Main Menu"
            style={{
              background: 'rgba(15, 23, 42, 0.8)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              color: '#ef4444',
              padding: '10px',
              borderRadius: '12px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Home size={18} />
          </button>
        </div>
      </div>

      {/* Dimensional Portal Travel Banner (Shows when player is close to portal) */}
      {portalNearby && (
        <div style={{
          margin: '0 auto',
          background: 'linear-gradient(135deg, rgba(2, 132, 199, 0.95), rgba(147, 51, 234, 0.95))',
          backdropFilter: 'blur(12px)',
          padding: '14px 28px',
          borderRadius: '20px',
          border: '2px solid #38bdf8',
          boxShadow: '0 0 30px rgba(56, 189, 248, 0.7)',
          display: 'flex',
          alignItems: 'center',
          gap: '14px',
          color: '#ffffff',
          pointerEvents: 'auto',
          animation: 'pulse 1.5s infinite',
        }}>
          <Radio size={24} color="#facc15" />
          <div>
            <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>DIMENSIONAL RIFT BREACH DETECTED</div>
            <div style={{ fontSize: '0.75rem', opacity: 0.9 }}>
              Travel to {activeRealm === 'FANTASY_REALM' ? 'Modern Cyber Sector' : 'Valkaria Fantasy Realm'}
            </div>
          </div>
          <button
            onClick={onTravelPortal}
            style={{
              background: '#facc15',
              color: '#0f172a',
              border: 'none',
              padding: '8px 18px',
              borderRadius: '10px',
              fontWeight: 900,
              fontSize: '0.85rem',
              cursor: 'pointer',
            }}
          >
            ENTER PORTAL
          </button>
        </div>
      )}

      {/* Bottom Area: Army Tactical Commands Wheel */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '8px',
        pointerEvents: 'auto',
        marginBottom: '6px',
      }}>
        <div style={{
          background: 'rgba(15, 23, 42, 0.85)',
          backdropFilter: 'blur(8px)',
          padding: '6px 12px',
          borderRadius: '16px',
          border: '1px solid rgba(148, 163, 184, 0.25)',
          display: 'flex',
          gap: '8px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', padding: '0 6px', fontSize: '0.75rem', color: '#94a3b8', fontWeight: 700 }}>
            SQUAD [E]:
          </div>
          {commands.map((cmd) => {
            const isActive = activeCommand === cmd.id;
            return (
              <button
                key={cmd.id}
                onClick={() => setActiveCommand(cmd.id)}
                style={{
                  background: isActive ? 'linear-gradient(135deg, #0284c7, #2563eb)' : 'rgba(30, 41, 59, 0.6)',
                  color: isActive ? '#ffffff' : '#cbd5e1',
                  border: isActive ? '1px solid #38bdf8' : '1px solid rgba(148, 163, 184, 0.2)',
                  padding: '8px 14px',
                  borderRadius: '10px',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  boxShadow: isActive ? '0 0 12px rgba(56, 189, 248, 0.5)' : 'none',
                }}
              >
                <span>{cmd.icon}</span>
                <span>{cmd.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
