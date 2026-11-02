import React, { useEffect } from 'react';
import { useRealmsAtWarStore } from './state/useRealmsAtWarStore';
import { useGameStore } from './state/useGameStore';

// Realms at War RTS Core Screens & Modals
import { CinematicLoadingScreen } from './components/raw/CinematicLoadingScreen';
import { MainMenuScreen } from './components/raw/MainMenuScreen';
import { CampaignSelectModal } from './components/raw/CampaignSelectModal';
import { RTSBattleScreen } from './components/raw/RTSBattleScreen';
import { FreeBattleModal } from './components/raw/FreeBattleModal';
import { BattleEditorModal } from './components/raw/BattleEditorModal';
import { EncyclopediaModal } from './components/raw/EncyclopediaModal';
import { TechTreeModal } from './components/raw/TechTreeModal';
import { SettingsModal } from './components/raw/SettingsModal';
import { SaveLoadModal } from './components/raw/SaveLoadModal';
import { ProgressionArmoryModal } from './components/raw/ProgressionArmoryModal';

// Free Fire 3D Commander Showcase & Custom HUD Modals
import { FreeFireLobby } from './components/FreeFireLobby';
import { GameCanvas } from './components/GameCanvas';
import { CustomHudEditorModal } from './components/CustomHudEditorModal';
import { EventsModal } from './components/EventsModal';
import { CharacterTrainingModal } from './components/CharacterTrainingModal';
import { ConquestMapModal } from './components/ConquestMapModal';
import { ArmyBarracksModal } from './components/ArmyBarracksModal';
import { CharacterCustomizerModal } from './components/CharacterCustomizerModal';
import { WarOracleModal } from './components/WarOracleModal';

export const App: React.FC = () => {
  const { screen: realmsScreen, setScreen } = useRealmsAtWarStore();
  const { currentScreen: lobbyScreen, initializeFromStorage } = useGameStore();

  useEffect(() => {
    initializeFromStorage();
  }, [initializeFromStorage]);

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}>
      {/* 1. Realms at War - Strategic RTS War & Split Menu System */}
      {(realmsScreen === 'MAIN_MENU' || realmsScreen === 'LOADING') && <MainMenuScreen />}
      {realmsScreen === 'CAMPAIGN_SELECT' && <CampaignSelectModal />}
      {realmsScreen === 'RTS_BATTLE' && <RTSBattleScreen />}
      {realmsScreen === 'FREE_BATTLE_SETUP' && <FreeBattleModal />}
      {realmsScreen === 'CUSTOM_BATTLE_EDITOR' && <BattleEditorModal />}
      {realmsScreen === 'ENCYCLOPEDIA' && <EncyclopediaModal />}
      {realmsScreen === 'TECH_TREES' && <TechTreeModal />}
      {realmsScreen === 'SETTINGS' && <SettingsModal />}
      {realmsScreen === 'SAVE_LOAD' && <SaveLoadModal />}
      {realmsScreen === 'PROGRESSION_ARMORY' && <ProgressionArmoryModal />}

      {/* 2. Free Fire 3D Commander Lobby, Custom HUD & Events Arena */}
      {realmsScreen === 'LOBBY_3D' && (
        <>
          {lobbyScreen === 'PLAYING' && <GameCanvas />}
          {lobbyScreen === 'MENU' && <FreeFireLobby />}
          {lobbyScreen === 'CUSTOM_HUD' && <CustomHudEditorModal />}
          {lobbyScreen === 'EVENTS' && <EventsModal />}
          {lobbyScreen === 'CHARACTER_TRAINING' && <CharacterTrainingModal />}
          {lobbyScreen === 'CONQUEST_MAP' && <ConquestMapModal />}
          {lobbyScreen === 'BARRACKS' && <ArmyBarracksModal />}
          {lobbyScreen === 'CUSTOMIZE' && <CharacterCustomizerModal />}
          {lobbyScreen === 'ORACLE' && <WarOracleModal />}
        </>
      )}

      {/* 3. Startup High-Quality Loading Screen Overlay (Circular Progress Bar & Smooth Fade-Out) */}
      {realmsScreen === 'LOADING' && (
        <CinematicLoadingScreen onComplete={() => setScreen('MAIN_MENU')} />
      )}
    </div>
  );
};

export default App;
