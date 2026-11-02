import React, { useEffect, useRef, useState } from 'react';
import { GameEngine } from '../game/engine/GameEngine';
import { GameHUD } from './GameHUD';
import { TouchControls } from './TouchControls';
import { useGameStore } from '../state/useGameStore';
import { FloatingText } from '../types/game';

export const GameCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<GameEngine | null>(null);

  const { activeRealm, stats } = useGameStore();

  const [vitals, setVitals] = useState({
    hp: stats.hp,
    maxHp: stats.maxHp,
    stamina: stats.stamina,
    maxStamina: stats.maxStamina,
    mana: stats.mana,
    maxMana: stats.maxMana,
    floatingTexts: [] as FloatingText[],
  });

  useEffect(() => {
    if (!containerRef.current) return;

    // Instantiate 3D game engine
    const engine = new GameEngine(containerRef.current, activeRealm);
    engineRef.current = engine;

    // Connect UI update callback
    engine.onUpdateUI = (data) => {
      setVitals(data);
    };

    engine.start();

    return () => {
      engine.destroy();
      engineRef.current = null;
    };
  }, [activeRealm]);

  const handleTravelPortal = () => {
    if (engineRef.current) {
      engineRef.current.travelThroughPortal();
    }
  };

  const handleAttack = () => {
    if (engineRef.current) {
      engineRef.current.player.triggerAttack();
    }
  };

  const handleDash = () => {
    if (engineRef.current) {
      engineRef.current.player.triggerDash();
    }
  };

  const handleBlock = (active: boolean) => {
    if (engineRef.current) {
      engineRef.current.player.setBlock(active);
    }
  };

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: '#000000' }}>
      {/* 3D Canvas Mount Point */}
      <div
        ref={containerRef}
        style={{ width: '100%', height: '100%', touchAction: 'none' }}
        onClick={() => {
          if (engineRef.current && containerRef.current) {
            engineRef.current.inputManager.requestPointerLock(containerRef.current);
          }
        }}
      />

      {/* Floating 3D Combat Damage Texts Overlay */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 15 }}>
        {engineRef.current &&
          vitals.floatingTexts.map((ft) => {
            // Project 3D coordinate to 2D screen coordinate
            const cam = engineRef.current!.cameraRig.camera;
            const pos = new THREE_VECTOR(ft.x, ft.y, ft.z);
            pos.project(cam);

            const x = (pos.x * 0.5 + 0.5) * window.innerWidth;
            const y = (-(pos.y * 0.5) + 0.5) * window.innerHeight;

            if (pos.z > 1.0) return null; // Behind camera

            return (
              <div
                key={ft.id}
                style={{
                  position: 'absolute',
                  left: `${x}px`,
                  top: `${y}px`,
                  transform: 'translate(-50%, -50%)',
                  color: ft.color,
                  fontSize: '1.1rem',
                  fontWeight: 900,
                  textShadow: '0 0 6px rgba(0,0,0,0.8), 0 0 12px rgba(0,0,0,0.6)',
                  opacity: ft.life,
                  pointerEvents: 'none',
                }}
              >
                {ft.text}
              </div>
            );
          })}
      </div>

      {/* In-Game HUD */}
      <GameHUD
        hp={vitals.hp}
        maxHp={vitals.maxHp}
        stamina={vitals.stamina}
        maxStamina={vitals.maxStamina}
        mana={vitals.mana}
        maxMana={vitals.maxMana}
        onTravelPortal={handleTravelPortal}
        onAttack={handleAttack}
        onDash={handleDash}
        onBlock={handleBlock}
      />

      {/* Mobile Touch Controls */}
      {engineRef.current && (
        <TouchControls inputManager={engineRef.current.inputManager} />
      )}
    </div>
  );
};

// Lightweight helper vector for 3D-to-2D projection
class THREE_VECTOR {
  constructor(public x: number, public y: number, public z: number) {}
  project(camera: any) {
    camera.updateMatrixWorld();
    const matrix = camera.matrixWorldInverse;
    const proj = camera.projectionMatrix;

    // Apply matrixWorldInverse
    const e = matrix.elements;
    const x = this.x, y = this.y, z = this.z;
    const w = 1 / (e[3] * x + e[7] * y + e[11] * z + e[15]);

    const nx = (e[0] * x + e[4] * y + e[8] * z + e[12]) * w;
    const ny = (e[1] * x + e[5] * y + e[9] * z + e[13]) * w;
    const nz = (e[2] * x + e[6] * y + e[10] * z + e[14]) * w;

    // Apply projectionMatrix
    const pe = proj.elements;
    this.x = (pe[0] * nx + pe[4] * ny + pe[8] * nz + pe[12]) / -(pe[3] * nx + pe[7] * ny + pe[11] * nz + pe[15]);
    this.y = (pe[1] * nx + pe[5] * ny + pe[9] * nz + pe[13]) / -(pe[3] * nx + pe[7] * ny + pe[11] * nz + pe[15]);
    this.z = (pe[2] * nx + pe[6] * ny + pe[10] * nz + pe[14]) / -(pe[3] * nx + pe[7] * ny + pe[11] * nz + pe[15]);
    return this;
  }
}
