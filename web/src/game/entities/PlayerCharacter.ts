import * as THREE from 'three';
import { PlayerStats } from '../../types/game';
import { soundSynth } from '../audio/SoundSynth';
import { build3DCharacter, ArticulatedCharacter } from './Character3DBuilder';
import { useGameStore } from '../../state/useGameStore';

export class PlayerCharacter {
  public mesh: THREE.Group;
  public stats: PlayerStats;
  public char: ArticulatedCharacter;

  // Animation & Physics state
  public velocity: THREE.Vector3 = new THREE.Vector3();
  public state: 'IDLE' | 'WALK' | 'RUN' | 'ATTACK' | 'BLOCK' | 'DASH' | 'VICTORY' | 'SPECIAL' = 'IDLE';
  public isGrounded: boolean = true;
  
  private animTimer: number = 0;
  private attackTimer: number = 0;
  private attackDuration: number = 0.38;
  private dashTimer: number = 0;
  private dashDuration: number = 0.22;
  private footstepTimer: number = 0;

  public isBlocking: boolean = false;
  public hasHitThisAttack: boolean = false;

  constructor(stats: PlayerStats) {
    this.stats = stats;
    this.mesh = new THREE.Group();

    // Fetch active hero configuration
    const heroes = useGameStore.getState().heroes;
    const activeHero = heroes.find((h) => h.id === stats.activeCharacterId) || heroes[0];
    const modelType = activeHero?.modelType || 'RIFLEMAN';
    const armorColor = activeHero?.armorColor || stats.armorColor || '#38bdf8';

    // Construct high-poly articulated character
    this.char = build3DCharacter(modelType, armorColor);
    this.mesh.add(this.char.root);
  }

  public update(
    deltaTime: number,
    inputMove: { forward: number; right: number; sprint: boolean; jump: boolean },
    cameraForward: THREE.Vector3,
    cameraRight: THREE.Vector3
  ): void {
    this.animTimer += deltaTime;

    // Handle Attack State
    if (this.state === 'ATTACK') {
      this.attackTimer += deltaTime;
      this.char.updateAnimation('ATTACK', deltaTime, this.animTimer);

      if (this.attackTimer >= this.attackDuration) {
        this.state = 'IDLE';
        this.attackTimer = 0;
        this.hasHitThisAttack = false;
      }
      return;
    }

    // Handle Dash State
    if (this.state === 'DASH') {
      this.dashTimer += deltaTime;
      const dashSpeed = 24.0;
      this.mesh.position.addScaledVector(this.velocity, dashSpeed * deltaTime);
      this.char.updateAnimation('DASH', deltaTime, this.animTimer);

      if (this.dashTimer >= this.dashDuration) {
        this.state = 'IDLE';
        this.dashTimer = 0;
      }
      return;
    }

    // Handle Block State
    if (this.isBlocking) {
      this.state = 'BLOCK';
      this.char.updateAnimation('BLOCK', deltaTime, this.animTimer);
      return;
    }

    // Movement calculation
    const hasInput = Math.abs(inputMove.forward) > 0.05 || Math.abs(inputMove.right) > 0.05;

    if (hasInput) {
      const isSprinting = inputMove.sprint;
      this.state = isSprinting ? 'RUN' : 'WALK';
      const baseSpeed = isSprinting ? this.stats.moveSpeed * 1.5 : this.stats.moveSpeed;

      // Movement vector relative to camera direction
      const moveDir = new THREE.Vector3()
        .addScaledVector(cameraForward, inputMove.forward)
        .addScaledVector(cameraRight, inputMove.right)
        .normalize();

      this.velocity.copy(moveDir);
      this.mesh.position.addScaledVector(moveDir, baseSpeed * deltaTime);

      // Smoothly rotate character toward movement direction (Shortest Angle interpolation)
      const targetAngle = Math.atan2(moveDir.x, moveDir.z);
      let angleDiff = targetAngle - this.mesh.rotation.y;
      while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
      while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
      this.mesh.rotation.y += angleDiff * Math.min(1.0, 16.0 * deltaTime);

      // 60fps smooth procedural leg & arm swing
      this.char.updateAnimation(this.state, deltaTime, this.animTimer);

      // Footstep sound cadence
      this.footstepTimer += deltaTime;
      if (this.footstepTimer > (isSprinting ? 0.28 : 0.42)) {
        this.footstepTimer = 0;
      }
    } else {
      this.state = 'IDLE';
      this.char.updateAnimation('IDLE', deltaTime, this.animTimer);
    }
  }

  public triggerAttack(): boolean {
    if (this.state === 'ATTACK' || this.state === 'DASH') return false;
    this.state = 'ATTACK';
    this.attackTimer = 0;
    this.hasHitThisAttack = false;

    if (
      this.char.modelType === 'RIFLEMAN' ||
      this.char.modelType === 'SNIPER' ||
      this.char.modelType === 'TERMINATOR' ||
      this.char.modelType === 'HEAVY_TROOPER'
    ) {
      soundSynth.laserShot();
    } else {
      soundSynth.swordSwing();
    }
    return true;
  }

  public triggerDash(): boolean {
    if (this.state === 'DASH') return false;
    if (this.stats.stamina < 20) return false;

    this.stats.stamina -= 20;
    this.state = 'DASH';
    this.dashTimer = 0;

    // Dash forward along character forward direction
    this.velocity.set(Math.sin(this.mesh.rotation.y), 0, Math.cos(this.mesh.rotation.y)).normalize();
    soundSynth.dash();
    return true;
  }

  public setBlock(active: boolean): void {
    if (this.state === 'ATTACK' || this.state === 'DASH') return;
    this.isBlocking = active;
    if (!active && this.state === 'BLOCK') {
      this.state = 'IDLE';
    }
  }

  public takeDamage(amount: number): number {
    let finalDamage = amount;
    if (this.isBlocking) {
      finalDamage = Math.max(1, Math.round(amount * 0.2));
      soundSynth.shieldBlock();
    } else {
      soundSynth.hitImpact();
    }

    this.stats.hp = Math.max(0, this.stats.hp - finalDamage);
    return finalDamage;
  }

  public getPosition(): THREE.Vector3 {
    return this.mesh.position;
  }

  public getForward(): THREE.Vector3 {
    return new THREE.Vector3(Math.sin(this.mesh.rotation.y), 0, Math.cos(this.mesh.rotation.y)).normalize();
  }
}
