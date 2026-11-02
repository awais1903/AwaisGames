import React from 'react';
import { X, Users, Shield, Zap, Sparkles, Coins, Flame, Plus } from 'lucide-react';
import { useGameStore } from '../state/useGameStore';

export const ArmyBarracksModal: React.FC = () => {
  const {
    army,
    currencies,
    recruitUnit,
    setScreen,
  } = useGameStore();

  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      background: 'rgba(2, 6, 23, 0.88)',
      backdropFilter: 'blur(12px)',
      zIndex: 60,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
    }}>
      <div style={{
        background: '#0f172a',
        border: '1px solid rgba(192, 132, 252, 0.3)',
        borderRadius: '24px',
        width: '100%',
        maxWidth: '850px',
        maxHeight: '90vh',
        overflowY: 'auto',
        boxShadow: '0 0 50px rgba(147, 51, 234, 0.4)',
        display: 'flex',
        flexDirection: 'column',
      }}>
        {/* Header */}
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid rgba(148, 163, 184, 0.15)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 900, color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Users color="#c084fc" /> DIMENSIONAL ARMY BARRACKS
            </h2>
            <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
              Train and muster combined infantry, modern war-mechs and mystical dragons.
            </p>
          </div>
          <button
            onClick={() => setScreen('MENU')}
            style={{
              background: 'rgba(30, 41, 59, 0.8)',
              border: 'none',
              color: '#94a3b8',
              padding: '8px',
              borderRadius: '50%',
              cursor: 'pointer',
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Units Grid */}
        <div style={{ padding: '24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '16px' }}>
          {army.map((unit) => {
            const canAfford = currencies.coins >= unit.costCoins && currencies.manaStones >= unit.costMana;
            const isMax = unit.count >= unit.maxCount;
            const isFantasy = unit.realm === 'FANTASY_REALM';

            return (
              <div
                key={unit.id}
                style={{
                  background: 'rgba(30, 41, 59, 0.5)',
                  border: '1px solid rgba(148, 163, 184, 0.2)',
                  borderRadius: '16px',
                  padding: '18px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                }}
              >
                {/* Title & Count */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#f8fafc' }}>
                      {unit.name}
                    </h3>
                    <span style={{ fontSize: '0.75rem', color: isFantasy ? '#c084fc' : '#38bdf8', fontWeight: 700 }}>
                      {unit.type} • {isFantasy ? 'Fantasy' : 'Modern'}
                    </span>
                  </div>

                  <div style={{
                    background: 'rgba(15, 23, 42, 0.8)',
                    padding: '6px 14px',
                    borderRadius: '10px',
                    border: '1px solid rgba(56, 189, 248, 0.3)',
                    fontWeight: 800,
                    fontSize: '0.9rem',
                    color: '#38bdf8',
                  }}>
                    {unit.count} / {unit.maxCount}
                  </div>
                </div>

                <p style={{ fontSize: '0.8rem', color: '#94a3b8', lineHeight: 1.4 }}>
                  {unit.description}
                </p>

                {/* Combat Stats */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '8px',
                  background: 'rgba(15, 23, 42, 0.6)',
                  padding: '8px 12px',
                  borderRadius: '10px',
                  fontSize: '0.75rem',
                  textAlign: 'center',
                }}>
                  <div>
                    <div style={{ color: '#64748b' }}>HP</div>
                    <div style={{ fontWeight: 800, color: '#4ade80' }}>{unit.hp}</div>
                  </div>
                  <div>
                    <div style={{ color: '#64748b' }}>ATTACK</div>
                    <div style={{ fontWeight: 800, color: '#f87171' }}>{unit.attack}</div>
                  </div>
                  <div>
                    <div style={{ color: '#64748b' }}>DEFENSE</div>
                    <div style={{ fontWeight: 800, color: '#38bdf8' }}>{unit.defense}</div>
                  </div>
                </div>

                {/* Cost & Recruit Button */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '8px' }}>
                  <div style={{ display: 'flex', gap: '10px', fontSize: '0.85rem', fontWeight: 700 }}>
                    <span style={{ color: '#facc15', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Coins size={14} /> {unit.costCoins}
                    </span>
                    {unit.costMana > 0 && (
                      <span style={{ color: '#c084fc', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Flame size={14} /> {unit.costMana}
                      </span>
                    )}
                  </div>

                  <button
                    disabled={!canAfford || isMax}
                    onClick={() => recruitUnit(unit.id)}
                    style={{
                      background: isMax ? 'rgba(100, 116, 139, 0.3)' : canAfford ? 'linear-gradient(135deg, #0284c7, #2563eb)' : 'rgba(100, 116, 139, 0.2)',
                      border: 'none',
                      color: isMax || !canAfford ? '#64748b' : '#ffffff',
                      padding: '8px 18px',
                      borderRadius: '10px',
                      fontWeight: 800,
                      fontSize: '0.8rem',
                      cursor: canAfford && !isMax ? 'pointer' : 'not-allowed',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      boxShadow: canAfford && !isMax ? '0 0 14px rgba(37, 99, 235, 0.5)' : 'none',
                    }}
                  >
                    <Plus size={16} /> {isMax ? 'MAX' : 'RECRUIT'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
