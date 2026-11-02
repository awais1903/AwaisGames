import React, { useState } from 'react';
import {
  Sparkles,
  Cpu,
  Shield,
  Zap,
  Lock,
  CheckCircle2,
  X,
  Coins,
  Flame,
  Bomb,
  Radio,
  Eye,
} from 'lucide-react';
import { useRealmsAtWarStore } from '../../state/useRealmsAtWarStore';
import { FactionType, TechNode } from '../../types/realmsAtWar';
import { rtsAudio } from '../../game/rts/RTSAudio';

export const TechTreeModal: React.FC = () => {
  const { setScreen, techNodes, unlockTechNode } = useRealmsAtWarStore();
  const [activeTab, setActiveTab] = useState<FactionType>('MODERN_HUMAN');
  const [researchPoints, setResearchPoints] = useState<number>(1200);

  const filteredNodes = techNodes.filter((n) => n.faction === activeTab);

  const handleUnlock = (node: TechNode) => {
    if (researchPoints < node.cost) {
      rtsAudio.playUiClick();
      alert('Insufficient Research Points / Arcane Knowledge!');
      return;
    }
    const success = unlockTechNode(node.id);
    if (success) {
      setResearchPoints((prev) => prev - node.cost);
    } else {
      alert('Prerequisites not met! Unlock preceding research tiers first.');
    }
  };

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
        maxWidth: '960px',
        maxHeight: '90vh',
        background: 'linear-gradient(180deg, #1e293b 0%, #0f172a 100%)',
        border: '1px solid rgba(6, 182, 212, 0.4)',
        borderRadius: '16px',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8), 0 0 30px rgba(6, 182, 212, 0.2)',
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
          background: 'rgba(0, 0, 0, 0.4)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Sparkles color="#06b6d4" size={26} />
            <div>
              <h2 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 900, letterSpacing: '0.05em' }}>
                CIVILIZATION ADVANCEMENT TREES
              </h2>
              <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                Modern Military R&D vs Ancient High Sorcery Progression
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{
              background: 'rgba(0,0,0,0.4)',
              padding: '6px 14px',
              borderRadius: '20px',
              border: '1px solid rgba(6, 182, 212, 0.4)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '0.85rem',
              fontWeight: 800,
              color: '#38bdf8',
            }}>
              <Zap size={16} />
              <span>Available Science/Arcana: <b>{researchPoints} RP</b></span>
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
        </div>

        {/* Tab Selection */}
        <div style={{
          display: 'flex',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          background: 'rgba(15, 23, 42, 0.6)',
        }}>
          <button
            onClick={() => { rtsAudio.playUiClick(); setActiveTab('MODERN_HUMAN'); }}
            style={{
              flex: 1,
              padding: '12px',
              background: activeTab === 'MODERN_HUMAN' ? 'rgba(56, 189, 248, 0.15)' : 'transparent',
              border: 'none',
              borderBottom: activeTab === 'MODERN_HUMAN' ? '2px solid #38bdf8' : 'none',
              color: activeTab === 'MODERN_HUMAN' ? '#38bdf8' : '#94a3b8',
              fontWeight: 800,
              fontSize: '0.9rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
            }}
          >
            <Cpu size={18} />
            <span>MODERN MILITARY TECHNOLOGY TREE (Tier 1 - 5)</span>
          </button>

          <button
            onClick={() => { rtsAudio.playUiClick(); setActiveTab('FANTASY_CIVILIZATION'); }}
            style={{
              flex: 1,
              padding: '12px',
              background: activeTab === 'FANTASY_CIVILIZATION' ? 'rgba(192, 132, 252, 0.15)' : 'transparent',
              border: 'none',
              borderBottom: activeTab === 'FANTASY_CIVILIZATION' ? '2px solid #c084fc' : 'none',
              color: activeTab === 'FANTASY_CIVILIZATION' ? '#c084fc' : '#94a3b8',
              fontWeight: 800,
              fontSize: '0.9rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
            }}
          >
            <Sparkles size={18} />
            <span>FANTASY ANCIENT MAGIC TREE (Tier 1 - 5)</span>
          </button>
        </div>

        {/* Tree Content Grid */}
        <div style={{
          padding: '24px',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
        }}>
          {filteredNodes.map((node) => {
            const isUnlocked = node.isUnlocked;
            const canAfford = researchPoints >= node.cost;

            return (
              <div
                key={node.id}
                style={{
                  background: isUnlocked
                    ? (activeTab === 'MODERN_HUMAN' ? 'rgba(2, 132, 199, 0.15)' : 'rgba(147, 51, 234, 0.15)')
                    : 'rgba(15, 23, 42, 0.6)',
                  border: isUnlocked
                    ? (activeTab === 'MODERN_HUMAN' ? '1px solid #38bdf8' : '1px solid #c084fc')
                    : '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '12px',
                  padding: '16px 20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                  boxShadow: isUnlocked ? '0 0 15px rgba(56, 189, 248, 0.15)' : 'none',
                }}
              >
                {/* Node info */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1 }}>
                  <div style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '10px',
                    background: isUnlocked ? '#10b981' : '#334155',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 900,
                    fontSize: '0.85rem',
                    flexShrink: 0,
                  }}>
                    {isUnlocked ? <CheckCircle2 size={24} color="#ffffff" /> : `T${node.tier}`}
                  </div>

                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontWeight: 800, fontSize: '1rem', color: isUnlocked ? '#f8fafc' : '#cbd5e1' }}>
                        {node.name}
                      </span>
                      <span style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        padding: '2px 8px',
                        borderRadius: '4px',
                        background: 'rgba(0,0,0,0.4)',
                        color: activeTab === 'MODERN_HUMAN' ? '#38bdf8' : '#c084fc',
                      }}>
                        Tier {node.tier}
                      </span>
                    </div>

                    <div style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: '4px' }}>
                      {node.description}
                    </div>

                    <div style={{ fontSize: '0.75rem', color: '#10b981', fontWeight: 700, marginTop: '2px' }}>
                      ⚡ Effect: {node.effectDescription}
                    </div>
                  </div>
                </div>

                {/* Unlock Action Button */}
                <div>
                  {isUnlocked ? (
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      color: '#10b981',
                      fontWeight: 800,
                      fontSize: '0.85rem',
                    }}>
                      <CheckCircle2 size={18} />
                      <span>MASTERED</span>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleUnlock(node)}
                      style={{
                        background: canAfford ? 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)' : '#334155',
                        border: 'none',
                        borderRadius: '8px',
                        padding: '10px 18px',
                        color: canAfford ? '#ffffff' : '#94a3b8',
                        fontWeight: 800,
                        fontSize: '0.85rem',
                        cursor: canAfford ? 'pointer' : 'not-allowed',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        boxShadow: canAfford ? '0 0 15px rgba(2, 132, 199, 0.4)' : 'none',
                      }}
                    >
                      <Lock size={14} />
                      <span>RESEARCH ({node.cost} RP)</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div style={{
          padding: '16px 24px',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'rgba(0, 0, 0, 0.4)',
        }}>
          <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
            Unlocking technological and magical doctrines boosts all combat units in Campaign and Free Battle
          </div>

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
            Close Tech Tree
          </button>
        </div>
      </div>
    </div>
  );
};
