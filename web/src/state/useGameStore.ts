import { useSyncExternalStore } from 'react';
import { useRealmsAtWarStore } from './useRealmsAtWarStore';

interface GameState {
  currentScreen: string;
  setScreen: (screen: string) => void;
  initializeFromStorage: () => void;
}

let currentScreen = 'LOBBY';
const listeners = new Set<() => void>();

const notify = () => listeners.forEach((l) => l());

export const gameStore = {
  getState: (): GameState => ({
    currentScreen,
    setScreen: (screen: string) => {
      currentScreen = screen;
      notify();
      if (screen === 'PLAYING') {
        useRealmsAtWarStore.getState().setScreen('ROOM');
      } else if (screen === 'LOBBY') {
        useRealmsAtWarStore.getState().setScreen('MULTIPLAYER');
      }
    },
    initializeFromStorage: () => {},
  }),
  subscribe: (l: () => void) => {
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  },
};

export const useGameStore = Object.assign(
  () => useSyncExternalStore(gameStore.subscribe, gameStore.getState),
  { getState: gameStore.getState }
);
