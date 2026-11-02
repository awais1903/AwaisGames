import React, { useRef, useState } from 'react';
import { Swords, Shield, Zap, ArrowUp, RefreshCw } from 'lucide-react';
import { InputManager } from '../game/engine/InputManager';
import { useGameStore } from '../state/useGameStore';

interface TouchControlsProps {
  inputManager: InputManager;
}

export const TouchControls: React.FC<TouchControlsProps> = ({ inputManager }) => {
  const { cycleActiveCommand, hudLayout } = useGameStore();

  // Joystick touch tracking
  const [joystickActive, setJoystickActive] = useState(false);
  const [joystickBase, setJoystickBase] = useState({ x: 0, y: 0 });
  const [joystickKnob, setJoystickKnob] = useState({ x: 0, y: 0 });
  const joystickTouchId = useRef<number | null>(null);

  // Camera swipe touch tracking
  const cameraTouchId = useRef<number | null>(null);
  const lastCameraTouch = useRef({ x: 0, y: 0 });

  // Joystick handlers
  const handleJoystickStart = (e: React.TouchEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const touch = e.changedTouches[0];
    joystickTouchId.current = touch.identifier;
    const base = { x: touch.clientX, y: touch.clientY };
    setJoystickBase(base);
    setJoystickKnob(base);
    setJoystickActive(true);
  };

  const handleJoystickMove = (e: React.TouchEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (!joystickActive || joystickTouchId.current === null) return;

    for (let i = 0; i < e.changedTouches.length; i++) {
      const touch = e.changedTouches[i];
      if (touch.identifier === joystickTouchId.current) {
        const dx = touch.clientX - joystickBase.x;
        const dy = touch.clientY - joystickBase.y;
        const maxRadius = Math.round(hudLayout.joystick.size * 0.5);
        const dist = Math.sqrt(dx * dx + dy * dy);
        const clampedDist = Math.min(dist, maxRadius);
        const angle = Math.atan2(dy, dx);

        const knobX = joystickBase.x + Math.cos(angle) * clampedDist;
        const knobY = joystickBase.y + Math.sin(angle) * clampedDist;

        setJoystickKnob({ x: knobX, y: knobY });

        // Pass normalized values to InputManager
        const normX = (Math.cos(angle) * clampedDist) / maxRadius;
        const normY = (Math.sin(angle) * clampedDist) / maxRadius;
        inputManager.setTouchJoystick(normX, normY);
      }
    }
  };

  const handleJoystickEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    e.stopPropagation();
    for (let i = 0; i < e.changedTouches.length; i++) {
      if (e.changedTouches[i].identifier === joystickTouchId.current) {
        joystickTouchId.current = null;
        setJoystickActive(false);
        inputManager.setTouchJoystick(0, 0);
      }
    }
  };

  // Camera look handlers on non-button area
  const handleCameraTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.changedTouches[0];
    cameraTouchId.current = touch.identifier;
    lastCameraTouch.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleCameraTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (cameraTouchId.current === null) return;

    for (let i = 0; i < e.changedTouches.length; i++) {
      const touch = e.changedTouches[i];
      if (touch.identifier === cameraTouchId.current) {
        const dx = touch.clientX - lastCameraTouch.current.x;
        const dy = touch.clientY - lastCameraTouch.current.y;
        lastCameraTouch.current = { x: touch.clientX, y: touch.clientY };

        inputManager.addTouchLookDelta(dx * 1.5, dy * 1.5);
      }
    }
  };

  const handleCameraTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    for (let i = 0; i < e.changedTouches.length; i++) {
      if (e.changedTouches[i].identifier === cameraTouchId.current) {
        cameraTouchId.current = null;
      }
    }
  };

  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      zIndex: 25,
      overflow: 'hidden',
    }}>
      {/* Fullscreen Camera Swipe Background Layer (Transparent) */}
      <div
        onTouchStart={handleCameraTouchStart}
        onTouchMove={handleCameraTouchMove}
        onTouchEnd={handleCameraTouchEnd}
        onTouchCancel={handleCameraTouchEnd}
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'auto',
          zIndex: 1,
        }}
      />

      {/* 1. Custom Positioned Virtual Joystick */}
      <div
        onTouchStart={handleJoystickStart}
        onTouchMove={handleJoystickMove}
        onTouchEnd={handleJoystickEnd}
        onTouchCancel={handleJoystickEnd}
        style={{
          position: 'absolute',
          left: `${hudLayout.joystick.x}%`,
          top: `${hudLayout.joystick.y}%`,
          transform: 'translate(-50%, -50%)',
          width: `${hudLayout.joystick.size}px`,
          height: `${hudLayout.joystick.size}px`,
          borderRadius: '50%',
          border: '2px dashed rgba(56, 189, 248, 0.4)',
          background: 'rgba(15, 23, 42, 0.5)',
          opacity: hudLayout.joystick.opacity,
          pointerEvents: 'auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 10,
        }}
      >
        <div style={{
          width: '38%',
          height: '38%',
          borderRadius: '50%',
          background: '#38bdf8',
          boxShadow: '0 0 12px #38bdf8',
        }} />

        {/* Dynamic Drag Knob */}
        {joystickActive && (
          <div
            style={{
              position: 'fixed',
              left: `${joystickKnob.x - 22}px`,
              top: `${joystickKnob.y - 22}px`,
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #0284c7, #38bdf8)',
              boxShadow: '0 0 18px #38bdf8',
              pointerEvents: 'none',
              zIndex: 99,
            }}
          />
        )}
      </div>

      {/* 2. Custom Positioned Attack Button */}
      <button
        onTouchStart={(e) => {
          e.stopPropagation();
          inputManager.triggerTouchAttack();
        }}
        onClick={(e) => {
          e.stopPropagation();
          inputManager.triggerTouchAttack();
        }}
        style={{
          position: 'absolute',
          left: `${hudLayout.attack.x}%`,
          top: `${hudLayout.attack.y}%`,
          transform: 'translate(-50%, -50%)',
          width: `${hudLayout.attack.size}px`,
          height: `${hudLayout.attack.size}px`,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #ef4444, #dc2626)',
          border: '2px solid #f87171',
          boxShadow: '0 0 20px rgba(239, 68, 68, 0.6)',
          opacity: hudLayout.attack.opacity,
          color: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'auto',
          cursor: 'pointer',
          zIndex: 10,
        }}
      >
        <Swords size={Math.round(hudLayout.attack.size * 0.45)} />
      </button>

      {/* 3. Custom Positioned Shield Block Button */}
      <button
        onTouchStart={(e) => {
          e.stopPropagation();
          inputManager.setTouchBlock(true);
        }}
        onTouchEnd={(e) => {
          e.stopPropagation();
          inputManager.setTouchBlock(false);
        }}
        onMouseDown={() => inputManager.setTouchBlock(true)}
        onMouseUp={() => inputManager.setTouchBlock(false)}
        style={{
          position: 'absolute',
          left: `${hudLayout.block.x}%`,
          top: `${hudLayout.block.y}%`,
          transform: 'translate(-50%, -50%)',
          width: `${hudLayout.block.size}px`,
          height: `${hudLayout.block.size}px`,
          borderRadius: '50%',
          background: 'rgba(30, 41, 59, 0.85)',
          border: '2px solid rgba(245, 158, 11, 0.6)',
          opacity: hudLayout.block.opacity,
          color: '#f59e0b',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'auto',
          cursor: 'pointer',
          zIndex: 10,
        }}
      >
        <Shield size={Math.round(hudLayout.block.size * 0.45)} />
      </button>

      {/* 4. Custom Positioned Dash Button */}
      <button
        onTouchStart={(e) => {
          e.stopPropagation();
          inputManager.triggerTouchDash();
        }}
        onClick={(e) => {
          e.stopPropagation();
          inputManager.triggerTouchDash();
        }}
        style={{
          position: 'absolute',
          left: `${hudLayout.dash.x}%`,
          top: `${hudLayout.dash.y}%`,
          transform: 'translate(-50%, -50%)',
          width: `${hudLayout.dash.size}px`,
          height: `${hudLayout.dash.size}px`,
          borderRadius: '50%',
          background: 'rgba(15, 23, 42, 0.85)',
          border: '2px solid rgba(56, 189, 248, 0.6)',
          opacity: hudLayout.dash.opacity,
          color: '#38bdf8',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'auto',
          cursor: 'pointer',
          zIndex: 10,
        }}
      >
        <Zap size={Math.round(hudLayout.dash.size * 0.45)} />
      </button>

      {/* 5. Custom Positioned Jump Button */}
      <button
        onTouchStart={(e) => {
          e.stopPropagation();
          inputManager.triggerTouchJump();
        }}
        onClick={(e) => {
          e.stopPropagation();
          inputManager.triggerTouchJump();
        }}
        style={{
          position: 'absolute',
          left: `${hudLayout.jump.x}%`,
          top: `${hudLayout.jump.y}%`,
          transform: 'translate(-50%, -50%)',
          width: `${hudLayout.jump.size}px`,
          height: `${hudLayout.jump.size}px`,
          borderRadius: '50%',
          background: 'rgba(15, 23, 42, 0.85)',
          border: '2px solid rgba(148, 163, 184, 0.5)',
          opacity: hudLayout.jump.opacity,
          color: '#cbd5e1',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'auto',
          cursor: 'pointer',
          zIndex: 10,
        }}
      >
        <ArrowUp size={Math.round(hudLayout.jump.size * 0.45)} />
      </button>

      {/* 6. Custom Positioned Squad Order Button */}
      <button
        onTouchStart={(e) => {
          e.stopPropagation();
          cycleActiveCommand();
        }}
        onClick={(e) => {
          e.stopPropagation();
          cycleActiveCommand();
        }}
        style={{
          position: 'absolute',
          left: `${hudLayout.command.x}%`,
          top: `${hudLayout.command.y}%`,
          transform: 'translate(-50%, -50%)',
          width: `${hudLayout.command.size}px`,
          height: `${hudLayout.command.size}px`,
          borderRadius: '50%',
          background: 'rgba(15, 23, 42, 0.85)',
          border: '2px solid rgba(168, 85, 247, 0.6)',
          opacity: hudLayout.command.opacity,
          color: '#c084fc',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'auto',
          cursor: 'pointer',
          zIndex: 10,
        }}
      >
        <RefreshCw size={Math.round(hudLayout.command.size * 0.45)} />
      </button>
    </div>
  );
};
