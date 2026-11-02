import React, { useState } from 'react';
import { X, Calendar, Gift, Sparkles, Coins, Gem, Flame, Check, FlameKindling, Zap } from 'lucide-react';
import { useGameStore } from '../state/useGameStore';
import { GameEvent } from '../types/game';
import { soundSynth } from '../game/audio/SoundSynth';

export const EventsModal: React.FC = () => {
  const { events, claimEventReward, setScreen } = useGameStore();
  const [selectedEventId, setSelectedEventId] = useState<string>(events[0]?.id || '');

  const activeEvent = events.find((e) => e.id === selectedEventId) || events[0];

  const handleClaim = (ev: GameEvent) => {
    if (ev.claimed) return;
    claimEventReward(ev.id);
    soundSynth.levelUp();
  };

  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      background: 'rgba(2, 6, 23, 0.88)',
      backdropFilter: 'blur(12px)',
      zIndex: 65,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
    }}>
      <div style={{
        background: '#0f172a',
        border: '1px solid rgba(245, 158, 11, 0.4)',
        borderRadius: '24px',
        width: '100%',
        maxWidth: '850px',
        height: '80vh',
        boxShadow: '0 0 50px rgba(245, 158, 11, 0.25)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}>
        {/* Header */}
        <div style={{
          padding: '18px 24px',
          borderBottom: '1px solid rgba(148, 163, 184, 0.15)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'rgba(15, 23, 42, 0.8)',
        }}>
          <div>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 900, color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Gift color="#f59e0b" /> DIMENSIONAL CONQUEST EVENTS
            </h2>
            <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
              Participate in limited-time incursions and claim daily supply drops.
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

        {/* Content Body: Left Tabs, Right Detail Banner */}
        <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
          {/* Left Event List */}
          <div style={{
            width: '280px',
            borderRight: '1px solid rgba(148, 163, 184, 0.15)',
            background: 'rgba(15, 23, 42, 0.5)',
            overflowY: 'auto',
            padding: '12px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}>
            {events.map((ev) => {
              const isSelected = ev.id === activeEvent?.id;
              return (
                <div
                  key={ev.id}
                  onClick={() => {
                    soundSynth.uiClick();
                    setSelectedEventId(ev.id);
                  }}
                  style={{
                    padding: '12px 14px',
                    borderRadius: '12px',
                    background: isSelected ? 'linear-gradient(135deg, rgba(245, 158, 11, 0.2), rgba(217, 119, 6, 0.1))' : 'rgba(30, 41, 59, 0.4)',
                    border: isSelected ? '1px solid #f59e0b' : '1px solid rgba(148, 163, 184, 0.15)',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                    position: 'relative',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{
                      fontSize: '0.65rem',
                      fontWeight: 800,
                      padding: '2px 6px',
                      borderRadius: '4px',
                      background: ev.tag === 'NEW' ? '#ef4444' : ev.tag === 'HOT' ? '#f59e0b' : '#38bdf8',
                      color: '#ffffff',
                    }}>
                      {ev.tag}
                    </span>
                    {ev.claimed && (
                      <span style={{ fontSize: '0.7rem', color: '#4ade80', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '2px' }}>
                        <Check size={12} /> Claimed
                      </span>
                    )}
                  </div>
                  <div style={{ fontWeight: 800, fontSize: '0.85rem', color: isSelected ? '#f59e0b' : '#f8fafc' }}>
                    {ev.title}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Event Detail Display (Free Fire Style Hero Banner) */}
          {activeEvent && (
            <div style={{
              flex: 1,
              padding: '28px',
              display: 'flex',
              flexDirection: 'column',
              overflowY: 'auto',
              background: 'radial-gradient(ellipse at top right, rgba(245, 158, 11, 0.08) 0%, transparent 70%)',
            }}>
              {/* Event Banner */}
              <div style={{
                background: 'linear-gradient(135deg, #1e1b4b 0%, #1e293b 100%)',
                border: '1px solid rgba(245, 158, 11, 0.3)',
                borderRadius: '18px',
                padding: '24px',
                position: 'relative',
                overflow: 'hidden',
                marginBottom: '24px',
              }}>
                <div style={{
                  position: 'absolute',
                  top: '-20px',
                  right: '-20px',
                  width: '120px',
                  height: '120px',
                  borderRadius: '50%',
                  background: 'rgba(245, 158, 11, 0.15)',
                  filter: 'blur(20px)',
                }} />

                <span style={{
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  color: '#f59e0b',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                }}>
                  {activeEvent.badge}
                </span>

                <h3 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#f8fafc', margin: '8px 0' }}>
                  {activeEvent.title}
                </h3>

                <p style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: 1.5, maxWidth: '480px' }}>
                  {activeEvent.description}
                </p>
              </div>

              {/* Rewards Showcase */}
              <div style={{ marginBottom: '28px' }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 800, color: '#cbd5e1', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Sparkles size={16} color="#f59e0b" /> REWARDS PACKAGE
                </h4>

                <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                  {activeEvent.rewardCoins > 0 && (
                    <div style={{
                      background: 'rgba(30, 41, 59, 0.6)',
                      border: '1px solid rgba(250, 204, 21, 0.3)',
                      borderRadius: '14px',
                      padding: '14px 20px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                    }}>
                      <div style={{ background: 'rgba(250, 204, 21, 0.2)', padding: '10px', borderRadius: '50%' }}>
                        <Coins size={24} color="#facc15" />
                      </div>
                      <div>
                        <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Gold Coins</div>
                        <div style={{ fontSize: '1.2rem', fontWeight: 900, color: '#facc15' }}>
                          +{activeEvent.rewardCoins.toLocaleString()}
                        </div>
                      </div>
                    </div>
                  )}

                  {activeEvent.rewardGems > 0 && (
                    <div style={{
                      background: 'rgba(30, 41, 59, 0.6)',
                      border: '1px solid rgba(56, 189, 248, 0.3)',
                      borderRadius: '14px',
                      padding: '14px 20px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                    }}>
                      <div style={{ background: 'rgba(56, 189, 248, 0.2)', padding: '10px', borderRadius: '50%' }}>
                        <Gem size={24} color="#38bdf8" />
                      </div>
                      <div>
                        <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Tech Gems</div>
                        <div style={{ fontSize: '1.2rem', fontWeight: 900, color: '#38bdf8' }}>
                          +{activeEvent.rewardGems}
                        </div>
                      </div>
                    </div>
                  )}

                  {activeEvent.rewardMana > 0 && (
                    <div style={{
                      background: 'rgba(30, 41, 59, 0.6)',
                      border: '1px solid rgba(192, 132, 252, 0.3)',
                      borderRadius: '14px',
                      padding: '14px 20px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                    }}>
                      <div style={{ background: 'rgba(192, 132, 252, 0.2)', padding: '10px', borderRadius: '50%' }}>
                        <Flame size={24} color="#c084fc" />
                      </div>
                      <div>
                        <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Astral Mana</div>
                        <div style={{ fontSize: '1.2rem', fontWeight: 900, color: '#c084fc' }}>
                          +{activeEvent.rewardMana}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Claim Button */}
              <div style={{ marginTop: 'auto' }}>
                <button
                  disabled={activeEvent.claimed}
                  onClick={() => handleClaim(activeEvent)}
                  style={{
                    width: '100%',
                    maxWidth: '320px',
                    background: activeEvent.claimed ? 'rgba(100, 116, 139, 0.3)' : 'linear-gradient(135deg, #f59e0b, #d97706)',
                    border: 'none',
                    color: activeEvent.claimed ? '#64748b' : '#0f172a',
                    padding: '16px',
                    borderRadius: '14px',
                    fontSize: '1.1rem',
                    fontWeight: 900,
                    letterSpacing: '0.05em',
                    cursor: activeEvent.claimed ? 'not-allowed' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    boxShadow: activeEvent.claimed ? 'none' : '0 0 25px rgba(245, 158, 11, 0.5)',
                  }}
                >
                  {activeEvent.claimed ? (
                    <>
                      <Check size={20} /> REWARD ALREADY CLAIMED
                    </>
                  ) : (
                    <>
                      <Gift size={20} /> CLAIM REWARD PACKAGE
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
