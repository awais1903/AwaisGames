import React, { useState } from 'react';
import {
  BookOpen,
  Shield,
  Sparkles,
  Search,
  X,
  Crosshair,
  Heart,
  Zap,
  Clock,
  ArrowRight,
  Flame,
  Swords,
} from 'lucide-react';
import { useRealmsAtWarStore } from '../../state/useRealmsAtWarStore';
import { FactionType, UnitBlueprint } from '../../types/realmsAtWar';
import { UNIT_DATABASE } from '../../game/rts/unitDatabase';
import { rtsAudio } from '../../game/rts/RTSAudio';

export const EncyclopediaModal: React.FC = () => {
  const { setScreen } = useRealmsAtWarStore();
  const [activeFaction, setActiveFaction] = useState<FactionType>('MODERN_HUMAN');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUnitId, setSelectedUnitId] = useState<string>('modern_abrams_tank');

  const unitList = Object.values(UNIT_DATABASE).filter((u) => u.faction === activeFaction);
  const filteredUnits = unitList.filter((u) =>
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeUnit: UnitBlueprint | undefined = UNIT_DATABASE[selectedUnitId] || filteredUnits[0];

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
        maxWidth: '1080px',
        maxHeight: '92vh',
        background: 'linear-gradient(180deg, #1e293b 0%, #0f172a 100%)',
        border: '1px solid rgba(245, 158, 11, 0.4)',
        borderRadius: '16px',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8), 0 0 30px rgba(245, 158, 11, 0.2)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}>
        {/* Header */}
        <div style={{
          padding: '16px 24px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'rgba(0, 0, 0, 0.4)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <BookOpen color="#f59e0b" size={26} />
            <div>
              <h2 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 900, letterSpacing: '0.05em' }}>
                WAR CODEX & FACTION ENCYCLOPEDIA
              </h2>
              <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                Comprehensive unit analytics, strategic roles, weapon metrics, and tactical counters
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

        {/* Faction Switcher & Search Bar */}
        <div style={{
          padding: '12px 24px',
          background: 'rgba(15, 23, 42, 0.8)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px',
        }}>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={() => {
                rtsAudio.playUiClick();
                setActiveFaction('MODERN_HUMAN');
                setSelectedUnitId('modern_abrams_tank');
              }}
              style={{
                background: activeFaction === 'MODERN_HUMAN' ? '#0284c7' : 'rgba(30, 41, 59, 0.6)',
                border: 'none',
                borderRadius: '8px',
                padding: '8px 18px',
                color: '#ffffff',
                fontWeight: 800,
                fontSize: '0.85rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <Shield size={16} />
              <span>Modern Human Civilization</span>
            </button>

            <button
              onClick={() => {
                rtsAudio.playUiClick();
                setActiveFaction('FANTASY_CIVILIZATION');
                setSelectedUnitId('fantasy_fire_dragon');
              }}
              style={{
                background: activeFaction === 'FANTASY_CIVILIZATION' ? '#9333ea' : 'rgba(30, 41, 59, 0.6)',
                border: 'none',
                borderRadius: '8px',
                padding: '8px 18px',
                color: '#ffffff',
                fontWeight: 800,
                fontSize: '0.85rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <Sparkles size={16} />
              <span>Fantasy Civilization</span>
            </button>
          </div>

          {/* Search Input */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            background: 'rgba(0,0,0,0.4)',
            padding: '6px 12px',
            borderRadius: '8px',
            border: '1px solid rgba(255,255,255,0.1)',
            width: '240px',
          }}>
            <Search size={16} color="#94a3b8" style={{ marginRight: '8px' }} />
            <input
              type="text"
              placeholder="Search units..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#ffffff',
                outline: 'none',
                fontSize: '0.85rem',
                width: '100%',
              }}
            />
          </div>
        </div>

        {/* Master Codex Body: Left List + Right Inspector */}
        <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', flex: 1, overflow: 'hidden' }}>
          {/* Unit List Pane */}
          <div style={{
            borderRight: '1px solid rgba(255, 255, 255, 0.1)',
            overflowY: 'auto',
            padding: '12px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            background: 'rgba(10, 15, 29, 0.5)',
          }}>
            {filteredUnits.map((u) => {
              const isSelected = activeUnit?.id === u.id;
              return (
                <div
                  key={u.id}
                  onClick={() => { rtsAudio.playUiClick(); setSelectedUnitId(u.id); }}
                  style={{
                    background: isSelected
                      ? (activeFaction === 'MODERN_HUMAN' ? 'rgba(56, 189, 248, 0.2)' : 'rgba(192, 132, 252, 0.2)')
                      : 'rgba(30, 41, 59, 0.5)',
                    border: isSelected
                      ? (activeFaction === 'MODERN_HUMAN' ? '1px solid #38bdf8' : '1px solid #c084fc')
                      : '1px solid rgba(255, 255, 255, 0.05)',
                    borderRadius: '8px',
                    padding: '10px 12px',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    transition: 'all 0.15s ease',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '0.88rem', color: isSelected ? '#ffffff' : '#e2e8f0' }}>
                      {u.name}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: '#94a3b8', textTransform: 'uppercase', marginTop: '2px' }}>
                      {u.category.replace('MODERN_', '').replace('FANTASY_', '')}
                    </div>
                  </div>
                  <ArrowRight size={16} color={isSelected ? '#38bdf8' : '#64748b'} />
                </div>
              );
            })}
          </div>

          {/* Unit Details Pane */}
          {activeUnit && (
            <div style={{
              padding: '24px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
            }}>
              {/* Unit Title Header */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                paddingBottom: '16px',
              }}>
                <div>
                  <div style={{
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    letterSpacing: '0.1em',
                    color: activeFaction === 'MODERN_HUMAN' ? '#38bdf8' : '#c084fc',
                    textTransform: 'uppercase',
                  }}>
                    {activeUnit.category.replace(/_/g, ' ')}
                  </div>
                  <h3 style={{ margin: '4px 0 0 0', fontSize: '1.6rem', fontWeight: 900 }}>
                    {activeUnit.name}
                  </h3>
                </div>

                <div style={{
                  background: 'rgba(0,0,0,0.4)',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  border: '1px solid rgba(255,255,255,0.1)',
                  textAlign: 'right',
                }}>
                  <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>PRODUCTION COST</div>
                  <div style={{ fontSize: '1rem', fontWeight: 900, color: '#f59e0b' }}>
                    {activeUnit.cost.primary} {activeFaction === 'MODERN_HUMAN' ? 'Credits' : 'Gold'}
                    {activeUnit.cost.secondary > 0 && ` + ${activeUnit.cost.secondary} ${activeFaction === 'MODERN_HUMAN' ? 'Fuel' : 'Mana'}`}
                  </div>
                </div>
              </div>

              {/* Combat Attributes Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
                <div style={statBoxStyle}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#ef4444', fontSize: '0.75rem', fontWeight: 800 }}>
                    <Heart size={14} /> HEALTH (HP)
                  </div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 900, marginTop: '4px' }}>
                    {activeUnit.maxHp}
                  </div>
                </div>

                <div style={statBoxStyle}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#38bdf8', fontSize: '0.75rem', fontWeight: 800 }}>
                    <Shield size={14} /> ARMOR RATING
                  </div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 900, marginTop: '4px' }}>
                    {activeUnit.armor}
                  </div>
                </div>

                <div style={statBoxStyle}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#f59e0b', fontSize: '0.75rem', fontWeight: 800 }}>
                    <Swords size={14} /> ATTACK POWER
                  </div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 900, marginTop: '4px' }}>
                    {activeUnit.attackDamage} DPS
                  </div>
                </div>

                <div style={statBoxStyle}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#10b981', fontSize: '0.75rem', fontWeight: 800 }}>
                    <Crosshair size={14} /> ENGAGEMENT RANGE
                  </div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 900, marginTop: '4px' }}>
                    {activeUnit.attackRange}m
                  </div>
                </div>
              </div>

              {/* Tactical Lore & Description */}
              <div style={{
                background: 'rgba(15, 23, 42, 0.6)',
                borderRadius: '10px',
                padding: '16px',
                border: '1px solid rgba(255, 255, 255, 0.08)',
              }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#f59e0b', textTransform: 'uppercase', marginBottom: '6px' }}>
                  Operational Overview & Doctrine
                </div>
                <div style={{ fontSize: '0.9rem', color: '#cbd5e1', lineHeight: '1.5' }}>
                  {activeUnit.description}
                </div>
              </div>

              {/* Counters & Vulnerabilities */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div style={{
                  background: 'rgba(16, 185, 129, 0.1)',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                  borderRadius: '10px',
                  padding: '14px',
                }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#10b981', textTransform: 'uppercase', marginBottom: '4px' }}>
                    ✔ Superior Against (Counters)
                  </div>
                  <div style={{ fontSize: '0.85rem', color: '#e2e8f0' }}>
                    {activeUnit.counters}
                  </div>
                </div>

                <div style={{
                  background: 'rgba(239, 68, 68, 0.1)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  borderRadius: '10px',
                  padding: '14px',
                }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#ef4444', textTransform: 'uppercase', marginBottom: '4px' }}>
                    ✖ Vulnerable To (Countered By)
                  </div>
                  <div style={{ fontSize: '0.85rem', color: '#e2e8f0' }}>
                    {activeUnit.counteredBy}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{
          padding: '14px 24px',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          justifyContent: 'flex-end',
          background: 'rgba(0, 0, 0, 0.4)',
        }}>
          <button
            onClick={() => setScreen('MAIN_MENU')}
            style={{
              background: '#334155',
              border: 'none',
              borderRadius: '8px',
              padding: '10px 24px',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '0.9rem',
              cursor: 'pointer',
            }}
          >
            Close Encyclopedia
          </button>
        </div>
      </div>
    </div>
  );
};

const statBoxStyle: React.CSSProperties = {
  background: 'rgba(0, 0, 0, 0.35)',
  border: '1px solid rgba(255, 255, 255, 0.08)',
  borderRadius: '8px',
  padding: '12px',
};
