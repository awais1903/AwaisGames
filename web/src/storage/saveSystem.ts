import {
  SaveData,
  PlayerStats,
  Currencies,
  ArmyUnitConfig,
  Territory,
  CustomHudLayout,
  HeroCharacter,
  GameEvent,
} from '../types/game';

const DB_NAME = 'PortalDominionDB';
const DB_VERSION = 2;
const STORE_NAME = 'saveState';
const LOCAL_STORAGE_KEY = 'portal_dominion_save_v2';

export const DEFAULT_PLAYER_STATS: PlayerStats = {
  level: 1,
  xp: 0,
  xpToNextLevel: 100,
  hp: 250,
  maxHp: 250,
  stamina: 100,
  maxStamina: 100,
  mana: 80,
  maxMana: 80,
  attackPower: 35,
  defense: 15,
  moveSpeed: 7.5,
  characterClass: 'CYBER_PALADIN',
  armorColor: '#2563eb',
  activeCharacterId: 'hero_kai',
};

export const DEFAULT_CURRENCIES: Currencies = {
  coins: 1200,
  gems: 60,
  manaStones: 80,
};

export const DEFAULT_HUD_LAYOUT: CustomHudLayout = {
  joystick: { id: 'joystick', label: 'Thumbstick', x: 12, y: 78, size: 90, opacity: 0.85 },
  attack: { id: 'attack', label: 'Attack', x: 86, y: 80, size: 75, opacity: 0.95 },
  block: { id: 'block', label: 'Shield Block', x: 73, y: 82, size: 56, opacity: 0.85 },
  dash: { id: 'dash', label: 'Dash', x: 79, y: 64, size: 54, opacity: 0.85 },
  jump: { id: 'jump', label: 'Jump', x: 91, y: 62, size: 54, opacity: 0.85 },
  command: { id: 'command', label: 'Squad Order', x: 67, y: 66, size: 50, opacity: 0.85 },
};

export const DEFAULT_HEROES: HeroCharacter[] = [
  {
    id: 'hero_kai',
    name: 'KAI',
    title: 'Cyber Paladin Commander',
    classType: 'CYBER_PALADIN',
    skillName: 'Aegis Barrier',
    skillDesc: 'Reduces damage taken by 80% while shielding and grants squad 20% bonus resistance.',
    level: 1,
    maxLevel: 10,
    trainingCostCoins: 150,
    trainingCostMana: 20,
    unlocked: true,
    armorColor: '#2563eb',
    weaponType: 'PLASMA_SWORD',
    bonusHp: 40,
    bonusAttack: 12,
    bonusSpeed: 0.4,
    quote: 'Steel and plasma stand unwavering before the dimensional abyss!',
  },
  {
    id: 'hero_aelia',
    name: 'AELIA',
    title: 'Astral Sorceress',
    classType: 'WARLOCK_COMMANDER',
    skillName: 'Dimensional Surge',
    skillDesc: 'Surges astral mana stones to deal area-of-effect elemental burst damage to surrounding enemies.',
    level: 1,
    maxLevel: 10,
    trainingCostCoins: 200,
    trainingCostMana: 40,
    unlocked: true,
    armorColor: '#9333ea',
    weaponType: 'RUNIC_STAFF',
    bonusHp: 20,
    bonusAttack: 24,
    bonusSpeed: 0.6,
    quote: 'The arcane runes of Valkaria whisper of endless conquest.',
  },
  {
    id: 'hero_draven',
    name: 'DRAVEN',
    title: 'Chrono Rift Stalker',
    classType: 'DIMENSIONAL_RANGER',
    skillName: 'Temporal Blink',
    skillDesc: 'Instantly teleports forward with dimensional invulnerability, resetting attack cadence.',
    level: 1,
    maxLevel: 10,
    trainingCostCoins: 350,
    trainingCostMana: 60,
    unlocked: false,
    unlockCostCoins: 800,
    unlockCostGems: 40,
    armorColor: '#06b6d4',
    weaponType: 'VOID_BLASTER',
    bonusHp: 15,
    bonusAttack: 30,
    bonusSpeed: 1.2,
    quote: 'By the time they hear the dimensional sonic crack, the battle is over.',
  },
  {
    id: 'hero_ignis',
    name: 'IGNIS',
    title: 'Dragon Lord Valkar',
    classType: 'CYBER_PALADIN',
    skillName: 'Crimson Dragon Breath',
    skillDesc: 'Ignites the battlefield with ancient dragon flame that pierces both kinetic and energy shields.',
    level: 1,
    maxLevel: 10,
    trainingCostCoins: 600,
    trainingCostMana: 120,
    unlocked: false,
    unlockCostCoins: 2000,
    unlockCostGems: 100,
    armorColor: '#ef4444',
    weaponType: 'PLASMA_SWORD',
    bonusHp: 80,
    bonusAttack: 45,
    bonusSpeed: 0.8,
    quote: 'My blood burns with the fury of a thousand elder drakes!',
  },
];

export const DEFAULT_EVENTS: GameEvent[] = [
  {
    id: 'event_launch_welcome',
    title: 'Dimensional Launch Welcome Gift',
    badge: 'FREE GIFT',
    description: 'Claim your premier legion funding to immediately recruit squads and test custom HUD.',
    rewardCoins: 1000,
    rewardGems: 50,
    rewardMana: 50,
    claimed: false,
    tag: 'NEW',
  },
  {
    id: 'event_daily_day1',
    title: 'Day 1 Vanguard Supply Drop',
    badge: 'DAILY SUPPLY',
    description: 'Tactical rations and energy cells delivered directly from Sector 9 high command.',
    rewardCoins: 400,
    rewardGems: 15,
    rewardMana: 25,
    claimed: false,
    tag: 'DAILY',
  },
  {
    id: 'event_dragon_festival',
    title: 'Valkaria Dragon Awakening Festival',
    badge: 'LIMITED EVENT',
    description: 'Ancient mana leylines are overflowing. Claim astral stones to awaken Mythic Dragons.',
    rewardCoins: 600,
    rewardGems: 30,
    rewardMana: 100,
    claimed: false,
    tag: 'HOT',
  },
];

export const DEFAULT_ARMY: ArmyUnitConfig[] = [
  {
    id: 'fantasy_swordsman',
    name: 'Silverguard Footman',
    realm: 'FANTASY_REALM',
    type: 'MELEE',
    count: 3,
    maxCount: 15,
    costCoins: 80,
    costMana: 10,
    hp: 120,
    attack: 18,
    defense: 8,
    unlocked: true,
    description: 'Disciplined infantry wielding enchanted runeblades and steel shields.',
  },
  {
    id: 'modern_rifleman',
    name: 'Spec-Ops Vanguard',
    realm: 'MODERN_SECTOR',
    type: 'RANGED',
    count: 2,
    maxCount: 12,
    costCoins: 120,
    costMana: 0,
    hp: 90,
    attack: 26,
    defense: 5,
    unlocked: true,
    description: 'Tactical assault operative equipped with high-cadence plasma rifles.',
  },
  {
    id: 'fantasy_magister',
    name: 'Astral Sorcerer',
    realm: 'FANTASY_REALM',
    type: 'RANGED',
    count: 1,
    maxCount: 8,
    costCoins: 180,
    costMana: 40,
    hp: 80,
    attack: 38,
    defense: 4,
    unlocked: true,
    description: 'Weaver of celestial mana bolts that bypass heavy physical armor.',
  },
  {
    id: 'modern_heavy_mech',
    name: 'Goliath War-Mech',
    realm: 'MODERN_SECTOR',
    type: 'HEAVY',
    count: 0,
    maxCount: 4,
    costCoins: 450,
    costMana: 0,
    hp: 380,
    attack: 55,
    defense: 25,
    unlocked: false,
    description: 'Twin-cannoned hydraulic walker capable of overwhelming enemy frontlines.',
  },
  {
    id: 'fantasy_dragon',
    name: 'Crimson Flame Drake',
    realm: 'FANTASY_REALM',
    type: 'MYTHIC',
    count: 0,
    maxCount: 2,
    costCoins: 1000,
    costMana: 150,
    hp: 650,
    attack: 90,
    defense: 35,
    unlocked: false,
    description: 'Ancient apex predator summoned through dimensional breach tears.',
  },
];

export const DEFAULT_TERRITORIES: Territory[] = [
  {
    id: 'realm_valkaria',
    name: 'Valkaria Citadel Outpost',
    realm: 'FANTASY_REALM',
    status: 'CONTROLLED',
    difficulty: 1,
    coinsPerMin: 15,
    manaPerMin: 8,
    description: 'Ancient gateway valley where mystical energy surges naturally.',
    enemyFaction: 'Rebel High-Elves',
    recommendedPower: 50,
  },
  {
    id: 'realm_sunken_runes',
    name: 'Sunken Runic Sanctum',
    realm: 'FANTASY_REALM',
    status: 'CONQUERABLE',
    difficulty: 2,
    coinsPerMin: 35,
    manaPerMin: 25,
    description: 'Flooded ancient temple brimming with untapped mana rifts.',
    enemyFaction: 'Abyssal Golems',
    recommendedPower: 120,
  },
  {
    id: 'modern_district_9',
    name: 'Sector 9 Power Grid',
    realm: 'MODERN_SECTOR',
    status: 'CONQUERABLE',
    difficulty: 2,
    coinsPerMin: 50,
    manaPerMin: 5,
    description: 'High-voltage automated factory district powering military drones.',
    enemyFaction: 'Corrupt AI Syndicate',
    recommendedPower: 140,
  },
  {
    id: 'modern_apex_core',
    name: 'Apex Spire Command',
    realm: 'MODERN_SECTOR',
    status: 'LOCKED',
    difficulty: 4,
    coinsPerMin: 90,
    manaPerMin: 15,
    description: 'Skyscraper military headquarters guarding the Dimensional Disruptor.',
    enemyFaction: 'Cyber Hegemony',
    recommendedPower: 260,
  },
  {
    id: 'realm_wyrm_crag',
    name: 'Wyrmtooth Caldera',
    realm: 'FANTASY_REALM',
    status: 'LOCKED',
    difficulty: 5,
    coinsPerMin: 120,
    manaPerMin: 80,
    description: 'Molten volcanic peak where ancient dragons breed.',
    enemyFaction: 'Elder Fire Drakes',
    recommendedPower: 380,
  },
];

class SaveSystem {
  private db: IDBDatabase | null = null;
  private isSupported: boolean = typeof window !== 'undefined' && 'indexedDB' in window;

  public async init(): Promise<void> {
    if (!this.isSupported) return;

    return new Promise((resolve) => {
      try {
        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onupgradeneeded = (event) => {
          const db = (event.target as IDBOpenDBRequest).result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME);
          }
        };

        request.onsuccess = (event) => {
          this.db = (event.target as IDBOpenDBRequest).result;
          resolve();
        };

        request.onerror = () => {
          console.warn('IndexedDB failed to open, falling back to LocalStorage');
          resolve();
        };
      } catch (e) {
        console.warn('IndexedDB init error:', e);
        resolve();
      }
    });
  }

  public async save(data: SaveData): Promise<boolean> {
    const serialized = JSON.stringify(data);

    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, serialized);
    } catch (e) {
      console.warn('LocalStorage save failed:', e);
    }

    if (!this.db) return true;

    return new Promise((resolve) => {
      try {
        const tx = this.db!.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        store.put(data, 'current_save');
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch (err) {
        console.error('Error in save to IndexedDB:', err);
        resolve(false);
      }
    });
  }

  public async load(): Promise<SaveData | null> {
    if (this.db) {
      try {
        const fromDb = await new Promise<SaveData | null>((resolve) => {
          const tx = this.db!.transaction(STORE_NAME, 'readonly');
          const store = tx.objectStore(STORE_NAME);
          const req = store.get('current_save');
          req.onsuccess = () => resolve(req.result || null);
          req.onerror = () => resolve(null);
        });

        if (fromDb) return fromDb;
      } catch (err) {
        console.warn('Failed to load from IndexedDB:', err);
      }
    }

    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (raw) {
        return JSON.parse(raw) as SaveData;
      }
    } catch (err) {
      console.warn('Failed to parse from localStorage:', err);
    }

    return null;
  }
}

export const saveSystem = new SaveSystem();
