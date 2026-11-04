import { useSyncExternalStore } from 'react';
import { profileStore } from './profile';
import { soundSynth } from '../game/audio/SoundSynth';

export interface DailyMission {
  id: string;
  title: string;
  description: string;
  icon: string;
  progress: number;
  maxProgress: number;
  rewardGold: number;
  rewardGems: number;
  rewardXp: number;
  claimed: boolean;
  category: 'combat' | 'social' | 'growth';
}

interface MilestoneReward {
  pointsNeeded: number;
  rewardGold: number;
  rewardGems: number;
  claimed: boolean;
}

interface MissionsState {
  missions: DailyMission[];
  milestones: MilestoneReward[];
  lastResetDay: string;
}

const STORAGE_KEY = 'realms_daily_missions_v1';

const getTodayKey = () => new Date().toISOString().slice(0, 10);

const INITIAL_MISSIONS: DailyMission[] = [
  {
    id: 'daily_login',
    title: 'Daily Muster',
    description: 'Log into Realms at War and report to headquarters.',
    icon: '🎖️',
    progress: 1,
    maxProgress: 1,
    rewardGold: 500,
    rewardGems: 30,
    rewardXp: 50,
    claimed: false,
    category: 'growth',
  },
  {
    id: 'play_match',
    title: 'Frontline Skirmish',
    description: 'Join and fight 1 battle in Conquest or Domination mode.',
    icon: '⚔️',
    progress: 1,
    maxProgress: 1,
    rewardGold: 750,
    rewardGems: 25,
    rewardXp: 80,
    claimed: false,
    category: 'combat',
  },
  {
    id: 'send_chat',
    title: 'War Council Comm',
    description: 'Coordinate strategy by sending messages in Room Chat.',
    icon: '💬',
    progress: 3,
    maxProgress: 3,
    rewardGold: 400,
    rewardGems: 15,
    rewardXp: 40,
    claimed: false,
    category: 'social',
  },
  {
    id: 'choose_faction',
    title: 'Declare Allegiance',
    description: 'Choose between Modern Humans or Fantasy Realm in Create Match.',
    icon: '🦅',
    progress: 1,
    maxProgress: 1,
    rewardGold: 600,
    rewardGems: 20,
    rewardXp: 60,
    claimed: false,
    category: 'growth',
  },
  {
    id: 'explore_maps',
    title: 'Tactical Recon',
    description: 'Scout Ruined Fortress or Lost Kingdom maps in the lobby.',
    icon: '🗺️',
    progress: 2,
    maxProgress: 3,
    rewardGold: 450,
    rewardGems: 20,
    rewardXp: 45,
    claimed: false,
    category: 'combat',
  },
  {
    id: 'victory_march',
    title: 'Dominion Champion',
    description: 'Achieve total realm dominance in a 16-player lobby match.',
    icon: '👑',
    progress: 1,
    maxProgress: 2,
    rewardGold: 1000,
    rewardGems: 50,
    rewardXp: 120,
    claimed: false,
    category: 'combat',
  },
];

const INITIAL_MILESTONES: MilestoneReward[] = [
  { pointsNeeded: 20, rewardGold: 500, rewardGems: 20, claimed: false },
  { pointsNeeded: 50, rewardGold: 1000, rewardGems: 40, claimed: false },
  { pointsNeeded: 80, rewardGold: 1800, rewardGems: 75, claimed: false },
  { pointsNeeded: 100, rewardGold: 3000, rewardGems: 120, claimed: false },
];

const loadState = (): MissionsState => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as MissionsState;
      if (parsed.lastResetDay === getTodayKey() && parsed.missions?.length) {
        return parsed;
      }
    }
  } catch {
    /* ignore */
  }
  return {
    missions: INITIAL_MISSIONS,
    milestones: INITIAL_MILESTONES,
    lastResetDay: getTodayKey(),
  };
};

let state: MissionsState = loadState();
const listeners = new Set<() => void>();

const saveAndNotify = () => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l());
};

export const missionsStore = {
  getState: () => state,
  subscribe: (l: () => void) => {
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  },

  claimMission: (id: string): { gold: number; gems: number; xp: number } | null => {
    const m = state.missions.find((x) => x.id === id);
    if (!m || m.claimed || m.progress < m.maxProgress) return null;

    state = {
      ...state,
      missions: state.missions.map((x) =>
        x.id === id ? { ...x, claimed: true } : x
      ),
    };

    profileStore.addCurrency(m.rewardGold, m.rewardGems);
    soundSynth.levelUp();
    saveAndNotify();
    return { gold: m.rewardGold, gems: m.rewardGems, xp: m.rewardXp };
  },

  claimMilestone: (pointsNeeded: number): { gold: number; gems: number } | null => {
    const ms = state.milestones.find((x) => x.pointsNeeded === pointsNeeded);
    if (!ms || ms.claimed) return null;

    state = {
      ...state,
      milestones: state.milestones.map((x) =>
        x.pointsNeeded === pointsNeeded ? { ...x, claimed: true } : x
      ),
    };

    profileStore.addCurrency(ms.rewardGold, ms.rewardGems);
    soundSynth.levelUp();
    saveAndNotify();
    return { gold: ms.rewardGold, gems: ms.rewardGems };
  },

  incrementProgress: (id: string, amount = 1) => {
    state = {
      ...state,
      missions: state.missions.map((m) =>
        m.id === id
          ? { ...m, progress: Math.min(m.maxProgress, m.progress + amount) }
          : m
      ),
    };
    saveAndNotify();
  },

  resetAll: () => {
    state = {
      missions: INITIAL_MISSIONS,
      milestones: INITIAL_MILESTONES,
      lastResetDay: getTodayKey(),
    };
    saveAndNotify();
  },
};

export const useMissionsStore = () =>
  useSyncExternalStore(missionsStore.subscribe, missionsStore.getState);
