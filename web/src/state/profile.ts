import { useSyncExternalStore } from 'react';

// ------------------------------------------------------------
// Player profile (guest account) - saved in localStorage.
// Later you can replace this with a real server login.
// ------------------------------------------------------------

export interface BundleItem { id: string; slot: string; name: string; icon: string }

export const BEGINNER_BUNDLE = {
  name: 'Beginner Bundle',
  items: [
    { id: 'cap', slot: 'Head', name: 'Recruit Cap', icon: '🧢' },
    { id: 'vest', slot: 'Body', name: 'Recruit Vest', icon: '🦺' },
    { id: 'pants', slot: 'Legs', name: 'Field Pants', icon: '👖' },
    { id: 'boots', slot: 'Feet', name: 'Combat Boots', icon: '🥾' },
  ] as BundleItem[],
  gold: 2500,
  gems: 100,
};

export interface Profile {
  playerId: string;
  name: string;
  level: number;
  xp: number;
  xpToNext: number;
  gold: number;
  gems: number;
  bundleClaimed: boolean;
  equipped: string[];
  soundOn: boolean;
  createdAt: number;
}

const KEY = 'realms_profile_v1';

const load = (): Profile | null => {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Profile) : null;
  } catch {
    return null;
  }
};

let state: Profile | null = load();
const listeners = new Set<() => void>();

const commit = (next: Profile | null) => {
  state = next;
  try {
    if (next) localStorage.setItem(KEY, JSON.stringify(next));
    else localStorage.removeItem(KEY);
  } catch {
    /* storage may be blocked - ignore */
  }
  listeners.forEach((l) => l());
};

const rand = (n: number) => Math.floor(Math.random() * 10 ** n).toString().padStart(n, '0');

export const profileStore = {
  get: () => state,
  subscribe: (l: () => void) => {
    listeners.add(l);
    return () => { listeners.delete(l); };
  },

  /** Create a fresh guest account (new players start with a little gold/gems). */
  createGuest() {
    commit({
      playerId: '1' + rand(9),
      name: 'Guest_' + rand(4),
      level: 1,
      xp: 0,
      xpToNext: 100,
      gold: 500,
      gems: 50,
      bundleClaimed: false,
      equipped: [],
      soundOn: true,
      createdAt: Date.now(),
    });
  },

  claimBundle() {
    if (!state || state.bundleClaimed) return;
    commit({
      ...state,
      bundleClaimed: true,
      gold: state.gold + BEGINNER_BUNDLE.gold,
      gems: state.gems + BEGINNER_BUNDLE.gems,
      equipped: BEGINNER_BUNDLE.items.map((i) => i.id),
    });
  },

  setSound(on: boolean) {
    if (state) commit({ ...state, soundOn: on });
  },

  addCurrency(gold: number, gems: number) {
    if (state) commit({ ...state, gold: state.gold + gold, gems: state.gems + gems });
  },

  resetGuest() {
    commit(null);
  },
};

export const useProfile = () => useSyncExternalStore(profileStore.subscribe, profileStore.get);
