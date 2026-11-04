import { playClick, playClaim } from '../sfx';

export const soundSynth = {
  uiClick: () => {
    try {
      playClick();
    } catch {
      /* ignore */
    }
  },
  levelUp: () => {
    try {
      playClaim();
    } catch {
      /* ignore */
    }
  },
};
