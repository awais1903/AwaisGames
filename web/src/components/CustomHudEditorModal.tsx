import React, { useState, useRef } from 'react';
import { X, Check, RotateCcw, Sliders, Smartphone, Move, Eye, Maximize2 } from 'lucide-react';
import { useGameStore } from '../state/useGameStore';
import { CustomHudLayout, HudElementConfig } from '../types/game';
import { DEFAULT_HUD_LAYOUT } from '../storage/saveSystem';
import { soundSynth } from '../game/audio/SoundSynth';

export const CustomHudEditorModal: React.FC = () => {
  const { hudLayout, updateHudLayout, setScreen, saveCurrentState } = useGameStore();

  const [layout, setLayout] = useState<CustomHudLayout>({ ...hudLayout });
  const [selectedKey, setSelectedKey] = useState<keyof CustomHudLayout>('attack');
  const [activeTabPreset, setActiveTabPreset] = useState<'CUSTOM' | 'DEFAULT' | '3FINGER' | '4FINGER'>('CUSTOM');

  const containerRef = useRef<HTMLDivElement>(null);
  const draggingKeyRef = useRef<keyof CustomHudLayout | null>(null);

  const selectedElement = layout[selectedKey];

  // Presets
  const applyPreset = (preset: 'DEFAULT' | '3FINGER' | '4FINGER') => {
    soundSynth.uiClick();
    setActiveTabPreset(preset);

    if (preset === 'DEFAULT') {
      setLayout({ ...DEFAULT_HUD_LAYOUT });
    } else if (preset === '3FINGER') {
      // 3-Finger layout: Jump & Dash moved to top-right
      setLayout({
        ...DEFAULT_HUD_LAYOUT,
        jump: { ...DEFAULT_HUD_LAYOUT.jump, x: 88, y: 18, size: 60 },
        dash: { ...DEFAULT_HUD_LAYOUT.dash, x: 74, y: 18, size: 58 },
        attack: { ...DEFAULT_HUD_LAYOUT.attack, x: 86, y: 76, size: 84 },
      });
    } else if (preset === '4FINGER') {
      // 4-Finger Claw: Fire button top-left, Jump/Dash top-right
      setLayout({
        ...DEFAULT_HUD_LAYOUT,
        attack: { ...DEFAULT_HUD_LAYOUT.attack, x: 18, y: 18, size: 86 },
        block: { ...DEFAULT_HUD_LAYOUT.block, x: 84, y: 78, size: 62 },
        jump: { ...DEFAULT_HUD_LAYOUT.jump, x: 88, y: 18, size: 62 },
        dash: { ...DEFAULT_HUD_LAYOUT.dash, x: 74, y: 18, size: 58 },
        joystick: { ...DEFAULT_HUD_LAYOUT.joystick, x: 14, y: 76, size: 85 },
      });
    }
  };

  const handlePointerDown = (key: keyof CustomHudLayout, e: React.PointerEvent) => {
    e.stopPropagation();
    setSelectedKey(key);
    draggingKeyRef.current = key;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!draggingKeyRef.current || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const xPct = Math.max(5, Math.min(95, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(12, Math.min(92, ((e.clientY - rect.top) / rect.height) * 100));

    setLayout((prev) => ({
      ...prev,
      [draggingKeyRef.current!]: {
        ...prev[draggingKeyRef.current!],
        x: Math.round(xPct),
        y: Math.round(yPct),
      },
    }));
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    draggingKeyRef.current = null;
  };

  const handleSave = () => {
    updateHudLayout(layout);
    saveCurrentState();
    soundSynth.levelUp();
    setScreen('MENU');
  };

  const updateSelectedProperty = (field: 'size' | 'opacity', val: number) => {
    setLayout((prev) => ({
      ...prev,
      [selectedKey]: {
        ...prev[selectedKey],
        [field]: val,
      },
    }));
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      style={{
        position: 'absolute',
        inset: 0,
        background: 'rgba(5, 8, 16, 0.94)',
        backdropFilter: 'blur(10px)',
        zIndex: 70,
        overflow: 'hidden',
        userSelect: 'none',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top Floating Settings Bar (Free Fire Style HUD Config Toolbar) */}
      <div style={{
        padding: '12px 20px',
        background: 'rgba(15, 23, 42, 0.92)',
        borderBottom: '1px solid rgba(56, 189, 248, 0.25)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px',
        zIndex: 10,
      }}>
        {/* Title & Presets */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#38bdf8', fontWeight: 900, fontSize: '1rem' }}>
            <Sliders size={20} /> CUSTOM HUD SETTINGS
          </div>

          <div style={{ display: 'flex', gap: '6px', background: 'rgba(30, 41, 59, 0.6)', padding: '4px', borderRadius: '8px' }}>
            <button
              onClick={() => applyPreset('DEFAULT')}
              style={{
                background: activeTabPreset === 'DEFAULT' ? '#0284c7' : 'transparent',
                color: '#ffffff',
                border: 'none',
                padding: '4px 10px',
                borderRadius: '6px',
                fontSize: '0.75rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Default
            </button>
            <button
              onClick={() => applyPreset('3FINGER')}
              style={{
                background: activeTabPreset === '3FINGER' ? '#0284c7' : 'transparent',
                color: '#ffffff',
                border: 'none',
                padding: '4px 10px',
                borderRadius: '6px',
                fontSize: '0.75rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              3-Finger Claw
            </button>
            <button
              onClick={() => applyPreset('4FINGER')}
              style={{
                background: activeTabPreset === '4FINGER' ? '#0284c7' : 'transparent',
                color: '#ffffff',
                border: 'none',
                padding: '4px 10px',
                borderRadius: '6px',
                fontSize: '0.75rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              4-Finger Pro
            </button>
          </div>
        </div>

        {/* Selected Button Modifiers (Size & Transparency Sliders) */}
        {selectedElement && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
            <div style={{
              background: 'rgba(2, 132, 199, 0.2)',
              border: '1px solid rgba(56, 189, 248, 0.4)',
              color: '#38bdf8',
              padding: '4px 10px',
              borderRadius: '6px',
              fontSize: '0.8rem',
              fontWeight: 800,
            }}>
              {selectedElement.label.toUpperCase()}
            </div>

            {/* Size Slider */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.75rem', color: '#cbd5e1' }}>
              <Maximize2 size={14} color="#38bdf8" />
              <span>Size: {selectedElement.size}px</span>
              <input
                type="range"
                min="40"
                max="110"
                value={selectedElement.size}
                onChange={(e) => updateSelectedProperty('size', parseInt(e.target.value))}
                style={{ width: '90px', accentColor: '#38bdf8' }}
              />
            </div>

            {/* Opacity Slider */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.75rem', color: '#cbd5e1' }}>
              <Eye size={14} color="#38bdf8" />
              <span>Opacity: {Math.round(selectedElement.opacity * 100)}%</span>
              <input
                type="range"
                min="0.2"
                max="1.0"
                step="0.05"
                value={selectedElement.opacity}
                onChange={(e) => updateSelectedProperty('opacity', parseFloat(e.target.value))}
                style={{ width: '90px', accentColor: '#38bdf8' }}
              />
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            onClick={() => setLayout({ ...DEFAULT_HUD_LAYOUT })}
            style={{
              background: 'rgba(100, 116, 139, 0.25)',
              border: '1px solid rgba(148, 163, 184, 0.3)',
              color: '#cbd5e1',
              padding: '8px 12px',
              borderRadius: '8px',
              fontSize: '0.8rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            <RotateCcw size={14} /> Reset
          </button>

          <button
            onClick={handleSave}
            style={{
              background: 'linear-gradient(135deg, #0284c7, #2563eb)',
              border: 'none',
              color: '#ffffff',
              padding: '8px 18px',
              borderRadius: '8px',
              fontSize: '0.8rem',
              fontWeight: 900,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: '0 0 16px rgba(37, 99, 235, 0.5)',
            }}
          >
            <Check size={16} /> SAVE HUD
          </button>

          <button
            onClick={() => setScreen('MENU')}
            style={{
              background: 'rgba(239, 68, 68, 0.2)',
              border: '1px solid rgba(239, 68, 68, 0.4)',
              color: '#f87171',
              padding: '8px',
              borderRadius: '8px',
              cursor: 'pointer',
            }}
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Grid Canvas Area for Dragging Buttons */}
      <div style={{
        flex: 1,
        position: 'relative',
        background: 'radial-gradient(circle, rgba(30, 41, 59, 0.3) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
        overflow: 'hidden',
      }}>
        {/* Center Hint */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center',
          color: 'rgba(148, 163, 184, 0.2)',
          fontSize: '1rem',
          fontWeight: 800,
          pointerEvents: 'none',
          letterSpacing: '0.1em',
        }}>
          TAP TO SELECT • DRAG ANY BUTTON TO REPOSITION
        </div>

        {/* 1. Joystick */}
        <div
          onPointerDown={(e) => handlePointerDown('joystick', e)}
          style={{
            position: 'absolute',
            left: `${layout.joystick.x}%`,
            top: `${layout.joystick.y}%`,
            transform: 'translate(-50%, -50%)',
            width: `${layout.joystick.size}px`,
            height: `${layout.joystick.size}px`,
            borderRadius: '50%',
            border: selectedKey === 'joystick' ? '3px solid #facc15' : '2px dashed rgba(56, 189, 248, 0.6)',
            background: 'rgba(15, 23, 42, 0.7)',
            opacity: layout.joystick.opacity,
            cursor: 'move',
            touchAction: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: selectedKey === 'joystick' ? '0 0 20px #facc15' : 'none',
          }}
        >
          <div style={{
            width: '40%',
            height: '40%',
            borderRadius: '50%',
            background: '#38bdf8',
          }} />
          <span style={{ position: 'absolute', bottom: '-20px', fontSize: '0.7rem', color: '#94a3b8', whiteSpace: 'nowrap' }}>
            Joystick
          </span>
        </div>

        {/* 2. Attack Button */}
        <div
          onPointerDown={(e) => handlePointerDown('attack', e)}
          style={{
            position: 'absolute',
            left: `${layout.attack.x}%`,
            top: `${layout.attack.y}%`,
            transform: 'translate(-50%, -50%)',
            width: `${layout.attack.size}px`,
            height: `${layout.attack.size}px`,
            borderRadius: '50%',
            border: selectedKey === 'attack' ? '3px solid #facc15' : '2px solid #ef4444',
            background: 'linear-gradient(135deg, #ef4444, #b91c1c)',
            opacity: layout.attack.opacity,
            cursor: 'move',
            touchAction: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 900,
            fontSize: `${Math.round(layout.attack.size * 0.22)}px`,
            color: '#ffffff',
            boxShadow: selectedKey === 'attack' ? '0 0 25px #facc15' : '0 0 15px rgba(239, 68, 68, 0.5)',
          }}
        >
          ATTACK
        </div>

        {/* 3. Shield Block Button */}
        <div
          onPointerDown={(e) => handlePointerDown('block', e)}
          style={{
            position: 'absolute',
            left: `${layout.block.x}%`,
            top: `${layout.block.y}%`,
            transform: 'translate(-50%, -50%)',
            width: `${layout.block.size}px`,
            height: `${layout.block.size}px`,
            borderRadius: '50%',
            border: selectedKey === 'block' ? '3px solid #facc15' : '2px solid #f59e0b',
            background: 'rgba(245, 158, 11, 0.3)',
            opacity: layout.block.opacity,
            cursor: 'move',
            touchAction: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 800,
            fontSize: `${Math.round(layout.block.size * 0.2)}px`,
            color: '#f59e0b',
            boxShadow: selectedKey === 'block' ? '0 0 20px #facc15' : 'none',
          }}
        >
          BLOCK
        </div>

        {/* 4. Dash Button */}
        <div
          onPointerDown={(e) => handlePointerDown('dash', e)}
          style={{
            position: 'absolute',
            left: `${layout.dash.x}%`,
            top: `${layout.dash.y}%`,
            transform: 'translate(-50%, -50%)',
            width: `${layout.dash.size}px`,
            height: `${layout.dash.size}px`,
            borderRadius: '50%',
            border: selectedKey === 'dash' ? '3px solid #facc15' : '2px solid #06b6d4',
            background: 'rgba(6, 182, 212, 0.3)',
            opacity: layout.dash.opacity,
            cursor: 'move',
            touchAction: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 800,
            fontSize: `${Math.round(layout.dash.size * 0.22)}px`,
            color: '#06b6d4',
            boxShadow: selectedKey === 'dash' ? '0 0 20px #facc15' : 'none',
          }}
        >
          DASH
        </div>

        {/* 5. Jump Button */}
        <div
          onPointerDown={(e) => handlePointerDown('jump', e)}
          style={{
            position: 'absolute',
            left: `${layout.jump.x}%`,
            top: `${layout.jump.y}%`,
            transform: 'translate(-50%, -50%)',
            width: `${layout.jump.size}px`,
            height: `${layout.jump.size}px`,
            borderRadius: '50%',
            border: selectedKey === 'jump' ? '3px solid #facc15' : '2px solid #94a3b8',
            background: 'rgba(148, 163, 184, 0.3)',
            opacity: layout.jump.opacity,
            cursor: 'move',
            touchAction: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 800,
            fontSize: `${Math.round(layout.jump.size * 0.22)}px`,
            color: '#cbd5e1',
            boxShadow: selectedKey === 'jump' ? '0 0 20px #facc15' : 'none',
          }}
        >
          JUMP
        </div>

        {/* 6. Squad Command Order Button */}
        <div
          onPointerDown={(e) => handlePointerDown('command', e)}
          style={{
            position: 'absolute',
            left: `${layout.command.x}%`,
            top: `${layout.command.y}%`,
            transform: 'translate(-50%, -50%)',
            width: `${layout.command.size}px`,
            height: `${layout.command.size}px`,
            borderRadius: '50%',
            border: selectedKey === 'command' ? '3px solid #facc15' : '2px solid #a855f7',
            background: 'rgba(168, 85, 247, 0.3)',
            opacity: layout.command.opacity,
            cursor: 'move',
            touchAction: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 800,
            fontSize: `${Math.round(layout.command.size * 0.18)}px`,
            color: '#c084fc',
            boxShadow: selectedKey === 'command' ? '0 0 20px #facc15' : 'none',
          }}
        >
          SQUAD
        </div>
      </div>
    </div>
  );
};
