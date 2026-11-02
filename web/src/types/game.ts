export type RealmType = 'FANTASY_REALM' | 'MODERN_SECTOR';

export type GameScreen = 
  | 'LOADING' 
  | 'MENU' 
  | 'PLAYING' 
  | 'CONQUEST_MAP' 
  | 'BARRACKS' 
  | 'CUSTOMIZE' 
  | 'ORACLE'
  | 'CUSTOM_HUD'
  | 'EVENTS'
  | 'CHARACTER_TRAINING';

export type ArmyCommand = 'FOLLOW' | 'CHARGE' | 'GUARD' | 'HOLD';

export interface PlayerStats {
  level: number;
  xp: number;
  xpToNextLevel: number;
  hp: number;
  maxHp: number;
  stamina: number;
  maxStamina: number;
  mana: number;
  maxMana: number;
  attackPower: number;
  defense: number;
  moveSpeed: number;
  characterClass: 'WARLOCK_COMMANDER' | 'CYBER_PALADIN' | 'DIMENSIONAL_RANGER';
  armorColor: string;
  activeCharacterId?: string;
}

export interface Currencies {
  coins: number;        // Gold coins for army recruitment & basic upgrades
  gems: number;         // Cyber tech gems for advanced tech & dimensional rifts
  manaStones: number;   // Astral mana stones for magical abilities & fantasy upgrades
}

export interface ArmyUnitConfig {
  id: string;
  name: string;
  realm: RealmType;
  type: 'MELEE' | 'RANGED' | 'HEAVY' | 'MYTHIC';
  count: number;
  maxCount: number;
  costCoins: number;
  costMana: number;
  hp: number;
  attack: number;
  defense: number;
  unlocked: boolean;
  description: string;
}

export interface Territory {
  id: string;
  name: string;
  realm: RealmType;
  status: 'CONTROLLED' | 'CONQUERABLE' | 'LOCKED';
  difficulty: number;
  coinsPerMin: number;
  manaPerMin: number;
  description: string;
  enemyFaction: string;
  recommendedPower: number;
}

export interface FloatingText {
  id: string;
  text: string;
  x: number;
  y: number;
  z: number;
  color: string;
  life: number;
}

export interface HudElementConfig {
  id: string;
  label: string;
  x: number; // percentage of viewport width (0 - 100)
  y: number; // percentage of viewport height (0 - 100)
  size: number; // pixel diameter/width (40 - 110)
  opacity: number; // transparency (0.2 - 1.0)
}

export interface CustomHudLayout {
  joystick: HudElementConfig;
  attack: HudElementConfig;
  block: HudElementConfig;
  dash: HudElementConfig;
  jump: HudElementConfig;
  command: HudElementConfig;
}

export interface HeroCharacter {
  id: string;
  name: string;
  title: string;
  classType: 'CYBER_PALADIN' | 'WARLOCK_COMMANDER' | 'DIMENSIONAL_RANGER';
  skillName: string;
  skillDesc: string;
  level: number;
  maxLevel: number;
  trainingCostCoins: number;
  trainingCostMana: number;
  unlocked: boolean;
  unlockCostCoins?: number;
  unlockCostGems?: number;
  armorColor: string;
  weaponType: 'PLASMA_SWORD' | 'VOID_BLASTER' | 'RUNIC_STAFF';
  bonusHp: number;
  bonusAttack: number;
  bonusSpeed: number;
  quote: string;
}

export interface GameEvent {
  id: string;
  title: string;
  badge: string;
  description: string;
  rewardCoins: number;
  rewardGems: number;
  rewardMana: number;
  claimed: boolean;
  tag: 'NEW' | 'HOT' | 'DAILY' | 'LIMITED';
}

export interface SaveData {
  version: number;
  stats: PlayerStats;
  currencies: Currencies;
  army: ArmyUnitConfig[];
  territories: Territory[];
  unlockedDragons: string[];
  activeRealm: RealmType;
  hudLayout?: CustomHudLayout;
  heroes?: HeroCharacter[];
  activeHeroId?: string;
  events?: GameEvent[];
  lastSaved: number;
}
