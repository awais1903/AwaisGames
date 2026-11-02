import React from 'react';
import { X, MapPin, Swords, ShieldCheck, Lock, Coins, Flame, ChevronRight } from 'lucide-react';
import { useGameStore } from '../state/useGameStore';
import { Territory } from '../types/game';

export const ConquestMapModal: React.FC = () => {
  const {
    territories,
    activeRealm,
    setScreen,
    setRealm,
    conquerCurrentTerritory,
  } = useGameStore();

  const handleLaunchInvasion = (terr: Territory) => {
    if (terr.status === 'LOCKED') return;
    setRealm(terr.realm);
    setScreen('PLAYING');
  };

  const handleQuickConquer = (terr: Territory) => {
    conquerCurrentTerritory(terr.id);
  };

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
        border: '1px solid rgba(56, 189, 248, 0.3)',
        borderRadius: '24px',
        width: '100%',
        maxWidth: '850px',
        maxHeight: '90vh',
        overflowY: 'auto',
        boxShadow: '0 0 50px rgba(2, 132, 199, 0.4)',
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
              <MapPin color="#38bdf8" /> DIMENSIONAL CONQUEST WAR TABLE
            </h2>
            <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
              Invade and liberate territories across both dimensions to expand your dominion.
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

        {/* Territory List */}
        <div style={{ padding: '24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '16px' }}>
          {territories.map((terr) => {
            const isControlled = terr.status === 'CONTROLLED';
            const isLocked = terr.status === 'LOCKED';
            const isFantasy = terr.realm === 'FANTASY_REALM';

            return (
              <div
                key={terr.id}
                style={{
                  background: isControlled ? 'rgba(34, 197, 94, 0.08)' : isLocked ? 'rgba(30, 41, 59, 0.4)' : 'rgba(56, 189, 248, 0.08)',
                  border: isControlled ? '1px solid rgba(34, 197, 94, 0.4)' : isLocked ? '1px solid rgba(148, 163, 184, 0.15)' : '1px solid rgba(56, 189, 248, 0.4)',
                  borderRadius: '16px',
                  padding: '18px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  opacity: isLocked ? 0.6 : 1,
                }}
              >
                {/* Status Badge */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    padding: '4px 10px',
                    borderRadius: '999px',
                    background: isControlled ? 'rgba(34, 197, 94, 0.2)' : isLocked ? 'rgba(100, 116, 139, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                    color: isControlled ? '#4ade80' : isLocked ? '#94a3b8' : '#f87171',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}>
                    {isControlled ? <ShieldCheck size={14} /> : isLocked ? <Lock size={14} /> : <Swords size={14} />}
                    {terr.status}
                  </span>

                  <span style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: isFantasy ? '#c084fc' : '#38bdf8',
                  }}>
                    {isFantasy ? 'Fantasy Realm' : 'Modern Sector'}
                  </span>
                </div>

                <div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#f8fafc', marginBottom: '4px' }}>
                    {terr.name}
                  </h3>
                  <p style={{ fontSize: '0.8rem', color: '#94a3b8', lineHeight: 1.4 }}>
                    {terr.description}
                  </p>
                </div>

                {/* Rewards and Faction */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  background: 'rgba(15, 23, 42, 0.5)',
                  padding: '8px 12px',
                  borderRadius: '10px',
                  fontSize: '0.8rem',
                }}>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <span style={{ color: '#facc15', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 700 }}>
                      <Coins size={14} /> +{terr.coinsPerMin}/m
                    </span>
                    <span style={{ color: '#c084fc', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 700 }}>
                      <Flame size={14} /> +{terr.manaPerMin}/m
                    </span>
                  </div>
                  <span style={{ color: '#94a3b8' }}>Opponent: <b style={{ color: '#f1f5f9' }}>{terr.enemyFaction}</b></span>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
                  {!isControlled && !isLocked && (
                    <button
                      onClick={() => handleLaunchInvasion(terr)}
                      style={{
                        flex: 1,
                        background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                        border: 'none',
                        color: '#ffffff',
                        padding: '10px',
                        borderRadius: '10px',
                        fontWeight: 800,
                        fontSize: '0.85rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px',
                      }}
                    >
                      <Swords size={16} /> LAUNCH INVASION
                    </button>
                  )}

                  {!isControlled && !isLocked && (
                    <button
                      onClick={() => handleQuickConquer(terr)}
                      title="Direct Victory"
                      style={{
                        background: 'rgba(34, 197, 94, 0.2)',
                        border: '1px solid rgba(34, 197, 94, 0.5)',
                        color: '#4ade80',
                        padding: '10px 14px',
                        borderRadius: '10px',
                        fontWeight: 800,
                        fontSize: '0.8rem',
                        cursor: 'pointer',
                      }}
                    >
                      CLAIM
                    </button>
                  )}

                  {isControlled && (
                    <button
                      onClick={() => handleLaunchInvasion(terr)}
                      style={{
                        flex: 1,
                        background: 'rgba(34, 197, 94, 0.25)',
                        border: '1px solid rgba(34, 197, 94, 0.4)',
                        color: '#4ade80',
                        padding: '10px',
                        borderRadius: '10px',
                        fontWeight: 700,
                        fontSize: '0.85rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px',
                      }}
                    >
                      VISIT GARRISON <ChevronRight size={16} />
                    </button>
                  )}

                  {isLocked && (
                    <div style={{
                      flex: 1,
                      textAlign: 'center',
                      padding: '10px',
                      fontSize: '0.8rem',
                      color: '#64748b',
                      fontWeight: 600,
                    }}>
                      LOCKED (Conquer previous zone)
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
