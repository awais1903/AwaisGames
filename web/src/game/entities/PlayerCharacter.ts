import * as THREE from 'three';
import { PlayerStats } from '../../types/game';
import { soundSynth } from '../audio/SoundSynth';

export class PlayerCharacter {
  public mesh: THREE.Group;
  public stats: PlayerStats;
  
  // Model sub-components for procedural animation
  private bodyGroup: THREE.Group;
  private headMesh: THREE.Mesh;
  private leftArmGroup: THREE.Group;
  private rightArmGroup: THREE.Group;
  private leftLegGroup: THREE.Group;
  private rightLegGroup: THREE.Group;
  private weaponMesh: THREE.Group;
  private shieldMesh: THREE.Mesh;
  private slashTrail: THREE.Mesh;

  // Animation & Physics state
  public velocity: THREE.Vector3 = new THREE.Vector3();
  public state: 'IDLE' | 'RUN' | 'ATTACK' | 'BLOCK' | 'DASH' = 'IDLE';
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
    this.bodyGroup = new THREE.Group();
    this.mesh.add(this.bodyGroup);

    // Build character model
    const armorColor = new THREE.Color(stats.armorColor || '#2563eb');
    const metalDark = new THREE.Color('#1e293b');
    const goldAccent = new THREE.Color('#f59e0b');
    const glowCyan = new THREE.Color('#06b6d4');

    const armorMat = new THREE.MeshStandardMaterial({
      color: armorColor,
      roughness: 0.3,
      metalness: 0.75,
    });

    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: metalDark,
      roughness: 0.5,
      metalness: 0.8,
    });

    const goldMat = new THREE.MeshStandardMaterial({
      color: goldAccent,
      roughness: 0.25,
      metalness: 0.9,
    });

    const visorMat = new THREE.MeshStandardMaterial({
      color: glowCyan,
      emissive: glowCyan,
      emissiveIntensity: 1.2,
      roughness: 0.1,
    });

    // 1. Torso / Breastplate
    const torsoGeo = new THREE.BoxGeometry(0.7, 0.9, 0.45);
    const torso = new THREE.Mesh(torsoGeo, armorMat);
    torso.position.y = 1.35;
    torso.castShadow = true;
    this.bodyGroup.add(torso);

    // Torso chest emblem
    const emblemGeo = new THREE.BoxGeometry(0.3, 0.3, 0.48);
    const emblem = new THREE.Mesh(emblemGeo, goldMat);
    emblem.position.y = 1.45;
    this.bodyGroup.add(emblem);

    // Waist belt
    const beltGeo = new THREE.BoxGeometry(0.72, 0.18, 0.47);
    const belt = new THREE.Mesh(beltGeo, goldMat);
    belt.position.y = 0.92;
    this.bodyGroup.add(belt);

    // 2. Head & Helmet
    const headGeo = new THREE.BoxGeometry(0.4, 0.44, 0.42);
    this.headMesh = new THREE.Mesh(headGeo, darkMetalMat);
    this.headMesh.position.y = 1.95;
    this.headMesh.castShadow = true;
    this.bodyGroup.add(this.headMesh);

    // Glowing Cyber Visor slit
    const visorGeo = new THREE.BoxGeometry(0.34, 0.1, 0.1);
    const visor = new THREE.Mesh(visorGeo, visorMat);
    visor.position.set(0, 0.02, 0.2);
    this.headMesh.add(visor);

    // Helmet Crest / Crown
    const crestGeo = new THREE.BoxGeometry(0.08, 0.16, 0.48);
    const crest = new THREE.Mesh(crestGeo, goldMat);
    crest.position.set(0, 0.25, 0);
    this.headMesh.add(crest);

    // 3. Pauldrons (Shoulders)
    const pauldronGeo = new THREE.BoxGeometry(0.32, 0.28, 0.38);
    const leftPauldron = new THREE.Mesh(pauldronGeo, goldMat);
    leftPauldron.position.set(-0.52, 1.68, 0);
    this.bodyGroup.add(leftPauldron);

    const rightPauldron = new THREE.Mesh(pauldronGeo, goldMat);
    rightPauldron.position.set(0.52, 1.68, 0);
    this.bodyGroup.add(rightPauldron);

    // 4. Arms
    this.leftArmGroup = new THREE.Group();
    this.leftArmGroup.position.set(-0.48, 1.55, 0);
    const armGeo = new THREE.BoxGeometry(0.22, 0.65, 0.22);
    const leftArmMesh = new THREE.Mesh(armGeo, armorMat);
    leftArmMesh.position.y = -0.32;
    this.leftArmGroup.add(leftArmMesh);
    this.bodyGroup.add(this.leftArmGroup);

    this.rightArmGroup = new THREE.Group();
    this.rightArmGroup.position.set(0.48, 1.55, 0);
    const rightArmMesh = new THREE.Mesh(armGeo, armorMat);
    rightArmMesh.position.y = -0.32;
    this.rightArmGroup.add(rightArmMesh);
    this.bodyGroup.add(this.rightArmGroup);

    // 5. Shield on left arm
    const shieldGeo = new THREE.BoxGeometry(0.12, 0.65, 0.5);
    this.shieldMesh = new THREE.Mesh(shieldGeo, goldMat);
    this.shieldMesh.position.set(-0.16, -0.28, 0.1);
    this.leftArmGroup.add(this.shieldMesh);

    // 6. Weapon on right arm: Dimensional Plasma Greatsword
    this.weaponMesh = new THREE.Group();
    this.weaponMesh.position.set(0.05, -0.55, 0.15);

    // Hilt
    const hiltGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.35, 8);
    const hiltMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.8 });
    const hilt = new THREE.Mesh(hiltGeo, hiltMat);
    hilt.rotation.x = Math.PI / 2;
    this.weaponMesh.add(hilt);

    // Crossguard
    const guardGeo = new THREE.BoxGeometry(0.3, 0.06, 0.08);
    const guard = new THREE.Mesh(guardGeo, goldMat);
    guard.position.z = 0.16;
    this.weaponMesh.add(guard);

    // Glowing Blade
    const bladeGeo = new THREE.BoxGeometry(0.12, 1.3, 0.04);
    const bladeMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 1.4,
      metalness: 0.9,
      roughness: 0.2,
    });
    const blade = new THREE.Mesh(bladeGeo, bladeMat);
    blade.position.set(0, 0.65, 0.16);
    this.weaponMesh.add(blade);
    this.rightArmGroup.add(this.weaponMesh);

    // Slash Trail ribbon (visible only during attack)
    const slashGeo = new THREE.RingGeometry(0.8, 1.5, 16, 1, 0, Math.PI * 0.7);
    const slashMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
    });
    this.slashTrail = new THREE.Mesh(slashGeo, slashMat);
    this.slashTrail.rotation.x = Math.PI / 2;
    this.slashTrail.position.set(0, 1.2, 0.5);
    this.bodyGroup.add(this.slashTrail);

    // 7. Legs
    this.leftLegGroup = new THREE.Group();
    this.leftLegGroup.position.set(-0.2, 0.85, 0);
    const legGeo = new THREE.BoxGeometry(0.24, 0.8, 0.26);
    const leftLegMesh = new THREE.Mesh(legGeo, darkMetalMat);
    leftLegMesh.position.y = -0.4;
    this.leftLegGroup.add(leftLegMesh);
    this.bodyGroup.add(this.leftLegGroup);

    this.rightLegGroup = new THREE.Group();
    this.rightLegGroup.position.set(0.2, 0.85, 0);
    const rightLegMesh = new THREE.Mesh(legGeo, darkMetalMat);
    rightLegMesh.position.y = -0.4;
    this.rightLegGroup.add(rightLegMesh);
    this.bodyGroup.add(this.rightLegGroup);

    // Cape / Tabard behind player
    const capeGeo = new THREE.PlaneGeometry(0.6, 0.9);
    const capeMat = new THREE.MeshStandardMaterial({
      color: armorColor,
      side: THREE.DoubleSide,
      roughness: 0.8,
    });
    const cape = new THREE.Mesh(capeGeo, capeMat);
    cape.position.set(0, 1.05, -0.24);
    this.bodyGroup.add(cape);
  }

  public update(deltaTime: number, inputMove: { forward: number; right: number; sprint: boolean; jump: boolean }, cameraForward: THREE.Vector3, cameraRight: THREE.Vector3): void {
    this.animTimer += deltaTime;

    // Handle Attack State
    if (this.state === 'ATTACK') {
      this.attackTimer += deltaTime;
      const progress = this.attackTimer / this.attackDuration;

      // Sword slash swing animation
      this.rightArmGroup.rotation.x = -Math.PI / 4 + Math.sin(progress * Math.PI) * Math.PI * 0.8;
      this.rightArmGroup.rotation.y = -Math.sin(progress * Math.PI) * 0.8;
      this.bodyGroup.rotation.y = Math.sin(progress * Math.PI) * 0.4;

      // Trail visibility
      const trailMat = this.slashTrail.material as THREE.MeshBasicMaterial;
      trailMat.opacity = Math.sin(progress * Math.PI) * 0.75;
      this.slashTrail.rotation.z = progress * Math.PI * 0.6;

      if (this.attackTimer >= this.attackDuration) {
        this.state = 'IDLE';
        this.attackTimer = 0;
        trailMat.opacity = 0;
        this.bodyGroup.rotation.y = 0;
        this.hasHitThisAttack = false;
      }
      return;
    }

    // Handle Dash State
    if (this.state === 'DASH') {
      this.dashTimer += deltaTime;
      const dashSpeed = 22.0;
      this.mesh.position.addScaledVector(this.velocity, dashSpeed * deltaTime);

      if (this.dashTimer >= this.dashDuration) {
        this.state = 'IDLE';
        this.dashTimer = 0;
      }
      return;
    }

    // Handle Block State
    if (this.isBlocking) {
      this.state = 'BLOCK';
      // Raise shield forward
      this.leftArmGroup.rotation.x = -Math.PI / 2.5;
      this.leftArmGroup.rotation.y = 0.4;
      this.rightArmGroup.rotation.x = -Math.PI / 6;
      return;
    }

    // Movement calculation
    const hasInput = Math.abs(inputMove.forward) > 0.05 || Math.abs(inputMove.right) > 0.05;

    if (hasInput) {
      this.state = 'RUN';
      const baseSpeed = inputMove.sprint ? this.stats.moveSpeed * 1.5 : this.stats.moveSpeed;

      // Movement vector relative to camera direction
      const moveDir = new THREE.Vector3()
        .addScaledVector(cameraForward, inputMove.forward)
        .addScaledVector(cameraRight, inputMove.right)
        .normalize();

      this.velocity.copy(moveDir);
      this.mesh.position.addScaledVector(moveDir, baseSpeed * deltaTime);

      // Smoothly rotate character toward movement direction
      const targetAngle = Math.atan2(moveDir.x, moveDir.z);
      // Shortest angle interpolation
      let angleDiff = targetAngle - this.mesh.rotation.y;
      while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
      while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
      this.mesh.rotation.y += angleDiff * Math.min(1.0, 16.0 * deltaTime);

      // Procedural run limb swing cycle
      const runCycle = Math.sin(this.animTimer * 14.0);
      this.leftArmGroup.rotation.x = runCycle * 0.65;
      this.rightArmGroup.rotation.x = -runCycle * 0.65;
      this.leftLegGroup.rotation.x = -runCycle * 0.7;
      this.rightLegGroup.rotation.x = runCycle * 0.7;
      this.bodyGroup.position.y = Math.abs(Math.sin(this.animTimer * 14.0)) * 0.08;

      // Footstep sound
      this.footstepTimer += deltaTime;
      if (this.footstepTimer > (inputMove.sprint ? 0.28 : 0.42)) {
        this.footstepTimer = 0;
      }
    } else {
      this.state = 'IDLE';
      // Idle breathing
      const idleCycle = Math.sin(this.animTimer * 2.5);
      this.leftArmGroup.rotation.x = idleCycle * 0.05;
      this.rightArmGroup.rotation.x = -idleCycle * 0.05;
      this.leftLegGroup.rotation.x = 0;
      this.rightLegGroup.rotation.x = 0;
      this.bodyGroup.position.y = idleCycle * 0.03;
    }
  }

  public triggerAttack(): boolean {
    if (this.state === 'ATTACK' || this.state === 'DASH') return false;
    this.state = 'ATTACK';
    this.attackTimer = 0;
    this.hasHitThisAttack = false;
    soundSynth.swordSwing();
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
