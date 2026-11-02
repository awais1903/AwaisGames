import React, { useState } from 'react';
import { X, Shield, Zap, Swords, Heart, Check, Lock, Coins, Gem, Flame, ArrowUpCircle, Sparkles } from 'lucide-react';
import { useGameStore } from '../state/useGameStore';
import { HeroCharacter } from '../types/game';
import { soundSynth } from '../game/audio/SoundSynth';

export const CharacterTrainingModal: React.FC = () => {
  const {
    heroes,
    stats,
    currencies,
    setActiveHero,
    trainHero,
    unlockHero,
    setScreen,
  } = useGameStore();

  const [selectedHeroId, setSelectedHeroId] = useState<string>(stats.activeCharacterId || heroes[0]?.id);

  const selectedHero = heroes.find((h) => h.id === selectedHeroId) || heroes[0];
  const isActive = selectedHero.id === stats.activeCharacterId;

  const handleTrain = (hero: HeroCharacter) => {
    const success = trainHero(hero.id);
    if (success) {
      soundSynth.levelUp();
    }
  };

  const handleUnlock = (hero: HeroCharacter) => {
    const success = unlockHero(hero.id);
    if (success) {
      soundSynth.levelUp();
    }
  };

  const handleEquip = (hero: HeroCharacter) => {
    if (!hero.unlocked) return;
    setActiveHero(hero.id);
    soundSynth.uiClick();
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
        border: '1px solid rgba(56, 189, 248, 0.3)',
        borderRadius: '24px',
        width: '100%',
        maxWidth: '900px',
        maxHeight: '90vh',
        overflowY: 'auto',
        boxShadow: '0 0 50px rgba(2, 132, 199, 0.35)',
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
            <h2 style={{ fontSize: '1.3rem', fontWeight: 900, color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Shield color="#38bdf8" /> CHARACTERS: BUY, TRAIN & SKILLS
            </h2>
            <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
              Unlock unique 3D hero commanders, train attributes and equip special abilities.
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

        {/* Content: Left Heroes Grid, Right Details & Training */}
        <div style={{ display: 'flex', flexWrap: 'wrap', flex: 1 }}>
          {/* Left Hero Cards Selection */}
          <div style={{
            width: '320px',
            borderRight: '1px solid rgba(148, 163, 184, 0.15)',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            overflowY: 'auto',
          }}>
            {heroes.map((hero) => {
              const isSelected = hero.id === selectedHero.id;
              const isHeroActive = hero.id === stats.activeCharacterId;

              return (
                <div
                  key={hero.id}
                  onClick={() => {
                    soundSynth.uiClick();
                    setSelectedHeroId(hero.id);
                  }}
                  style={{
                    background: isSelected ? 'rgba(2, 132, 199, 0.2)' : 'rgba(30, 41, 59, 0.4)',
                    border: isSelected ? '2px solid #38bdf8' : '1px solid rgba(148, 163, 184, 0.2)',
                    borderRadius: '16px',
                    padding: '14px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '50%',
                      background: hero.armorColor,
                      border: '2px solid #ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 900,
                      color: '#ffffff',
                    }}>
                      {hero.name[0]}
                    </div>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '0.95rem', color: '#f8fafc' }}>
                        {hero.name}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                        LVL {hero.level} • {hero.classType.replace('_', ' ')}
                      </div>
                    </div>
                  </div>

                  {isHeroActive ? (
                    <span style={{
                      fontSize: '0.7rem',
                      fontWeight: 800,
                      background: '#22c55e',
                      color: '#0f172a',
                      padding: '2px 8px',
                      borderRadius: '999px',
                    }}>
                      ACTIVE
                    </span>
                  ) : !hero.unlocked ? (
                    <Lock size={16} color="#64748b" />
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Right Hero Inspection & Upgrade */}
          <div style={{
            flex: 1,
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            minWidth: '300px',
          }}>
            {/* Header Title */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#f8fafc', margin: 0 }}>
                    {selectedHero.name}
                  </h3>
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, color: selectedHero.faction === 'MODERN_HUMAN' ? '#38bdf8' : '#c084fc', marginTop: '2px' }}>
                    {selectedHero.faction === 'MODERN_HUMAN' ? '🛡️ Modern Human Civilization' : '🌳 Fantasy Civilization'} • 3D Poly: {selectedHero.modelType}
                  </div>
                </div>
                <span style={{
                  fontSize: '0.8rem',
                  fontWeight: 800,
                  color: selectedHero.armorColor,
                  background: 'rgba(255,255,255,0.08)',
                  padding: '4px 12px',
                  borderRadius: '999px',
                  border: `1px solid ${selectedHero.armorColor}55`,
                }}>
                  {selectedHero.title}
                </span>
              </div>
              <p style={{ fontSize: '0.85rem', color: '#64748b', fontStyle: 'italic', marginTop: '4px' }}>
                "{selectedHero.quote}"
              </p>
            </div>

            {/* Unique Skill Card */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.7), rgba(15, 23, 42, 0.7))',
              border: '1px solid rgba(56, 189, 248, 0.25)',
              borderRadius: '16px',
              padding: '16px',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#38bdf8', fontWeight: 800, fontSize: '0.9rem', marginBottom: '6px' }}>
                <Zap size={16} /> SPECIAL SKILL: {selectedHero.skillName}
              </div>
              <p style={{ fontSize: '0.8rem', color: '#94a3b8', lineHeight: 1.5 }}>
                {selectedHero.skillDesc}
              </p>
            </div>

            {/* Combat Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
              <div style={{ background: 'rgba(15, 23, 42, 0.6)', padding: '12px', borderRadius: '12px', border: '1px solid rgba(148, 163, 184, 0.15)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#f87171', fontSize: '0.75rem', fontWeight: 700 }}>
                  <Heart size={14} /> BONUS HP
                </div>
                <div style={{ fontSize: '1.2rem', fontWeight: 900, color: '#f8fafc', marginTop: '4px' }}>
                  +{selectedHero.bonusHp}
                </div>
              </div>

              <div style={{ background: 'rgba(15, 23, 42, 0.6)', padding: '12px', borderRadius: '12px', border: '1px solid rgba(148, 163, 184, 0.15)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#facc15', fontSize: '0.75rem', fontWeight: 700 }}>
                  <Swords size={14} /> ATTACK POWER
                </div>
                <div style={{ fontSize: '1.2rem', fontWeight: 900, color: '#f8fafc', marginTop: '4px' }}>
                  +{selectedHero.bonusAttack}
                </div>
              </div>

              <div style={{ background: 'rgba(15, 23, 42, 0.6)', padding: '12px', borderRadius: '12px', border: '1px solid rgba(148, 163, 184, 0.15)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#38bdf8', fontSize: '0.75rem', fontWeight: 700 }}>
                  <Zap size={14} /> SPEED BOOST
                </div>
                <div style={{ fontSize: '1.2rem', fontWeight: 900, color: '#f8fafc', marginTop: '4px' }}>
                  +{selectedHero.bonusSpeed}m/s
                </div>
              </div>
            </div>

            {/* Action Bar: Equip or Train or Buy */}
            <div style={{ marginTop: 'auto', display: 'flex', gap: '12px', alignItems: 'center' }}>
              {selectedHero.unlocked ? (
                <>
                  <button
                    onClick={() => handleEquip(selectedHero)}
                    disabled={isActive}
                    style={{
                      flex: 1,
                      background: isActive ? 'rgba(34, 197, 94, 0.2)' : 'linear-gradient(135deg, #0284c7, #2563eb)',
                      border: isActive ? '1px solid rgba(34, 197, 94, 0.4)' : 'none',
                      color: isActive ? '#4ade80' : '#ffffff',
                      padding: '14px',
                      borderRadius: '12px',
                      fontWeight: 900,
                      fontSize: '0.9rem',
                      cursor: isActive ? 'default' : 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                    }}
                  >
                    {isActive ? <Check size={18} /> : null}
                    {isActive ? 'ACTIVE IN LOBBY' : 'EQUIP CHARACTER'}
                  </button>

                  <button
                    onClick={() => handleTrain(selectedHero)}
                    disabled={
                      selectedHero.level >= selectedHero.maxLevel ||
                      currencies.coins < selectedHero.trainingCostCoins ||
                      currencies.manaStones < selectedHero.trainingCostMana
                    }
                    style={{
                      background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                      border: 'none',
                      color: '#0f172a',
                      padding: '14px 24px',
                      borderRadius: '12px',
                      fontWeight: 900,
                      fontSize: '0.9rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                  >
                    <ArrowUpCircle size={18} />
                    TRAIN (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '2px' }}>
                      <Coins size={12} /> {selectedHero.trainingCostCoins}
                    </span>
                    )
                  </button>
                </>
              ) : (
                <button
                  onClick={() => handleUnlock(selectedHero)}
                  disabled={
                    Boolean(
                      (selectedHero.unlockCostCoins && currencies.coins < selectedHero.unlockCostCoins) ||
                      (selectedHero.unlockCostGems && currencies.gems < selectedHero.unlockCostGems)
                    )
                  }
                  style={{
                    flex: 1,
                    background: 'linear-gradient(135deg, #22c55e, #16a34a)',
                    border: 'none',
                    color: '#ffffff',
                    padding: '14px',
                    borderRadius: '12px',
                    fontWeight: 900,
                    fontSize: '0.95rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    boxShadow: '0 0 20px rgba(34, 197, 94, 0.4)',
                  }}
                >
                  <Sparkles size={18} />
                  UNLOCK HERO ({selectedHero.unlockCostCoins ? `${selectedHero.unlockCostCoins} Coins` : `${selectedHero.unlockCostGems} Gems`})
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
