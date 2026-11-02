import React, { useState } from 'react';
import {
  Wrench,
  Shield,
  Flame,
  Bomb,
  Radio,
  Sliders,
  Play,
  X,
  Layers,
  Sparkles,
  Zap,
} from 'lucide-react';
import { useRealmsAtWarStore } from '../../state/useRealmsAtWarStore';
import { rtsAudio } from '../../game/rts/RTSAudio';

export const BattleEditorModal: React.FC = () => {
  const { setScreen, setDifficulty, updateCustomDifficulty } = useRealmsAtWarStore();

  // Custom scenario toggles
  const [modernStartingTanks, setModernStartingTanks] = useState(3);
  const [modernStartingInfantry, setModernStartingInfantry] = useState(8);
  const [modernAirSupport, setModernAirSupport] = useState(2);
  const [allowNuclearStrike, setAllowNuclearStrike] = useState(true);

  const [fantasyStartingDragons, setFantasyStartingDragons] = useState(2);
  const [fantasyStartingOrcs, setFantasyStartingOrcs] = useState(12);
  const [fantasyMageKnights, setFantasyMageKnights] = useState(3);
  const [worldTreeBarrierPower, setWorldTreeBarrierPower] = useState(2.0); // 2x barrier
  const [doubleHealthEnabled, setDoubleHealthEnabled] = useState(false);
  const [rapidFireEnabled, setRapidFireEnabled] = useState(false);

  const handleStartCustomBattle = () => {
    rtsAudio.playCannon();
    setDifficulty('CUSTOM');
    updateCustomDifficulty({
      enemyHealthMultiplier: doubleHealthEnabled ? 2.0 : 1.0,
      enemyDamageMultiplier: rapidFireEnabled ? 1.5 : 1.0,
      barrierPowerMultiplier: worldTreeBarrierPower,
      startingArmyMultiplier: 1.5,
      reinforcementFrequency: 20,
    });
    setScreen('RTS_BATTLE');
  };

  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      background: 'rgba(3, 7, 18, 0.94)',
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
        maxWidth: '920px',
        maxHeight: '90vh',
        background: 'linear-gradient(180deg, #1e293b 0%, #0b1120 100%)',
        border: '1px solid rgba(56, 189, 248, 0.4)',
        borderRadius: '16px',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8), 0 0 30px rgba(56, 189, 248, 0.2)',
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
            <Wrench color="#38bdf8" size={26} />
            <div>
              <h2 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 900, letterSpacing: '0.05em' }}>
                CUSTOM BATTLE SCENARIO BUILDER
              </h2>
              <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                Design custom engagements, calibrate starting unit armies, and modify magical/kinetic rules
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

        {/* Content Columns */}
        <div style={{
          padding: '20px 24px',
          overflowY: 'auto',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '20px',
        }}>
          {/* Left: Modern Force Composition */}
          <div style={{
            background: 'rgba(15, 23, 42, 0.7)',
            border: '1px solid rgba(56, 189, 248, 0.3)',
            borderRadius: '12px',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#38bdf8' }}>
              <Shield size={20} />
              <span style={{ fontWeight: 800, fontSize: '0.95rem', textTransform: 'uppercase' }}>
                Modern Force Deployment
              </span>
            </div>

            {/* Tanks Slider */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                <span>M1 Abrams & BMPT Tanks:</span>
                <b style={{ color: '#38bdf8' }}>{modernStartingTanks} Divisions</b>
              </div>
              <input
                type="range"
                min="0"
                max="10"
                value={modernStartingTanks}
                onChange={(e) => setModernStartingTanks(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#38bdf8' }}
              />
            </div>

            {/* Infantry Slider */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                <span>Riflemen & Spec-Ops Squads:</span>
                <b style={{ color: '#38bdf8' }}>{modernStartingInfantry} Platoons</b>
              </div>
              <input
                type="range"
                min="0"
                max="25"
                value={modernStartingInfantry}
                onChange={(e) => setModernStartingInfantry(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#38bdf8' }}
              />
            </div>

            {/* Air Wing Slider */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                <span>Apache & F-22 Air Wing:</span>
                <b style={{ color: '#38bdf8' }}>{modernAirSupport} Squadrons</b>
              </div>
              <input
                type="range"
                min="0"
                max="6"
                value={modernAirSupport}
                onChange={(e) => setModernAirSupport(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#38bdf8' }}
              />
            </div>

            {/* Tactical Nuke Toggle */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: 'rgba(0,0,0,0.3)',
              padding: '10px 12px',
              borderRadius: '8px',
              marginTop: '4px',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Bomb size={18} color="#ef4444" />
                <span style={{ fontSize: '0.8rem', fontWeight: 700 }}>Enable ICBM Tactical Nuke</span>
              </div>
              <input
                type="checkbox"
                checked={allowNuclearStrike}
                onChange={(e) => setAllowNuclearStrike(e.target.checked)}
                style={{ width: '18px', height: '18px', accentColor: '#ef4444' }}
              />
            </div>
          </div>

          {/* Right: Fantasy Force Composition */}
          <div style={{
            background: 'rgba(15, 23, 42, 0.7)',
            border: '1px solid rgba(192, 132, 252, 0.3)',
            borderRadius: '12px',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#c084fc' }}>
              <Sparkles size={20} />
              <span style={{ fontWeight: 800, fontSize: '0.95rem', textTransform: 'uppercase' }}>
                Fantasy Horde Deployment
              </span>
            </div>

            {/* Dragons Slider */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                <span>Fire & Elder Dragons:</span>
                <b style={{ color: '#c084fc' }}>{fantasyStartingDragons} Beasts</b>
              </div>
              <input
                type="range"
                min="0"
                max="8"
                value={fantasyStartingDragons}
                onChange={(e) => setFantasyStartingDragons(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#c084fc' }}
              />
            </div>

            {/* Orc & Goblin Hordes Slider */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                <span>Orc Berserkers & Sappers:</span>
                <b style={{ color: '#c084fc' }}>{fantasyStartingOrcs} Hordes</b>
              </div>
              <input
                type="range"
                min="0"
                max="30"
                value={fantasyStartingOrcs}
                onChange={(e) => setFantasyStartingOrcs(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#c084fc' }}
              />
            </div>

            {/* Mage Knights Slider */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                <span>Mage Knights & Sorcerers:</span>
                <b style={{ color: '#c084fc' }}>{fantasyMageKnights} Orders</b>
              </div>
              <input
                type="range"
                min="0"
                max="8"
                value={fantasyMageKnights}
                onChange={(e) => setFantasyMageKnights(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#c084fc' }}
              />
            </div>

            {/* World Tree Barrier Multiplier Slider */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                <span>World Tree Aegis Barrier:</span>
                <b style={{ color: '#c084fc' }}>{worldTreeBarrierPower.toFixed(1)}x Health</b>
              </div>
              <input
                type="range"
                min="0.5"
                max="4.0"
                step="0.5"
                value={worldTreeBarrierPower}
                onChange={(e) => setWorldTreeBarrierPower(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#c084fc' }}
              />
            </div>
          </div>

          {/* Full Width War Rules Toggles */}
          <div style={{
            gridColumn: 'span 2',
            background: 'rgba(0, 0, 0, 0.3)',
            borderRadius: '12px',
            padding: '14px 18px',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '20px',
            alignItems: 'center',
            justifyContent: 'space-around',
          }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.85rem' }}>
              <input
                type="checkbox"
                checked={doubleHealthEnabled}
                onChange={(e) => setDoubleHealthEnabled(e.target.checked)}
                style={{ accentColor: '#10b981' }}
              />
              <span>Double Unit Health Pool (+100% HP)</span>
            </label>

            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.85rem' }}>
              <input
                type="checkbox"
                checked={rapidFireEnabled}
                onChange={(e) => setRapidFireEnabled(e.target.checked)}
                style={{ accentColor: '#f59e0b' }}
              />
              <span>High Intensity (+50% Lethal Firepower)</span>
            </label>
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
            Cancel & Return
          </button>

          <button
            onClick={handleStartCustomBattle}
            style={{
              background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
              border: 'none',
              borderRadius: '8px',
              padding: '12px 32px',
              color: '#ffffff',
              fontWeight: 900,
              fontSize: '1rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: '0 0 20px rgba(2, 132, 199, 0.5)',
            }}
          >
            <Play size={18} fill="#fff" />
            DEPLOY CUSTOM SCENARIO
          </button>
        </div>
      </div>
    </div>
  );
};
