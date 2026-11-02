import { create } from 'zustand';
import {
  CommanderRankId,
  CommanderRankInfo,
  UnitLevel,
  UnitEvolutionVariant,
  VeteranUnitRecord,
  ReverseEngineeringProject,
  FusionRecipe,
  ModernDoctrineType,
  FantasyDoctrineType,
  DoctrineDefinition,
  GameAchievement,
  WarChronicleEntry,
} from '../types/progression';

export const COMMANDER_RANKS: CommanderRankInfo[] = [
  {
    id: 'RECRUIT',
    name: 'Recruit',
    xpRequired: 0,
    stars: 1,
    icon: '🎖️',
    color: '#94a3b8',
    bonuses: ['Base deployment logistics', '+0% Army Morale'],
    unlockedTitle: 'Frontline Cadet',
  },
  {
    id: 'LIEUTENANT',
    name: 'Lieutenant',
    xpRequired: 500,
    stars: 2,
    icon: '⭐',
    color: '#38bdf8',
    bonuses: ['+5% Army Movement Speed', 'Unlock Veteran Unit Slot #1'],
    unlockedTitle: 'Vanguard Commander',
  },
  {
    id: 'CAPTAIN',
    name: 'Captain',
    xpRequired: 1500,
    stars: 3,
    icon: '⭐⭐',
    color: '#facc15',
    bonuses: ['+10% Artillery & Spell Range', '+10 Max Army Supply Cap'],
    unlockedTitle: 'Iron Tactician',
  },
  {
    id: 'MAJOR',
    name: 'Major',
    xpRequired: 3500,
    stars: 4,
    icon: '⭐⭐⭐',
    color: '#f97316',
    bonuses: ['+12% Armor & Shield Mitigation', 'Unlock Reverse Engineering Lab II'],
    unlockedTitle: 'Siege Master',
  },
  {
    id: 'COLONEL',
    name: 'Colonel',
    xpRequired: 6500,
    stars: 5,
    icon: '⭐⭐⭐⭐',
    color: '#ec4899',
    bonuses: ['+15% Direct Firepower', 'Unlock Hybrid Fusion Forge'],
    unlockedTitle: 'Grand Strategist',
  },
  {
    id: 'GENERAL',
    name: 'General',
    xpRequired: 11000,
    stars: 6,
    icon: '⭐⭐⭐⭐⭐',
    color: '#a855f7',
    bonuses: ['+20% Combat Efficiency across all units', '+20 Max Army Supply Cap'],
    unlockedTitle: 'Supreme Field Marshal',
  },
  {
    id: 'LEGENDARY',
    name: 'Legendary Commander',
    xpRequired: 18000,
    stars: 7,
    icon: '👑',
    color: '#eab308',
    bonuses: ['+30% Ultimate Power', 'Unlimited Veteran Deployments', 'Dimensional Overlord Aura'],
    unlockedTitle: 'Conqueror of the Two Realms',
  },
];

export const INITIAL_VARIANTS: UnitEvolutionVariant[] = [
  // Modern M1 Abrams Variants
  {
    id: 'abrams_standard',
    baseUnitId: 'abrams_tank',
    variantName: 'M1 Abrams (Standard)',
    roleType: 'Standard',
    description: 'Balanced frontline combat configuration with 120mm smoothbore cannon and reactive armor.',
    hpModifier: 1.0,
    damageModifier: 1.0,
    speedModifier: 1.0,
    rangeModifier: 1.0,
    specialTrait: 'Reliable battlefield multirole',
    tradeOff: 'Standard baseline values',
    unlocked: true,
    unlockCondition: 'Starting military hardware',
  },
  {
    id: 'abrams_assault',
    baseUnitId: 'abrams_tank',
    variantName: 'M1 Abrams (Heavy Assault)',
    roleType: 'Assault',
    description: 'Reinforced depleted-uranium hull and rapid autoloader for breaching enemy lines.',
    hpModifier: 1.45,
    damageModifier: 1.25,
    speedModifier: 0.82,
    rangeModifier: 0.9,
    specialTrait: '+45% Armor plating, close-range burst autoloader',
    tradeOff: '-18% Top Speed, slightly reduced targeting range',
    unlocked: true,
    unlockCondition: 'Win 2 Campaign Missions with Tank Regiments',
  },
  {
    id: 'abrams_recon',
    baseUnitId: 'abrams_tank',
    variantName: 'M1 Abrams (Recon Scout)',
    roleType: 'Recon',
    description: 'Lightweight titanium tracks, active thermal mast, and stealth smoke deployment.',
    hpModifier: 0.8,
    damageModifier: 0.9,
    speedModifier: 1.4,
    rangeModifier: 1.25,
    specialTrait: '+40% Speed, stealth cloak in trees, radar uplink',
    tradeOff: '-20% Maximum Armor absorption',
    unlocked: false,
    unlockCondition: 'Scout 5 dimensional anomalies in Campaign',
  },
  {
    id: 'abrams_siege',
    baseUnitId: 'abrams_tank',
    variantName: 'M1 Abrams (Siege Howitzer)',
    roleType: 'Siege',
    description: 'Hydraulic stabilization anchors and 155mm extended barrel for long-distance fortress bombardment.',
    hpModifier: 1.1,
    damageModifier: 1.6,
    speedModifier: 0.65,
    rangeModifier: 1.85,
    specialTrait: '+85% Attack Range, massive explosive blast crater',
    tradeOff: 'Must deploy stabilizers; slow repositioning',
    unlocked: true,
    unlockCondition: 'Complete Operation Sandstorm Fortress Siege',
  },
  {
    id: 'abrams_experimental',
    baseUnitId: 'abrams_tank',
    variantName: 'M1 Abrams (Arcane-Railgun Coil)',
    roleType: 'Experimental',
    description: 'Electromagnetic rail accelerator combined with scavenged mana crystal capacitors.',
    hpModifier: 1.2,
    damageModifier: 1.9,
    speedModifier: 0.95,
    rangeModifier: 1.5,
    specialTrait: 'Pierces through magical barriers and dragon scales',
    tradeOff: 'High energy draw, 20% longer firing cycle',
    unlocked: false,
    unlockCondition: 'Complete Reverse Engineering: Mana Disruption Round',
  },

  // Fantasy Mage Knight Variants
  {
    id: 'mage_knight_flame',
    baseUnitId: 'mage_knight',
    variantName: 'Mage Knight (Pyromancer Flame)',
    roleType: 'Flame',
    description: 'Channeling searing dragon-flame into obsidian broadswords to burn enemy armor.',
    hpModifier: 1.0,
    damageModifier: 1.35,
    speedModifier: 1.05,
    rangeModifier: 1.0,
    specialTrait: 'Ignites targets for 4s continuous damage',
    tradeOff: 'Takes 20% more damage from frost & water magic',
    unlocked: true,
    unlockCondition: 'Default Arcane Attunement',
  },
  {
    id: 'mage_knight_frost',
    baseUnitId: 'mage_knight',
    variantName: 'Mage Knight (Cryo Guardian)',
    roleType: 'Frost',
    description: 'Crystalline ice shields and freezing auras that bog down mechanized treads.',
    hpModifier: 1.3,
    damageModifier: 0.95,
    speedModifier: 0.9,
    rangeModifier: 1.1,
    specialTrait: 'Slows enemy movement & attack speed by 35%',
    tradeOff: 'Reduced direct single-target burst',
    unlocked: true,
    unlockCondition: 'Defend Glacial Pass in Campaign',
  },
  {
    id: 'mage_knight_storm',
    baseUnitId: 'mage_knight',
    variantName: 'Mage Knight (Thunder Tempest)',
    roleType: 'Storm',
    description: 'Riding lightning arcs that leap across modern infantry squads and drone networks.',
    hpModifier: 0.9,
    damageModifier: 1.45,
    speedModifier: 1.25,
    rangeModifier: 1.2,
    specialTrait: 'Chain lightning strikes up to 4 nearby enemies',
    tradeOff: 'Drains mana 25% faster in sustained combat',
    unlocked: false,
    unlockCondition: 'Summon 10 Storm Wisps during battle',
  },
  {
    id: 'mage_knight_guardian',
    baseUnitId: 'mage_knight',
    variantName: 'Mage Knight (Aegis of the Tree)',
    roleType: 'Guardian',
    description: 'Blessed with elder roots and divine wards to protect surrounding allies.',
    hpModifier: 1.6,
    damageModifier: 0.85,
    speedModifier: 0.85,
    rangeModifier: 0.9,
    specialTrait: 'Redirects 30% of nearby ally damage to magical barrier',
    tradeOff: '-15% Damage output',
    unlocked: true,
    unlockCondition: 'Complete World Tree Defense Mission',
  },
  {
    id: 'mage_knight_void',
    baseUnitId: 'mage_knight',
    variantName: 'Mage Knight (Void Abyssal)',
    roleType: 'Void',
    description: 'Bending space to teleport behind enemy artillery lines and strike weak spots.',
    hpModifier: 0.95,
    damageModifier: 1.8,
    speedModifier: 1.35,
    rangeModifier: 1.1,
    specialTrait: 'Short-range teleport blink; armor-ignoring damage',
    tradeOff: 'High health volatility if surrounded',
    unlocked: false,
    unlockCondition: 'Defeat Infernal Demon Lord in Nightmare Mode',
  },
];

export const INITIAL_VETERANS: VeteranUnitRecord[] = [
  {
    id: 'vet_iron_resolve',
    customName: 'Iron Resolve',
    baseUnitName: 'M1 Abrams Tank',
    faction: 'MODERN_HUMAN',
    level: 5,
    xp: 2450,
    battlesSurvived: 14,
    killsConfirmed: 89,
    decorations: ['⭐ Heroic Vanguard Cross', '🛡️ Dragon Slayer Seal', '⚡ Unyielding Bastion Pin'],
    historicalNotes: 'Held the Dimensional Crossing against two ancient fire wyrms and three orcish battering towers without retreating.',
    activeVariantId: 'abrams_siege',
    legendaryStatus: true,
  },
  {
    id: 'vet_sword_of_tree',
    customName: 'Sword of the World Tree',
    baseUnitName: 'Mage Knight',
    faction: 'FANTASY_CIVILIZATION',
    level: 5,
    xp: 3100,
    battlesSurvived: 19,
    killsConfirmed: 114,
    decorations: ['🌿 Elder Leaf of Life', '✨ Grand Arcane Sigil', '🗡️ Titan Cleaver Crest'],
    historicalNotes: 'Shielded the royal elven enclave during the aerial carpet bombing of Iron Peak, sustaining zero allied casualties.',
    activeVariantId: 'mage_knight_guardian',
    legendaryStatus: true,
  },
  {
    id: 'vet_viper_one',
    customName: 'Viper-One Gunship',
    baseUnitName: 'Apache Attack Helicopter',
    faction: 'MODERN_HUMAN',
    level: 4,
    xp: 1680,
    battlesSurvived: 9,
    killsConfirmed: 62,
    decorations: ['🦅 Sky Sovereign Ribbon', '🎯 Precision Hellfire Cluster'],
    historicalNotes: 'Intercepted a flock of wyvern riders attempting a surprise decapitation strike on Sector 7 command outpost.',
    activeVariantId: 'abrams_assault',
    legendaryStatus: false,
  },
  {
    id: 'vet_ignis_ancient',
    customName: 'Ignis the Ancient',
    baseUnitName: 'Red Dragon',
    faction: 'FANTASY_CIVILIZATION',
    level: 4,
    xp: 1920,
    battlesSurvived: 11,
    killsConfirmed: 76,
    decorations: ['🔥 Crimson Dragonheart Medal', '👑 Sky Monarch Horn Band'],
    historicalNotes: 'Survived a direct salvo from a Patriot missile battery and returned to incinerate the enemy radar relay.',
    activeVariantId: 'mage_knight_flame',
    legendaryStatus: false,
  },
];

export const REVERSE_PROJECTS: ReverseEngineeringProject[] = [
  {
    id: 'rev_mana_sensors',
    title: 'Mana Resonance Radar',
    faction: 'MODERN_HUMAN',
    originSource: 'Elven Barrier Residue & Ley Line Soil',
    description: 'Synthesizing radar frequencies that track ethereal magic particles, rendering cloaked elves and flying dragons visible through fog.',
    researchCost: 350,
    researchProgress: 100,
    completed: true,
    unlockedAdvantage: 'Detects invisible fantasy units within 400px radar radius',
    breakthroughQuote: '"Sir, the sensors aren’t picking up heat—they’re picking up pure magical frequency!" — Chief Scientist Dr. Vance',
  },
  {
    id: 'rev_disruptor_ammo',
    title: 'Arcane Barrier Disruptor Rounds',
    faction: 'MODERN_HUMAN',
    originSource: 'Shattered Mage Knight Ward Crystals',
    description: 'Tungsten-carbide armor-piercing sabot coated in polarity-inverting resin that collapses fantasy energy shields on impact.',
    researchCost: 600,
    researchProgress: 65,
    completed: false,
    unlockedAdvantage: '+60% bonus damage vs magical shields and barrier domes',
    breakthroughQuote: '"One well-placed 120mm shell now destabilizes their centuries-old wards in milliseconds."',
  },
  {
    id: 'rev_golem_armor',
    title: 'Arcane Juggernaut Transformation',
    faction: 'FANTASY_CIVILIZATION',
    originSource: 'Captured M1 Abrams Chassis & Engine Blocks',
    description: 'Infusing enchanted iron hulls with earth golem cores, replacing diesel engines with self-recharging perpetual mana crystals.',
    researchCost: 500,
    researchProgress: 100,
    completed: true,
    unlockedAdvantage: 'Unlocks Arcane Juggernauts: Tank armor powered by inexhaustible magic',
    breakthroughQuote: '"The metal beasts of the invaders now march under the command of our runic shamans!" — Arch-Mage Sylas',
  },
  {
    id: 'rev_dragon_kush',
    title: 'Kevlar-Reinforced Dragon Harness',
    faction: 'FANTASY_CIVILIZATION',
    originSource: 'Scavenged Tactical Armor from Infantry Drops',
    description: 'Weaving lightweight ballistic aramid fibers into dragon chest guards and wing struts to deflect anti-aircraft flak.',
    researchCost: 750,
    researchProgress: 40,
    completed: false,
    unlockedAdvantage: '+35% Flak & Missiles resistance for all Dragon units',
    breakthroughQuote: '"Their sky-cannons sting no more against our armored drakes."',
  },
];

export const FUSION_RECIPES: FusionRecipe[] = [
  {
    id: 'fuse_aegis_tank',
    title: 'Aegis Cyber-Tank',
    baseTechName: 'M1 Abrams Tank',
    catalystName: 'Celestial Mana Crystal',
    resultName: 'MK-IV Aegis Paladin Tank',
    resultDescription: 'Modern 120mm kinetic cannon combined with a self-regenerating crystalline ward shield.',
    techComponentCost: 200,
    magicCrystalCost: 150,
    unlocked: true,
    previewBonus: '+40% Shield, ignores magical slow effects, 1.3x kinetic damage',
  },
  {
    id: 'fuse_wyrm_gunship',
    title: 'Wyrm-Rotor Gunship',
    baseTechName: 'Apache Attack Helicopter',
    catalystName: 'Crimson Dragon Heart Essence',
    resultName: 'Dragonfire Rotor-Viper',
    resultDescription: 'Twin rotary cannons firing incendiary napalm-drake rounds alongside guided AGM missiles.',
    techComponentCost: 250,
    magicCrystalCost: 180,
    unlocked: true,
    previewBonus: 'Areal firestorm barrage and 25% faster airborne maneuverability',
  },
  {
    id: 'fuse_arcane_kevlar',
    title: 'Reinforced Arcane Mail',
    baseTechName: 'Titanium Exosuit Infantry',
    catalystName: 'Elven Mythril Weave',
    resultName: 'Mythril Exosuit Commando',
    resultDescription: 'Ultra-light ballistic armor capable of absorbing both 50-cal rounds and demonic fire curses.',
    techComponentCost: 150,
    magicCrystalCost: 120,
    unlocked: false,
    previewBonus: '+50% Health, 40% Magic Resistance, immunity to suppression',
  },
  {
    id: 'fuse_nano_swarm',
    title: 'Arcane Nano-Swarm',
    baseTechName: 'Autonomous Recon Drone',
    catalystName: 'Enchanted Fey Pixie Dust',
    resultName: 'Luminescent EMP Drone Cluster',
    resultDescription: 'Micro-drones imbued with illusion magic that scramble radar systems and blind enemy spellcasters.',
    techComponentCost: 300,
    magicCrystalCost: 200,
    unlocked: false,
    previewBonus: 'Blinds enemy troops in 300px radius; disables electronic weapons',
  },
];

export const DOCTRINES: DoctrineDefinition[] = [
  // Modern Doctrines
  {
    id: 'MECHANIZED',
    faction: 'MODERN_HUMAN',
    name: 'Mechanized Blitzkrieg',
    subtitle: 'Overwhelming Armor & Fast Logistics',
    icon: '🚜',
    bonuses: [
      '+25% Tank & Armored Vehicle Speed',
      '+15% Armor Plating for Mechanized Units',
      'Fuel replenishment rates increased by 30%',
    ],
    lore: 'Prioritize mechanized spearheads to pierce enemy magical perimeters before rituals can be chanted.',
  },
  {
    id: 'DEFENSIVE',
    faction: 'MODERN_HUMAN',
    name: 'Iron Curtain Defense',
    subtitle: 'Fortified Bases & Artillery Superiority',
    icon: '🏰',
    bonuses: [
      '+40% Artillery & Howitzer Range',
      '+35% Bunker & Perimeter Wall Durability',
      'Engineers repair damaged vehicles 50% faster',
    ],
    lore: 'Turn every forward outpost into an unbreachable fortress defended by interlocking killzones and automated turrets.',
  },
  {
    id: 'RECON',
    faction: 'MODERN_HUMAN',
    name: 'Recon & Electronic Warfare',
    subtitle: 'Stealth, Drones & First-Strike Precision',
    icon: '📡',
    bonuses: [
      '+50% Vision & Radar Sensor Range',
      'First shot from stealth deals 2.0x Critical Damage',
      'Air strikes call-in cooldown reduced by 25%',
    ],
    lore: 'Knowledge is total victory. Identify the magical nexus and surgically eliminate high-value targets.',
  },
  {
    id: 'COMBINED_ARMS',
    faction: 'MODERN_HUMAN',
    name: 'Combined Arms Mastery',
    subtitle: 'Infantry, Armor & Air Synergy',
    icon: '🎖️',
    bonuses: [
      '+15% Damage when infantry and tanks fight together',
      '+10 Max Army Supply Capacity',
      'Supply replenishment costs reduced by 20%',
    ],
    lore: 'Harmonize every branch of modern military might into a synchronized symphony of devastation.',
  },

  // Fantasy Doctrines
  {
    id: 'DRAGON',
    faction: 'FANTASY_CIVILIZATION',
    name: 'Dragon Flight Ascendancy',
    subtitle: 'Apex Predators of the Ancient Skies',
    icon: '🐉',
    bonuses: [
      '+30% Dragon Flight Speed & Turn Rate',
      '+25% Dragon Breath Area of Effect & Damage',
      'Dragons regenerate 2% HP per second when out of combat',
    ],
    lore: 'Awaken the slumbering elder wyrms to blot out the sun and turn the iron machines to molten slag.',
  },
  {
    id: 'MAGE',
    faction: 'FANTASY_CIVILIZATION',
    name: 'High Arcane Mastery',
    subtitle: 'Boundless Ley-Line Sorcery',
    icon: '🔮',
    bonuses: [
      '+40% Mana Regeneration Rate across all mages',
      'Spell effects pierce 30% of modern ballistic armor',
      'Magical Barrier Domes absorb 50% more kinetic impact',
    ],
    lore: 'Channel the boundless cosmic currents of the cosmos into destructive cataclysms.',
  },
  {
    id: 'WORLD_TREE',
    faction: 'FANTASY_CIVILIZATION',
    name: 'World Tree Aegis',
    subtitle: 'Nature’s Living Wrath & Protection',
    icon: '🌳',
    bonuses: [
      'All allied units heal 3% max HP every 5 seconds',
      'Elder roots sprout to snare enemy tanks that approach bases',
      '+35% Health to all Elven and Beast guardians',
    ],
    lore: 'The roots of the World Tree run through every continent. Nature itself defends its sacred soil.',
  },
  {
    id: 'SUMMONING',
    faction: 'FANTASY_CIVILIZATION',
    name: 'Infernal & Beast Swarm',
    subtitle: 'Endless Portals of the Abyss',
    icon: '👹',
    bonuses: [
      '+40% Summoning Speed for Orcs, Goblins, and Demons',
      'Defeated enemy soldiers yield +15 Mana',
      'Summoned creatures explode on death dealing area damage',
    ],
    lore: 'Open the abyssal gates to drown the metal invaders beneath an unrelenting ocean of fangs and hellfire.',
  },
];

export const INITIAL_ACHIEVEMENTS: GameAchievement[] = [
  {
    id: 'ach_1',
    title: 'First Crossing',
    method: 'Campaign',
    description: 'Complete the first expedition through the dimensional portal.',
    rewardType: 'UNIT',
    rewardName: 'Mechanized Scout Infantry',
    completed: true,
    progress: 1,
    target: 1,
  },
  {
    id: 'ach_2',
    title: 'Iron Recovery',
    method: 'Exploration',
    description: 'Recover a damaged enemy vehicle from the battlefield ruins.',
    rewardType: 'RELIC',
    rewardName: 'Reverse Engineering Project: Golem Armor',
    completed: true,
    progress: 1,
    target: 1,
  },
  {
    id: 'ach_3',
    title: 'Dragon’s Bane',
    method: 'Missions',
    description: 'Defend a frontline outpost against a rampaging ancient dragon.',
    rewardType: 'VARIANT',
    rewardName: 'M1 Abrams (Heavy Assault Variant)',
    completed: true,
    progress: 1,
    target: 1,
  },
  {
    id: 'ach_4',
    title: 'Infernal Vanquisher',
    method: 'Ancient Relic',
    description: 'Defeat the Nether-Lord demon commander in combat.',
    rewardType: 'RELIC',
    rewardName: 'Infernal Artifact: Abyssal War Core',
    completed: false,
    progress: 0,
    target: 1,
  },
  {
    id: 'ach_5',
    title: 'Guardian of the Grove',
    method: 'Campaign',
    description: 'Protect the sacred World Tree roots from artillery saturation.',
    rewardType: 'VARIANT',
    rewardName: 'Mage Knight (Aegis of the Tree)',
    completed: true,
    progress: 1,
    target: 1,
  },
  {
    id: 'ach_6',
    title: 'Nightmare Victorious',
    method: 'Special Event',
    description: 'Win a battle on Nightmare difficulty or higher.',
    rewardType: 'TITLE',
    rewardName: 'Exclusive Title: "Dimensional Overlord"',
    completed: false,
    progress: 0,
    target: 1,
  },
  {
    id: 'ach_7',
    title: 'Flawless Strategy',
    method: 'Missions',
    description: 'Win a complete battle without losing a single veteran squad.',
    rewardType: 'RELIC',
    rewardName: 'Tactical Commander Grand Insignia',
    completed: false,
    progress: 0,
    target: 1,
  },
  {
    id: 'ach_8',
    title: 'Master Alchemist',
    method: 'Fusion',
    description: 'Forge your first Tech-Magic hybrid weapon in the Forge.',
    rewardType: 'UNIT',
    rewardName: 'MK-IV Aegis Paladin Tank',
    completed: true,
    progress: 1,
    target: 1,
  },
  {
    id: 'ach_9',
    title: 'Field Marshal',
    method: 'Rank',
    description: 'Attain Commander Rank: Major or higher.',
    rewardType: 'DOCTRINE',
    rewardName: 'Combined Arms Doctrine & High Arcane Mastery',
    completed: true,
    progress: 1,
    target: 1,
  },
  {
    id: 'ach_10',
    title: 'Relic Hunter',
    method: 'Ancient Relic',
    description: 'Discover 3 hidden Relic Vaults across enemy territory.',
    rewardType: 'RELIC',
    rewardName: 'Tome of Boundless Ley-Lines',
    completed: false,
    progress: 2,
    target: 3,
  },
];

export const INITIAL_CHRONICLE: WarChronicleEntry[] = [
  {
    id: 'chron_1',
    date: 'Campaign Day 1',
    title: 'Portal Anomaly Manifestation',
    faction: 'MODERN_HUMAN',
    category: 'BREAKTHROUGH',
    details: 'Modern seismic monitoring arrays detect a massive tear in spacetime near Iron Peak. Initial drone recon establishes contact with winged reptilian beasts and castle bastions.',
  },
  {
    id: 'chron_2',
    date: 'Campaign Day 4',
    title: 'The Battle of Silverleaf Valley',
    faction: 'FANTASY_CIVILIZATION',
    category: 'VICTORY',
    details: 'Mage Knights and Elven Rangers successfully repelled the 4th Armored Recon unit. A disabled human scout vehicle was captured and brought to the Arcane Scribes for examination.',
  },
  {
    id: 'chron_3',
    date: 'Campaign Day 9',
    title: 'Stand of "Iron Resolve"',
    faction: 'MODERN_HUMAN',
    category: 'VICTORY',
    details: 'A lone M1 Abrams tank, christened "Iron Resolve", held bridgehead Bravo against three waves of orcish siege giants, securing the extraction of 40 wounded engineers.',
  },
  {
    id: 'chron_4',
    date: 'Campaign Day 15',
    title: 'Awakening of the World Tree Sentinel',
    faction: 'FANTASY_CIVILIZATION',
    category: 'DISCOVERY',
    details: 'In response to high-altitude cluster strikes, the roots of the World Tree generated a shimmering protective dome across the eastern sanctuary, shielding 12,000 woodland inhabitants.',
  },
];

interface ProgressionStoreState {
  // Commander
  commanderXp: number;
  commanderRank: CommanderRankId;
  scavengedSalvage: number; // for Modern reverse engineering & upgrades
  manaStones: number;       // for Fantasy attunement & upgrades

  // Variants & Veterans
  variants: UnitEvolutionVariant[];
  veterans: VeteranUnitRecord[];

  // Reverse Engineering & Fusion
  reverseProjects: ReverseEngineeringProject[];
  fusionRecipes: FusionRecipe[];

  // Doctrines
  modernDoctrine: ModernDoctrineType;
  fantasyDoctrine: FantasyDoctrineType;

  // Achievements & Chronicles
  achievements: GameAchievement[];
  chronicles: WarChronicleEntry[];

  // Actions
  addCommanderXp: (amount: number) => void;
  unlockVariant: (variantId: string) => void;
  selectVariantForUnit: (baseUnitId: string, variantId: string) => void;
  renameVeteran: (veteranId: string, newName: string) => void;
  addVeteranUnit: (veteran: VeteranUnitRecord) => void;
  advanceReverseProject: (projectId: string, amount: number) => void;
  craftFusion: (recipeId: string) => void;
  setModernDoctrine: (doctrine: ModernDoctrineType) => void;
  setFantasyDoctrine: (doctrine: FantasyDoctrineType) => void;
  claimAchievement: (achievementId: string) => void;
  addChronicleEntry: (entry: Omit<WarChronicleEntry, 'id'>) => void;
  addResources: (salvage: number, mana: number) => void;
  resetProgression: () => void;
}

const STORAGE_KEY = 'realms_at_war_progression_v1';

const getInitialState = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        commanderXp: parsed.commanderXp ?? 4200,
        commanderRank: parsed.commanderRank ?? ('MAJOR' as CommanderRankId),
        scavengedSalvage: parsed.scavengedSalvage ?? 850,
        manaStones: parsed.manaStones ?? 620,
        variants: parsed.variants ?? INITIAL_VARIANTS,
        veterans: parsed.veterans ?? INITIAL_VETERANS,
        reverseProjects: parsed.reverseProjects ?? REVERSE_PROJECTS,
        fusionRecipes: parsed.fusionRecipes ?? FUSION_RECIPES,
        modernDoctrine: parsed.modernDoctrine ?? ('COMBINED_ARMS' as ModernDoctrineType),
        fantasyDoctrine: parsed.fantasyDoctrine ?? ('WORLD_TREE' as FantasyDoctrineType),
        achievements: parsed.achievements ?? INITIAL_ACHIEVEMENTS,
        chronicles: parsed.chronicles ?? INITIAL_CHRONICLE,
      };
    }
  } catch (e) {
    console.error('Failed to parse progression storage', e);
  }

  return {
    commanderXp: 4200,
    commanderRank: 'MAJOR' as CommanderRankId,
    scavengedSalvage: 850,
    manaStones: 620,
    variants: INITIAL_VARIANTS,
    veterans: INITIAL_VETERANS,
    reverseProjects: REVERSE_PROJECTS,
    fusionRecipes: FUSION_RECIPES,
    modernDoctrine: 'COMBINED_ARMS' as ModernDoctrineType,
    fantasyDoctrine: 'WORLD_TREE' as FantasyDoctrineType,
    achievements: INITIAL_ACHIEVEMENTS,
    chronicles: INITIAL_CHRONICLE,
  };
};

const saveState = (state: Partial<ProgressionStoreState>) => {
  try {
    const toSave = {
      commanderXp: state.commanderXp,
      commanderRank: state.commanderRank,
      scavengedSalvage: state.scavengedSalvage,
      manaStones: state.manaStones,
      variants: state.variants,
      veterans: state.veterans,
      reverseProjects: state.reverseProjects,
      fusionRecipes: state.fusionRecipes,
      modernDoctrine: state.modernDoctrine,
      fantasyDoctrine: state.fantasyDoctrine,
      achievements: state.achievements,
      chronicles: state.chronicles,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  } catch (e) {
    console.error('Failed to save progression state', e);
  }
};

const calculateRank = (xp: number): CommanderRankId => {
  let highest = COMMANDER_RANKS[0].id;
  for (const rank of COMMANDER_RANKS) {
    if (xp >= rank.xpRequired) {
      highest = rank.id;
    }
  }
  return highest;
};

export const useProgressionStore = create<ProgressionStoreState>((set, get) => {
  const initial = getInitialState();

  return {
    ...initial,

    addCommanderXp: (amount: number) => {
      set((state) => {
        const newXp = state.commanderXp + amount;
        const newRank = calculateRank(newXp);
        const updated = { ...state, commanderXp: newXp, commanderRank: newRank };
        saveState(updated);
        return updated;
      });
    },

    unlockVariant: (variantId: string) => {
      set((state) => {
        const variants = state.variants.map((v) =>
          v.id === variantId ? { ...v, unlocked: true } : v
        );
        const updated = { ...state, variants };
        saveState(updated);
        return updated;
      });
    },

    selectVariantForUnit: (baseUnitId: string, variantId: string) => {
      set((state) => {
        const veterans = state.veterans.map((vet) => {
          const variant = state.variants.find((v) => v.id === variantId);
          if (variant && variant.baseUnitId === baseUnitId) {
            return { ...vet, activeVariantId: variantId };
          }
          return vet;
        });
        const updated = { ...state, veterans };
        saveState(updated);
        return updated;
      });
    },

    renameVeteran: (veteranId: string, newName: string) => {
      set((state) => {
        const veterans = state.veterans.map((vet) =>
          vet.id === veteranId ? { ...vet, customName: newName } : vet
        );
        const updated = { ...state, veterans };
        saveState(updated);
        return updated;
      });
    },

    addVeteranUnit: (veteran: VeteranUnitRecord) => {
      set((state) => {
        const veterans = [veteran, ...state.veterans];
        const updated = { ...state, veterans };
        saveState(updated);
        return updated;
      });
    },

    advanceReverseProject: (projectId: string, amount: number) => {
      set((state) => {
        const project = state.reverseProjects.find((p) => p.id === projectId);
        if (!project || project.completed) return state;

        const isModern = project.faction === 'MODERN_HUMAN';
        const resourceAvailable = isModern ? state.scavengedSalvage : state.manaStones;
        const costToDeduct = Math.min(amount, resourceAvailable);
        if (costToDeduct <= 0) return state;

        const progressIncrease = Math.round((costToDeduct / project.researchCost) * 100);
        const newProgress = Math.min(100, project.researchProgress + progressIncrease);
        const completed = newProgress >= 100;

        const reverseProjects = state.reverseProjects.map((p) =>
          p.id === projectId
            ? { ...p, researchProgress: newProgress, completed }
            : p
        );

        const newSalvage = isModern ? state.scavengedSalvage - costToDeduct : state.scavengedSalvage;
        const newMana = !isModern ? state.manaStones - costToDeduct : state.manaStones;

        const updated = {
          ...state,
          reverseProjects,
          scavengedSalvage: newSalvage,
          manaStones: newMana,
        };

        saveState(updated);
        return updated;
      });
    },

    craftFusion: (recipeId: string) => {
      set((state) => {
        const recipe = state.fusionRecipes.find((r) => r.id === recipeId);
        if (!recipe) return state;

        if (
          state.scavengedSalvage < recipe.techComponentCost ||
          state.manaStones < recipe.magicCrystalCost
        ) {
          return state;
        }

        const fusionRecipes = state.fusionRecipes.map((r) =>
          r.id === recipeId ? { ...r, unlocked: true } : r
        );

        const updated = {
          ...state,
          fusionRecipes,
          scavengedSalvage: state.scavengedSalvage - recipe.techComponentCost,
          manaStones: state.manaStones - recipe.magicCrystalCost,
        };

        saveState(updated);
        return updated;
      });
    },

    setModernDoctrine: (doctrine: ModernDoctrineType) => {
      set((state) => {
        const updated = { ...state, modernDoctrine: doctrine };
        saveState(updated);
        return updated;
      });
    },

    setFantasyDoctrine: (doctrine: FantasyDoctrineType) => {
      set((state) => {
        const updated = { ...state, fantasyDoctrine: doctrine };
        saveState(updated);
        return updated;
      });
    },

    claimAchievement: (achievementId: string) => {
      set((state) => {
        const achievements = state.achievements.map((ach) =>
          ach.id === achievementId ? { ...ach, completed: true } : ach
        );
        const updated = { ...state, achievements };
        saveState(updated);
        return updated;
      });
    },

    addChronicleEntry: (entry: Omit<WarChronicleEntry, 'id'>) => {
      set((state) => {
        const newEntry: WarChronicleEntry = {
          ...entry,
          id: `chron_${Date.now()}`,
        };
        const chronicles = [newEntry, ...state.chronicles];
        const updated = { ...state, chronicles };
        saveState(updated);
        return updated;
      });
    },

    addResources: (salvage: number, mana: number) => {
      set((state) => {
        const updated = {
          ...state,
          scavengedSalvage: state.scavengedSalvage + salvage,
          manaStones: state.manaStones + mana,
        };
        saveState(updated);
        return updated;
      });
    },

    resetProgression: () => {
      localStorage.removeItem(STORAGE_KEY);
      const reset = {
        commanderXp: 4200,
        commanderRank: 'MAJOR' as CommanderRankId,
        scavengedSalvage: 850,
        manaStones: 620,
        variants: INITIAL_VARIANTS,
        veterans: INITIAL_VETERANS,
        reverseProjects: REVERSE_PROJECTS,
        fusionRecipes: FUSION_RECIPES,
        modernDoctrine: 'COMBINED_ARMS' as ModernDoctrineType,
        fantasyDoctrine: 'WORLD_TREE' as FantasyDoctrineType,
        achievements: INITIAL_ACHIEVEMENTS,
        chronicles: INITIAL_CHRONICLE,
      };
      set(reset);
      saveState(reset);
    },
  };
});
