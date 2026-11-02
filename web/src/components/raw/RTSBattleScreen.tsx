import React, { useEffect, useRef, useState } from 'react';
import {
  Swords,
  Shield,
  Crosshair,
  MapPin,
  Play,
  Pause,
  FastForward,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
  Radio,
  Flame,
  Zap,
  Bomb,
  Home,
  CheckCircle,
  AlertOctagon,
} from 'lucide-react';
import { useRealmsAtWarStore } from '../../state/useRealmsAtWarStore';
import { useProgressionStore } from '../../state/useProgressionStore';
import { RTSBattleEngine } from '../../game/rts/RTSBattleEngine';
import { LiveUnit } from '../../types/realmsAtWar';
import { UNIT_DATABASE } from '../../game/rts/unitDatabase';
import { rtsAudio } from '../../game/rts/RTSAudio';

export const RTSBattleScreen: React.FC = () => {
  const {
    playerFaction,
    difficulty,
    customDifficulty,
    setScreen,
    completeCurrentMission,
  } = useRealmsAtWarStore();

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<RTSBattleEngine | null>(null);

  const [simSpeed, setSimSpeed] = useState<number>(1.0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [selectedUnit, setSelectedUnit] = useState<LiveUnit | null>(null);
  const [resources, setResources] = useState<any>({});
  const [baseStats, setBaseStats] = useState<any>({});
  const [isGameOver, setIsGameOver] = useState<boolean>(false);
  const [winner, setWinner] = useState<string | null>(null);

  // Initialize engine
  useEffect(() => {
    const engine = new RTSBattleEngine(playerFaction, difficulty, customDifficulty);
    engineRef.current = engine;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let lastTime = performance.now();

    const loop = (now: number) => {
      animId = requestAnimationFrame(loop);
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      engine.update(dt);

      // Render 2D RTS Battlefield
      renderBattlefield(ctx, engine);

      // Update UI state
      setResources(
        playerFaction === 'MODERN_HUMAN'
          ? { ...engine.modernResources }
          : { ...engine.fantasyResources }
      );
      setBaseStats({
        modernHp: engine.modernBase.hp,
        modernMaxHp: engine.modernBase.maxHp,
        treeHp: engine.worldTree.hp,
        treeMaxHp: engine.worldTree.maxHp,
        barrierHp: engine.worldTree.barrierHp,
        barrierMaxHp: engine.worldTree.maxBarrierHp,
        barrierActive: engine.worldTree.barrierActive,
      });

      if (engine.isGameOver && !isGameOver) {
        setIsGameOver(true);
        setWinner(engine.winner);
        if (engine.winner === playerFaction) {
          completeCurrentMission();
          useProgressionStore.getState().addCommanderXp(450);
          useProgressionStore.getState().addResources(250, 200);
          useProgressionStore.getState().addChronicleEntry({
            date: `Battle Epoch ${Date.now().toString().slice(-4)}`,
            title: `${playerFaction === 'MODERN_HUMAN' ? 'Modern Vanguard' : 'Fantasy Guardians'} Battlefield Triumph`,
            faction: playerFaction,
            category: 'VICTORY',
            details: `Decisive victory achieved against opposing forces on ${difficulty} difficulty. Frontline salvage recovered (+250 Salvage, +200 Mana) and veteran honors tallied.`,
          });
        }
      }
    };

    animId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animId);
      engineRef.current = null;
    };
  }, [playerFaction, difficulty, customDifficulty]);

  // Click on Canvas to Select / Move
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!engineRef.current || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const scaleX = canvasRef.current.width / rect.width;
    const scaleY = canvasRef.current.height / rect.height;
    const clickX = (e.clientX - rect.left) * scaleX;
    const clickY = (e.clientY - rect.top) * scaleY;

    // Check if clicked on a player unit
    let foundUnit: LiveUnit | null = null;
    for (const u of engineRef.current.units) {
      const dist = Math.hypot(u.x - clickX, u.y - clickY);
      if (dist <= 30) {
        foundUnit = u;
        break;
      }
    }

    if (foundUnit) {
      engineRef.current.units.forEach((u) => (u.isSelected = false));
      foundUnit.isSelected = true;
      setSelectedUnit({ ...foundUnit });
      rtsAudio.playUiClick();
    } else {
      // Issue move command to selected units
      engineRef.current.issueMoveCommand(clickX, clickY);
    }
  };

  const handleRecruit = (blueprintId: string) => {
    if (engineRef.current) {
      engineRef.current.recruitUnit(blueprintId);
    }
  };

  const handleLaunchNuke = () => {
    if (engineRef.current) {
      engineRef.current.launchTacticalNuke(1650, 475);
    }
  };

  const handleTreeWrath = () => {
    if (engineRef.current) {
      engineRef.current.castWorldTreeWrath();
    }
  };

  const availableUnits =
    playerFaction === 'MODERN_HUMAN'
      ? [
          'modern_riflemen',
          'modern_assault_infantry',
          'modern_anti_armor',
          'modern_main_battle_tank',
          'modern_bmpt_terminator',
          'modern_mlrs',
          'modern_attack_helicopter',
        ]
      : [
          'fantasy_kingdom_infantry',
          'fantasy_elven_archer',
          'fantasy_orc_berserker',
          'fantasy_goblin_sapper',
          'fantasy_battle_mage',
          'fantasy_mage_knight',
          'fantasy_fire_dragon',
        ];

  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      background: '#020617',
      color: '#f8fafc',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      userSelect: 'none',
    }}>
      {/* 1. TOP RESOURCE BAR & STRATEGIC HUD (Matching IMG-20261102-WA0001_a89a6db9.jpg) */}
      <div style={{
        height: '48px',
        background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.95) 0%, rgba(2, 6, 23, 0.98) 100%)',
        borderBottom: '1px solid rgba(56, 189, 248, 0.25)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 16px',
        fontSize: '0.82rem',
        fontWeight: 800,
        zIndex: 20,
      }}>
        {/* Left: Resources */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {playerFaction === 'MODERN_HUMAN' ? (
            <>
              <span style={{ color: '#facc15' }}>💵 Credits: {Math.round(resources.credits || 0)}</span>
              <span style={{ color: '#f97316' }}>⛽ Fuel: {Math.round(resources.fuel || 0)}</span>
              <span style={{ color: '#ef4444' }}>💣 Ammo: {Math.round(resources.ammo || 0)}</span>
              <span style={{ color: '#38bdf8' }}>⚙️ Materials: {Math.round(resources.materials || 0)}</span>
              <span style={{ color: '#94a3b8' }}>👥 Supply: {resources.supplyUsed || 0}/{resources.supplyCap || 100}</span>
            </>
          ) : (
            <>
              <span style={{ color: '#facc15' }}>🪙 Gold: {Math.round(resources.gold || 0)}</span>
              <span style={{ color: '#c084fc' }}>🔮 Mana: {Math.round(resources.mana || 0)}</span>
              <span style={{ color: '#38bdf8' }}>💎 Crystals: {Math.round(resources.crystals || 0)}</span>
              <span style={{ color: '#4ade80' }}>🌳 Tree Energy: {Math.round(resources.treeEnergy || 0)}</span>
              <span style={{ color: '#94a3b8' }}>👥 Supply: {resources.supplyUsed || 0}/{resources.supplyCap || 100}</span>
            </>
          )}
        </div>

        {/* Center: Objective & Base Status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          {/* Modern Base HP */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ color: '#38bdf8' }}>Modern Base:</span>
            <div style={{ width: '80px', height: '8px', background: '#334155', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{ width: `${Math.max(0, (baseStats.modernHp / (baseStats.modernMaxHp || 1)) * 100)}%`, height: '100%', background: '#38bdf8' }} />
            </div>
          </div>

          {/* World Tree HP & Barrier */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ color: '#c084fc' }}>World Tree:</span>
            <div style={{ width: '80px', height: '8px', background: '#334155', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{ width: `${Math.max(0, (baseStats.treeHp / (baseStats.treeMaxHp || 1)) * 100)}%`, height: '100%', background: '#4ade80' }} />
            </div>
            {baseStats.barrierHp > 0 && (
              <span style={{ fontSize: '0.75rem', color: '#facc15', background: 'rgba(250, 204, 21, 0.15)', padding: '1px 6px', borderRadius: '4px' }}>
                Shield: {Math.round(baseStats.barrierHp)}
              </span>
            )}
          </div>
        </div>

        {/* Right: Simulation Controls & Menu */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            onClick={() => {
              if (engineRef.current) {
                engineRef.current.isPaused = !isPaused;
                setIsPaused(!isPaused);
              }
            }}
            style={topCtrlBtn}
            title={isPaused ? 'Resume' : 'Pause'}
          >
            {isPaused ? <Play size={15} color="#4ade80" /> : <Pause size={15} color="#cbd5e1" />}
          </button>

          <button
            onClick={() => {
              const speeds = [1.0, 2.0, 3.0];
              const nextSpeed = speeds[(speeds.indexOf(simSpeed) + 1) % speeds.length];
              if (engineRef.current) {
                engineRef.current.simulationSpeed = nextSpeed;
              }
              setSimSpeed(nextSpeed);
            }}
            style={topCtrlBtn}
            title="Fast Forward"
          >
            <FastForward size={15} color="#38bdf8" />
            <span>{simSpeed}x</span>
          </button>

          <button
            onClick={() => setScreen('MAIN_MENU')}
            style={{ ...topCtrlBtn, background: 'rgba(239, 68, 68, 0.2)', border: '1px solid rgba(239, 68, 68, 0.4)' }}
            title="Exit to Menu"
          >
            <Home size={15} color="#f87171" />
          </button>
        </div>
      </div>

      {/* 2. THE TACTICAL BATTLEFIELD CANVAS */}
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
        <canvas
          ref={canvasRef}
          width={1800}
          height={950}
          onClick={handleCanvasClick}
          style={{
            width: '100%',
            height: '100%',
            display: 'block',
            cursor: 'crosshair',
          }}
        />

        {/* Nuclear Strike Warning Alert Overlay */}
        {engineRef.current?.isNukeWarning && (
          <div style={{
            position: 'absolute',
            top: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(239, 68, 68, 0.95)',
            border: '2px solid #facc15',
            borderRadius: '12px',
            padding: '10px 24px',
            color: '#ffffff',
            fontWeight: 900,
            fontSize: '1rem',
            letterSpacing: '0.1em',
            boxShadow: '0 0 30px #ef4444',
            animation: 'pulse 0.8s infinite',
            zIndex: 30,
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}>
            <Radio size={22} color="#facc15" />
            TACTICAL NUCLEAR WARHEAD LAUNCH DETECTED • IMPACT IMMINENT
          </div>
        )}
      </div>

      {/* 3. BOTTOM RTS COMMAND BAR (Matching IMG-20261102-WA0001_a89a6db9.jpg) */}
      <div style={{
        height: '140px',
        background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.98) 0%, #020617 100%)',
        borderTop: '2px solid rgba(148, 163, 184, 0.25)',
        display: 'flex',
        alignItems: 'center',
        padding: '8px 16px',
        gap: '16px',
        zIndex: 20,
      }}>
        {/* Left: Tactical Minimap */}
        <div style={{
          width: '180px',
          height: '120px',
          background: 'rgba(2, 6, 23, 0.9)',
          border: '1px solid rgba(56, 189, 248, 0.4)',
          borderRadius: '8px',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          {/* Base indicators */}
          <div style={{ position: 'absolute', left: '12px', top: '50px', width: '12px', height: '12px', background: '#38bdf8', borderRadius: '2px' }} title="Modern Base" />
          <div style={{ position: 'absolute', right: '12px', top: '50px', width: '16px', height: '16px', background: '#4ade80', borderRadius: '50%' }} title="The World Tree" />

          {/* Unit dots on minimap */}
          {engineRef.current?.units.map((u) => {
            const mapX = (u.x / 1800) * 180;
            const mapY = (u.y / 950) * 120;
            return (
              <div
                key={u.uid}
                style={{
                  position: 'absolute',
                  left: `${mapX}px`,
                  top: `${mapY}px`,
                  width: '4px',
                  height: '4px',
                  borderRadius: '50%',
                  background: u.faction === 'MODERN_HUMAN' ? '#38bdf8' : '#c084fc',
                }}
              />
            );
          })}
          <span style={{ fontSize: '0.65rem', color: '#64748b', position: 'absolute', bottom: '2px', left: '4px' }}>
            SECTOR 1 • MINIMAP
          </span>
        </div>

        {/* Center: Selected Unit Inspector */}
        <div style={{
          width: '260px',
          height: '120px',
          background: 'rgba(30, 41, 59, 0.6)',
          border: '1px solid rgba(148, 163, 184, 0.25)',
          borderRadius: '10px',
          padding: '10px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}>
          {selectedUnit ? (
            <>
              <div>
                <div style={{ fontWeight: 800, fontSize: '0.85rem', color: selectedUnit.faction === 'MODERN_HUMAN' ? '#38bdf8' : '#c084fc' }}>
                  {selectedUnit.name}
                </div>
                <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
                  Category: {selectedUnit.category.replace('_', ' ')}
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#cbd5e1', marginBottom: '2px' }}>
                  <span>HP: {Math.round(selectedUnit.hp)}/{selectedUnit.maxHp}</span>
                  <span>Armor: {selectedUnit.armor}</span>
                </div>
                <div style={{ width: '100%', height: '6px', background: '#0f172a', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ width: `${(selectedUnit.hp / selectedUnit.maxHp) * 100}%`, height: '100%', background: '#22c55e' }} />
                </div>
              </div>

              <div style={{ fontSize: '0.7rem', color: '#94a3b8', display: 'flex', justifyContent: 'space-between' }}>
                <span>DPS: {selectedUnit.attackDamage}</span>
                <span>Range: {selectedUnit.attackRange}px</span>
                <span>Speed: {selectedUnit.moveSpeed}</span>
              </div>
            </>
          ) : (
            <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', color: '#64748b', textAlign: 'center' }}>
              Click any friendly unit to inspect combat attributes
            </div>
          )}
        </div>

        {/* Right: Quick Unit Recruitment Grid */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#cbd5e1', display: 'flex', justifyContent: 'space-between' }}>
            <span>REINFORCEMENT PRODUCTION</span>
            {playerFaction === 'MODERN_HUMAN' ? (
              <button
                onClick={handleLaunchNuke}
                style={{
                  background: 'linear-gradient(135deg, #ef4444, #b91c1c)',
                  border: '1px solid #f87171',
                  color: '#ffffff',
                  padding: '2px 10px',
                  borderRadius: '6px',
                  fontSize: '0.7rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <Bomb size={12} /> LAUNCH NUKE ($1500)
              </button>
            ) : (
              <button
                onClick={handleTreeWrath}
                style={{
                  background: 'linear-gradient(135deg, #a855f7, #7e22ce)',
                  border: '1px solid #c084fc',
                  color: '#ffffff',
                  padding: '2px 10px',
                  borderRadius: '6px',
                  fontSize: '0.7rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <Zap size={12} /> TREE WRATH (300 Mana)
              </button>
            )}
          </div>

          <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
            {availableUnits.map((bpId) => {
              const bp = UNIT_DATABASE[bpId];
              if (!bp) return null;
              return (
                <button
                  key={bpId}
                  onClick={() => handleRecruit(bpId)}
                  style={{
                    flex: '0 0 auto',
                    width: '130px',
                    height: '80px',
                    background: 'rgba(30, 41, 59, 0.7)',
                    border: '1px solid rgba(148, 163, 184, 0.25)',
                    borderRadius: '8px',
                    padding: '6px',
                    color: '#ffffff',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <div style={{ fontWeight: 800, fontSize: '0.72rem', color: '#f8fafc', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {bp.name}
                  </div>
                  <div style={{ fontSize: '0.65rem', color: '#94a3b8' }}>
                    HP: {bp.maxHp} | Dmg: {bp.attackDamage}
                  </div>
                  <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#facc15' }}>
                    {bp.cost.primary} {bp.faction === 'MODERN_HUMAN' ? '$' : 'Gold'}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4. GAME OVER VICTORY / DEFEAT MODAL */}
      {isGameOver && (
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(2, 6, 23, 0.9)',
          backdropFilter: 'blur(12px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 50,
        }}>
          <div style={{
            background: '#0f172a',
            border: winner === playerFaction ? '2px solid #22c55e' : '2px solid #ef4444',
            borderRadius: '20px',
            padding: '36px',
            maxWidth: '480px',
            textAlign: 'center',
            boxShadow: winner === playerFaction ? '0 0 50px rgba(34, 197, 94, 0.4)' : '0 0 50px rgba(239, 68, 68, 0.4)',
          }}>
            {winner === playerFaction ? (
              <>
                <CheckCircle size={54} color="#22c55e" style={{ margin: '0 auto 12px' }} />
                <h2 style={{ fontSize: '2rem', fontWeight: 900, color: '#4ade80', marginBottom: '8px' }}>
                  DECISIVE VICTORY!
                </h2>
                <p style={{ fontSize: '0.9rem', color: '#cbd5e1', marginBottom: '24px' }}>
                  {playerFaction === 'MODERN_HUMAN'
                    ? 'The World Tree barrier has shattered! Modern military technology has conquered the enchanted continent.'
                    : 'The modern expeditionary army has been routed! The ancient magic and dragons of the World Tree remain victorious.'}
                </p>
              </>
            ) : (
              <>
                <AlertOctagon size={54} color="#ef4444" style={{ margin: '0 auto 12px' }} />
                <h2 style={{ fontSize: '2rem', fontWeight: 900, color: '#f87171', marginBottom: '8px' }}>
                  MISSION DEFEAT
                </h2>
                <p style={{ fontSize: '0.9rem', color: '#cbd5e1', marginBottom: '24px' }}>
                  Your primary stronghold was overrun. Upgrade technology and adjust tactical deployments.
                </p>
              </>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button
                onClick={() => setScreen('PROGRESSION_ARMORY')}
                style={{
                  background: 'linear-gradient(135deg, rgba(234, 179, 8, 0.95), rgba(180, 83, 9, 0.95))',
                  border: '1px solid #facc15',
                  color: '#ffffff',
                  padding: '12px 28px',
                  borderRadius: '12px',
                  fontWeight: 900,
                  fontSize: '0.95rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  boxShadow: '0 0 15px rgba(250, 204, 21, 0.4)',
                }}
              >
                <span>🏆 VIEW PROGRESSION & ARMORY</span>
              </button>

              <button
                onClick={() => setScreen('MAIN_MENU')}
                style={{
                  background: 'linear-gradient(135deg, #0284c7, #2563eb)',
                  border: 'none',
                  color: '#ffffff',
                  padding: '10px 24px',
                  borderRadius: '12px',
                  fontWeight: 900,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                }}
              >
                RETURN TO COMMAND MENU
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Canvas rendering routine
function renderBattlefield(ctx: CanvasRenderingContext2D, engine: RTSBattleEngine) {
  const w = ctx.canvas.width;
  const h = ctx.canvas.height;

  // 1. Draw Battlefield Terrain (Left: Modern Cyber Asphalt/Mud, Right: Lush Fantasy Grass/Lakes)
  ctx.clearRect(0, 0, w, h);

  // Modern Left Half
  const gradModern = ctx.createLinearGradient(0, 0, w * 0.5, 0);
  gradModern.addColorStop(0, '#111827');
  gradModern.addColorStop(1, '#1f2937');
  ctx.fillStyle = gradModern;
  ctx.fillRect(0, 0, w * 0.5, h);

  // Fantasy Right Half
  const gradFantasy = ctx.createLinearGradient(w * 0.5, 0, w, 0);
  gradFantasy.addColorStop(0, '#064e3b');
  gradFantasy.addColorStop(1, '#022c22');
  ctx.fillStyle = gradFantasy;
  ctx.fillRect(w * 0.5, 0, w * 0.5, h);

  // Center Contested River / Dimensional Leyline
  ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
  ctx.fillRect(w * 0.48, 0, w * 0.04, h);

  // 2. Render Modern Base (Left)
  ctx.fillStyle = '#334155';
  ctx.fillRect(40, 380, 160, 190);
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 3;
  ctx.strokeRect(40, 380, 160, 190);
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 14px sans-serif';
  ctx.fillText('COMMAND POST', 55, 415);
  ctx.fillText(`HP: ${Math.round(engine.modernBase.hp)}`, 55, 435);

  // Runway lines
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
  ctx.setLineDash([12, 8]);
  ctx.beginPath();
  ctx.moveTo(20, 280);
  ctx.lineTo(240, 280);
  ctx.stroke();
  ctx.setLineDash([]);

  // 3. Render Fantasy World Tree (Right)
  const tree = engine.worldTree;
  // World Tree Trunk & Canopy
  ctx.fillStyle = '#14532d';
  ctx.beginPath();
  ctx.arc(tree.x, tree.y, 90, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#4ade80';
  ctx.beginPath();
  ctx.arc(tree.x, tree.y, 60, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('WORLD TREE', tree.x - 50, tree.y - 10);
  ctx.fillText(`HP: ${Math.round(tree.hp)}`, tree.x - 40, tree.y + 15);

  // World Tree Magical Barrier Dome
  if (tree.barrierHp > 0) {
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.8)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(tree.x, tree.y, 140, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = 'rgba(56, 189, 248, 0.12)';
    ctx.fill();
  }

  // 4. Render Units
  for (const u of engine.units) {
    const isModern = u.faction === 'MODERN_HUMAN';

    // Selection circle
    if (u.isSelected) {
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(u.x, u.y, 22, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Unit Body
    ctx.save();
    ctx.translate(u.x, u.y);

    if (u.category === 'MODERN_ARMOR') {
      // Tank Chassis
      ctx.fillStyle = '#475569';
      ctx.fillRect(-18, -12, 36, 24);
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(0, 0, 8, 0, Math.PI * 2);
      ctx.fill();
      // Cannon Barrel
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(24, 0);
      ctx.stroke();
    } else if (u.category === 'FANTASY_DRAGON') {
      // Dragon Wings & Body
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.arc(0, 0, 16, 0, Math.PI * 2);
      ctx.fill();
      // Wings
      ctx.fillStyle = '#991b1b';
      ctx.beginPath();
      ctx.moveTo(-10, -28);
      ctx.lineTo(16, 0);
      ctx.lineTo(-10, 28);
      ctx.closePath();
      ctx.fill();
    } else if (u.isFlying) {
      // Helicopter / Jet
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.moveTo(18, 0);
      ctx.lineTo(-14, -10);
      ctx.lineTo(-14, 10);
      ctx.closePath();
      ctx.fill();
    } else {
      // Infantry / Foot Soldier / Mage Knight
      ctx.fillStyle = isModern ? '#0284c7' : '#9333ea';
      ctx.beginPath();
      ctx.arc(0, 0, 9, 0, Math.PI * 2);
      ctx.fill();

      // Shield ring if Mage Knight
      if (u.shieldHp && u.shieldHp > 0) {
        ctx.strokeStyle = '#c084fc';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, 14, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // HP Bar
    const hpRatio = Math.max(0, u.hp / u.maxHp);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-14, -20, 28, 4);
    ctx.fillStyle = isModern ? '#38bdf8' : '#22c55e';
    ctx.fillRect(-14, -20, 28 * hpRatio, 4);

    ctx.restore();
  }

  // 5. Render Projectiles
  for (const p of engine.projectiles) {
    ctx.fillStyle = p.color;
    ctx.beginPath();
    const size = p.type === 'NUKE' ? 12 : p.type === 'FIREBALL' ? 8 : 4;
    ctx.arc(p.currentX, p.currentY, size, 0, Math.PI * 2);
    ctx.fill();
  }

  // 6. Floating Damage Texts
  for (const ft of engine.floatingTexts) {
    ctx.fillStyle = ft.color;
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText(ft.text, ft.x, ft.y);
  }
}

const topCtrlBtn: React.CSSProperties = {
  background: 'rgba(30, 41, 59, 0.7)',
  border: '1px solid rgba(148, 163, 184, 0.25)',
  color: '#cbd5e1',
  padding: '6px 12px',
  borderRadius: '8px',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  fontSize: '0.75rem',
  fontWeight: 700,
};
