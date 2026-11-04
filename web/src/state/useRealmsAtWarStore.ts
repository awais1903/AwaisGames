import { useSyncExternalStore } from 'react';

export type ScreenType =
  | 'OVERVIEW_4PANEL'
  | 'MAIN_MENU'
  | 'MULTIPLAYER'
  | 'CREATE_MATCH'
  | 'FREE_BATTLE_SETUP'
  | 'ROOM'
  | 'PLAYING';

interface RealmsAtWarState {
  screen: ScreenType;
  setScreen: (newScreen: ScreenType) => void;
  playerFaction: string;
  setPlayerFaction: (faction: string) => void;
}

let screen: ScreenType = 'OVERVIEW_4PANEL';
let playerFaction = 'MODERN_HUMAN';
const listeners = new Set<() => void>();

const notify = () => listeners.forEach((l) => l());

export const realmsAtWarStore = {
  getState: (): RealmsAtWarState => ({
    screen,
    setScreen: (newScreen: ScreenType) => {
      screen = newScreen;
      notify();
    },
    playerFaction,
    setPlayerFaction: (faction: string) => {
      playerFaction = faction;
      notify();
    },
  }),
  subscribe: (l: () => void) => {
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  },
};

export const useRealmsAtWarStore = Object.assign(
  () => useSyncExternalStore(realmsAtWarStore.subscribe, realmsAtWarStore.getState),
  { getState: realmsAtWarStore.getState }
);
