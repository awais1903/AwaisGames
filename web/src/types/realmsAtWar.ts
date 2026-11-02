export type FactionType = 'MODERN_HUMAN' | 'FANTASY_CIVILIZATION';

export type GameScreenMode =
  | 'LOADING'
  | 'MAIN_MENU'
  | 'CAMPAIGN_SELECT'
  | 'RTS_BATTLE'
  | 'FREE_BATTLE_SETUP'
  | 'CUSTOM_BATTLE_EDITOR'
  | 'ENCYCLOPEDIA'
  | 'TECH_TREES'
  | 'SETTINGS'
  | 'SAVE_LOAD'
  | 'PROGRESSION_ARMORY'
  | 'LOBBY_3D';

export type DifficultyLevel =
  | 'STORY'
  | 'EASY'
  | 'NORMAL'
  | 'HARD'
  | 'VERY_HARD'
  | 'NIGHTMARE'
  | 'APOCALYPSE'
  | 'CUSTOM';

export interface CustomDifficultySettings {
  enemyHealthMultiplier: number;     // 0.5 to 3.0
  enemyDamageMultiplier: number;     // 0.5 to 3.0
  reinforcementFrequency: number;    // seconds between waves (15 to 90)
  resourceAbundance: number;         // 0.5 to 2.5
  barrierPowerMultiplier: number;    // 0.5 to 4.0
  startingArmyMultiplier: number;    // 0.5 to 2.0
}

export interface ModernResources {
  credits: number;
  fuel: number;
  ammo: number;
  materials: number;
  researchPoints: number;
  supplyUsed: number;
  supplyCap: number;
}

export interface FantasyResources {
  gold: number;
  mana: number;
  crystals: number;
  relics: number;
  treeEnergy: number;
  supplyUsed: number;
  supplyCap: number;
}

export type UnitCategory =
  // Modern
  | 'MODERN_INFANTRY'
  | 'MODERN_ARMOR'
  | 'MODERN_ARTILLERY'
  | 'MODERN_AIRCRAFT'
  | 'MODERN_STRATEGIC'
  // Fantasy
  | 'FANTASY_HUMAN'
  | 'FANTASY_ELF'
  | 'FANTASY_ORC'
  | 'FANTASY_GOBLIN'
  | 'FANTASY_DRAGON'
  | 'FANTASY_DEMON'
  | 'FANTASY_MAGE_KNIGHT'
  | 'WORLD_TREE';

export interface UnitBlueprint {
  id: string;
  name: string;
  faction: FactionType;
  category: UnitCategory;
  cost: {
    primary: number;   // credits or gold
    secondary: number; // fuel/materials or mana/crystals
    ammoOrEnergy?: number;
  };
  buildTime: number; // seconds
  supplyCost: number;
  maxHp: number;
  armor: number; // damage reduction
  attackDamage: number;
  attackRange: number; // in pixels on battlefield
  attackCooldown: number; // seconds between attacks
  moveSpeed: number; // pixels per second
  isFlying: boolean;
  canTargetAir: boolean;
  canTargetGround: boolean;
  splashRadius?: number;
  description: string;
  specialAbility?: string;
  counters: string;
  counteredBy: string;
}

export interface LiveUnit {
  uid: string;
  blueprintId: string;
  name: string;
  faction: FactionType;
  category: UnitCategory;
  x: number;
  y: number;
  targetX?: number;
  targetY?: number;
  hp: number;
  maxHp: number;
  armor: number;
  attackDamage: number;
  attackRange: number;
  attackCooldown: number;
  currentCooldown: number;
  moveSpeed: number;
  isFlying: boolean;
  canTargetAir: boolean;
  canTargetGround: boolean;
  splashRadius?: number;
  targetUnitUid?: string | null;
  isSelected?: boolean;
  state: 'IDLE' | 'MOVING' | 'ATTACKING' | 'CASTING' | 'DYING';
  shieldHp?: number;
  maxShieldHp?: number;
  isPlayerControlled: boolean;
}

export interface Projectile {
  id: string;
  startX: number;
  startY: number;
  currentX: number;
  currentY: number;
  targetX: number;
  targetY: number;
  speed: number;
  damage: number;
  splashRadius?: number;
  color: string;
  type: 'BULLET' | 'SHELL' | 'MISSILE' | 'FIREBALL' | 'LIGHTNING' | 'MANA_BOLT' | 'NUKE';
  faction: FactionType;
}

export interface WorldTreeState {
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  barrierHp: number;
  maxBarrierHp: number;
  barrierActive: boolean;
  barrierRegenRate: number; // hp per second
  healingAuraRadius: number;
  empDisruptionActive: boolean;
  wrathCooldown: number;
}

export interface CombatFloatingText {
  id: string;
  text: string;
  x: number;
  y: number;
  color: string;
  opacity: number;
  life: number;
}

export interface CampaignMission {
  id: string;
  number: number;
  title: string;
  faction: FactionType;
  description: string;
  briefing: string;
  difficultyRecommended: DifficultyLevel;
  primaryObjective: string;
  secondaryObjective: string;
  unlockedUnitsReward: string[];
  rewards: { primary: number; secondary: number; research: number };
  isCompleted: boolean;
}

export interface TechNode {
  id: string;
  name: string;
  faction: FactionType;
  tier: 1 | 2 | 3 | 4 | 5;
  cost: number;
  description: string;
  effectDescription: string;
  isUnlocked: boolean;
  requiresNodeId?: string;
}

export interface SaveSlot {
  slotId: number;
  saveName: string;
  timestamp: number;
  faction: FactionType;
  difficulty: DifficultyLevel;
  currentMissionIndex: number;
  modernResources: ModernResources;
  fantasyResources: FantasyResources;
  unlockedTechIds: string[];
}
