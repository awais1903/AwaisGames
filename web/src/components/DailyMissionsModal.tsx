import React, { useState } from 'react';
import { useMissionsStore, missionsStore } from '../state/useMissionsStore';
import { soundSynth } from '../game/audio/SoundSynth';
import {
  X,
  Scroll,
  Clock,
  Sparkles,
  Gift,
  Check,
  Award,
} from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const DailyMissionsModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const { missions, milestones } = useMissionsStore();
  const [filter, setFilter] = useState<'all' | 'combat' | 'social' | 'growth'>('all');
  const [toast, setToast] = useState<string | null>(null);

  if (!isOpen) return null;

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((t) => (t === msg ? null : t));
    }, 2500);
  };

  const handleClaim = (id: string, title: string) => {
    const res = missionsStore.claimMission(id);
    if (res) {
      showToast(`Claimed ${title}! +${res.gold.toLocaleString()} Gold, +${res.gems} Gems`);
    }
  };

  const handleClaimMilestone = (points: number) => {
    const res = missionsStore.claimMilestone(points);
    if (res) {
      showToast(`Milestone Reward! +${res.gold.toLocaleString()} Gold, +${res.gems} Gems`);
    }
  };

  // Calculate total daily points earned (each completed/claimed mission contributes ~20 points)
  const completedCount = missions.filter((m) => m.claimed || m.progress >= m.maxProgress).length;
  const currentPoints = Math.min(100, Math.round((completedCount / missions.length) * 100));

  const filteredMissions =
    filter === 'all'
      ? missions
      : missions.filter((m) => m.category === filter);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 500,
        background: 'rgba(2, 4, 14, 0.88)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        fontFamily: "'Marcellus', 'Cinzel', serif",
        userSelect: 'none',
      }}
      onClick={onClose}
    >
      {/* Modal Container */}
      <div
        style={{
          position: 'relative',
          width: 960,
          maxWidth: '96vw',
          maxHeight: '92vh',
          background: 'linear-gradient(180deg, #101438 0%, #0a0d26 60%, #06081c 100%)',
          border: '2px solid #e0a030',
          borderRadius: 14,
          boxShadow: '0 0 50px rgba(224,160,48,0.35), 0 20px 40px rgba(0,0,0,0.9)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle Castle Background Texture */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url('./assets/IMG-20261102-WA0004_cf33fbdb.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.12,
            filter: 'blur(1px)',
            pointerEvents: 'none',
          }}
        />

        {/* Modal Header */}
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '20px 28px',
            background: 'linear-gradient(90deg, rgba(20,26,72,0.95), rgba(12,16,48,0.95))',
            borderBottom: '2px solid rgba(224,160,48,0.4)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: '50%',
                background: 'radial-gradient(circle, #f59e0b, #78350f)',
                border: '2px solid #ffd37a',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 15px rgba(245,158,11,0.5)',
              }}
            >
              <Scroll size={26} color="#fff" />
            </div>
            <div>
              <h2
                style={{
                  margin: 0,
                  fontSize: 32,
                  fontWeight: 900,
                  letterSpacing: '0.04em',
                  background: 'linear-gradient(180deg, #fff2cc 0%, #ffd37a 40%, #e0a030 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                DAILY MISSIONS
              </h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#94a3b8', marginTop: 2 }}>
                <Clock size={14} color="#ffd37a" />
                <span>Resets daily at 00:00 UTC (in 14h 28m)</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              soundSynth.uiClick();
              onClose();
            }}
            style={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(224,160,48,0.5)',
              color: '#ffd37a',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'background 0.15s',
            }}
            title="Close"
          >
            <X size={22} />
          </button>
        </div>

        {/* Milestone Chests Bar */}
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            padding: '16px 28px',
            background: 'rgba(10,14,40,0.7)',
            borderBottom: '1px solid rgba(224,160,48,0.2)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <span style={{ fontSize: 15, fontWeight: 700, color: '#ffd37a', letterSpacing: '0.05em' }}>
              DAILY ACTIVITY PROGRESS: {currentPoints} / 100 PTS
            </span>
            <span style={{ fontSize: 13, color: '#cbd5e1' }}>
              {completedCount} of {missions.length} Tasks Complete
            </span>
          </div>

          {/* Progress Bar Container */}
          <div style={{ position: 'relative', height: 14, background: 'rgba(0,0,0,0.6)', borderRadius: 7, border: '1px solid rgba(224,160,48,0.3)', overflow: 'hidden' }}>
            <div
              style={{
                width: `${currentPoints}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #a855f7, #f59e0b, #ffd37a)',
                boxShadow: '0 0 12px #f59e0b',
                transition: 'width 0.4s ease',
              }}
            />
          </div>

          {/* Milestone Chest Targets */}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10 }}>
            {milestones.map((ms) => {
              const reachable = currentPoints >= ms.pointsNeeded;
              const canClaim = reachable && !ms.claimed;
              return (
                <div
                  key={ms.pointsNeeded}
                  onClick={() => canClaim && handleClaimMilestone(ms.pointsNeeded)}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    cursor: canClaim ? 'pointer' : 'default',
                    opacity: reachable ? 1 : 0.6,
                    transform: canClaim ? 'scale(1.05)' : 'none',
                    transition: 'all 0.15s',
                  }}
                >
                  <div
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 8,
                      background: ms.claimed
                        ? 'rgba(34,197,94,0.25)'
                        : canClaim
                        ? 'radial-gradient(circle, #f59e0b, #78350f)'
                        : 'rgba(20,24,55,0.7)',
                      border: ms.claimed
                        ? '1.5px solid #22c55e'
                        : canClaim
                        ? '2px solid #ffd37a'
                        : '1px solid rgba(148,163,184,0.3)',
                      boxShadow: canClaim ? '0 0 14px rgba(245,158,11,0.7)' : 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 20,
                    }}
                  >
                    {ms.claimed ? '✓' : canClaim ? '🎁' : '🔒'}
                  </div>
                  <span style={{ fontSize: 12, color: canClaim ? '#ffd37a' : '#94a3b8', marginTop: 4, fontWeight: 700 }}>
                    {ms.pointsNeeded} Pts
                  </span>
                  <span style={{ fontSize: 10, color: '#fcd34d' }}>
                    +{ms.rewardGold}🪙
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Filter Tabs */}
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            display: 'flex',
            gap: 10,
            padding: '12px 28px',
            background: 'rgba(6,8,26,0.6)',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          {[
            { id: 'all' as const, label: 'All Missions' },
            { id: 'combat' as const, label: '⚔️ Combat' },
            { id: 'growth' as const, label: '📈 Growth' },
            { id: 'social' as const, label: '💬 Social' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                soundSynth.uiClick();
                setFilter(tab.id);
              }}
              style={{
                padding: '6px 18px',
                borderRadius: 20,
                border: filter === tab.id ? '1.5px solid #ffd37a' : '1px solid rgba(148,163,184,0.2)',
                background: filter === tab.id ? 'linear-gradient(180deg, #b45309, #78350f)' : 'rgba(16,20,50,0.6)',
                color: filter === tab.id ? '#fff' : '#94a3b8',
                fontFamily: 'inherit',
                fontSize: 14,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Missions List */}
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            flex: 1,
            overflowY: 'auto',
            padding: '18px 28px',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          {filteredMissions.map((m) => {
            const isComplete = m.progress >= m.maxProgress;
            const pct = Math.min(100, Math.round((m.progress / m.maxProgress) * 100));

            return (
              <div
                key={m.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '14px 20px',
                  background: m.claimed
                    ? 'rgba(12,16,40,0.45)'
                    : isComplete
                    ? 'linear-gradient(90deg, rgba(245,158,11,0.12), rgba(16,22,60,0.85))'
                    : 'rgba(14,18,50,0.75)',
                  border: m.claimed
                    ? '1px solid rgba(148,163,184,0.15)'
                    : isComplete
                    ? '1.5px solid rgba(224,160,48,0.7)'
                    : '1px solid rgba(224,160,48,0.25)',
                  borderRadius: 10,
                  boxShadow: isComplete && !m.claimed ? '0 0 16px rgba(224,160,48,0.25)' : 'none',
                }}
              >
                {/* Left: Icon & Description */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 10,
                      background: isComplete && !m.claimed ? 'radial-gradient(circle, #b45309, #3a1a05)' : 'rgba(10,12,32,0.8)',
                      border: isComplete && !m.claimed ? '2px solid #ffd37a' : '1px solid rgba(148,163,184,0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 26,
                      flexShrink: 0,
                    }}
                  >
                    {m.icon}
                  </div>

                  <div style={{ flex: 1, minWidth: 0, paddingRight: 16 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ fontSize: 18, fontWeight: 900, color: m.claimed ? '#94a3b8' : '#f8fafc' }}>
                        {m.title}
                      </span>
                      {isComplete && !m.claimed && (
                        <span style={{ fontSize: 11, background: '#22c55e', color: '#052e16', padding: '2px 8px', borderRadius: 10, fontWeight: 900 }}>
                          READY
                        </span>
                      )}
                    </div>
                    <div style={{ fontSize: 13, color: '#cbd5e1', marginTop: 2, lineHeight: 1.3 }}>
                      {m.description}
                    </div>

                    {/* Progress Bar */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 8 }}>
                      <div style={{ flex: 1, maxWidth: 220, height: 8, background: 'rgba(0,0,0,0.5)', borderRadius: 4, overflow: 'hidden' }}>
                        <div
                          style={{
                            width: `${pct}%`,
                            height: '100%',
                            background: m.claimed ? '#64748b' : 'linear-gradient(90deg, #3b82f6, #ffd37a)',
                          }}
                        />
                      </div>
                      <span style={{ fontSize: 12, color: isComplete ? '#4ade80' : '#94a3b8', fontWeight: 700 }}>
                        {m.progress} / {m.maxProgress}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Middle: Rewards */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginRight: 20 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 4,
                      padding: '4px 10px',
                      background: 'rgba(0,0,0,0.4)',
                      borderRadius: 6,
                      border: '1px solid rgba(224,160,48,0.3)',
                    }}
                  >
                    <span style={{ fontSize: 14 }}>🪙</span>
                    <span style={{ fontSize: 14, fontWeight: 900, color: '#fcd34d' }}>
                      +{m.rewardGold.toLocaleString()}
                    </span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 4,
                      padding: '4px 10px',
                      background: 'rgba(0,0,0,0.4)',
                      borderRadius: 6,
                      border: '1px solid rgba(56,189,248,0.3)',
                    }}
                  >
                    <span style={{ fontSize: 14 }}>💎</span>
                    <span style={{ fontSize: 14, fontWeight: 900, color: '#38bdf8' }}>
                      +{m.rewardGems}
                    </span>
                  </div>
                </div>

                {/* Right: Claim / Status Button */}
                <div style={{ width: 130, flexShrink: 0 }}>
                  {m.claimed ? (
                    <div
                      style={{
                        height: 44,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 6,
                        background: 'rgba(34,197,94,0.15)',
                        border: '1px solid rgba(34,197,94,0.4)',
                        borderRadius: 6,
                        color: '#4ade80',
                        fontSize: 14,
                        fontWeight: 700,
                      }}
                    >
                      <Check size={16} strokeWidth={3} />
                      <span>CLAIMED</span>
                    </div>
                  ) : isComplete ? (
                    <button
                      onClick={() => handleClaim(m.id, m.title)}
                      style={{
                        width: '100%',
                        height: 44,
                        padding: 2,
                        border: 'none',
                        cursor: 'pointer',
                        background: 'linear-gradient(180deg, #ffd37a 0%, #e0a030 50%, #8a5416 100%)',
                        clipPath: 'polygon(8px 0, calc(100% - 8px) 0, 100% 8px, 100% calc(100% - 8px), calc(100% - 8px) 100%, 8px 100%, 0 calc(100% - 8px), 0 8px)',
                        filter: 'drop-shadow(0 0 10px rgba(245,158,11,0.75))',
                        transition: 'transform 0.1s',
                      }}
                    >
                      <div
                        style={{
                          width: '100%',
                          height: '100%',
                          background: 'linear-gradient(180deg, #b45309, #78350f)',
                          clipPath: 'polygon(6px 0, calc(100% - 6px) 0, 100% 6px, 100% calc(100% - 6px), calc(100% - 6px) 100%, 6px 100%, 0 calc(100% - 6px), 0 6px)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: 6,
                          color: '#fff',
                          fontSize: 16,
                          fontWeight: 900,
                          letterSpacing: '0.04em',
                        }}
                      >
                        <Sparkles size={16} color="#ffd37a" />
                        <span>CLAIM</span>
                      </div>
                    </button>
                  ) : (
                    <div
                      style={{
                        height: 44,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'rgba(255,255,255,0.06)',
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: 6,
                        color: '#94a3b8',
                        fontSize: 13,
                        fontWeight: 700,
                      }}
                    >
                      IN PROGRESS
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Toast Notification */}
        {toast && (
          <div
            style={{
              position: 'absolute',
              bottom: 24,
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 100,
              padding: '12px 28px',
              background: 'linear-gradient(180deg, #1e1b4b, #0f172a)',
              border: '2px solid #ffd37a',
              borderRadius: 30,
              boxShadow: '0 0 25px rgba(224,160,48,0.7)',
              color: '#fff',
              fontSize: 16,
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              animation: 'fadeIn 0.2s',
            }}
          >
            <Award size={20} color="#ffd37a" />
            <span>{toast}</span>
          </div>
        )}
      </div>
    </div>
  );
};
