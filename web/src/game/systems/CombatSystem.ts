import * as THREE from 'three';
import { PlayerCharacter } from '../entities/PlayerCharacter';
import { ArmyUnit } from '../entities/ArmyUnit';
import { FloatingText } from '../../types/game';
import { soundSynth } from '../audio/SoundSynth';

export class CombatSystem {
  public floatingTexts: FloatingText[] = [];
  private particleGroup: THREE.Group;
  private sparkParticles: THREE.Points;
  private sparkPositions: Float32Array;
  private sparkVelocities: Float32Array;
  private sparkLife: Float32Array;
  private maxSparks = 60;

  constructor(scene: THREE.Scene) {
    this.particleGroup = new THREE.Group();
    scene.add(this.particleGroup);

    // Initialize hit spark particle pool
    const geo = new THREE.BufferGeometry();
    this.sparkPositions = new Float32Array(this.maxSparks * 3);
    this.sparkVelocities = new Float32Array(this.maxSparks * 3);
    this.sparkLife = new Float32Array(this.maxSparks);

    geo.setAttribute('position', new THREE.BufferAttribute(this.sparkPositions, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xfacc15,
      size: 0.18,
      transparent: true,
      opacity: 1.0,
      blending: THREE.AdditiveBlending,
    });
    this.sparkParticles = new THREE.Points(geo, mat);
    this.particleGroup.add(this.sparkParticles);
  }

  public checkPlayerAttack(
    player: PlayerCharacter,
    enemies: ArmyUnit[],
    onEnemyKilled: (enemy: ArmyUnit) => void
  ): void {
    if (player.state !== 'ATTACK' || player.hasHitThisAttack) return;

    const playerPos = player.getPosition();
    const playerFwd = player.getForward();
    const attackReach = 2.6;

    for (const enemy of enemies) {
      if (enemy.isDead) continue;

      const toEnemy = new THREE.Vector3().subVectors(enemy.mesh.position, playerPos);
      const dist = toEnemy.length();

      if (dist <= attackReach) {
        toEnemy.y = 0;
        toEnemy.normalize();
        const dot = playerFwd.dot(toEnemy);

        // Within 120-degree attack frontal cone
        if (dot > 0.4) {
          player.hasHitThisAttack = true;

          // Critical hit calculation
          const isCrit = Math.random() < 0.25;
          const baseDmg = player.stats.attackPower + Math.floor(Math.random() * 8);
          const finalDmg = isCrit ? Math.round(baseDmg * 1.8) : baseDmg;

          const taken = enemy.takeDamage(finalDmg);
          soundSynth.hitImpact();
          this.spawnSparks(enemy.mesh.position);

          // Add floating combat text
          this.addFloatingText(
            isCrit ? `CRIT! ${taken}` : `-${taken}`,
            enemy.mesh.position.x,
            enemy.mesh.position.y + 1.8,
            enemy.mesh.position.z,
            isCrit ? '#f59e0b' : '#ef4444'
          );

          if (enemy.isDead) {
            onEnemyKilled(enemy);
          }
          break; // Hit one target per swing for crisp tactile feel
        }
      }
    }
  }

  public handleUnitCombat(
    friendlyUnits: ArmyUnit[],
    enemyUnits: ArmyUnit[],
    player: PlayerCharacter,
    activeCommand: any,
    cameraPos: THREE.Vector3,
    deltaTime: number,
    onEnemyKilled: (enemy: ArmyUnit) => void
  ): void {
    // 1. Update Friendly Units
    for (const unit of friendlyUnits) {
      if (unit.isDead) continue;
      const result = unit.update(deltaTime, player.getPosition(), activeCommand, enemyUnits, cameraPos);
      if (result.dealtDamage > 0 && result.target && !result.target.isDead) {
        const taken = result.target.takeDamage(result.dealtDamage);
        this.spawnSparks(result.target.mesh.position);
        this.addFloatingText(`-${taken}`, result.target.mesh.position.x, result.target.mesh.position.y + 1.8, result.target.mesh.position.z, '#38bdf8');

        if (result.target.isDead) {
          onEnemyKilled(result.target);
        }
      }
    }

    // 2. Update Enemy Units
    for (const enemy of enemyUnits) {
      if (enemy.isDead) continue;
      // Enemies target friendlies or the player commander
      const result = enemy.update(deltaTime, player.getPosition(), 'CHARGE', friendlyUnits, cameraPos);
      if (result.dealtDamage > 0) {
        if (result.target && !result.target.isDead) {
          const taken = result.target.takeDamage(result.dealtDamage);
          this.spawnSparks(result.target.mesh.position);
          this.addFloatingText(`-${taken}`, result.target.mesh.position.x, result.target.mesh.position.y + 1.8, result.target.mesh.position.z, '#ef4444');
        } else {
          // Attack player commander if within range
          const distToPlayer = enemy.mesh.position.distanceTo(player.getPosition());
          if (distToPlayer <= enemy.attackRange + 0.6) {
            const playerDmg = player.takeDamage(result.dealtDamage);
            this.spawnSparks(player.getPosition());
            this.addFloatingText(`-${playerDmg}`, player.getPosition().x, player.getPosition().y + 1.8, player.getPosition().z, player.isBlocking ? '#94a3b8' : '#dc2626');
          }
        }
      }
    }
  }

  public spawnSparks(position: THREE.Vector3): void {
    let spawned = 0;
    for (let i = 0; i < this.maxSparks && spawned < 10; i++) {
      if (this.sparkLife[i] <= 0) {
        this.sparkPositions[i * 3] = position.x + (Math.random() - 0.5) * 0.3;
        this.sparkPositions[i * 3 + 1] = position.y + 1.0 + (Math.random() - 0.5) * 0.3;
        this.sparkPositions[i * 3 + 2] = position.z + (Math.random() - 0.5) * 0.3;

        this.sparkVelocities[i * 3] = (Math.random() - 0.5) * 5.0;
        this.sparkVelocities[i * 3 + 1] = Math.random() * 4.0 + 1.0;
        this.sparkVelocities[i * 3 + 2] = (Math.random() - 0.5) * 5.0;

        this.sparkLife[i] = 0.35;
        spawned++;
      }
    }
  }

  public addFloatingText(text: string, x: number, y: number, z: number, color: string): void {
    this.floatingTexts.push({
      id: Math.random().toString(36).substring(2, 9),
      text,
      x,
      y,
      z,
      color,
      life: 1.0,
    });
  }

  public update(deltaTime: number): void {
    // Update floating texts
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i];
      ft.life -= deltaTime * 1.4;
      ft.y += deltaTime * 1.5; // Float upwards
      if (ft.life <= 0) {
        this.floatingTexts.splice(i, 1);
      }
    }

    // Update sparks
    const posAttr = this.sparkParticles.geometry.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < this.maxSparks; i++) {
      if (this.sparkLife[i] > 0) {
        this.sparkLife[i] -= deltaTime;
        this.sparkPositions[i * 3] += this.sparkVelocities[i * 3] * deltaTime;
        this.sparkPositions[i * 3 + 1] += this.sparkVelocities[i * 3 + 1] * deltaTime;
        this.sparkPositions[i * 3 + 2] += this.sparkVelocities[i * 3 + 2] * deltaTime;
        this.sparkVelocities[i * 3 + 1] -= 9.8 * deltaTime; // Gravity
      } else {
        this.sparkPositions[i * 3 + 1] = -100; // Offscreen
      }
    }
    posAttr.needsUpdate = true;
  }
}
