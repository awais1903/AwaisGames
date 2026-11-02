import { create } from 'zustand';
import {
  FactionType,
  GameScreenMode,
  DifficultyLevel,
  CustomDifficultySettings,
  CampaignMission,
  TechNode,
  SaveSlot,
} from '../types/realmsAtWar';
import { CAMPAIGN_MISSIONS } from '../game/rts/campaignDatabase';
import { TECH_TREE_DATABASE } from '../game/rts/techTreeDatabase';
import { rtsAudio } from '../game/rts/RTSAudio';

const DEFAULT_CUSTOM_DIFF: CustomDifficultySettings = {
  enemyHealthMultiplier: 1.0,
  enemyDamageMultiplier: 1.0,
  reinforcementFrequency: 25,
  resourceAbundance: 1.0,
  barrierPowerMultiplier: 1.0,
  startingArmyMultiplier: 1.0,
};

interface RealmsAtWarState {
  screen: GameScreenMode;
  playerFaction: FactionType;
  difficulty: DifficultyLevel;
  customDifficulty: CustomDifficultySettings;
  activeMissionIndex: number;
  missions: CampaignMission[];
  techNodes: TechNode[];
  saveSlots: SaveSlot[];
  isSoundEnabled: boolean;
  masterVolume: number;

  // Actions
  setScreen: (screen: GameScreenMode) => void;
  setPlayerFaction: (faction: FactionType) => void;
  setDifficulty: (diff: DifficultyLevel) => void;
  updateCustomDifficulty: (settings: Partial<CustomDifficultySettings>) => void;
  setActiveMissionIndex: (index: number) => void;
  completeCurrentMission: () => void;
  unlockTechNode: (nodeId: string) => boolean;
  toggleSound: () => void;
  setMasterVolume: (vol: number) => void;
  saveGameToSlot: (slotId: number, name?: string) => void;
  loadGameFromSlot: (slotId: number) => boolean;
}

export const useRealmsAtWarStore = create<RealmsAtWarState>((set, get) => ({
  screen: 'MAIN_MENU',
  playerFaction: 'MODERN_HUMAN',
  difficulty: 'NORMAL',
  customDifficulty: { ...DEFAULT_CUSTOM_DIFF },
  activeMissionIndex: 0,
  missions: [...CAMPAIGN_MISSIONS],
  techNodes: [...TECH_TREE_DATABASE],
  saveSlots: [
    {
      slotId: 1,
      saveName: 'Campaign Slot 1 (Auto)',
      timestamp: Date.now(),
      faction: 'MODERN_HUMAN',
      difficulty: 'NORMAL',
      currentMissionIndex: 0,
      modernResources: { credits: 1500, fuel: 500, ammo: 700, materials: 900, researchPoints: 200, supplyUsed: 0, supplyCap: 100 },
      fantasyResources: { gold: 1500, mana: 900, crystals: 500, relics: 150, treeEnergy: 1200, supplyUsed: 0, supplyCap: 100 },
      unlockedTechIds: ['modern_ballistics_1'],
    },
    {
      slotId: 2,
      saveName: 'Empty Save Slot 2',
      timestamp: 0,
      faction: 'FANTASY_CIVILIZATION',
      difficulty: 'HARD',
      currentMissionIndex: 0,
      modernResources: { credits: 0, fuel: 0, ammo: 0, materials: 0, researchPoints: 0, supplyUsed: 0, supplyCap: 100 },
      fantasyResources: { gold: 0, mana: 0, crystals: 0, relics: 0, treeEnergy: 0, supplyUsed: 0, supplyCap: 100 },
      unlockedTechIds: [],
    },
    {
      slotId: 3,
      saveName: 'Empty Save Slot 3',
      timestamp: 0,
      faction: 'MODERN_HUMAN',
      difficulty: 'APOCALYPSE',
      currentMissionIndex: 0,
      modernResources: { credits: 0, fuel: 0, ammo: 0, materials: 0, researchPoints: 0, supplyUsed: 0, supplyCap: 100 },
      fantasyResources: { gold: 0, mana: 0, crystals: 0, relics: 0, treeEnergy: 0, supplyUsed: 0, supplyCap: 100 },
      unlockedTechIds: [],
    },
  ],
  isSoundEnabled: true,
  masterVolume: 0.8,

  setScreen: (screen) => {
    rtsAudio.playUiClick();
    set({ screen });
  },

  setPlayerFaction: (faction) => {
    rtsAudio.playUiClick();
    set({ playerFaction: faction });
  },

  setDifficulty: (diff) => {
    rtsAudio.playUiClick();
    set({ difficulty: diff });
  },

  updateCustomDifficulty: (settings) => {
    set({ customDifficulty: { ...get().customDifficulty, ...settings } });
  },

  setActiveMissionIndex: (index) => {
    set({ activeMissionIndex: index });
  },

  completeCurrentMission: () => {
    const missions = [...get().missions];
    const idx = get().activeMissionIndex;
    if (missions[idx]) {
      missions[idx].isCompleted = true;
    }
    set({ missions });
  },

  unlockTechNode: (nodeId) => {
    const nodes = [...get().techNodes];
    const node = nodes.find((n) => n.id === nodeId);
    if (!node || node.isUnlocked) return false;

    // Check prerequisites
    if (node.requiresNodeId) {
      const prereq = nodes.find((n) => n.id === node.requiresNodeId);
      if (!prereq || !prereq.isUnlocked) return false;
    }

    node.isUnlocked = true;
    rtsAudio.playMagicSpell();
    set({ techNodes: nodes });
    return true;
  },

  toggleSound: () => {
    const next = !get().isSoundEnabled;
    rtsAudio.soundEnabled = next;
    set({ isSoundEnabled: next });
  },

  setMasterVolume: (vol) => {
    rtsAudio.masterVolume = vol;
    set({ masterVolume: vol });
  },

  saveGameToSlot: (slotId, name) => {
    const slots = [...get().saveSlots];
    const slotIdx = slots.findIndex((s) => s.slotId === slotId);
    if (slotIdx !== -1) {
      slots[slotIdx] = {
        slotId,
        saveName: name || `Campaign ${get().playerFaction === 'MODERN_HUMAN' ? 'Modern' : 'Fantasy'} - Mission ${get().activeMissionIndex + 1}`,
        timestamp: Date.now(),
        faction: get().playerFaction,
        difficulty: get().difficulty,
        currentMissionIndex: get().activeMissionIndex,
        modernResources: { credits: 2400, fuel: 800, ammo: 1200, materials: 1400, researchPoints: 400, supplyUsed: 20, supplyCap: 100 },
        fantasyResources: { gold: 2400, mana: 1500, crystals: 800, relics: 300, treeEnergy: 1800, supplyUsed: 20, supplyCap: 100 },
        unlockedTechIds: get().techNodes.filter((t) => t.isUnlocked).map((t) => t.id),
      };
      set({ saveSlots: slots });
      rtsAudio.playCannon();
    }
  },

  loadGameFromSlot: (slotId) => {
    const slot = get().saveSlots.find((s) => s.slotId === slotId);
    if (!slot || slot.timestamp === 0) return false;

    set({
      playerFaction: slot.faction,
      difficulty: slot.difficulty,
      activeMissionIndex: slot.currentMissionIndex,
      screen: 'RTS_BATTLE',
    });
    rtsAudio.playMagicSpell();
    return true;
  },
}));
