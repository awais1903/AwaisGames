import React, { useState } from 'react';
import {
  Trophy,
  Cpu,
  Layers,
  Award,
  Shield,
  Sparkles,
  Scroll,
  BookOpen,
  ArrowLeft,
  CheckCircle,
  Clock,
  Zap,
  Target,
  Swords,
  ChevronRight,
  RefreshCw,
  Flame,
  Star,
  Info,
} from 'lucide-react';
import { useRealmsAtWarStore } from '../../state/useRealmsAtWarStore';
import {
  useProgressionStore,
  COMMANDER_RANKS,
  DOCTRINES,
} from '../../state/useProgressionStore';
import { rtsAudio } from '../../game/rts/RTSAudio';

type ActiveTab =
  | 'ACHIEVEMENTS'
  | 'REVERSE_ENG'
  | 'EVOLUTION'
  | 'RANKS_LEVELS'
  | 'VETERANS'
  | 'FUSION'
  | 'DOCTRINES'
  | 'CHRONICLE';

export const ProgressionArmoryModal: React.FC = () => {
  const { setScreen } = useRealmsAtWarStore();
  const [activeTab, setActiveTab] = useState<ActiveTab>('ACHIEVEMENTS');
  const [selectedVariantBase, setSelectedVariantBase] = useState<'abrams_tank' | 'mage_knight'>('abrams_tank');
  const [selectedVeteranId, setSelectedVeteranId] = useState<string>('vet_iron_resolve');
  const [editingName, setEditingName] = useState<string>('');
  const [isEditingVeteran, setIsEditingVeteran] = useState<boolean>(false);

  const {
    commanderXp,
    commanderRank,
    scavengedSalvage,
    manaStones,
    variants,
    veterans,
    reverseProjects,
    fusionRecipes,
    modernDoctrine,
    fantasyDoctrine,
    achievements,
    chronicles,
    addCommanderXp,
    selectVariantForUnit,
    renameVeteran,
    advanceReverseProject,
    craftFusion,
    setModernDoctrine,
    setFantasyDoctrine,
    claimAchievement,
    addResources,
  } = useProgressionStore();

  const currentRankInfo = COMMANDER_RANKS.find((r) => r.id === commanderRank) || COMMANDER_RANKS[0];
  const nextRankIndex = COMMANDER_RANKS.findIndex((r) => r.id === commanderRank) + 1;
  const nextRankInfo = nextRankIndex < COMMANDER_RANKS.length ? COMMANDER_RANKS[nextRankIndex] : null;

  const currentLevelProgress = nextRankInfo
    ? Math.min(
        100,
        Math.max(
          0,
          Math.round(
            ((commanderXp - currentRankInfo.xpRequired) /
              (nextRankInfo.xpRequired - currentRankInfo.xpRequired)) *
              100
          )
        )
      )
    : 100;

  const activeVeteran = veterans.find((v) => v.id === selectedVeteranId) || veterans[0];

  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      backgroundColor: '#090d16',
      backgroundImage: `radial-gradient(circle at 15% 20%, rgba(56, 189, 248, 0.12), transparent 45%), radial-gradient(circle at 85% 30%, rgba(192, 132, 252, 0.12), transparent 45%), url('./assets/IMG-20261102-WA0006_abb60eef.jpg')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundBlendMode: 'overlay',
      display: 'flex',
      flexDirection: 'column',
      color: '#f8fafc',
      userSelect: 'none',
      overflow: 'hidden',
      zIndex: 50,
    }}>
      {/* Top Navigation Bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 24px',
        backgroundColor: 'rgba(15, 23, 42, 0.88)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(250, 204, 21, 0.25)',
        boxShadow: '0 4px 20px rgba(0,0,0,0.6)',
      }}>
        {/* Left Back & Title */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button
            onClick={() => {
              rtsAudio.playUiClick();
              setScreen('MAIN_MENU');
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 14px',
              backgroundColor: 'rgba(30, 41, 59, 0.9)',
              border: '1px solid rgba(148, 163, 184, 0.3)',
              borderRadius: '8px',
              color: '#f8fafc',
              cursor: 'pointer',
              fontWeight: 700,
              fontSize: '0.85rem',
              transition: 'all 0.2s',
            }}
          >
            <ArrowLeft size={16} />
            <span>Main Menu</span>
          </button>

          <div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}>
              <h1 style={{
                margin: 0,
                fontSize: '1.4rem',
                fontWeight: 900,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                fontFamily: 'serif',
                color: '#fef08a',
                textShadow: '0 0 10px rgba(250, 204, 21, 0.5)',
              }}>
                Progression & Equipment System
              </h1>
              <span style={{
                fontSize: '0.8rem',
                padding: '2px 8px',
                borderRadius: '12px',
                backgroundColor: 'rgba(234, 179, 8, 0.2)',
                color: '#facc15',
                border: '1px solid rgba(234, 179, 8, 0.4)',
                fontWeight: 700,
              }}>
                "Earn. Discover. Evolve."
              </span>
            </div>
            <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
              Zero Pay-to-Win • Complete Strategic Agency • Asymmetric Civilizations
            </div>
          </div>
        </div>

        {/* Right Player Resource & Rank Indicators */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          {/* Commander Rank Widget */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '6px 12px',
            backgroundColor: 'rgba(30, 41, 59, 0.75)',
            borderRadius: '8px',
            border: `1px solid ${currentRankInfo.color}`,
          }}>
            <span style={{ fontSize: '1.2rem' }}>{currentRankInfo.icon}</span>
            <div>
              <div style={{ fontSize: '0.7rem', color: '#94a3b8', textTransform: 'uppercase' }}>
                Commander Rank
              </div>
              <div style={{ fontSize: '0.85rem', fontWeight: 800, color: currentRankInfo.color }}>
                {currentRankInfo.name} ({currentRankInfo.stars}★)
              </div>
            </div>
          </div>

          {/* Scavenged Salvage (Modern) */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 12px',
            backgroundColor: 'rgba(12, 74, 110, 0.3)',
            borderRadius: '8px',
            border: '1px solid rgba(56, 189, 248, 0.4)',
          }}>
            <Cpu size={16} color="#38bdf8" />
            <div>
              <div style={{ fontSize: '0.65rem', color: '#7dd3fc', textTransform: 'uppercase' }}>
                Scavenged Salvage
              </div>
              <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#e0f2fe' }}>
                {scavengedSalvage}
              </div>
            </div>
          </div>

          {/* Mana Stones (Fantasy) */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 12px',
            backgroundColor: 'rgba(88, 28, 135, 0.3)',
            borderRadius: '8px',
            border: '1px solid rgba(192, 132, 252, 0.4)',
          }}>
            <Sparkles size={16} color="#c084fc" />
            <div>
              <div style={{ fontSize: '0.65rem', color: '#d8b4fe', textTransform: 'uppercase' }}>
                Mana Stones
              </div>
              <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#f5d0fe' }}>
                {manaStones}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Tab Navigation Buttons */}
      <div style={{
        display: 'flex',
        gap: '6px',
        padding: '8px 24px',
        backgroundColor: 'rgba(15, 23, 42, 0.75)',
        borderBottom: '1px solid rgba(148, 163, 184, 0.15)',
        overflowX: 'auto',
      }}>
        {[
          { id: 'ACHIEVEMENTS', label: '1. Ways to Obtain', icon: Trophy, color: '#facc15' },
          { id: 'REVERSE_ENG', label: '2. Reverse Engineering', icon: Cpu, color: '#38bdf8' },
          { id: 'EVOLUTION', label: '3. Equipment Evolution', icon: Layers, color: '#34d399' },
          { id: 'RANKS_LEVELS', label: '4 & 5. Unit & Commander Ranks', icon: Award, color: '#f97316' },
          { id: 'VETERANS', label: '6. Veteran Armory', icon: Shield, color: '#a855f7' },
          { id: 'FUSION', label: '8. Tech-Magic Fusion', icon: Zap, color: '#ec4899' },
          { id: 'DOCTRINES', label: '7 & 9. Warfare Doctrines', icon: Scroll, color: '#38bdf8' },
          { id: 'CHRONICLE', label: '10. War Chronicle & Ethos', icon: BookOpen, color: '#cbd5e1' },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                rtsAudio.playUiClick();
                setActiveTab(tab.id as ActiveTab);
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 16px',
                borderRadius: '8px',
                border: isActive
                  ? `1px solid ${tab.color}`
                  : '1px solid rgba(148, 163, 184, 0.15)',
                backgroundColor: isActive
                  ? 'rgba(30, 41, 59, 0.95)'
                  : 'rgba(15, 23, 42, 0.4)',
                color: isActive ? '#f8fafc' : '#94a3b8',
                cursor: 'pointer',
                fontWeight: isActive ? 800 : 600,
                fontSize: '0.82rem',
                whiteSpace: 'nowrap',
                transition: 'all 0.15s ease',
                boxShadow: isActive ? `0 0 10px ${tab.color}40` : 'none',
              }}
            >
              <Icon size={15} color={isActive ? tab.color : '#64748b'} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content Body */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '20px 24px',
        backgroundColor: 'rgba(10, 15, 26, 0.75)',
      }}>
        {/* ============================================================== */}
        {/* TAB 1: MULTIPLE WAYS TO OBTAIN EQUIPMENT (Pillar 1) */}
        {/* ============================================================== */}
        {activeTab === 'ACHIEVEMENTS' && (
          <div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '16px',
            }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '1.25rem', color: '#fef08a' }}>
                  Eight Pathways to Power
                </h2>
                <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
                  Equipment is earned through achievements, exploration, and tactical mastery — never bought with real money or repetitive grinds.
                </div>
              </div>
              <button
                onClick={() => {
                  rtsAudio.playBuildingPlace();
                  addCommanderXp(250);
                  addResources(150, 100);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 14px',
                  backgroundColor: 'rgba(234, 179, 8, 0.2)',
                  border: '1px solid #facc15',
                  borderRadius: '6px',
                  color: '#fef08a',
                  cursor: 'pointer',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                }}
              >
                <Zap size={14} />
                <span>Simulate Battle XP Gain (+250 XP)</span>
              </button>
            </div>

            {/* 8 Method Overview Cards Grid (Directly from Infographic Section 1) */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
              gap: '10px',
              marginBottom: '20px',
            }}>
              {[
                { name: 'Achievements', icon: '🏆', desc: 'Heroic combat feats' },
                { name: 'Exploration', icon: '📜', desc: 'Hidden caches & ruins' },
                { name: 'Research', icon: '🔬', desc: 'Reverse engineering' },
                { name: 'Missions', icon: '🎯', desc: 'Campaign objectives' },
                { name: 'Special Events', icon: '🎁', desc: 'Rifts & Blood Moons' },
                { name: 'Rank Rewards', icon: '🎖️', desc: 'Ladder promotions' },
                { name: 'Fusion', icon: '🔮', desc: 'Tech-Magic Hybrids' },
                { name: 'Ancient Relics', icon: '🏺', desc: 'Titan Vault blueprints' },
              ].map((m) => (
                <div key={m.name} style={{
                  padding: '10px',
                  backgroundColor: 'rgba(30, 41, 59, 0.6)',
                  borderRadius: '8px',
                  border: '1px solid rgba(148, 163, 184, 0.2)',
                  textAlign: 'center',
                }}>
                  <div style={{ fontSize: '1.4rem', marginBottom: '4px' }}>{m.icon}</div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#f8fafc' }}>{m.name}</div>
                  <div style={{ fontSize: '0.68rem', color: '#94a3b8' }}>{m.desc}</div>
                </div>
              ))}
            </div>

            {/* Achievements List */}
            <h3 style={{ fontSize: '1rem', color: '#38bdf8', marginBottom: '10px' }}>
              Current Milestone Achievements
            </h3>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
              gap: '12px',
            }}>
              {achievements.map((ach) => (
                <div
                  key={ach.id}
                  style={{
                    padding: '14px',
                    borderRadius: '10px',
                    backgroundColor: ach.completed
                      ? 'rgba(34, 197, 94, 0.08)'
                      : 'rgba(30, 41, 59, 0.65)',
                    border: ach.completed
                      ? '1px solid rgba(34, 197, 94, 0.5)'
                      : '1px solid rgba(148, 163, 184, 0.2)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' }}>
                      <div>
                        <span style={{
                          fontSize: '0.65rem',
                          textTransform: 'uppercase',
                          fontWeight: 800,
                          padding: '2px 6px',
                          borderRadius: '4px',
                          backgroundColor: 'rgba(56, 189, 248, 0.2)',
                          color: '#38bdf8',
                          marginRight: '6px',
                        }}>
                          {ach.method}
                        </span>
                        <span style={{ fontSize: '0.95rem', fontWeight: 800, color: '#f8fafc' }}>
                          {ach.title}
                        </span>
                      </div>
                      {ach.completed ? (
                        <span style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                          color: '#4ade80',
                          fontSize: '0.75rem',
                          fontWeight: 700,
                        }}>
                          <CheckCircle size={14} /> Completed
                        </span>
                      ) : (
                        <span style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                          color: '#eab308',
                          fontSize: '0.75rem',
                        }}>
                          <Clock size={14} /> In Progress
                        </span>
                      )}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#cbd5e1', marginBottom: '10px' }}>
                      {ach.description}
                    </div>
                  </div>

                  <div style={{
                    paddingTop: '8px',
                    borderTop: '1px solid rgba(148, 163, 184, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}>
                    <div>
                      <span style={{ fontSize: '0.7rem', color: '#94a3b8' }}>Reward: </span>
                      <span style={{ fontSize: '0.8rem', fontWeight: 800, color: '#facc15' }}>
                        {ach.rewardName}
                      </span>
                    </div>

                    {!ach.completed && (
                      <button
                        onClick={() => {
                          rtsAudio.playSpecialAbility();
                          claimAchievement(ach.id);
                          addCommanderXp(400);
                          addResources(200, 150);
                        }}
                        style={{
                          padding: '4px 10px',
                          backgroundColor: 'rgba(34, 197, 94, 0.2)',
                          border: '1px solid #4ade80',
                          borderRadius: '6px',
                          color: '#4ade80',
                          cursor: 'pointer',
                          fontSize: '0.75rem',
                          fontWeight: 700,
                        }}
                      >
                        Claim Reward
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 2: RESEARCH & REVERSE ENGINEERING (Pillar 2) */}
        {/* ============================================================== */}
        {activeTab === 'REVERSE_ENG' && (
          <div>
            <div style={{ marginBottom: '16px' }}>
              <h2 style={{ margin: 0, fontSize: '1.25rem', color: '#38bdf8' }}>
                Reverse Engineering & Battlefield Scavenging
              </h2>
              <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
                Study captured technology and magical residue to invent countermeasures and cross-civilization prototypes.
              </div>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
              gap: '16px',
            }}>
              {reverseProjects.map((p) => {
                const isModern = p.faction === 'MODERN_HUMAN';
                const resourceAvailable = isModern ? scavengedSalvage : manaStones;
                const canInvest = !p.completed && resourceAvailable >= 100;

                return (
                  <div
                    key={p.id}
                    style={{
                      padding: '18px',
                      borderRadius: '10px',
                      backgroundColor: 'rgba(30, 41, 59, 0.7)',
                      border: p.completed
                        ? '1px solid rgba(56, 189, 248, 0.6)'
                        : '1px solid rgba(148, 163, 184, 0.2)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                  >
                    <div>
                      {/* Faction Header */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <span style={{
                          fontSize: '0.7rem',
                          fontWeight: 800,
                          padding: '3px 8px',
                          borderRadius: '4px',
                          backgroundColor: isModern ? 'rgba(56, 189, 248, 0.2)' : 'rgba(192, 132, 252, 0.2)',
                          color: isModern ? '#38bdf8' : '#c084fc',
                        }}>
                          {isModern ? 'Modern Human R&D Lab' : 'Fantasy Arcane Scribes'}
                        </span>

                        <span style={{
                          fontSize: '0.75rem',
                          fontWeight: 800,
                          color: p.completed ? '#4ade80' : '#facc15',
                        }}>
                          {p.completed ? 'COMPLETED (Active)' : `${p.researchProgress}% Researched`}
                        </span>
                      </div>

                      <h3 style={{ margin: '0 0 4px 0', fontSize: '1.1rem', color: '#f8fafc' }}>
                        {p.title}
                      </h3>
                      <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginBottom: '8px' }}>
                        Origin Sample: <span style={{ color: '#cbd5e1' }}>{p.originSource}</span>
                      </div>

                      <p style={{ fontSize: '0.82rem', color: '#cbd5e1', lineHeight: '1.4', margin: '0 0 10px 0' }}>
                        {p.description}
                      </p>

                      <div style={{
                        padding: '8px 10px',
                        backgroundColor: 'rgba(15, 23, 42, 0.8)',
                        borderRadius: '6px',
                        borderLeft: `3px solid ${isModern ? '#38bdf8' : '#c084fc'}`,
                        fontSize: '0.75rem',
                        fontStyle: 'italic',
                        color: '#94a3b8',
                        marginBottom: '12px',
                      }}>
                        {p.breakthroughQuote}
                      </div>
                    </div>

                    <div>
                      {/* Progress bar */}
                      <div style={{
                        height: '8px',
                        backgroundColor: 'rgba(15, 23, 42, 0.9)',
                        borderRadius: '4px',
                        overflow: 'hidden',
                        marginBottom: '10px',
                      }}>
                        <div style={{
                          height: '100%',
                          width: `${p.researchProgress}%`,
                          backgroundColor: p.completed ? '#22c55e' : (isModern ? '#38bdf8' : '#c084fc'),
                          transition: 'width 0.3s ease',
                        }} />
                      </div>

                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}>
                        <div style={{ fontSize: '0.78rem', color: '#facc15', fontWeight: 700 }}>
                          ★ {p.unlockedAdvantage}
                        </div>

                        {!p.completed && (
                          <button
                            disabled={!canInvest}
                            onClick={() => {
                              rtsAudio.playUiClick();
                              advanceReverseProject(p.id, 100);
                            }}
                            style={{
                              padding: '6px 12px',
                              backgroundColor: canInvest ? 'rgba(56, 189, 248, 0.25)' : 'rgba(51, 65, 85, 0.3)',
                              border: canInvest ? '1px solid #38bdf8' : '1px solid #475569',
                              borderRadius: '6px',
                              color: canInvest ? '#38bdf8' : '#64748b',
                              cursor: canInvest ? 'pointer' : 'not-allowed',
                              fontSize: '0.75rem',
                              fontWeight: 700,
                            }}
                          >
                            Invest 100 {isModern ? 'Salvage' : 'Mana'}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 3: EQUIPMENT EVOLUTION & SPECIALIZATION (Pillar 3) */}
        {/* ============================================================== */}
        {activeTab === 'EVOLUTION' && (
          <div>
            <div style={{ marginBottom: '16px' }}>
              <h2 style={{ margin: 0, fontSize: '1.25rem', color: '#34d399' }}>
                Equipment Evolution & Role Specialization
              </h2>
              <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
                Meaningful tactical trade-offs, not mere number inflation. Choose roles tailored to your invasion plan.
              </div>
            </div>

            {/* Base Unit Selector */}
            <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
              <button
                onClick={() => {
                  rtsAudio.playUiClick();
                  setSelectedVariantBase('abrams_tank');
                }}
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  border: selectedVariantBase === 'abrams_tank' ? '1px solid #38bdf8' : '1px solid #334155',
                  backgroundColor: selectedVariantBase === 'abrams_tank' ? 'rgba(56, 189, 248, 0.2)' : 'rgba(15, 23, 42, 0.5)',
                  color: selectedVariantBase === 'abrams_tank' ? '#38bdf8' : '#94a3b8',
                  cursor: 'pointer',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                }}
              >
                🚜 Modern M1 Abrams Variants (Standard → Assault → Recon → Siege → Experimental)
              </button>

              <button
                onClick={() => {
                  rtsAudio.playUiClick();
                  setSelectedVariantBase('mage_knight');
                }}
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  border: selectedVariantBase === 'mage_knight' ? '1px solid #c084fc' : '1px solid #334155',
                  backgroundColor: selectedVariantBase === 'mage_knight' ? 'rgba(192, 132, 252, 0.2)' : 'rgba(15, 23, 42, 0.5)',
                  color: selectedVariantBase === 'mage_knight' ? '#c084fc' : '#94a3b8',
                  cursor: 'pointer',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                }}
              >
                ⚔️ Fantasy Mage Knight Variants (Flame → Frost → Storm → Guardian → Void)
              </button>
            </div>

            {/* Variants Card Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '14px',
            }}>
              {variants
                .filter((v) => v.baseUnitId === selectedVariantBase)
                .map((variant) => {
                  return (
                    <div
                      key={variant.id}
                      style={{
                        padding: '16px',
                        borderRadius: '10px',
                        backgroundColor: 'rgba(30, 41, 59, 0.75)',
                        border: variant.unlocked
                          ? '1px solid rgba(52, 211, 153, 0.5)'
                          : '1px solid rgba(148, 163, 184, 0.2)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                          <span style={{
                            fontSize: '0.7rem',
                            fontWeight: 800,
                            padding: '2px 8px',
                            borderRadius: '4px',
                            backgroundColor: 'rgba(52, 211, 153, 0.2)',
                            color: '#34d399',
                          }}>
                            {variant.roleType} Role
                          </span>
                          <span style={{ fontSize: '0.75rem', color: variant.unlocked ? '#4ade80' : '#f87171' }}>
                            {variant.unlocked ? 'Unlocked' : 'Locked'}
                          </span>
                        </div>

                        <h4 style={{ margin: '0 0 6px 0', fontSize: '1rem', color: '#f8fafc' }}>
                          {variant.variantName}
                        </h4>

                        <p style={{ fontSize: '0.78rem', color: '#cbd5e1', margin: '0 0 12px 0' }}>
                          {variant.description}
                        </p>

                        {/* Modifiers List */}
                        <div style={{
                          display: 'grid',
                          gridTemplateColumns: '1fr 1fr',
                          gap: '6px',
                          fontSize: '0.72rem',
                          backgroundColor: 'rgba(15, 23, 42, 0.6)',
                          padding: '8px',
                          borderRadius: '6px',
                          marginBottom: '10px',
                        }}>
                          <div>HP: <b style={{ color: variant.hpModifier >= 1 ? '#4ade80' : '#f87171' }}>{(variant.hpModifier * 100).toFixed(0)}%</b></div>
                          <div>DMG: <b style={{ color: variant.damageModifier >= 1 ? '#4ade80' : '#f87171' }}>{(variant.damageModifier * 100).toFixed(0)}%</b></div>
                          <div>Speed: <b style={{ color: variant.speedModifier >= 1 ? '#4ade80' : '#f87171' }}>{(variant.speedModifier * 100).toFixed(0)}%</b></div>
                          <div>Range: <b style={{ color: variant.rangeModifier >= 1 ? '#4ade80' : '#f87171' }}>{(variant.rangeModifier * 100).toFixed(0)}%</b></div>
                        </div>

                        <div style={{ fontSize: '0.75rem', color: '#67e8f9', marginBottom: '4px' }}>
                          <b>Trait:</b> {variant.specialTrait}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: '#fca5a5', marginBottom: '12px' }}>
                          <b>Trade-Off:</b> {variant.tradeOff}
                        </div>
                      </div>

                      {variant.unlocked ? (
                        <button
                          onClick={() => {
                            rtsAudio.playCannon();
                            selectVariantForUnit(variant.baseUnitId, variant.id);
                          }}
                          style={{
                            padding: '6px 12px',
                            backgroundColor: 'rgba(52, 211, 153, 0.25)',
                            border: '1px solid #34d399',
                            borderRadius: '6px',
                            color: '#34d399',
                            cursor: 'pointer',
                            fontWeight: 700,
                            fontSize: '0.78rem',
                          }}
                        >
                          Equip as Primary Standard
                        </button>
                      ) : (
                        <div style={{ fontSize: '0.7rem', color: '#94a3b8', fontStyle: 'italic' }}>
                          Unlock Condition: {variant.unlockCondition}
                        </div>
                      )}
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 4 & 5: UNIT EXP (LV. 1 -> 5) & COMMANDER RANKS (Pillars 4 & 5) */}
        {/* ============================================================== */}
        {activeTab === 'RANKS_LEVELS' && (
          <div>
            {/* Commander Ranks Ladder */}
            <div style={{ marginBottom: '24px' }}>
              <h2 style={{ margin: '0 0 4px 0', fontSize: '1.25rem', color: '#f97316' }}>
                Commander Glory & Ladder of Command
              </h2>
              <div style={{ fontSize: '0.85rem', color: '#94a3b8', marginBottom: '14px' }}>
                Earned strictly through campaign triumphs, defensive stands, and tactical victories.
              </div>

              {/* Current Progress bar */}
              <div style={{
                padding: '16px',
                backgroundColor: 'rgba(30, 41, 59, 0.7)',
                borderRadius: '10px',
                border: '1px solid rgba(249, 115, 22, 0.4)',
                marginBottom: '16px',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '1.4rem' }}>{currentRankInfo.icon}</span>
                    <div>
                      <span style={{ fontSize: '1.1rem', fontWeight: 900, color: currentRankInfo.color }}>
                        {currentRankInfo.name}
                      </span>
                      <span style={{ fontSize: '0.8rem', color: '#94a3b8', marginLeft: '8px' }}>
                        ({currentRankInfo.unlockedTitle})
                      </span>
                    </div>
                  </div>
                  <div style={{ fontSize: '0.85rem', color: '#fdba74', fontWeight: 800 }}>
                    {commanderXp} Total XP {nextRankInfo && `/ ${nextRankInfo.xpRequired} XP for ${nextRankInfo.name}`}
                  </div>
                </div>

                <div style={{
                  height: '10px',
                  backgroundColor: 'rgba(15, 23, 42, 0.9)',
                  borderRadius: '5px',
                  overflow: 'hidden',
                }}>
                  <div style={{
                    height: '100%',
                    width: `${currentLevelProgress}%`,
                    backgroundColor: '#f97316',
                    transition: 'width 0.4s ease',
                  }} />
                </div>
              </div>

              {/* Ranks Cards Row (Matching Section 5 of Infographic: Recruit -> Lieutenant -> Captain -> Major -> Colonel -> General -> Legendary) */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                gap: '8px',
              }}>
                {COMMANDER_RANKS.map((rk) => {
                  const isCurrent = rk.id === commanderRank;
                  const isUnlocked = commanderXp >= rk.xpRequired;
                  return (
                    <div
                      key={rk.id}
                      style={{
                        padding: '12px 8px',
                        borderRadius: '8px',
                        backgroundColor: isCurrent
                          ? 'rgba(249, 115, 22, 0.25)'
                          : isUnlocked
                          ? 'rgba(30, 41, 59, 0.6)'
                          : 'rgba(15, 23, 42, 0.4)',
                        border: isCurrent
                          ? '2px solid #f97316'
                          : isUnlocked
                          ? '1px solid rgba(148, 163, 184, 0.25)'
                          : '1px solid rgba(148, 163, 184, 0.1)',
                        textAlign: 'center',
                        position: 'relative',
                      }}
                    >
                      <div style={{ fontSize: '1.4rem', marginBottom: '4px' }}>{rk.icon}</div>
                      <div style={{ fontSize: '0.8rem', fontWeight: 800, color: isUnlocked ? rk.color : '#64748b' }}>
                        {rk.name}
                      </div>
                      <div style={{ fontSize: '0.68rem', color: '#94a3b8', margin: '4px 0' }}>
                        {rk.stars}★ Rank
                      </div>
                      <div style={{ fontSize: '0.65rem', color: isUnlocked ? '#4ade80' : '#94a3b8' }}>
                        {rk.xpRequired} XP
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Unit Experience (Lv. 1 -> Lv. 5) Section (Matching Section 4 of Infographic) */}
            <div>
              <h3 style={{ margin: '0 0 6px 0', fontSize: '1.1rem', color: '#facc15' }}>
                Unit Experience & Veteran Progression (Lv. 1 → Lv. 5)
              </h3>
              <div style={{ fontSize: '0.82rem', color: '#cbd5e1', marginBottom: '12px' }}>
                Units gain permanent veterancy by surviving combat encounters, dealing damage, and holding frontlines.
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: '10px',
              }}>
                {[
                  { lvl: 'Lv. 1', title: 'Conscript / Green', desc: 'Standard recruits. Baseline HP and cooldowns.' },
                  { lvl: 'Lv. 2', title: 'Regular', desc: '+10% HP, +5% attack accuracy.' },
                  { lvl: 'Lv. 3', title: 'Seasoned Veteran', desc: '+20% HP, +15% attack damage, fear immunity.' },
                  { lvl: 'Lv. 4', title: 'Elite Vanguard', desc: '+35% HP, unlocks active secondary battlefield skill.' },
                  { lvl: 'Lv. 5', title: 'Legendary Hero Unit', desc: '+50% HP, aura buff to nearby allies, immortal legacy.' },
                ].map((u) => (
                  <div key={u.lvl} style={{
                    padding: '12px',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(30, 41, 59, 0.65)',
                    border: '1px solid rgba(250, 204, 21, 0.3)',
                  }}>
                    <div style={{ fontSize: '0.9rem', fontWeight: 900, color: '#facc15' }}>
                      {u.lvl}
                    </div>
                    <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#f8fafc', marginBottom: '4px' }}>
                      {u.title}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
                      {u.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 5: VETERAN UNITS & LIVING HISTORY (Pillar 6) */}
        {/* ============================================================== */}
        {activeTab === 'VETERANS' && (
          <div>
            <div style={{ marginBottom: '16px' }}>
              <h2 style={{ margin: 0, fontSize: '1.25rem', color: '#a855f7' }}>
                Hall of Veteran Heroes & Legendary Gear
              </h2>
              <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
                Units carry battle scars, medals, and kill tallies. Inspect and rename your most storied combat vehicles and guardians.
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '16px' }}>
              {/* Veteran List Column */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {veterans.map((vet) => {
                  const isSelected = vet.id === activeVeteran.id;
                  return (
                    <div
                      key={vet.id}
                      onClick={() => {
                        rtsAudio.playUiClick();
                        setSelectedVeteranId(vet.id);
                        setIsEditingVeteran(false);
                      }}
                      style={{
                        padding: '12px',
                        borderRadius: '8px',
                        backgroundColor: isSelected
                          ? 'rgba(168, 85, 247, 0.25)'
                          : 'rgba(30, 41, 59, 0.6)',
                        border: isSelected
                          ? '1px solid #c084fc'
                          : '1px solid rgba(148, 163, 184, 0.15)',
                        cursor: 'pointer',
                        transition: 'all 0.15s',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.88rem', fontWeight: 800, color: isSelected ? '#f5d0fe' : '#f8fafc' }}>
                          {vet.customName}
                        </span>
                        <span style={{ fontSize: '0.75rem', color: '#facc15', fontWeight: 800 }}>
                          Lv. {vet.level}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginTop: '2px' }}>
                        {vet.baseUnitName} • {vet.killsConfirmed} Kills
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Detailed Veteran Dossier Card */}
              <div style={{
                padding: '20px',
                borderRadius: '12px',
                backgroundColor: 'rgba(30, 41, 59, 0.8)',
                border: '1px solid rgba(168, 85, 247, 0.4)',
                boxShadow: '0 0 20px rgba(168, 85, 247, 0.15)',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
                  <div>
                    {isEditingVeteran ? (
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <input
                          type="text"
                          value={editingName}
                          onChange={(e) => setEditingName(e.target.value)}
                          placeholder={activeVeteran.customName}
                          style={{
                            padding: '6px 10px',
                            backgroundColor: '#0f172a',
                            border: '1px solid #a855f7',
                            borderRadius: '6px',
                            color: '#fff',
                            fontSize: '0.9rem',
                          }}
                        />
                        <button
                          onClick={() => {
                            if (editingName.trim()) {
                              renameVeteran(activeVeteran.id, editingName.trim());
                            }
                            setIsEditingVeteran(false);
                          }}
                          style={{
                            padding: '6px 12px',
                            backgroundColor: '#a855f7',
                            border: 'none',
                            borderRadius: '6px',
                            color: '#fff',
                            fontWeight: 700,
                            fontSize: '0.8rem',
                            cursor: 'pointer',
                          }}
                        >
                          Save
                        </button>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <h3 style={{ margin: 0, fontSize: '1.3rem', color: '#f5d0fe' }}>
                          {activeVeteran.customName}
                        </h3>
                        <button
                          onClick={() => {
                            setEditingName(activeVeteran.customName);
                            setIsEditingVeteran(true);
                          }}
                          style={{
                            fontSize: '0.7rem',
                            color: '#38bdf8',
                            backgroundColor: 'transparent',
                            border: 'none',
                            cursor: 'pointer',
                            textDecoration: 'underline',
                          }}
                        >
                          Rename
                        </button>
                      </div>
                    )}
                    <div style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>
                      {activeVeteran.baseUnitName} • {activeVeteran.faction === 'MODERN_HUMAN' ? 'Modern Warfare' : 'Fantasy World'}
                    </div>
                  </div>

                  <span style={{
                    padding: '4px 10px',
                    borderRadius: '12px',
                    backgroundColor: 'rgba(234, 179, 8, 0.2)',
                    border: '1px solid #facc15',
                    color: '#fef08a',
                    fontWeight: 800,
                    fontSize: '0.8rem',
                  }}>
                    {activeVeteran.legendaryStatus ? 'LEGENDARY VETERAN' : 'ELITE OPERATOR'}
                  </span>
                </div>

                {/* Combat Statistics */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: '10px',
                  backgroundColor: 'rgba(15, 23, 42, 0.7)',
                  padding: '12px',
                  borderRadius: '8px',
                  marginBottom: '16px',
                }}>
                  <div>
                    <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>Veterancy Level</div>
                    <div style={{ fontSize: '1.1rem', fontWeight: 900, color: '#facc15' }}>Lv. {activeVeteran.level}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>Battles Survived</div>
                    <div style={{ fontSize: '1.1rem', fontWeight: 900, color: '#38bdf8' }}>{activeVeteran.battlesSurvived}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>Confirmed Kills</div>
                    <div style={{ fontSize: '1.1rem', fontWeight: 900, color: '#f87171' }}>{activeVeteran.killsConfirmed}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>Unit XP</div>
                    <div style={{ fontSize: '1.1rem', fontWeight: 900, color: '#4ade80' }}>{activeVeteran.xp}</div>
                  </div>
                </div>

                {/* Historical Memoir / Chronicle */}
                <div style={{ marginBottom: '14px' }}>
                  <div style={{ fontSize: '0.78rem', color: '#94a3b8', textTransform: 'uppercase', marginBottom: '4px' }}>
                    Battle Chronicle
                  </div>
                  <div style={{
                    fontSize: '0.85rem',
                    color: '#e2e8f0',
                    lineHeight: '1.5',
                    fontStyle: 'italic',
                    padding: '10px',
                    backgroundColor: 'rgba(15, 23, 42, 0.5)',
                    borderRadius: '6px',
                    borderLeft: '3px solid #a855f7',
                  }}>
                    "{activeVeteran.historicalNotes}"
                  </div>
                </div>

                {/* Medals & Decorations */}
                <div>
                  <div style={{ fontSize: '0.78rem', color: '#94a3b8', textTransform: 'uppercase', marginBottom: '6px' }}>
                    Awarded Decorations & Medals
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {activeVeteran.decorations.map((dec) => (
                      <span
                        key={dec}
                        style={{
                          fontSize: '0.75rem',
                          padding: '4px 10px',
                          borderRadius: '6px',
                          backgroundColor: 'rgba(234, 179, 8, 0.15)',
                          border: '1px solid rgba(234, 179, 8, 0.4)',
                          color: '#fef08a',
                          fontWeight: 700,
                        }}
                      >
                        {dec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 6: TECH-MAGIC FUSION FORGE (Pillar 8) */}
        {/* ============================================================== */}
        {activeTab === 'FUSION' && (
          <div>
            <div style={{ marginBottom: '16px' }}>
              <h2 style={{ margin: 0, fontSize: '1.25rem', color: '#ec4899' }}>
                Tech-Magic Hybrid Fusion Forge
              </h2>
              <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
                Combine modern ballistic technology with ancient magical crystals to synthesize hybrid weapons of war.
              </div>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
              gap: '16px',
            }}>
              {fusionRecipes.map((r) => {
                const canCraft =
                  !r.unlocked &&
                  scavengedSalvage >= r.techComponentCost &&
                  manaStones >= r.magicCrystalCost;

                return (
                  <div
                    key={r.id}
                    style={{
                      padding: '18px',
                      borderRadius: '10px',
                      backgroundColor: 'rgba(30, 41, 59, 0.7)',
                      border: r.unlocked
                        ? '1px solid rgba(236, 72, 153, 0.6)'
                        : '1px solid rgba(148, 163, 184, 0.2)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div>
                      {/* Recipe Ingredients banner */}
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        backgroundColor: 'rgba(15, 23, 42, 0.8)',
                        padding: '8px 12px',
                        borderRadius: '6px',
                        marginBottom: '10px',
                        fontSize: '0.8rem',
                      }}>
                        <span style={{ color: '#38bdf8', fontWeight: 700 }}>{r.baseTechName}</span>
                        <span style={{ color: '#ec4899', fontWeight: 900 }}>+</span>
                        <span style={{ color: '#c084fc', fontWeight: 700 }}>{r.catalystName}</span>
                      </div>

                      <h3 style={{ margin: '0 0 6px 0', fontSize: '1.1rem', color: '#fbcfe8' }}>
                        {r.resultName}
                      </h3>

                      <p style={{ fontSize: '0.8rem', color: '#cbd5e1', lineHeight: '1.4', margin: '0 0 10px 0' }}>
                        {r.resultDescription}
                      </p>

                      <div style={{
                        fontSize: '0.75rem',
                        color: '#facc15',
                        fontWeight: 700,
                        marginBottom: '12px',
                      }}>
                        ⚡ Bonus: {r.previewBonus}
                      </div>
                    </div>

                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      paddingTop: '10px',
                      borderTop: '1px solid rgba(148, 163, 184, 0.15)',
                    }}>
                      <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
                        Cost: <b style={{ color: '#38bdf8' }}>{r.techComponentCost} Salvage</b> + <b style={{ color: '#c084fc' }}>{r.magicCrystalCost} Mana</b>
                      </div>

                      {r.unlocked ? (
                        <span style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                          color: '#4ade80',
                          fontSize: '0.8rem',
                          fontWeight: 800,
                        }}>
                          <CheckCircle size={16} /> Forged & Ready
                        </span>
                      ) : (
                        <button
                          disabled={!canCraft}
                          onClick={() => {
                            rtsAudio.playCannon();
                            craftFusion(r.id);
                          }}
                          style={{
                            padding: '6px 14px',
                            backgroundColor: canCraft ? 'rgba(236, 72, 153, 0.3)' : 'rgba(51, 65, 85, 0.3)',
                            border: canCraft ? '1px solid #ec4899' : '1px solid #475569',
                            borderRadius: '6px',
                            color: canCraft ? '#fbcfe8' : '#64748b',
                            cursor: canCraft ? 'pointer' : 'not-allowed',
                            fontWeight: 700,
                            fontSize: '0.78rem',
                          }}
                        >
                          Forge Hybrid Unit
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 7: WARFARE DOCTRINES (Pillars 7 & 9) */}
        {/* ============================================================== */}
        {activeTab === 'DOCTRINES' && (
          <div>
            <div style={{ marginBottom: '16px' }}>
              <h2 style={{ margin: 0, fontSize: '1.25rem', color: '#38bdf8' }}>
                Operational & Arcane Doctrines
              </h2>
              <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
                Configure asymmetric strategic doctrines that define army movement, fortification durability, and spell mastery.
              </div>
            </div>

            {/* Modern Doctrines */}
            <h3 style={{ fontSize: '1rem', color: '#38bdf8', marginBottom: '10px' }}>
              Modern Human Military Doctrines
            </h3>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '12px',
              marginBottom: '24px',
            }}>
              {DOCTRINES.filter((d) => d.faction === 'MODERN_HUMAN').map((doc) => {
                const isSelected = modernDoctrine === doc.id;
                return (
                  <div
                    key={doc.id}
                    onClick={() => {
                      rtsAudio.playUiClick();
                      setModernDoctrine(doc.id as any);
                    }}
                    style={{
                      padding: '16px',
                      borderRadius: '10px',
                      backgroundColor: isSelected
                        ? 'rgba(56, 189, 248, 0.2)'
                        : 'rgba(30, 41, 59, 0.65)',
                      border: isSelected
                        ? '2px solid #38bdf8'
                        : '1px solid rgba(148, 163, 184, 0.2)',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                        <span style={{ fontSize: '1.4rem' }}>{doc.icon}</span>
                        <div>
                          <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#f8fafc' }}>{doc.name}</div>
                          <div style={{ fontSize: '0.72rem', color: '#7dd3fc' }}>{doc.subtitle}</div>
                        </div>
                      </div>

                      <div style={{ fontSize: '0.75rem', color: '#cbd5e1', marginBottom: '10px' }}>
                        {doc.lore}
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '12px' }}>
                        {doc.bonuses.map((b) => (
                          <div key={b} style={{ fontSize: '0.72rem', color: '#4ade80', fontWeight: 700 }}>
                            ✓ {b}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div style={{
                      textAlign: 'center',
                      padding: '6px',
                      borderRadius: '6px',
                      backgroundColor: isSelected ? '#38bdf8' : 'rgba(15, 23, 42, 0.6)',
                      color: isSelected ? '#0f172a' : '#94a3b8',
                      fontSize: '0.75rem',
                      fontWeight: 800,
                    }}>
                      {isSelected ? 'ACTIVE DOCTRINE' : 'Select Doctrine'}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Fantasy Doctrines */}
            <h3 style={{ fontSize: '1rem', color: '#c084fc', marginBottom: '10px' }}>
              Fantasy Civilization Arcane Doctrines
            </h3>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '12px',
            }}>
              {DOCTRINES.filter((d) => d.faction === 'FANTASY_CIVILIZATION').map((doc) => {
                const isSelected = fantasyDoctrine === doc.id;
                return (
                  <div
                    key={doc.id}
                    onClick={() => {
                      rtsAudio.playUiClick();
                      setFantasyDoctrine(doc.id as any);
                    }}
                    style={{
                      padding: '16px',
                      borderRadius: '10px',
                      backgroundColor: isSelected
                        ? 'rgba(192, 132, 252, 0.2)'
                        : 'rgba(30, 41, 59, 0.65)',
                      border: isSelected
                        ? '2px solid #c084fc'
                        : '1px solid rgba(148, 163, 184, 0.2)',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                        <span style={{ fontSize: '1.4rem' }}>{doc.icon}</span>
                        <div>
                          <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#f8fafc' }}>{doc.name}</div>
                          <div style={{ fontSize: '0.72rem', color: '#d8b4fe' }}>{doc.subtitle}</div>
                        </div>
                      </div>

                      <div style={{ fontSize: '0.75rem', color: '#cbd5e1', marginBottom: '10px' }}>
                        {doc.lore}
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '12px' }}>
                        {doc.bonuses.map((b) => (
                          <div key={b} style={{ fontSize: '0.72rem', color: '#facc15', fontWeight: 700 }}>
                            ★ {b}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div style={{
                      textAlign: 'center',
                      padding: '6px',
                      borderRadius: '6px',
                      backgroundColor: isSelected ? '#c084fc' : 'rgba(15, 23, 42, 0.6)',
                      color: isSelected ? '#0f172a' : '#94a3b8',
                      fontSize: '0.75rem',
                      fontWeight: 800,
                    }}>
                      {isSelected ? 'ACTIVE DOCTRINE' : 'Select Doctrine'}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 8: NO PAY-TO-WIN & WAR CHRONICLE (Pillar 10) */}
        {/* ============================================================== */}
        {activeTab === 'CHRONICLE' && (
          <div>
            <div style={{ marginBottom: '16px' }}>
              <h2 style={{ margin: 0, fontSize: '1.25rem', color: '#facc15' }}>
                Player First Manifesto & War Chronicle
              </h2>
              <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
                "In REALMS AT WAR, glory cannot be bought. It is forged in fire and remembered in stone."
              </div>
            </div>

            {/* 3 Pillars of Fair Play (Directly from Infographic Section 10) */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '12px',
              marginBottom: '20px',
            }}>
              <div style={{
                padding: '16px',
                borderRadius: '8px',
                backgroundColor: 'rgba(34, 197, 94, 0.1)',
                border: '1px solid rgba(34, 197, 94, 0.4)',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: '1.6rem', marginBottom: '6px' }}>⚖️</div>
                <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#4ade80' }}>Earn Everything In-Game</div>
                <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '4px' }}>
                  Every tank variant, dragon breed, and arcane ward is unlocked via missions, research, and feats.
                </div>
              </div>

              <div style={{
                padding: '16px',
                borderRadius: '8px',
                backgroundColor: 'rgba(56, 189, 248, 0.1)',
                border: '1px solid rgba(56, 189, 248, 0.4)',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: '1.6rem', marginBottom: '6px' }}>🎖️</div>
                <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#38bdf8' }}>Fair Progression</div>
                <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '4px' }}>
                  Equal matchmaking and challenge scaling. Tactical decisions trump artificial gear stat inflation.
                </div>
              </div>

              <div style={{
                padding: '16px',
                borderRadius: '8px',
                backgroundColor: 'rgba(234, 179, 8, 0.1)',
                border: '1px solid rgba(234, 179, 8, 0.4)',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: '1.6rem', marginBottom: '6px' }}>🎨</div>
                <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#facc15' }}>Cosmetics & Honors Only</div>
                <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '4px' }}>
                  Optional visual heraldry, commemorative titles, and battlefield paint jobs never alter combat math.
                </div>
              </div>
            </div>

            {/* Campaign Memoirs Chronicle */}
            <h3 style={{ fontSize: '1rem', color: '#f8fafc', marginBottom: '10px' }}>
              Historical War Chronicle
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {chronicles.map((ch) => (
                <div
                  key={ch.id}
                  style={{
                    padding: '14px',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(30, 41, 59, 0.6)',
                    borderLeft: `4px solid ${ch.faction === 'MODERN_HUMAN' ? '#38bdf8' : '#c084fc'}`,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#f8fafc' }}>
                      {ch.title}
                    </div>
                    <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
                      {ch.date}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#cbd5e1', lineHeight: '1.4' }}>
                    {ch.details}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
