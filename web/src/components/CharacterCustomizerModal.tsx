import React from 'react';
import { X, Shield, Sparkles, Check } from 'lucide-react';
import { useGameStore } from '../state/useGameStore';
import { PlayerStats } from '../types/game';

export const CharacterCustomizerModal: React.FC = () => {
  const { stats, updateStats, setScreen, saveCurrentState } = useGameStore();

  const classes: Array<{ id: PlayerStats['characterClass']; name: string; desc: string }> = [
    {
      id: 'CYBER_PALADIN',
      name: 'Cyber Paladin',
      desc: 'Frontline vanguard with reinforced composite armor and plasma-imbued broadsword.',
    },
    {
      id: 'WARLOCK_COMMANDER',
      name: 'Warlock Commander',
      desc: 'Master of dimensional rifts and high astral mana regeneration.',
    },
    {
      id: 'DIMENSIONAL_RANGER',
      name: 'Dimensional Ranger',
      desc: 'High mobility operative with extended dash distance and high critical strike chance.',
    },
  ];

  const colors = [
    { label: 'Cobalt Blue', hex: '#2563eb' },
    { label: 'Cyber Cyan', hex: '#06b6d4' },
    { label: 'Arcane Purple', hex: '#9333ea' },
    { label: 'Blood Crimson', hex: '#dc2626' },
    { label: 'Solar Gold', hex: '#f59e0b' },
    { label: 'Emerald Jade', hex: '#16a34a' },
  ];

  const handleSelectClass = (cls: PlayerStats['characterClass']) => {
    updateStats({ characterClass: cls });
    saveCurrentState();
  };

  const handleSelectColor = (hex: string) => {
    updateStats({ armorColor: hex });
    saveCurrentState();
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
        border: '1px solid rgba(34, 197, 94, 0.4)',
        borderRadius: '24px',
        width: '100%',
        maxWidth: '700px',
        maxHeight: '90vh',
        overflowY: 'auto',
        boxShadow: '0 0 50px rgba(34, 197, 94, 0.3)',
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
            <h2 style={{ fontSize: '1.3rem', fontWeight: 900, color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Shield color="#22c55e" /> COMMANDER ARMORY & CUSTOMIZATION
            </h2>
            <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
              Configure your commander class doctrine and battle armor aesthetics.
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

        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Class Selection */}
          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#f8fafc', marginBottom: '12px' }}>
              Commander Doctrine
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
              {classes.map((cls) => {
                const isSelected = stats.characterClass === cls.id;
                return (
                  <div
                    key={cls.id}
                    onClick={() => handleSelectClass(cls.id)}
                    style={{
                      background: isSelected ? 'rgba(34, 197, 94, 0.15)' : 'rgba(30, 41, 59, 0.5)',
                      border: isSelected ? '2px solid #22c55e' : '1px solid rgba(148, 163, 184, 0.2)',
                      borderRadius: '14px',
                      padding: '16px',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: 800, color: isSelected ? '#4ade80' : '#f8fafc', fontSize: '0.95rem' }}>
                        {cls.name}
                      </span>
                      {isSelected && <Check size={18} color="#22c55e" />}
                    </div>
                    <p style={{ fontSize: '0.75rem', color: '#94a3b8', lineHeight: 1.4 }}>
                      {cls.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Armor Color */}
          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#f8fafc', marginBottom: '12px' }}>
              Armor Core Coating
            </h3>
            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              {colors.map((c) => {
                const isSelected = stats.armorColor === c.hex;
                return (
                  <button
                    key={c.hex}
                    onClick={() => handleSelectColor(c.hex)}
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '50%',
                      background: c.hex,
                      border: isSelected ? '3px solid #ffffff' : '2px solid rgba(255, 255, 255, 0.2)',
                      boxShadow: isSelected ? `0 0 16px ${c.hex}` : 'none',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                    title={c.label}
                  >
                    {isSelected && <Check size={20} color="#ffffff" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
