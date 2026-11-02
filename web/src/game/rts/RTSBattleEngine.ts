import {
  FactionType,
  DifficultyLevel,
  CustomDifficultySettings,
  ModernResources,
  FantasyResources,
  LiveUnit,
  Projectile,
  WorldTreeState,
  CombatFloatingText,
} from '../../types/realmsAtWar';
import { UNIT_DATABASE } from './unitDatabase';
import { rtsAudio } from './RTSAudio';

export class RTSBattleEngine {
  public mapWidth: number = 1800;
  public mapHeight: number = 950;

  public playerFaction: FactionType;
  public difficulty: DifficultyLevel;
  public customDiff: CustomDifficultySettings;

  public units: LiveUnit[] = [];
  public projectiles: Projectile[] = [];
  public floatingTexts: CombatFloatingText[] = [];

  // Bases
  public modernBase = { x: 120, y: 475, hp: 5000, maxHp: 5000, isDestroyed: false };
  public worldTree: WorldTreeState = {
    x: 1680,
    y: 475,
    hp: 6000,
    maxHp: 6000,
    barrierHp: 3000,
    maxBarrierHp: 3000,
    barrierActive: true,
    barrierRegenRate: 25,
    healingAuraRadius: 260,
    empDisruptionActive: false,
    wrathCooldown: 0,
  };

  // Resources
  public modernResources: ModernResources = {
    credits: 1200,
    fuel: 400,
    ammo: 600,
    materials: 800,
    researchPoints: 100,
    supplyUsed: 0,
    supplyCap: 100,
  };

  public fantasyResources: FantasyResources = {
    gold: 1200,
    mana: 800,
    crystals: 400,
    relics: 100,
    treeEnergy: 1000,
    supplyUsed: 0,
    supplyCap: 100,
  };

  public simulationSpeed: number = 1.0;
  public isPaused: boolean = false;
  public gameTime: number = 0;
  public isGameOver: boolean = false;
  public winner: FactionType | null = null;

  // AI timers
  private aiSpawnTimer: number = 0;
  private nukeCountdown: number = 0;
  public isNukeWarning: boolean = false;

  constructor(
    playerFaction: FactionType,
    difficulty: DifficultyLevel,
    customDiff: CustomDifficultySettings
  ) {
    this.playerFaction = playerFaction;
    this.difficulty = difficulty;
    this.customDiff = customDiff;

    this.applyDifficultyScaling();
    this.spawnInitialArmies();
  }

  private applyDifficultyScaling(): void {
    let hpMult = 1.0;
    let barrierMult = 1.0;

    switch (this.difficulty) {
      case 'STORY':
        hpMult = 0.6;
        barrierMult = 0.5;
        break;
      case 'EASY':
        hpMult = 0.8;
        barrierMult = 0.8;
        break;
      case 'NORMAL':
        hpMult = 1.0;
        barrierMult = 1.0;
        break;
      case 'HARD':
        hpMult = 1.35;
        barrierMult = 1.4;
        break;
      case 'VERY_HARD':
        hpMult = 1.6;
        barrierMult = 1.8;
        break;
      case 'NIGHTMARE':
        hpMult = 2.0;
        barrierMult = 2.3;
        break;
      case 'APOCALYPSE':
        // Modern campaign rule: Fantasy is maximum terrifying difficulty
        hpMult = this.playerFaction === 'MODERN_HUMAN' ? 2.8 : 2.2;
        barrierMult = this.playerFaction === 'MODERN_HUMAN' ? 3.5 : 2.5;
        break;
      case 'CUSTOM':
        hpMult = this.customDiff.enemyHealthMultiplier;
        barrierMult = this.customDiff.barrierPowerMultiplier;
        break;
    }

    this.worldTree.barrierHp = Math.round(3000 * barrierMult);
    this.worldTree.maxBarrierHp = this.worldTree.barrierHp;
  }

  private spawnInitialArmies(): void {
    // Left: Modern Forward Base Vanguard
    this.spawnUnit('modern_main_battle_tank', 260, 420, this.playerFaction === 'MODERN_HUMAN');
    this.spawnUnit('modern_main_battle_tank', 260, 530, this.playerFaction === 'MODERN_HUMAN');
    this.spawnUnit('modern_bmpt_terminator', 320, 475, this.playerFaction === 'MODERN_HUMAN');
    this.spawnUnit('modern_riflemen', 360, 380, this.playerFaction === 'MODERN_HUMAN');
    this.spawnUnit('modern_riflemen', 360, 570, this.playerFaction === 'MODERN_HUMAN');
    this.spawnUnit('modern_anti_armor', 340, 475, this.playerFaction === 'MODERN_HUMAN');
    this.spawnUnit('modern_attack_helicopter', 200, 320, this.playerFaction === 'MODERN_HUMAN');

    // Right: Fantasy World Tree Guardians
    this.spawnUnit('fantasy_fire_dragon', 1500, 340, this.playerFaction === 'FANTASY_CIVILIZATION');
    this.spawnUnit('fantasy_mage_knight', 1450, 430, this.playerFaction === 'FANTASY_CIVILIZATION');
    this.spawnUnit('fantasy_mage_knight', 1450, 520, this.playerFaction === 'FANTASY_CIVILIZATION');
    this.spawnUnit('fantasy_orc_berserker', 1400, 380, this.playerFaction === 'FANTASY_CIVILIZATION');
    this.spawnUnit('fantasy_orc_berserker', 1400, 570, this.playerFaction === 'FANTASY_CIVILIZATION');
    this.spawnUnit('fantasy_elven_archer', 1520, 475, this.playerFaction === 'FANTASY_CIVILIZATION');
    this.spawnUnit('fantasy_battle_mage', 1560, 410, this.playerFaction === 'FANTASY_CIVILIZATION');

    // If High difficulty or player is Fantasy, spawn Elder Dragon or extra tanks
    if (this.difficulty === 'APOCALYPSE' || this.difficulty === 'NIGHTMARE') {
      if (this.playerFaction === 'MODERN_HUMAN') {
        this.spawnUnit('fantasy_ancient_elder_dragon', 1540, 475, false);
      } else {
        this.spawnUnit('modern_nuke', 150, 475, false);
      }
    }
  }

  public spawnUnit(blueprintId: string, x: number, y: number, isPlayer: boolean): LiveUnit | null {
    const bp = UNIT_DATABASE[blueprintId];
    if (!bp) return null;

    const unit: LiveUnit = {
      uid: Math.random().toString(36).substring(2, 9),
      blueprintId,
      name: bp.name,
      faction: bp.faction,
      category: bp.category,
      x,
      y,
      hp: bp.maxHp,
      maxHp: bp.maxHp,
      armor: bp.armor,
      attackDamage: bp.attackDamage,
      attackRange: bp.attackRange,
      attackCooldown: bp.attackCooldown,
      currentCooldown: Math.random() * 0.5,
      moveSpeed: bp.moveSpeed,
      isFlying: bp.isFlying,
      canTargetAir: bp.canTargetAir,
      canTargetGround: bp.canTargetGround,
      splashRadius: bp.splashRadius,
      state: 'IDLE',
      isPlayerControlled: isPlayer,
    };

    if (bp.category === 'FANTASY_MAGE_KNIGHT') {
      unit.shieldHp = 180;
      unit.maxShieldHp = 180;
    }

    this.units.push(unit);
    return unit;
  }

  public recruitUnit(blueprintId: string): boolean {
    const bp = UNIT_DATABASE[blueprintId];
    if (!bp) return false;

    if (bp.faction === 'MODERN_HUMAN') {
      if (
        this.modernResources.credits >= bp.cost.primary &&
        this.modernResources.materials >= bp.cost.secondary
      ) {
        this.modernResources.credits -= bp.cost.primary;
        this.modernResources.materials -= bp.cost.secondary;
        this.modernResources.supplyUsed += bp.supplyCost;

        // Spawn near modern base
        const spawnY = 400 + Math.random() * 150;
        this.spawnUnit(blueprintId, 220, spawnY, true);
        rtsAudio.playGunshot();
        return true;
      }
    } else {
      if (
        this.fantasyResources.gold >= bp.cost.primary &&
        this.fantasyResources.mana >= bp.cost.secondary
      ) {
        this.fantasyResources.gold -= bp.cost.primary;
        this.fantasyResources.mana -= bp.cost.secondary;
        this.fantasyResources.supplyUsed += bp.supplyCost;

        // Spawn near World Tree
        const spawnY = 400 + Math.random() * 150;
        this.spawnUnit(blueprintId, 1580, spawnY, true);
        rtsAudio.playMagicSpell();
        return true;
      }
    }
    return false;
  }

  public launchTacticalNuke(targetX: number, targetY: number): void {
    if (this.modernResources.credits < 1500) return;
    this.modernResources.credits -= 1500;

    this.isNukeWarning = true;
    rtsAudio.playSiren();

    this.projectiles.push({
      id: Math.random().toString(),
      startX: 120,
      startY: 475,
      currentX: 120,
      currentY: 475,
      targetX,
      targetY,
      speed: 180,
      damage: 2500,
      splashRadius: 280,
      color: '#facc15',
      type: 'NUKE',
      faction: 'MODERN_HUMAN',
    });
  }

  public castWorldTreeWrath(): void {
    if (this.fantasyResources.mana < 300) return;
    this.fantasyResources.mana -= 300;

    rtsAudio.playDragonRoar();
    this.worldTree.wrathCooldown = 15;

    // Strike modern forces with celestial lightning
    this.units.forEach((u) => {
      if (u.faction === 'MODERN_HUMAN') {
        const dmg = 120;
        u.hp -= dmg;
        this.addFloatingText(`⚡ ${dmg}`, u.x, u.y - 20, '#38bdf8');
      }
    });
  }

  public update(delta: number): void {
    if (this.isPaused || this.isGameOver) return;

    const dt = delta * this.simulationSpeed;
    this.gameTime += dt;

    // 1. Resource Influx (Base production)
    this.modernResources.credits += 25 * dt;
    this.modernResources.materials += 15 * dt;
    this.modernResources.fuel += 10 * dt;
    this.modernResources.ammo += 12 * dt;

    this.fantasyResources.gold += 25 * dt;
    this.fantasyResources.mana += 22 * dt;
    this.fantasyResources.crystals += 12 * dt;
    this.fantasyResources.treeEnergy += 8 * dt;

    // 2. World Tree Regeneration & Healing Pulse
    if (this.worldTree.barrierActive && this.worldTree.barrierHp < this.worldTree.maxBarrierHp) {
      this.worldTree.barrierHp = Math.min(
        this.worldTree.maxBarrierHp,
        this.worldTree.barrierHp + this.worldTree.barrierRegenRate * dt
      );
    }

    // World Tree Healing Aura
    this.units.forEach((u) => {
      if (u.faction === 'FANTASY_CIVILIZATION' && u.state !== 'DYING') {
        const distToTree = Math.hypot(u.x - this.worldTree.x, u.y - this.worldTree.y);
        if (distToTree <= this.worldTree.healingAuraRadius) {
          u.hp = Math.min(u.maxHp, u.hp + 12 * dt);
        }
      }
    });

    // 3. AI Commander Spawning Waves
    this.aiSpawnTimer += dt;
    const spawnCadence = this.difficulty === 'APOCALYPSE' ? 12 : 22;

    if (this.aiSpawnTimer >= spawnCadence) {
      this.aiSpawnTimer = 0;
      this.triggerAiWave();
    }

    // 4. Update Units
    this.updateUnits(dt);

    // 5. Update Projectiles
    this.updateProjectiles(dt);

    // 6. Update Floating Text
    this.updateFloatingText(dt);

    // 7. Check Victory / Defeat
    this.checkEndConditions();
  }

  private triggerAiWave(): void {
    const aiFaction = this.playerFaction === 'MODERN_HUMAN' ? 'FANTASY_CIVILIZATION' : 'MODERN_HUMAN';

    if (aiFaction === 'FANTASY_CIVILIZATION') {
      const candidates = [
        'fantasy_kingdom_infantry',
        'fantasy_orc_berserker',
        'fantasy_elven_archer',
        'fantasy_mage_knight',
        'fantasy_fire_dragon',
      ];
      const pick = candidates[Math.floor(Math.random() * candidates.length)];
      this.spawnUnit(pick, 1600, 350 + Math.random() * 250, false);
    } else {
      const candidates = [
        'modern_riflemen',
        'modern_assault_infantry',
        'modern_main_battle_tank',
        'modern_bmpt_terminator',
        'modern_attack_helicopter',
      ];
      const pick = candidates[Math.floor(Math.random() * candidates.length)];
      this.spawnUnit(pick, 200, 350 + Math.random() * 250, false);
    }
  }

  private updateUnits(dt: number): void {
    for (const unit of this.units) {
      if (unit.state === 'DYING') continue;

      unit.currentCooldown -= dt;

      // Find closest enemy or enemy base
      let closestEnemy: LiveUnit | null = null;
      let minDistance = Infinity;

      for (const other of this.units) {
        if (other.faction !== unit.faction && other.state !== 'DYING') {
          // Check target compatibility (ground vs air)
          if (other.isFlying && !unit.canTargetAir) continue;
          if (!other.isFlying && !unit.canTargetGround) continue;

          const dist = Math.hypot(other.x - unit.x, other.y - unit.y);
          if (dist < minDistance) {
            minDistance = dist;
            closestEnemy = other;
          }
        }
      }

      // Check distance to enemy base
      const targetBaseX = unit.faction === 'MODERN_HUMAN' ? this.worldTree.x : this.modernBase.x;
      const targetBaseY = unit.faction === 'MODERN_HUMAN' ? this.worldTree.y : this.modernBase.y;
      const distToBase = Math.hypot(targetBaseX - unit.x, targetBaseY - unit.y);

      // Attack enemy unit if in range
      if (closestEnemy && minDistance <= unit.attackRange) {
        unit.state = 'ATTACKING';
        if (unit.currentCooldown <= 0) {
          unit.currentCooldown = unit.attackCooldown;
          this.fireWeaponAtUnit(unit, closestEnemy);
        }
      } else if (distToBase <= unit.attackRange) {
        // Attack enemy base
        unit.state = 'ATTACKING';
        if (unit.currentCooldown <= 0) {
          unit.currentCooldown = unit.attackCooldown;
          this.fireWeaponAtBase(unit);
        }
      } else {
        // Move towards target: if player controlled and has custom target, go there; otherwise march forward!
        unit.state = 'MOVING';
        let destX = targetBaseX;
        let destY = targetBaseY;

        if (closestEnemy) {
          destX = closestEnemy.x;
          destY = closestEnemy.y;
        }

        const angle = Math.atan2(destY - unit.y, destX - unit.x);
        unit.x += Math.cos(angle) * unit.moveSpeed * dt;
        unit.y += Math.sin(angle) * unit.moveSpeed * dt;
      }
    }

    // Clean up dead units
    this.units = this.units.filter((u) => u.hp > 0);
  }

  private fireWeaponAtUnit(attacker: LiveUnit, target: LiveUnit): void {
    const isModern = attacker.faction === 'MODERN_HUMAN';

    if (isModern) {
      if (attacker.category === 'MODERN_ARMOR' || attacker.category === 'MODERN_ARTILLERY') {
        rtsAudio.playCannon();
        this.projectiles.push({
          id: Math.random().toString(),
          startX: attacker.x,
          startY: attacker.y,
          currentX: attacker.x,
          currentY: attacker.y,
          targetX: target.x,
          targetY: target.y,
          speed: 380,
          damage: attacker.attackDamage,
          splashRadius: attacker.splashRadius,
          color: '#f97316',
          type: 'SHELL',
          faction: 'MODERN_HUMAN',
        });
      } else {
        rtsAudio.playGunshot();
        // Direct bullet hit
        this.applyDamageToUnit(target, attacker.attackDamage);
      }
    } else {
      if (attacker.category === 'FANTASY_DRAGON') {
        rtsAudio.playDragonRoar();
        this.projectiles.push({
          id: Math.random().toString(),
          startX: attacker.x,
          startY: attacker.y,
          currentX: attacker.x,
          currentY: attacker.y,
          targetX: target.x,
          targetY: target.y,
          speed: 320,
          damage: attacker.attackDamage,
          splashRadius: attacker.splashRadius,
          color: '#ef4444',
          type: 'FIREBALL',
          faction: 'FANTASY_CIVILIZATION',
        });
      } else if (attacker.category === 'FANTASY_HUMAN' && attacker.blueprintId === 'fantasy_battle_mage') {
        rtsAudio.playMagicSpell();
        this.projectiles.push({
          id: Math.random().toString(),
          startX: attacker.x,
          startY: attacker.y,
          currentX: attacker.x,
          currentY: attacker.y,
          targetX: target.x,
          targetY: target.y,
          speed: 300,
          damage: attacker.attackDamage,
          color: '#c084fc',
          type: 'MANA_BOLT',
          faction: 'FANTASY_CIVILIZATION',
        });
      } else {
        // Melee or archery
        this.applyDamageToUnit(target, attacker.attackDamage);
      }
    }
  }

  private fireWeaponAtBase(attacker: LiveUnit): void {
    if (attacker.faction === 'MODERN_HUMAN') {
      rtsAudio.playCannon();
      // Attack World Tree
      if (this.worldTree.barrierActive && this.worldTree.barrierHp > 0) {
        this.worldTree.barrierHp = Math.max(0, this.worldTree.barrierHp - attacker.attackDamage);
        rtsAudio.playShieldDeflect();
        this.addFloatingText(`🛡️ -${attacker.attackDamage}`, this.worldTree.x, this.worldTree.y - 40, '#38bdf8');
      } else {
        this.worldTree.hp = Math.max(0, this.worldTree.hp - attacker.attackDamage);
        this.addFloatingText(`-${attacker.attackDamage}`, this.worldTree.x, this.worldTree.y - 40, '#ef4444');
      }
    } else {
      // Attack Modern Base
      rtsAudio.playCannon();
      this.modernBase.hp = Math.max(0, this.modernBase.hp - attacker.attackDamage);
      this.addFloatingText(`-${attacker.attackDamage}`, this.modernBase.x, this.modernBase.y - 40, '#ef4444');
    }
  }

  public applyDamageToUnit(unit: LiveUnit, rawDamage: number): void {
    let effectiveDmg = Math.max(2, rawDamage - unit.armor);

    // If unit has Mage Knight shield
    if (unit.shieldHp && unit.shieldHp > 0) {
      const shieldDmg = Math.min(unit.shieldHp, effectiveDmg);
      unit.shieldHp -= shieldDmg;
      effectiveDmg -= shieldDmg;
      rtsAudio.playShieldDeflect();
      this.addFloatingText(`SHIELD -${shieldDmg}`, unit.x, unit.y - 25, '#c084fc');
    }

    if (effectiveDmg > 0) {
      unit.hp -= effectiveDmg;
      this.addFloatingText(`-${effectiveDmg}`, unit.x, unit.y - 20, unit.faction === 'MODERN_HUMAN' ? '#38bdf8' : '#ef4444');
    }
  }

  private updateProjectiles(dt: number): void {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      const dist = Math.hypot(p.targetX - p.currentX, p.targetY - p.currentY);
      const step = p.speed * dt;

      if (dist <= step) {
        // Impact
        this.detonateProjectile(p);
        this.projectiles.splice(i, 1);
      } else {
        const angle = Math.atan2(p.targetY - p.currentY, p.targetX - p.currentX);
        p.currentX += Math.cos(angle) * step;
        p.currentY += Math.sin(angle) * step;
      }
    }
  }

  private detonateProjectile(p: Projectile): void {
    if (p.type === 'NUKE') {
      rtsAudio.playNuclearDetonation();
      this.isNukeWarning = false;

      // Massive splash damage to everything in radius
      this.units.forEach((u) => {
        const d = Math.hypot(u.x - p.targetX, u.y - p.targetY);
        if (d <= (p.splashRadius || 250)) {
          this.applyDamageToUnit(u, p.damage);
        }
      });

      // Heavy damage to World Tree
      const treeDist = Math.hypot(this.worldTree.x - p.targetX, this.worldTree.y - p.targetY);
      if (treeDist <= 300) {
        this.worldTree.barrierHp = 0;
        this.worldTree.hp = Math.max(0, this.worldTree.hp - 1800);
      }
    } else {
      // Regular splash
      this.units.forEach((u) => {
        if (u.faction !== p.faction) {
          const d = Math.hypot(u.x - p.targetX, u.y - p.targetY);
          if (d <= (p.splashRadius || 30)) {
            this.applyDamageToUnit(u, p.damage);
          }
        }
      });
    }
  }

  private addFloatingText(text: string, x: number, y: number, color: string): void {
    this.floatingTexts.push({
      id: Math.random().toString(),
      text,
      x,
      y,
      color,
      opacity: 1.0,
      life: 0.9,
    });
  }

  private updateFloatingText(dt: number): void {
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i];
      ft.life -= dt;
      ft.y -= 25 * dt; // Float up
      ft.opacity = Math.max(0, ft.life / 0.9);
      if (ft.life <= 0) {
        this.floatingTexts.splice(i, 1);
      }
    }
  }

  private checkEndConditions(): void {
    if (this.modernBase.hp <= 0) {
      this.isGameOver = true;
      this.winner = 'FANTASY_CIVILIZATION';
    } else if (this.worldTree.hp <= 0) {
      this.isGameOver = true;
      this.winner = 'MODERN_HUMAN';
    }
  }

  public issueMoveCommand(destX: number, destY: number): void {
    this.units.forEach((u) => {
      if (u.isSelected && u.isPlayerControlled) {
        u.targetX = destX + (Math.random() - 0.5) * 40;
        u.targetY = destY + (Math.random() - 0.5) * 40;
        u.state = 'MOVING';
      }
    });
  }
}
