import React from 'react';
import {
  Swords,
  Shield,
  Map,
  BookOpen,
  Cpu,
  Settings,
  Save,
  LogOut,
  Play,
  Sparkles,
  TreePine,
  Trophy,
  User,
} from 'lucide-react';
import { useRealmsAtWarStore } from '../../state/useRealmsAtWarStore';
import { rtsAudio } from '../../game/rts/RTSAudio';

export const MainMenuScreen: React.FC = () => {
  const { setScreen, setPlayerFaction } = useRealmsAtWarStore();

  const handleStartCampaign = (faction: 'MODERN_HUMAN' | 'FANTASY_CIVILIZATION') => {
    setPlayerFaction(faction);
    setScreen('CAMPAIGN_SELECT');
  };

  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      backgroundImage: `url('./assets/IMG-20261102-WA0003_0b6d6930.jpg')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '24px 32px',
      color: '#f8fafc',
      userSelect: 'none',
      overflow: 'hidden',
    }}>
      {/* Top Header Labels */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        textShadow: '0 2px 10px rgba(0,0,0,0.9)',
        zIndex: 10,
      }}>
        {/* Left Modern Subtitle */}
        <div style={{ maxWidth: '320px' }}>
          <div style={{ fontSize: '1.25rem', fontWeight: 900, letterSpacing: '0.05em', color: '#f8fafc' }}>
            Modern Might.
          </div>
          <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#38bdf8' }}>
            Infinite Firepower.
          </div>
        </div>

        {/* Right Fantasy Subtitle */}
        <div style={{ maxWidth: '320px', textAlign: 'right' }}>
          <div style={{ fontSize: '1.25rem', fontWeight: 900, letterSpacing: '0.05em', color: '#f8fafc' }}>
            Ancient Magic.
          </div>
          <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#c084fc' }}>
            Eternal Power.
          </div>
        </div>
      </div>

      {/* Center Section: Logo & Menu Button Stack */}
      <div style={{
        margin: 'auto 0',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        zIndex: 10,
      }}>
        {/* Master Logo Text Header */}
        <div style={{ textAlign: 'center', marginBottom: '22px' }}>
          <h1 style={{
            fontSize: 'clamp(2.4rem, 6vw, 4.4rem)',
            fontWeight: 900,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#f8fafc',
            textShadow: '0 0 25px rgba(250, 204, 21, 0.6), 0 4px 12px rgba(0,0,0,0.95)',
            fontFamily: 'serif',
            margin: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
          }}>
            REALMS AT WAR
          </h1>
          <div style={{
            fontSize: 'clamp(1rem, 2.2vw, 1.4rem)',
            fontWeight: 800,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: '#cbd5e1',
            textShadow: '0 2px 8px rgba(0,0,0,0.9)',
            marginTop: '4px',
          }}>
            Modern Civilization <span style={{ color: '#ef4444' }}>vs.</span> Fantasy
          </div>
        </div>

        {/* Main Menu Button List (Matching IMG-20261102-WA0003_0b6d6930.jpg) */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '7px',
          width: '100%',
          maxWidth: '360px',
        }}>
          {/* Campaign Mode */}
          <button
            onClick={() => setScreen('CAMPAIGN_SELECT')}
            onMouseEnter={() => rtsAudio.playUiClick()}
            style={menuButtonStyle}
          >
            <Swords size={18} color="#facc15" />
            <span>Campaign Mode</span>
          </button>

          {/* Modern Human Campaign Direct Start */}
          <button
            onClick={() => handleStartCampaign('MODERN_HUMAN')}
            onMouseEnter={() => rtsAudio.playUiClick()}
            style={menuButtonStyleSub}
          >
            <Shield size={16} color="#38bdf8" />
            <span>Modern Human Campaign</span>
          </button>

          {/* Fantasy Civilization Campaign Direct Start */}
          <button
            onClick={() => handleStartCampaign('FANTASY_CIVILIZATION')}
            onMouseEnter={() => rtsAudio.playUiClick()}
            style={menuButtonStyleSub}
          >
            <TreePine size={16} color="#c084fc" />
            <span>Fantasy Civilization Campaign</span>
          </button>

          {/* Free Battle Mode */}
          <button
            onClick={() => setScreen('FREE_BATTLE_SETUP')}
            onMouseEnter={() => rtsAudio.playUiClick()}
            style={menuButtonStyle}
          >
            <Swords size={18} color="#ef4444" />
            <span>Free Battle Mode</span>
          </button>

          {/* Custom Battle / Editor */}
          <button
            onClick={() => setScreen('CUSTOM_BATTLE_EDITOR')}
            onMouseEnter={() => rtsAudio.playUiClick()}
            style={menuButtonStyle}
          >
            <Map size={18} color="#38bdf8" />
            <span>Custom Battle</span>
          </button>

          {/* Faction Encyclopedia */}
          <button
            onClick={() => setScreen('ENCYCLOPEDIA')}
            onMouseEnter={() => rtsAudio.playUiClick()}
            style={menuButtonStyle}
          >
            <BookOpen size={18} color="#f59e0b" />
            <span>Faction Encyclopedia</span>
          </button>

          {/* Technology & Magic Trees */}
          <button
            onClick={() => setScreen('TECH_TREES')}
            onMouseEnter={() => rtsAudio.playUiClick()}
            style={menuButtonStyle}
          >
            <Sparkles size={18} color="#06b6d4" />
            <span>Technology & Magic Trees</span>
          </button>

          {/* Progression & Equipment System (Earn. Discover. Evolve.) */}
          <button
            onClick={() => setScreen('PROGRESSION_ARMORY')}
            onMouseEnter={() => rtsAudio.playUiClick()}
            style={{
              ...menuButtonStyle,
              background: 'linear-gradient(135deg, rgba(234, 179, 8, 0.88), rgba(180, 83, 9, 0.95))',
              border: '1px solid #facc15',
              boxShadow: '0 0 16px rgba(250, 204, 21, 0.4)',
            }}
          >
            <Trophy size={18} color="#fef08a" />
            <span style={{ color: '#ffffff', fontWeight: 900 }}>Progression & Equipment</span>
          </button>

          {/* Settings */}
          <button
            onClick={() => setScreen('SETTINGS')}
            onMouseEnter={() => rtsAudio.playUiClick()}
            style={menuButtonStyle}
          >
            <Settings size={18} color="#94a3b8" />
            <span>Settings</span>
          </button>

          {/* Save & Load Game */}
          <button
            onClick={() => setScreen('SAVE_LOAD')}
            onMouseEnter={() => rtsAudio.playUiClick()}
            style={menuButtonStyle}
          >
            <Save size={18} color="#22c55e" />
            <span>Save & Load Game</span>
          </button>

          {/* 3D Commander Lobby (Free Fire Style) */}
          <button
            onClick={() => setScreen('LOBBY_3D')}
            onMouseEnter={() => rtsAudio.playUiClick()}
            style={{
              ...menuButtonStyle,
              background: 'linear-gradient(135deg, rgba(147, 51, 234, 0.9), rgba(79, 70, 229, 0.9))',
              border: '1px solid #a855f7',
              boxShadow: '0 0 15px rgba(168, 85, 247, 0.4)',
            }}
          >
            <User size={18} color="#f0abfc" />
            <span style={{ color: '#ffffff', fontWeight: 900 }}>3D Commander Lobby (Free Fire)</span>
          </button>

          {/* Quick Instant Battle / Play */}
          <button
            onClick={() => {
              rtsAudio.playCannon();
              setScreen('RTS_BATTLE');
            }}
            onMouseEnter={() => rtsAudio.playUiClick()}
            style={{
              ...menuButtonStyle,
              background: 'linear-gradient(135deg, rgba(234, 88, 12, 0.9), rgba(185, 28, 28, 0.9))',
              border: '1px solid #f97316',
              boxShadow: '0 0 20px rgba(234, 88, 12, 0.5)',
              marginTop: '4px',
            }}
          >
            <Play size={18} color="#fef08a" />
            <span style={{ color: '#ffffff', fontWeight: 900 }}>Launch Quick Battle</span>
          </button>
        </div>
      </div>

      {/* Bottom Quotes & Slogans */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        fontSize: '0.85rem',
        color: '#94a3b8',
        textShadow: '0 2px 8px rgba(0,0,0,0.9)',
        zIndex: 10,
      }}>
        <div>
          "One World. Two Civilizations. <b style={{ color: '#e2e8f0' }}>An Endless War.</b>"
        </div>
        <div style={{ textAlign: 'right' }}>
          Choose Your Side... <b style={{ color: '#e2e8f0' }}>And Shape the Fate of Realms.</b>
        </div>
      </div>
    </div>
  );
};

const menuButtonStyle: React.CSSProperties = {
  background: 'linear-gradient(180deg, rgba(30, 41, 59, 0.92) 0%, rgba(15, 23, 42, 0.95) 100%)',
  border: '1px solid rgba(245, 158, 11, 0.4)',
  borderRadius: '8px',
  padding: '9px 18px',
  color: '#f8fafc',
  fontSize: '0.88rem',
  fontWeight: 800,
  letterSpacing: '0.05em',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '10px',
  boxShadow: '0 4px 14px rgba(0,0,0,0.7), inset 0 1px 1px rgba(255,255,255,0.15)',
  textTransform: 'uppercase',
  transition: 'transform 0.1s ease, background 0.15s ease',
};

const menuButtonStyleSub: React.CSSProperties = {
  ...menuButtonStyle,
  background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.88) 0%, rgba(2, 6, 23, 0.92) 100%)',
  border: '1px solid rgba(148, 163, 184, 0.3)',
  fontSize: '0.8rem',
  padding: '7px 16px',
};
