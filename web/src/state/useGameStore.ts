import { create } from 'zustand';
import {
  GameScreen,
  RealmType,
  ArmyCommand,
  PlayerStats,
  Currencies,
  ArmyUnitConfig,
  Territory,
  SaveData,
  CustomHudLayout,
  HeroCharacter,
  GameEvent,
} from '../types/game';
import {
  saveSystem,
  DEFAULT_PLAYER_STATS,
  DEFAULT_CURRENCIES,
  DEFAULT_ARMY,
  DEFAULT_TERRITORIES,
  DEFAULT_HUD_LAYOUT,
  DEFAULT_HEROES,
  DEFAULT_EVENTS,
} from '../storage/saveSystem';
import { soundSynth } from '../game/audio/SoundSynth';

interface GameState {
  currentScreen: GameScreen;
  activeRealm: RealmType;
  stats: PlayerStats;
  currencies: Currencies;
  army: ArmyUnitConfig[];
  territories: Territory[];
  activeCommand: ArmyCommand;
  soundEnabled: boolean;
  portalNearby: boolean;
  selectedTerritory: Territory | null;
  defeatedEnemiesCount: number;

  // Free Fire Style Systems
  hudLayout: CustomHudLayout;
  heroes: HeroCharacter[];
  events: GameEvent[];

  // Actions
  setScreen: (screen: GameScreen) => void;
  setRealm: (realm: RealmType) => void;
  setActiveCommand: (cmd: ArmyCommand) => void;
  cycleActiveCommand: () => void;
  setPortalNearby: (nearby: boolean) => void;
  setSelectedTerritory: (terr: Territory | null) => void;
  toggleSound: () => void;

  // Custom HUD
  updateHudLayout: (layout: CustomHudLayout) => void;

  // Character Training & Buy
  setActiveHero: (heroId: string) => void;
  trainHero: (heroId: string) => boolean;
  unlockHero: (heroId: string) => boolean;

  // Events
  claimEventReward: (eventId: string) => boolean;

  // Progression & Economy
  addXp: (amount: number) => void;
  earnCurrencies: (coins: number, gems: number, manaStones: number) => void;
  spendCurrencies: (coins: number, gems: number, manaStones: number) => boolean;
  recruitUnit: (unitId: string) => boolean;
  conquerCurrentTerritory: (territoryId: string) => void;
  updateStats: (partial: Partial<PlayerStats>) => void;
  enemyDefeatedReward: () => void;

  // Save / Load
  initializeFromStorage: () => Promise<void>;
  saveCurrentState: () => Promise<void>;
}

export const useGameStore = create<GameState>((set, get) => ({
  currentScreen: 'LOADING',
  activeRealm: 'FANTASY_REALM',
  stats: { ...DEFAULT_PLAYER_STATS },
  currencies: { ...DEFAULT_CURRENCIES },
  army: [...DEFAULT_ARMY],
  territories: [...DEFAULT_TERRITORIES],
  activeCommand: 'FOLLOW',
  soundEnabled: true,
  portalNearby: false,
  selectedTerritory: null,
  defeatedEnemiesCount: 0,

  hudLayout: { ...DEFAULT_HUD_LAYOUT },
  heroes: [...DEFAULT_HEROES],
  events: [...DEFAULT_EVENTS],

  setScreen: (screen) => {
    soundSynth.uiClick();
    set({ currentScreen: screen });
  },

  setRealm: (realm) => {
    set({ activeRealm: realm });
    get().saveCurrentState();
  },

  setActiveCommand: (cmd) => {
    soundSynth.uiClick();
    set({ activeCommand: cmd });
  },

  cycleActiveCommand: () => {
    const commands: ArmyCommand[] = ['FOLLOW', 'CHARGE', 'GUARD', 'HOLD'];
    const current = get().activeCommand;
    const nextIdx = (commands.indexOf(current) + 1) % commands.length;
    soundSynth.uiClick();
    set({ activeCommand: commands[nextIdx] });
  },

  setPortalNearby: (nearby) => set({ portalNearby: nearby }),

  setSelectedTerritory: (terr) => set({ selectedTerritory: terr }),

  toggleSound: () => {
    const next = !get().soundEnabled;
    soundSynth.enabled = next;
    set({ soundEnabled: next });
  },

  updateHudLayout: (layout) => {
    set({ hudLayout: layout });
    get().saveCurrentState();
  },

  setActiveHero: (heroId) => {
    const hero = get().heroes.find((h) => h.id === heroId);
    if (!hero || !hero.unlocked) return;

    const currentStats = { ...get().stats };
    currentStats.activeCharacterId = heroId;
    currentStats.characterClass = hero.classType;
    currentStats.armorColor = hero.armorColor;
    currentStats.attackPower = 35 + hero.bonusAttack;
    currentStats.maxHp = 250 + hero.bonusHp;
    currentStats.hp = currentStats.maxHp;
    currentStats.moveSpeed = 7.5 + hero.bonusSpeed;

    set({ stats: currentStats });
    get().saveCurrentState();
  },

  trainHero: (heroId) => {
    const heroes = [...get().heroes];
    const hero = heroes.find((h) => h.id === heroId);
    if (!hero || hero.level >= hero.maxLevel) return false;

    if (get().spendCurrencies(hero.trainingCostCoins, 0, hero.trainingCostMana)) {
      hero.level += 1;
      hero.bonusHp += 15;
      hero.bonusAttack += 6;
      hero.bonusSpeed += 0.2;
      hero.trainingCostCoins = Math.round(hero.trainingCostCoins * 1.5);
      hero.trainingCostMana = Math.round(hero.trainingCostMana * 1.4);

      set({ heroes });

      // If active hero, apply stat buffs immediately
      if (get().stats.activeCharacterId === heroId) {
        get().setActiveHero(heroId);
      }
      get().saveCurrentState();
      return true;
    }
    return false;
  },

  unlockHero: (heroId) => {
    const heroes = [...get().heroes];
    const hero = heroes.find((h) => h.id === heroId);
    if (!hero || hero.unlocked) return false;

    const costCoins = hero.unlockCostCoins || 0;
    const costGems = hero.unlockCostGems || 0;

    if (get().spendCurrencies(costCoins, costGems, 0)) {
      hero.unlocked = true;
      set({ heroes });
      get().setActiveHero(heroId);
      get().saveCurrentState();
      return true;
    }
    return false;
  },

  claimEventReward: (eventId) => {
    const events = [...get().events];
    const ev = events.find((e) => e.id === eventId);
    if (!ev || ev.claimed) return false;

    ev.claimed = true;
    get().earnCurrencies(ev.rewardCoins, ev.rewardGems, ev.rewardMana);
    set({ events });
    get().saveCurrentState();
    return true;
  },

  addXp: (amount) => {
    const currentStats = { ...get().stats };
    currentStats.xp += amount;

    if (currentStats.xp >= currentStats.xpToNextLevel) {
      currentStats.xp -= currentStats.xpToNextLevel;
      currentStats.level += 1;
      currentStats.xpToNextLevel = Math.round(currentStats.xpToNextLevel * 1.4);
      currentStats.maxHp += 30;
      currentStats.hp = currentStats.maxHp;
      currentStats.attackPower += 6;
      currentStats.defense += 3;
      currentStats.maxMana += 15;
      currentStats.mana = currentStats.maxMana;
      soundSynth.levelUp();
    }

    set({ stats: currentStats });
    get().saveCurrentState();
  },

  earnCurrencies: (coins, gems, manaStones) => {
    const c = { ...get().currencies };
    c.coins += coins;
    c.gems += gems;
    c.manaStones += manaStones;
    set({ currencies: c });
    get().saveCurrentState();
  },

  spendCurrencies: (coins, gems, manaStones) => {
    const c = { ...get().currencies };
    if (c.coins >= coins && c.gems >= gems && c.manaStones >= manaStones) {
      c.coins -= coins;
      c.gems -= gems;
      c.manaStones -= manaStones;
      set({ currencies: c });
      get().saveCurrentState();
      return true;
    }
    return false;
  },

  recruitUnit: (unitId) => {
    const army = [...get().army];
    const unit = army.find((u) => u.id === unitId);
    if (!unit) return false;

    if (unit.count >= unit.maxCount) return false;
    if (get().spendCurrencies(unit.costCoins, 0, unit.costMana)) {
      unit.count += 1;
      soundSynth.levelUp();
      set({ army });
      get().saveCurrentState();
      return true;
    }
    return false;
  },

  conquerCurrentTerritory: (territoryId) => {
    const territories = get().territories.map((t) => {
      if (t.id === territoryId) {
        return { ...t, status: 'CONTROLLED' as const };
      }
      return t;
    });

    const nextLocked = territories.find((t) => t.status === 'LOCKED');
    if (nextLocked) {
      nextLocked.status = 'CONQUERABLE';
    }

    set({ territories });
    get().earnCurrencies(350, 15, 60);
    get().addXp(220);
    soundSynth.levelUp();
    get().saveCurrentState();
  },

  updateStats: (partial) => {
    set({ stats: { ...get().stats, ...partial } });
  },

  enemyDefeatedReward: () => {
    const count = get().defeatedEnemiesCount + 1;
    set({ defeatedEnemiesCount: count });
    get().earnCurrencies(30, Math.random() < 0.25 ? 1 : 0, 8);
    get().addXp(40);
  },

  initializeFromStorage: async () => {
    await saveSystem.init();
    const loaded = await saveSystem.load();
    if (loaded) {
      set({
        stats: loaded.stats || DEFAULT_PLAYER_STATS,
        currencies: loaded.currencies || DEFAULT_CURRENCIES,
        army: loaded.army || DEFAULT_ARMY,
        territories: loaded.territories || DEFAULT_TERRITORIES,
        activeRealm: loaded.activeRealm || 'FANTASY_REALM',
        hudLayout: loaded.hudLayout || DEFAULT_HUD_LAYOUT,
        heroes: loaded.heroes || DEFAULT_HEROES,
        events: loaded.events || DEFAULT_EVENTS,
      });
    }
  },

  saveCurrentState: async () => {
    const state = get();
    const data: SaveData = {
      version: 2,
      stats: state.stats,
      currencies: state.currencies,
      army: state.army,
      territories: state.territories,
      unlockedDragons: [],
      activeRealm: state.activeRealm,
      hudLayout: state.hudLayout,
      heroes: state.heroes,
      activeHeroId: state.stats.activeCharacterId,
      events: state.events,
      lastSaved: Date.now(),
    };
    await saveSystem.save(data);
  },
}));
