import * as THREE from 'three';
import { ArmyCommand, RealmType } from '../../types/game';
import { soundSynth } from '../audio/SoundSynth';

export interface UnitParams {
  id: string;
  name: string;
  isFriendly: boolean;
  realm: RealmType;
  maxHp: number;
  attackPower: number;
  defense: number;
  moveSpeed: number;
  attackRange: number;
  colorHex: string;
}

export class ArmyUnit {
  public mesh: THREE.Group;
  public id: string;
  public name: string;
  public isFriendly: boolean;
  public realm: RealmType;
  public hp: number;
  public maxHp: number;
  public attackPower: number;
  public defense: number;
  public moveSpeed: number;
  public attackRange: number;
  public isDead: boolean = false;

  private healthBarMesh: THREE.Mesh;
  private healthFillMesh: THREE.Mesh;
  private weaponMesh: THREE.Mesh;

  private targetUnit: ArmyUnit | null = null;
  private attackCooldown: number = 0;
  private animTimer: number = Math.random() * 10;
  private formationOffset: THREE.Vector3;

  constructor(params: UnitParams, initialPos: THREE.Vector3, formationOffset: THREE.Vector3) {
    this.id = params.id;
    this.name = params.name;
    this.isFriendly = params.isFriendly;
    this.realm = params.realm;
    this.maxHp = params.maxHp;
    this.hp = params.maxHp;
    this.attackPower = params.attackPower;
    this.defense = params.defense;
    this.moveSpeed = params.moveSpeed;
    this.attackRange = params.attackRange;
    this.formationOffset = formationOffset;

    this.mesh = new THREE.Group();
    this.mesh.position.copy(initialPos);

    // Build unit 3D body
    const bodyMat = new THREE.MeshStandardMaterial({
      color: params.colorHex,
      roughness: 0.4,
      metalness: 0.6,
    });

    const darkMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.7,
    });

    // Torso
    const torsoGeo = new THREE.BoxGeometry(0.5, 0.7, 0.35);
    const torso = new THREE.Mesh(torsoGeo, bodyMat);
    torso.position.y = 0.95;
    torso.castShadow = true;
    this.mesh.add(torso);

    // Head / Helm
    const headGeo = new THREE.BoxGeometry(0.3, 0.35, 0.3);
    const head = new THREE.Mesh(headGeo, darkMat);
    head.position.y = 1.45;
    this.mesh.add(head);

    // Glowing eye/visor
    const visorMat = new THREE.MeshBasicMaterial({
      color: this.isFriendly ? 0x38bdf8 : 0xef4444,
    });
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 0.05), visorMat);
    visor.position.set(0, 1.45, 0.16);
    this.mesh.add(visor);

    // Weapon
    const weaponMat = new THREE.MeshStandardMaterial({
      color: this.isFriendly ? 0x94a3b8 : 0xf43f5e,
      emissive: this.isFriendly ? 0x0284c7 : 0x991b1b,
      emissiveIntensity: 0.8,
    });
    const weaponGeo = new THREE.BoxGeometry(0.08, 0.9, 0.08);
    this.weaponMesh = new THREE.Mesh(weaponGeo, weaponMat);
    this.weaponMesh.position.set(0.35, 0.8, 0.2);
    this.mesh.add(this.weaponMesh);

    // 3D Billboard Health Bar
    const barGroup = new THREE.Group();
    barGroup.position.set(0, 1.9, 0);

    const bgMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });
    const bgGeo = new THREE.PlaneGeometry(0.8, 0.1);
    this.healthBarMesh = new THREE.Mesh(bgGeo, bgMat);
    barGroup.add(this.healthBarMesh);

    const fillMat = new THREE.MeshBasicMaterial({
      color: this.isFriendly ? 0x22c55e : 0xef4444,
    });
    const fillGeo = new THREE.PlaneGeometry(0.76, 0.08);
    this.healthFillMesh = new THREE.Mesh(fillGeo, fillMat);
    this.healthFillMesh.position.z = 0.01;
    barGroup.add(this.healthFillMesh);

    this.mesh.add(barGroup);
  }

  public update(
    deltaTime: number,
    commanderPos: THREE.Vector3,
    activeCommand: ArmyCommand,
    opponents: ArmyUnit[],
    cameraPos: THREE.Vector3
  ): { dealtDamage: number; target: ArmyUnit | null } {
    if (this.isDead) return { dealtDamage: 0, target: null };

    this.animTimer += deltaTime;
    this.attackCooldown -= deltaTime;

    // Billboard health bar to face camera
    this.healthBarMesh.parent?.lookAt(cameraPos);

    // Update health bar fill scale
    const hpRatio = Math.max(0, this.hp / this.maxHp);
    this.healthFillMesh.scale.x = hpRatio;
    this.healthFillMesh.position.x = -(0.76 * (1 - hpRatio)) / 2;

    let destination = new THREE.Vector3();
    let isAttacking = false;
    let targetToStrike: ArmyUnit | null = null;
    let dealtDamage = 0;

    // 1. Find nearest opponent
    let nearestOpponent: ArmyUnit | null = null;
    let minDistance = Infinity;

    for (const opp of opponents) {
      if (opp.isDead) continue;
      const dist = this.mesh.position.distanceTo(opp.mesh.position);
      if (dist < minDistance) {
        minDistance = dist;
        nearestOpponent = opp;
      }
    }

    // 2. Behavioral state machine based on commands / allegiance
    if (this.isFriendly) {
      if (activeCommand === 'HOLD') {
        // Stand still, only attack if in range
        if (nearestOpponent && minDistance <= this.attackRange) {
          isAttacking = true;
          targetToStrike = nearestOpponent;
        }
      } else if (activeCommand === 'CHARGE') {
        if (nearestOpponent) {
          if (minDistance <= this.attackRange) {
            isAttacking = true;
            targetToStrike = nearestOpponent;
          } else {
            destination.copy(nearestOpponent.mesh.position);
          }
        }
      } else {
        // FOLLOW or GUARD
        if (nearestOpponent && minDistance <= (activeCommand === 'GUARD' ? 12 : 6)) {
          if (minDistance <= this.attackRange) {
            isAttacking = true;
            targetToStrike = nearestOpponent;
          } else {
            destination.copy(nearestOpponent.mesh.position);
          }
        } else {
          // Move towards commander with formation offset
          destination.copy(commanderPos).add(this.formationOffset);
        }
      }
    } else {
      // Enemy AI: Aggressively target player or nearest friendly unit
      if (nearestOpponent) {
        if (minDistance <= this.attackRange) {
          isAttacking = true;
          targetToStrike = nearestOpponent;
        } else {
          destination.copy(nearestOpponent.mesh.position);
        }
      } else {
        // March toward commander
        const distToCommander = this.mesh.position.distanceTo(commanderPos);
        if (distToCommander <= this.attackRange + 0.5) {
          isAttacking = true;
        } else {
          destination.copy(commanderPos);
        }
      }
    }

    // 3. Move toward destination if not within attack range
    if (!isAttacking && destination.lengthSq() > 0) {
      const dir = new THREE.Vector3().subVectors(destination, this.mesh.position);
      dir.y = 0;
      const dist = dir.length();

      if (dist > 0.4) {
        dir.normalize();
        this.mesh.position.addScaledVector(dir, this.moveSpeed * deltaTime);

        // Face movement direction
        this.mesh.rotation.y = Math.atan2(dir.x, dir.z);

        // Procedural walk animation bob
        this.mesh.position.y = Math.abs(Math.sin(this.animTimer * 10)) * 0.1;
      }
    }

    // 4. Attack execution
    if (isAttacking) {
      // Animate weapon swing
      this.weaponMesh.rotation.x = Math.sin(this.animTimer * 12) * 0.8;

      if (this.attackCooldown <= 0) {
        this.attackCooldown = 1.2; // Attack cadence
        dealtDamage = Math.max(2, this.attackPower - (targetToStrike ? targetToStrike.defense : 0));
        if (this.isFriendly) {
          soundSynth.swordSwing();
        }
      }
    } else {
      this.weaponMesh.rotation.x = 0;
    }

    return { dealtDamage, target: targetToStrike };
  }

  public takeDamage(amount: number): number {
    const finalDamage = Math.max(1, amount);
    this.hp = Math.max(0, this.hp - finalDamage);

    if (this.hp <= 0) {
      this.isDead = true;
      this.mesh.rotation.x = -Math.PI / 2; // Fall down
      this.mesh.position.y = 0.2;
    }
    return finalDamage;
  }
}
