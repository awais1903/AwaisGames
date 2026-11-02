import React, { useState } from 'react';
import {
  Swords,
  Shield,
  Bot,
  User,
  Trees,
  Mountain,
  Building,
  Flame,
  Play,
  X,
  Gauge,
  Coins,
} from 'lucide-react';
import { useRealmsAtWarStore } from '../../state/useRealmsAtWarStore';
import { FactionType, DifficultyLevel } from '../../types/realmsAtWar';
import { rtsAudio } from '../../game/rts/RTSAudio';

export const FreeBattleModal: React.FC = () => {
  const { setScreen, setPlayerFaction, setDifficulty } = useRealmsAtWarStore();

  const [playerFaction, setLocalPlayerFaction] = useState<FactionType>('MODERN_HUMAN');
  const [enemyFaction, setLocalEnemyFaction] = useState<FactionType>('FANTASY_CIVILIZATION');
  const [controlMode, setControlMode] = useState<'PLAYER_VS_AI' | 'AI_VS_AI'>('PLAYER_VS_AI');
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel>('NORMAL');
  const [startingResourceTier, setStartingResourceTier] = useState<'STANDARD' | 'RICH' | 'MASSIVE'>('RICH');
  const [mapEnvironment, setMapEnvironment] = useState<'FOREST' | 'DESERT' | 'METROPOLIS' | 'CITADEL'>('FOREST');
  const [armyLimit, setArmyLimit] = useState<number>(100);

  const handleLaunchBattle = () => {
    rtsAudio.playCannon();
    setPlayerFaction(playerFaction);
    setDifficulty(selectedDifficulty);
    setScreen('RTS_BATTLE');
  };

  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      background: 'rgba(5, 10, 20, 0.92)',
      backdropFilter: 'blur(10px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      zIndex: 100,
      color: '#f8fafc',
    }}>
      <div style={{
        width: '100%',
        maxWidth: '880px',
        maxHeight: '90vh',
        background: 'linear-gradient(180deg, #1e293b 0%, #0f172a 100%)',
        border: '1px solid rgba(245, 158, 11, 0.4)',
        borderRadius: '16px',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8), 0 0 25px rgba(245, 158, 11, 0.2)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}>
        {/* Header */}
        <div style={{
          padding: '18px 24px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'rgba(0, 0, 0, 0.3)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Swords color="#f59e0b" size={26} />
            <div>
              <h2 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 900, letterSpacing: '0.05em' }}>
                FREE BATTLE & SKIRMISH MODE
              </h2>
              <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                Configure custom clash parameters, faction matchups, and environmental warzones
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

        {/* Content Body */}
        <div style={{
          padding: '20px 24px',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
        }}>
          {/* Faction Matchup Selection */}
          <div>
            <label style={{ fontSize: '0.85rem', fontWeight: 800, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              1. Combatant Matchup
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: '16px', alignItems: 'center', marginTop: '8px' }}>
              {/* Player Side */}
              <div style={{
                background: playerFaction === 'MODERN_HUMAN' ? 'rgba(56, 189, 248, 0.15)' : 'rgba(192, 132, 252, 0.15)',
                border: playerFaction === 'MODERN_HUMAN' ? '1px solid #38bdf8' : '1px solid #c084fc',
                borderRadius: '10px',
                padding: '14px',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginBottom: '6px' }}>PLAYER FORCE</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: playerFaction === 'MODERN_HUMAN' ? '#38bdf8' : '#c084fc' }}>
                  {playerFaction === 'MODERN_HUMAN' ? 'Modern Human Civilization' : 'Fantasy Civilization'}
                </div>
                <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginTop: '10px' }}>
                  <button
                    onClick={() => { rtsAudio.playUiClick(); setLocalPlayerFaction('MODERN_HUMAN'); }}
                    style={{
                      background: playerFaction === 'MODERN_HUMAN' ? '#0284c7' : '#1e293b',
                      border: 'none',
                      borderRadius: '6px',
                      padding: '5px 12px',
                      color: '#ffffff',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    Modern
                  </button>
                  <button
                    onClick={() => { rtsAudio.playUiClick(); setLocalPlayerFaction('FANTASY_CIVILIZATION'); }}
                    style={{
                      background: playerFaction === 'FANTASY_CIVILIZATION' ? '#9333ea' : '#1e293b',
                      border: 'none',
                      borderRadius: '6px',
                      padding: '5px 12px',
                      color: '#ffffff',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    Fantasy
                  </button>
                </div>
              </div>

              {/* VS Crest */}
              <div style={{
                fontWeight: 900,
                fontSize: '1.2rem',
                color: '#ef4444',
                padding: '10px',
                background: 'rgba(0,0,0,0.4)',
                borderRadius: '50%',
                border: '1px solid rgba(239, 68, 68, 0.4)',
              }}>
                VS
              </div>

              {/* Enemy Side */}
              <div style={{
                background: enemyFaction === 'FANTASY_CIVILIZATION' ? 'rgba(192, 132, 252, 0.15)' : 'rgba(56, 189, 248, 0.15)',
                border: enemyFaction === 'FANTASY_CIVILIZATION' ? '1px solid #c084fc' : '1px solid #38bdf8',
                borderRadius: '10px',
                padding: '14px',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginBottom: '6px' }}>OPPOSING FORCE (AI)</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: enemyFaction === 'FANTASY_CIVILIZATION' ? '#c084fc' : '#38bdf8' }}>
                  {enemyFaction === 'FANTASY_CIVILIZATION' ? 'Fantasy Civilization' : 'Modern Human Civilization'}
                </div>
                <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginTop: '10px' }}>
                  <button
                    onClick={() => { rtsAudio.playUiClick(); setLocalEnemyFaction('FANTASY_CIVILIZATION'); }}
                    style={{
                      background: enemyFaction === 'FANTASY_CIVILIZATION' ? '#9333ea' : '#1e293b',
                      border: 'none',
                      borderRadius: '6px',
                      padding: '5px 12px',
                      color: '#ffffff',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    Fantasy
                  </button>
                  <button
                    onClick={() => { rtsAudio.playUiClick(); setLocalEnemyFaction('MODERN_HUMAN'); }}
                    style={{
                      background: enemyFaction === 'MODERN_HUMAN' ? '#0284c7' : '#1e293b',
                      border: 'none',
                      borderRadius: '6px',
                      padding: '5px 12px',
                      color: '#ffffff',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    Modern
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Commander Control Mode */}
          <div>
            <label style={{ fontSize: '0.85rem', fontWeight: 800, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              2. Command & Spectator Mode
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '8px' }}>
              <div
                onClick={() => { rtsAudio.playUiClick(); setControlMode('PLAYER_VS_AI'); }}
                style={{
                  background: controlMode === 'PLAYER_VS_AI' ? 'rgba(59, 130, 246, 0.2)' : 'rgba(15, 23, 42, 0.6)',
                  border: controlMode === 'PLAYER_VS_AI' ? '1px solid #3b82f6' : '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '10px',
                  padding: '12px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                }}
              >
                <User size={24} color="#3b82f6" />
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.9rem' }}>Player Command (Standard RTS)</div>
                  <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Direct tactical control of unit recruitment and targeting</div>
                </div>
              </div>

              <div
                onClick={() => { rtsAudio.playUiClick(); setControlMode('AI_VS_AI'); }}
                style={{
                  background: controlMode === 'AI_VS_AI' ? 'rgba(234, 88, 12, 0.2)' : 'rgba(15, 23, 42, 0.6)',
                  border: controlMode === 'AI_VS_AI' ? '1px solid #ea580c' : '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '10px',
                  padding: '12px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                }}
              >
                <Bot size={24} color="#ea580c" />
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.9rem' }}>AI vs AI Auto-War (Spectator)</div>
                  <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Both sides spawn autonomously; watch the battle unfold</div>
                </div>
              </div>
            </div>
          </div>

          {/* Difficulty & Starting Resources */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            {/* Difficulty */}
            <div>
              <label style={{ fontSize: '0.85rem', fontWeight: 800, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                3. AI Combat Difficulty
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px', marginTop: '8px' }}>
                {(['EASY', 'NORMAL', 'HARD', 'APOCALYPSE'] as DifficultyLevel[]).map((diff) => (
                  <button
                    key={diff}
                    onClick={() => { rtsAudio.playUiClick(); setSelectedDifficulty(diff); }}
                    style={{
                      background: selectedDifficulty === diff ? '#f59e0b' : 'rgba(15, 23, 42, 0.8)',
                      color: selectedDifficulty === diff ? '#000' : '#e2e8f0',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '6px',
                      padding: '8px 4px',
                      fontWeight: 800,
                      fontSize: '0.75rem',
                      cursor: 'pointer',
                    }}
                  >
                    {diff}
                  </button>
                ))}
              </div>
            </div>

            {/* Starting Resources */}
            <div>
              <label style={{ fontSize: '0.85rem', fontWeight: 800, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                4. Starting Economy
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px', marginTop: '8px' }}>
                {[
                  { tier: 'STANDARD' as const, label: 'Standard (1.5k)' },
                  { tier: 'RICH' as const, label: 'Rich (5k)' },
                  { tier: 'MASSIVE' as const, label: 'Massive (15k)' },
                ].map(({ tier, label }) => (
                  <button
                    key={tier}
                    onClick={() => { rtsAudio.playUiClick(); setStartingResourceTier(tier); }}
                    style={{
                      background: startingResourceTier === tier ? '#10b981' : 'rgba(15, 23, 42, 0.8)',
                      color: startingResourceTier === tier ? '#000' : '#e2e8f0',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '6px',
                      padding: '8px 4px',
                      fontWeight: 800,
                      fontSize: '0.75rem',
                      cursor: 'pointer',
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Map Environment */}
          <div>
            <label style={{ fontSize: '0.85rem', fontWeight: 800, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              5. Battlefield Terrain
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', marginTop: '8px' }}>
              {[
                { id: 'FOREST' as const, name: 'Enchanted Forest', icon: <Trees size={18} color="#22c55e" /> },
                { id: 'DESERT' as const, name: 'Modern Desert Base', icon: <Mountain size={18} color="#f59e0b" /> },
                { id: 'METROPOLIS' as const, name: 'Ruined Metropolis', icon: <Building size={18} color="#94a3b8" /> },
                { id: 'CITADEL' as const, name: 'World Tree Citadel', icon: <Flame size={18} color="#c084fc" /> },
              ].map((map) => (
                <div
                  key={map.id}
                  onClick={() => { rtsAudio.playUiClick(); setMapEnvironment(map.id); }}
                  style={{
                    background: mapEnvironment === map.id ? 'rgba(245, 158, 11, 0.15)' : 'rgba(15, 23, 42, 0.6)',
                    border: mapEnvironment === map.id ? '1px solid #f59e0b' : '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px',
                    padding: '10px',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '6px',
                    textAlign: 'center',
                  }}
                >
                  {map.icon}
                  <span style={{ fontSize: '0.75rem', fontWeight: 700 }}>{map.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div style={{
          padding: '16px 24px',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'rgba(0, 0, 0, 0.4)',
        }}>
          <button
            onClick={() => setScreen('MAIN_MENU')}
            style={{
              background: '#334155',
              border: 'none',
              borderRadius: '8px',
              padding: '10px 20px',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '0.9rem',
              cursor: 'pointer',
            }}
          >
            Back to Menu
          </button>

          <button
            onClick={handleLaunchBattle}
            style={{
              background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
              border: 'none',
              borderRadius: '8px',
              padding: '12px 32px',
              color: '#000000',
              fontWeight: 900,
              fontSize: '1rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: '0 0 20px rgba(245, 158, 11, 0.5)',
            }}
          >
            <Play size={18} fill="#000" />
            START FREE BATTLE
          </button>
        </div>
      </div>
    </div>
  );
};
