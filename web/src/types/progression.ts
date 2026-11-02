export type CommanderRankId =
  | 'RECRUIT'
  | 'LIEUTENANT'
  | 'CAPTAIN'
  | 'MAJOR'
  | 'COLONEL'
  | 'GENERAL'
  | 'LEGENDARY';

export interface CommanderRankInfo {
  id: CommanderRankId;
  name: string;
  xpRequired: number;
  stars: number;
  icon: string;
  color: string;
  bonuses: string[];
  unlockedTitle: string;
}

export type UnitLevel = 1 | 2 | 3 | 4 | 5;

export interface UnitEvolutionVariant {
  id: string;
  baseUnitId: string;
  variantName: string; // e.g. "M1 Abrams (Siege Variant)"
  roleType: 'Standard' | 'Assault' | 'Recon' | 'Siege' | 'Experimental' | 'Flame' | 'Frost' | 'Storm' | 'Guardian' | 'Void';
  description: string;
  hpModifier: number; // e.g. 1.2 (+20%)
  damageModifier: number;
  speedModifier: number;
  rangeModifier: number;
  specialTrait: string;
  tradeOff: string;
  unlocked: boolean;
  unlockCondition: string;
}

export interface VeteranUnitRecord {
  id: string;
  customName: string; // e.g. "Iron Resolve", "Sword of the World Tree"
  baseUnitName: string;
  faction: 'MODERN_HUMAN' | 'FANTASY_CIVILIZATION';
  level: UnitLevel;
  xp: number;
  battlesSurvived: number;
  killsConfirmed: number;
  decorations: string[];
  historicalNotes: string;
  activeVariantId: string;
  legendaryStatus: boolean;
}

export interface ReverseEngineeringProject {
  id: string;
  title: string;
  faction: 'MODERN_HUMAN' | 'FANTASY_CIVILIZATION';
  originSource: string; // e.g. "Elven Barrier Residue" or "Captured M1 Hull"
  description: string;
  researchCost: number; // in scavenged salvage or mana stones
  researchProgress: number; // 0 to 100
  completed: boolean;
  unlockedAdvantage: string;
  breakthroughQuote: string;
}

export interface FusionRecipe {
  id: string;
  title: string;
  baseTechName: string;
  catalystName: string;
  resultName: string;
  resultDescription: string;
  techComponentCost: number;
  magicCrystalCost: number;
  unlocked: boolean;
  previewBonus: string;
}

export type ModernDoctrineType = 'MECHANIZED' | 'DEFENSIVE' | 'RECON' | 'COMBINED_ARMS';
export type FantasyDoctrineType = 'DRAGON' | 'MAGE' | 'WORLD_TREE' | 'SUMMONING';

export interface DoctrineDefinition {
  id: ModernDoctrineType | FantasyDoctrineType;
  faction: 'MODERN_HUMAN' | 'FANTASY_CIVILIZATION';
  name: string;
  subtitle: string;
  icon: string;
  bonuses: string[];
  lore: string;
}

export interface GameAchievement {
  id: string;
  title: string;
  method: 'Campaign' | 'Exploration' | 'Research' | 'Missions' | 'Special Event' | 'Rank' | 'Fusion' | 'Ancient Relic';
  description: string;
  rewardType: 'UNIT' | 'VARIANT' | 'DOCTRINE' | 'RELIC' | 'TITLE';
  rewardName: string;
  completed: boolean;
  progress: number;
  target: number;
}

export interface WarChronicleEntry {
  id: string;
  date: string;
  title: string;
  faction: 'MODERN_HUMAN' | 'FANTASY_CIVILIZATION';
  category: 'VICTORY' | 'HEROIC_FALL' | 'DISCOVERY' | 'BREAKTHROUGH';
  details: string;
}
