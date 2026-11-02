import React, { useState } from 'react';
import {
  X,
  Shield,
  Sparkles,
  TreePine,
  Sliders,
  Check,
  ChevronRight,
  Flame,
  Cpu,
  Trophy,
  AlertTriangle,
  Swords,
} from 'lucide-react';
import { useRealmsAtWarStore } from '../../state/useRealmsAtWarStore';
import { FactionType, DifficultyLevel } from '../../types/realmsAtWar';
import { rtsAudio } from '../../game/rts/RTSAudio';

export const CampaignSelectModal: React.FC = () => {
  const {
    playerFaction,
    setPlayerFaction,
    difficulty,
    setDifficulty,
    customDifficulty,
    updateCustomDifficulty,
    missions,
    activeMissionIndex,
    setActiveMissionIndex,
    setScreen,
  } = useRealmsAtWarStore();

  const [showCustomSliders, setShowCustomSliders] = useState(difficulty === 'CUSTOM');

  const difficulties: { id: DifficultyLevel; name: string; desc: string; dangerColor: string }[] = [
    { id: 'STORY', name: '1. Story Mode', desc: 'Narrative focus. Enemy forces have minimal defensive magic or armor.', dangerColor: '#22c55e' },
    { id: 'EASY', name: '2. Easy', desc: 'Relaxed tactical pace. Small enemy counter-attacks and abundant resources.', dangerColor: '#4ade80' },
    { id: 'NORMAL', name: '3. Normal', desc: 'Standard warfare balance. Coordinated air/magic defense and moderate supply lines.', dangerColor: '#facc15' },
    { id: 'HARD', name: '4. Hard', desc: 'Aggressive enemy AI. High magical barrier regeneration or precision modern artillery.', dangerColor: '#f97316' },
    { id: 'VERY_HARD', name: '5. Very Hard', desc: 'Sustained hostile waves. Multi-dragon sorties or heavy armor spearheads.', dangerColor: '#ef4444' },
    { id: 'NIGHTMARE', name: '6. Nightmare', desc: 'Elite Mage Knights and Elder Dragons roam; modern nuclear countdowns active.', dangerColor: '#dc2626' },
    { id: 'APOCALYPSE', name: '7. Apocalypse', desc: 'Ultimate tactical gauntlet. The World Tree possesses 10,500 HP barrier and devastating wrath.', dangerColor: '#9333ea' },
    { id: 'CUSTOM', name: '8. Custom Difficulty', desc: 'Fine-tune enemy health, reinforcement timers, and barrier power.', dangerColor: '#38bdf8' },
  ];

  const filteredMissions = missions.filter((m) => m.faction === playerFaction);
  const currentMission = filteredMissions[activeMissionIndex] || filteredMissions[0];

  const handleLaunch = () => {
    rtsAudio.playCannon();
    setScreen('RTS_BATTLE');
  };

  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      background: 'rgba(2, 6, 23, 0.92)',
      backdropFilter: 'blur(12px)',
      zIndex: 50,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
    }}>
      <div style={{
        background: '#0f172a',
        border: '1px solid rgba(245, 158, 11, 0.4)',
        borderRadius: '20px',
        width: '100%',
        maxWidth: '1000px',
        maxHeight: '92vh',
        overflowY: 'auto',
        boxShadow: '0 0 60px rgba(0,0,0,0.9)',
        display: 'flex',
        flexDirection: 'column',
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
            <h2 style={{ fontSize: '1.4rem', fontWeight: 900, color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Shield color="#f59e0b" /> CAMPAIGN DEPLOYMENT & DIFFICULTY
            </h2>
            <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
              Select your civilization, customize enemy intelligence and barrier resilience, and embark on invasion.
            </p>
          </div>
          <button
            onClick={() => setScreen('MAIN_MENU')}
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

        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '22px' }}>
          {/* 1. FACTION SELECTION CARDS */}
          <div>
            <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#94a3b8', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Step 1: Choose Your Civilization
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '14px' }}>
              {/* Modern Faction */}
              <div
                onClick={() => setPlayerFaction('MODERN_HUMAN')}
                style={{
                  background: playerFaction === 'MODERN_HUMAN' ? 'linear-gradient(135deg, rgba(2, 132, 199, 0.25), rgba(15, 23, 42, 0.8))' : 'rgba(30, 41, 59, 0.4)',
                  border: playerFaction === 'MODERN_HUMAN' ? '2px solid #38bdf8' : '1px solid rgba(148, 163, 184, 0.2)',
                  borderRadius: '16px',
                  padding: '18px',
                  cursor: 'pointer',
                  boxShadow: playerFaction === 'MODERN_HUMAN' ? '0 0 25px rgba(56, 189, 248, 0.3)' : 'none',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Cpu size={22} color="#38bdf8" />
                    <span style={{ fontWeight: 900, fontSize: '1.1rem', color: '#f8fafc' }}>
                      Modern Human Civilization
                    </span>
                  </div>
                  {playerFaction === 'MODERN_HUMAN' && <Check size={20} color="#38bdf8" />}
                </div>

                <p style={{ fontSize: '0.8rem', color: '#cbd5e1', lineHeight: 1.4, marginBottom: '10px' }}>
                  Technologically advanced superpower relying on armored tanks, MLRS artillery, attack gunships, and satellite-guided weapons.
                </p>

                <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                  <span style={{ color: '#4ade80', fontWeight: 700 }}>Strengths:</span> Extreme range, heavy armor, aviation, industrial production.<br />
                  <span style={{ color: '#f87171', fontWeight: 700 }}>Weaknesses:</span> Supply line dependency, magical radar interference.
                </div>
              </div>

              {/* Fantasy Faction */}
              <div
                onClick={() => setPlayerFaction('FANTASY_CIVILIZATION')}
                style={{
                  background: playerFaction === 'FANTASY_CIVILIZATION' ? 'linear-gradient(135deg, rgba(147, 51, 234, 0.25), rgba(15, 23, 42, 0.8))' : 'rgba(30, 41, 59, 0.4)',
                  border: playerFaction === 'FANTASY_CIVILIZATION' ? '2px solid #c084fc' : '1px solid rgba(148, 163, 184, 0.2)',
                  borderRadius: '16px',
                  padding: '18px',
                  cursor: 'pointer',
                  boxShadow: playerFaction === 'FANTASY_CIVILIZATION' ? '0 0 25px rgba(192, 132, 252, 0.3)' : 'none',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <TreePine size={22} color="#c084fc" />
                    <span style={{ fontWeight: 900, fontSize: '1.1rem', color: '#f8fafc' }}>
                      Fantasy Civilization
                    </span>
                  </div>
                  {playerFaction === 'FANTASY_CIVILIZATION' && <Check size={20} color="#c084fc" />}
                </div>

                <p style={{ fontSize: '0.8rem', color: '#cbd5e1', lineHeight: 1.4, marginBottom: '10px' }}>
                  Ancient magical dominion inhabited by Mage Knights, Elven archers, Orc berserkers, Dragons, Demons, and the mighty World Tree.
                </p>

                <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                  <span style={{ color: '#4ade80', fontWeight: 700 }}>Strengths:</span> Devastating magic, winged dragons, World Tree barrier, teleportation.<br />
                  <span style={{ color: '#f87171', fontWeight: 700 }}>Weaknesses:</span> High mana costs, vulnerability to massed artillery fire.
                </div>
              </div>
            </div>
          </div>

          {/* 2. DIFFICULTY SELECTOR */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Step 2: Campaign Difficulty Level
              </div>
              {playerFaction === 'MODERN_HUMAN' && (
                <div style={{ fontSize: '0.75rem', color: '#f59e0b', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <AlertTriangle size={14} /> Apocalypse Mode features Maximum World Tree Resistance
                </div>
              )}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '8px' }}>
              {difficulties.map((diff) => {
                const isSelected = difficulty === diff.id;
                return (
                  <div
                    key={diff.id}
                    onClick={() => {
                      setDifficulty(diff.id);
                      setShowCustomSliders(diff.id === 'CUSTOM');
                      rtsAudio.playUiClick();
                    }}
                    style={{
                      background: isSelected ? 'rgba(30, 41, 59, 0.9)' : 'rgba(15, 23, 42, 0.5)',
                      border: isSelected ? `2px solid ${diff.dangerColor}` : '1px solid rgba(148, 163, 184, 0.15)',
                      borderRadius: '12px',
                      padding: '12px',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '4px',
                    }}
                  >
                    <div style={{ fontWeight: 800, fontSize: '0.85rem', color: diff.dangerColor }}>
                      {diff.name}
                    </div>
                    <div style={{ fontSize: '0.7rem', color: '#94a3b8', lineHeight: 1.3 }}>
                      {diff.desc}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Custom Difficulty Sliders */}
            {showCustomSliders && (
              <div style={{
                marginTop: '14px',
                background: 'rgba(15, 23, 42, 0.75)',
                border: '1px solid rgba(56, 189, 248, 0.3)',
                borderRadius: '14px',
                padding: '16px',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '14px',
              }}>
                <div>
                  <div style={{ fontSize: '0.75rem', color: '#cbd5e1', marginBottom: '4px' }}>
                    Enemy Health Multiplier: <b>{customDifficulty.enemyHealthMultiplier}x</b>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="3.0"
                    step="0.1"
                    value={customDifficulty.enemyHealthMultiplier}
                    onChange={(e) => updateCustomDifficulty({ enemyHealthMultiplier: parseFloat(e.target.value) })}
                    style={{ width: '100%', accentColor: '#38bdf8' }}
                  />
                </div>

                <div>
                  <div style={{ fontSize: '0.75rem', color: '#cbd5e1', marginBottom: '4px' }}>
                    Barrier Power Multiplier: <b>{customDifficulty.barrierPowerMultiplier}x</b>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="4.0"
                    step="0.2"
                    value={customDifficulty.barrierPowerMultiplier}
                    onChange={(e) => updateCustomDifficulty({ barrierPowerMultiplier: parseFloat(e.target.value) })}
                    style={{ width: '100%', accentColor: '#c084fc' }}
                  />
                </div>

                <div>
                  <div style={{ fontSize: '0.75rem', color: '#cbd5e1', marginBottom: '4px' }}>
                    Reinforcement Waves: <b>Every {customDifficulty.reinforcementFrequency}s</b>
                  </div>
                  <input
                    type="range"
                    min="15"
                    max="90"
                    step="5"
                    value={customDifficulty.reinforcementFrequency}
                    onChange={(e) => updateCustomDifficulty({ reinforcementFrequency: parseInt(e.target.value) })}
                    style={{ width: '100%', accentColor: '#f59e0b' }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* 3. MISSION PREVIEW */}
          {currentMission && (
            <div style={{
              background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.8), rgba(15, 23, 42, 0.9))',
              border: '1px solid rgba(148, 163, 184, 0.2)',
              borderRadius: '16px',
              padding: '18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 800, color: '#f59e0b', textTransform: 'uppercase' }}>
                  Mission {currentMission.number} of {filteredMissions.length}: {currentMission.title}
                </span>
                <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                  Recommended: <b style={{ color: '#38bdf8' }}>{currentMission.difficultyRecommended}</b>
                </span>
              </div>

              <p style={{ fontSize: '0.85rem', color: '#cbd5e1', lineHeight: 1.4 }}>
                {currentMission.briefing}
              </p>

              <div style={{ display: 'flex', gap: '16px', fontSize: '0.8rem', color: '#94a3b8' }}>
                <div><b style={{ color: '#f8fafc' }}>Primary:</b> {currentMission.primaryObjective}</div>
              </div>
            </div>
          )}

          {/* Action Deploy Button */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
            <button
              onClick={() => setScreen('MAIN_MENU')}
              style={{
                background: 'rgba(30, 41, 59, 0.8)',
                border: '1px solid rgba(148, 163, 184, 0.3)',
                color: '#cbd5e1',
                padding: '12px 24px',
                borderRadius: '12px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Back to Menu
            </button>

            <button
              onClick={handleLaunch}
              style={{
                background: 'linear-gradient(135deg, #f59e0b 0%, #ea580c 50%, #dc2626 100%)',
                border: 'none',
                color: '#ffffff',
                padding: '12px 36px',
                borderRadius: '12px',
                fontWeight: 900,
                fontSize: '1rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 0 25px rgba(234, 88, 12, 0.6)',
              }}
            >
              <Swords size={20} /> DEPLOY TO WARZONE <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
