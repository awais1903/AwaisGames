import React, { useState } from 'react';
import { useProfile, profileStore } from '../state/profile';
import { useRealmsAtWarStore, ScreenType } from '../state/useRealmsAtWarStore';
import { useMissionsStore } from '../state/useMissionsStore';
import { MainMenuScreen } from '../components/raw/MainMenuScreen';
import { FreeFireLobby } from '../components/FreeFireLobby';
import { CreateMatchScreen } from '../components/raw/CreateMatchScreen';
import { RoomLobbyScreen } from '../components/raw/RoomLobbyScreen';
import { FourPanelOverview } from '../components/raw/FourPanelOverview';
import { DailyMissionsModal } from '../components/DailyMissionsModal';
import { soundSynth } from '../game/audio/SoundSynth';
import { LayoutGrid, Globe, Swords, Shield, Settings, X, Scroll } from 'lucide-react';

interface Props {
  onLogout: () => void;
}

export const Lobby: React.FC<Props> = ({ onLogout }) => {
  const profile = useProfile();
  const { screen, setScreen } = useRealmsAtWarStore();
  const { missions } = useMissionsStore();
  const [showSettings, setShowSettings] = useState(false);
  const [showMissions, setShowMissions] = useState(false);

  const playerName = profile?.name || 'Commander';
  const playerLevel = profile?.level || 12;

  // Unclaimed missions counter for badge
  const unclaimedCount = missions.filter((m) => !m.claimed && m.progress >= m.maxProgress).length;

  const currentTab: ScreenType =
    screen === 'FREE_BATTLE_SETUP'
      ? 'CREATE_MATCH'
      : screen === 'PLAYING'
      ? 'ROOM'
      : screen;

  const tabs: { key: ScreenType; label: string; icon: React.ReactNode }[] = [
    { key: 'OVERVIEW_4PANEL', label: '4-Screen Collage', icon: <LayoutGrid size={17} /> },
    { key: 'MAIN_MENU', label: 'Main Menu', icon: <Shield size={17} /> },
    { key: 'MULTIPLAYER', label: 'Multiplayer Lobby', icon: <Globe size={17} /> },
    { key: 'CREATE_MATCH', label: 'Create Match', icon: <Swords size={17} /> },
    { key: 'ROOM', label: 'Room: Epic Showdown', icon: <Swords size={17} /> },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        background: '#040614',
      }}
    >
      {/* Top Floating View Navigation Bar */}
      <div
        style={{
          position: 'absolute',
          top: 10,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          padding: '4px 10px',
          background: 'rgba(8,11,32,0.92)',
          border: '1.5px solid rgba(224,160,48,0.55)',
          borderRadius: 24,
          boxShadow: '0 4px 20px rgba(0,0,0,0.8), 0 0 14px rgba(224,160,48,0.25)',
          backdropFilter: 'blur(8px)',
        }}
      >
        {tabs.map((tab) => {
          const active = currentTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => {
                soundSynth.uiClick();
                setScreen(tab.key);
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                padding: '6px 13px',
                borderRadius: 18,
                border: active
                  ? '1.5px solid #ffd37a'
                  : '1px solid transparent',
                background: active
                  ? 'linear-gradient(180deg, #d97706, #b45309)'
                  : 'transparent',
                color: active ? '#fff' : '#cbd5e1',
                fontSize: 13.5,
                fontWeight: 700,
                fontFamily: "'Marcellus', 'Cinzel', serif",
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          );
        })}

        <div style={{ width: 1, height: 22, background: 'rgba(255,255,255,0.2)', margin: '0 2px' }} />

        {/* Daily Missions Button with Notification Badge */}
        <button
          onClick={() => {
            soundSynth.uiClick();
            setShowMissions(true);
          }}
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '6px 14px',
            borderRadius: 18,
            border: '1.5px solid #ffd37a',
            background: 'linear-gradient(180deg, #b45309, #78350f)',
            color: '#ffd37a',
            fontSize: 13.5,
            fontWeight: 800,
            fontFamily: "'Marcellus', 'Cinzel', serif",
            cursor: 'pointer',
            boxShadow: '0 0 10px rgba(224,160,48,0.4)',
          }}
          title="Daily Missions"
        >
          <Scroll size={16} color="#ffd37a" />
          <span>Daily Missions</span>
          {unclaimedCount > 0 && (
            <span
              style={{
                minWidth: 18,
                height: 18,
                borderRadius: 9,
                background: '#ef4444',
                color: '#fff',
                fontSize: 11,
                fontWeight: 900,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0 4px',
                boxShadow: '0 0 8px #ef4444',
              }}
            >
              {unclaimedCount}
            </span>
          )}
        </button>

        <div style={{ width: 1, height: 22, background: 'rgba(255,255,255,0.2)', margin: '0 2px' }} />

        {/* Settings button in top bar */}
        <button
          onClick={() => {
            soundSynth.uiClick();
            setShowSettings(true);
          }}
          style={{
            background: 'none',
            border: 'none',
            color: '#ffd37a',
            cursor: 'pointer',
            padding: 4,
            display: 'flex',
            alignItems: 'center',
          }}
          title="Settings"
        >
          <Settings size={20} />
        </button>
      </div>

      {/* Main Content Area */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
        {currentTab === 'OVERVIEW_4PANEL' && (
          <FourPanelOverview
            onSelectScreen={(s) => setScreen(s)}
            playerName={playerName}
            playerLevel={playerLevel}
          />
        )}

        {currentTab === 'MAIN_MENU' && (
          <MainMenuScreen
            onOpenMultiplayer={() => setScreen('MULTIPLAYER')}
            onOpenCreateMatch={() => setScreen('CREATE_MATCH')}
            onOpenSettings={() => setShowSettings(true)}
            onOpenMissions={() => setShowMissions(true)}
            onLogout={onLogout}
            playerName={playerName}
            playerLevel={playerLevel}
          />
        )}

        {currentTab === 'MULTIPLAYER' && <FreeFireLobby />}

        {currentTab === 'CREATE_MATCH' && (
          <CreateMatchScreen
            onBack={() => setScreen('MULTIPLAYER')}
            onStartMatch={() => setScreen('ROOM')}
          />
        )}

        {currentTab === 'ROOM' && (
          <RoomLobbyScreen
            onLeave={() => setScreen('MULTIPLAYER')}
            playerName={playerName}
          />
        )}
      </div>

      {/* Daily Missions Modal */}
      <DailyMissionsModal
        isOpen={showMissions}
        onClose={() => setShowMissions(false)}
      />

      {/* Settings Modal */}
      {showSettings && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(2,3,10,0.85)',
            zIndex: 200,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onClick={() => setShowSettings(false)}
        >
          <div
            style={{
              width: 480,
              padding: '24px 30px',
              background: 'linear-gradient(180deg, #161c46, #0c0f2a)',
              border: '2px solid #ffd37a',
              borderRadius: 12,
              color: '#f8fafc',
              fontFamily: "'Marcellus', serif",
              boxShadow: '0 0 40px rgba(0,0,0,0.9)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 20,
              }}
            >
              <h3 style={{ margin: 0, fontSize: 30, color: '#ffd37a' }}>SETTINGS</h3>
              <button
                onClick={() => setShowSettings(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#fff',
                  cursor: 'pointer',
                }}
              >
                <X size={24} />
              </button>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '14px 0',
                borderBottom: '1px solid rgba(255,255,255,0.1)',
                fontSize: 20,
              }}
            >
              <span>Sound Effects</span>
              <button
                onClick={() => {
                  soundSynth.uiClick();
                  profileStore.setSound(!profile?.soundOn);
                }}
                style={{
                  padding: '6px 18px',
                  borderRadius: 14,
                  border: 'none',
                  fontWeight: 900,
                  cursor: 'pointer',
                  background: profile?.soundOn ? '#22c55e' : '#64748b',
                  color: '#fff',
                  fontFamily: 'inherit',
                }}
              >
                {profile?.soundOn ? 'ON' : 'OFF'}
              </button>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '14px 0',
                borderBottom: '1px solid rgba(255,255,255,0.1)',
                fontSize: 20,
              }}
            >
              <span>Commander ID</span>
              <span style={{ color: '#ffd37a' }}>{profile?.playerId || '102938475'}</span>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '14px 0',
                borderBottom: '1px solid rgba(255,255,255,0.1)',
                fontSize: 20,
              }}
            >
              <span>Graphics Quality</span>
              <span style={{ color: '#38bdf8' }}>Ultra HD</span>
            </div>

            <button
              onClick={() => {
                soundSynth.uiClick();
                setShowSettings(false);
                onLogout();
              }}
              style={{
                width: '100%',
                height: 50,
                marginTop: 24,
                background: 'linear-gradient(180deg, #b91c1c, #7f1d1d)',
                border: '1px solid #ef4444',
                borderRadius: 8,
                color: '#fff',
                fontSize: 20,
                fontWeight: 700,
                cursor: 'pointer',
                fontFamily: 'inherit',
                letterSpacing: '0.04em',
              }}
            >
              LOGOUT
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
